import crypto from 'node:crypto';
import fs from 'node:fs';
import type { Gym, ScheduleEvent } from './schema';
import { diffDaysBetweenDateStr } from './schedule';
import { EN_AREA_LABELS, getEnGymProfile } from './i18n-en';

const X_TOKEN_URL = 'https://api.x.com/2/oauth2/token';
const X_TWEETS_URL = 'https://api.x.com/2/tweets';
const X_AUTHORIZE_URL = 'https://x.com/i/oauth2/authorize';
export const X_OAUTH2_SCOPES = ['tweet.read', 'tweet.write', 'users.read', 'offline.access'] as const;

export function base64UrlEncode(buf: Buffer): string {
  return buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

export function buildOAuth2AuthorizeUrl(params: {
  clientId: string;
  redirectUri: string;
  state?: string;
  codeVerifier?: string;
}): { url: string; codeVerifier: string; state: string } {
  const codeVerifier = params.codeVerifier ?? base64UrlEncode(crypto.randomBytes(32));
  const codeChallenge = base64UrlEncode(crypto.createHash('sha256').update(codeVerifier).digest());
  const state = params.state ?? base64UrlEncode(crypto.randomBytes(16));

  const query = new URLSearchParams({
    response_type: 'code',
    client_id: params.clientId,
    redirect_uri: params.redirectUri,
    scope: X_OAUTH2_SCOPES.join(' '),
    state,
    code_challenge: codeChallenge,
    code_challenge_method: 'S256',
  });

  return {
    url: `${X_AUTHORIZE_URL}?${query.toString()}`,
    codeVerifier,
    state,
  };
}

export function buildOAuth2RefreshRequest(
  clientId: string,
  clientSecret: string,
  refreshToken: string,
) {
  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const body = new URLSearchParams({
    grant_type: 'refresh_token',
    refresh_token: refreshToken,
  }).toString();

  return {
    url: X_TOKEN_URL,
    headers: {
      Authorization: `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  };
}

export async function refreshOAuth2AccessToken(
  clientId: string,
  clientSecret: string,
  refreshToken: string,
): Promise<{ accessToken: string; refreshToken: string }> {
  const req = buildOAuth2RefreshRequest(clientId, clientSecret, refreshToken);
  const res = await fetch(req.url, {
    method: 'POST',
    headers: req.headers,
    body: req.body,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`X OAuth 2.0 token refresh failed (HTTP ${res.status}): ${errText}`);
  }

  const data = (await res.json()) as { access_token?: string; refresh_token?: string };
  if (!data.access_token || !data.refresh_token) {
    throw new Error('X OAuth 2.0 token refresh response missing access_token or refresh_token');
  }
  return {
    accessToken: data.access_token,
    refreshToken: data.refresh_token,
  };
}

/** Detects explicit URLs or bare domains that X auto-links (which would trigger $0.20 PPU link surcharge) */
export function containsAutoLinkedUrl(text: string): boolean {
  return /https?:\/\/\S+|\b[a-z0-9][a-z0-9-]*\.(jp|com|net|org|io|dev|co|app|me)\b/i.test(text);
}

/** X weighted length: URLs count as 23, CJK/wide chars count as 2, ASCII counts as 1 */
export function computeXWeightedLength(text: string): number {
  const withoutUrls = text.replace(/https?:\/\/\S+/g, () => 'X'.repeat(23));
  let len = 0;
  for (const ch of withoutUrls) {
    const code = ch.codePointAt(0) ?? 0;
    len += code > 0x00ff ? 2 : 1;
  }
  return len;
}

function formatShortDate(dateStr: string): string {
  const [, m, d] = dateStr.split('-').map(Number);
  return `${m}/${d}`;
}

export function buildHoldChangeDigestTweet(
  gyms: readonly Gym[],
  events: readonly ScheduleEvent[],
  todayStr: string,
): string | null {
  const gymMap = new Map(gyms.map((g) => [g.id, g]));
  const upcoming = events
    .filter((ev) => {
      if (ev.type !== 'hold_change_full' && ev.type !== 'hold_change_partial') return false;
      const diff = diffDaysBetweenDateStr(ev.startDate, todayStr);
      return diff >= 0 && diff <= 7;
    })
    .sort((a, b) => a.startDate.localeCompare(b.startDate));

  if (upcoming.length === 0) return null;

  const header = `🧗 今週の東京ホールド替え速報（${formatShortDate(todayStr)}〜）`;
  const footer = `\n\n全${gyms.length}ジムの営業状況・セット予定はプロフィールのリンクから👇\n#ボルダリング #東京クライミング`;

  const lines: string[] = [];
  for (const ev of upcoming.slice(0, 5)) {
    const gym = gymMap.get(ev.gymId);
    const gymLabel = gym?.shortName ?? gym?.name ?? ev.gymId;
    const tag = ev.type === 'hold_change_full' ? '全面' : '一部';
    const candidateLine = `・${formatShortDate(ev.startDate)} ${gymLabel}（${tag}）`;
    const candidate = `${header}\n${[...lines, candidateLine].join('\n')}${footer}`;
    if (computeXWeightedLength(candidate) <= 280) {
      lines.push(candidateLine);
    }
  }

  return `${header}\n${lines.join('\n')}${footer}`;
}

function truncateWeighted(str: string, maxWeight: number): string {
  if (computeXWeightedLength(str) <= maxWeight) return str;
  let w = 0;
  let out = '';
  for (const ch of str) {
    const cw = (ch.codePointAt(0) ?? 0) > 0x00ff ? 2 : 1;
    // Reserve 2 weight units for trailing ellipsis
    if (w + cw > maxWeight - 2) {
      const lastSpace = out.lastIndexOf(' ');
      const clean = lastSpace > out.length * 0.6 ? out.slice(0, lastSpace) : out;
      return `${clean.trimEnd().replace(/[,;:-]+$/, '')}…`;
    }
    out += ch;
    w += cw;
  }
  return out;
}

/**
 * Rotates through every listed Tokyo & Greater Tokyo gym (tourist picks first) to generate an engaging English
 * spotlight post with ZERO auto-linkable URLs ($0.015 PPU tier) and <= 280 weighted chars.
 */
export function buildEnglishGymSpotlightTweet(
  gyms: readonly Gym[],
  dateStr: string,
): string {
  const ordered = [...gyms].sort((a, b) => {
    const pA = getEnGymProfile(a).touristPick ? 0 : 1;
    const pB = getEnGymProfile(b).touristPick ? 0 : 1;
    if (pA !== pB) return pA - pB;
    return a.id.localeCompare(b.id);
  });

  const [y, m, d] = dateStr.split('-').map(Number);
  const epochDays = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
  // 3-day cadence aligns with Tue/Fri schedule so consecutive runs always pick a fresh gym
  const slot = Math.abs(Math.floor(epochDays / 3)) % ordered.length;
  const gym = ordered[slot];
  const profile = getEnGymProfile(gym);
  const area = EN_AREA_LABELS[gym.area];

  const header = `🧗 Tokyo Gym Spotlight: ${profile.enName}`;
  const meta = `📍 ${area} · ${truncateWeighted(profile.enStation, 55)}`;
  const footer = `\n\nLive hours & ${gyms.length}-gym English guide via link in bio 👇\n#bouldering #climbing #Tokyo`;

  const remaining = 280 - computeXWeightedLength(`${header}\n${meta}\n${footer}`);
  const blurb = truncateWeighted(profile.enHighlight, Math.max(40, remaining));

  return `${header}\n${meta}\n${blurb}${footer}`;
}

export async function postTweetOrDryRun(
  text: string,
  forceDryRun = false,
  envPrefix = 'X_',
): Promise<{ posted: boolean; id?: string }> {
  const clientId = process.env[`${envPrefix}CLIENT_ID`]?.trim();
  const clientSecret = process.env[`${envPrefix}CLIENT_SECRET`]?.trim();
  const refreshToken = process.env[`${envPrefix}REFRESH_TOKEN`]?.trim();
  const tokenOutputFile = process.env.X_NEW_REFRESH_TOKEN_FILE?.trim();

  const hasUrl = containsAutoLinkedUrl(text);
  const estCost = hasUrl ? '$0.20 (LINK WARNING)' : '$0.015 (URL-less)';

  if (forceDryRun || !clientId || !clientSecret || !refreshToken) {
    console.log('[DRY-RUN] X OAuth 2.0 credentials not configured or --dry-run set. Preview:\n---');
    console.log(text);
    console.log(`---\nWeighted length: ${computeXWeightedLength(text)} / 280 | Tier: ${estCost}`);
    return { posted: false };
  }

  // 1. Exchange refresh_token for fresh access_token + rotated refresh_token
  const tokens = await refreshOAuth2AccessToken(clientId, clientSecret, refreshToken);

  // 2. Persist rotated refresh_token IMMEDIATELY before posting so it is never lost
  if (tokenOutputFile) {
    fs.writeFileSync(tokenOutputFile, tokens.refreshToken, { mode: 0o600 });
  }

  // 3. Publish tweet with OAuth 2.0 Bearer access token
  const res = await fetch(X_TWEETS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${tokens.accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`X API error HTTP ${res.status}: ${errBody}`);
  }

  const data = (await res.json()) as { data?: { id?: string } };
  console.log(`[POSTED] Tweet ID: ${data.data?.id ?? 'unknown'} | Tier: ${estCost}`);
  return { posted: true, id: data.data?.id };
}
