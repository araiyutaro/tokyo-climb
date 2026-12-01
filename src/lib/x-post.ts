import crypto from 'node:crypto';
import type { Gym, ScheduleEvent } from './schema';
import { diffDaysBetweenDateStr } from './schedule';

export interface OAuth1Params {
  method: 'POST' | 'GET';
  url: string;
  consumerKey: string;
  consumerSecret: string;
  token: string;
  tokenSecret: string;
  timestamp?: string;
  nonce?: string;
}

function percentEncode(str: string): string {
  return encodeURIComponent(str).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );
}

export function buildOAuth1Header(params: OAuth1Params): string {
  const oauthParams: Record<string, string> = {
    oauth_consumer_key: params.consumerKey,
    oauth_nonce: params.nonce ?? crypto.randomBytes(16).toString('hex'),
    oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: params.timestamp ?? String(Math.floor(Date.now() / 1000)),
    oauth_token: params.token,
    oauth_version: '1.0',
  };

  const paramString = Object.keys(oauthParams)
    .sort()
    .map((k) => `${percentEncode(k)}=${percentEncode(oauthParams[k])}`)
    .join('&');

  const baseString = [
    params.method.toUpperCase(),
    percentEncode(params.url),
    percentEncode(paramString),
  ].join('&');

  const signingKey = `${percentEncode(params.consumerSecret)}&${percentEncode(params.tokenSecret)}`;
  const signature = crypto
    .createHmac('sha1', signingKey)
    .update(baseString)
    .digest('base64');

  const allParams = { ...oauthParams, oauth_signature: signature };
  const headerVal = Object.keys(allParams)
    .sort()
    .map((k) => `${percentEncode(k)}="${percentEncode(allParams[k as keyof typeof allParams])}"`)
    .join(', ');

  return `OAuth ${headerVal}`;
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
  siteUrl: string,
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

  const base = siteUrl.replace(/\/+$/, '');
  const url = `${base}/hold-changes`;
  const header = `🧗 今週の東京ホールド替え速報（${formatShortDate(todayStr)}〜）`;
  const footer = `\n全47ジムの営業・セット予定👇\n${url}\n#ボルダリング #東京クライミング`;

  const lines: string[] = [];
  for (const ev of upcoming.slice(0, 4)) {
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

export async function postTweetOrDryRun(text: string, forceDryRun = false): Promise<{ posted: boolean; id?: string }> {
  const consumerKey = process.env.X_API_KEY?.trim();
  const consumerSecret = process.env.X_API_SECRET?.trim();
  const token = process.env.X_ACCESS_TOKEN?.trim();
  const tokenSecret = process.env.X_ACCESS_TOKEN_SECRET?.trim();

  if (forceDryRun || !consumerKey || !consumerSecret || !token || !tokenSecret) {
    console.log('[DRY-RUN] X credentials not configured or --dry-run set. Preview:\n---');
    console.log(text);
    console.log(`---\nWeighted length: ${computeXWeightedLength(text)} / 280`);
    return { posted: false };
  }

  const endpoint = 'https://api.x.com/2/tweets';
  const authHeader = buildOAuth1Header({
    method: 'POST',
    url: endpoint,
    consumerKey,
    consumerSecret,
    token,
    tokenSecret,
  });

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: authHeader,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`X API error HTTP ${res.status}: ${errBody}`);
  }

  const data = (await res.json()) as { data?: { id?: string } };
  console.log(`[POSTED] Tweet ID: ${data.data?.id ?? 'unknown'}`);
  return { posted: true, id: data.data?.id };
}
