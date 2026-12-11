import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import {
  buildEnglishGymSpotlightTweet,
  buildHoldChangeDigestTweet,
  buildOAuth2AuthorizeUrl,
  buildOAuth2RefreshRequest,
  computeXWeightedLength,
  containsAutoLinkedUrl,
} from '../x-post';

describe('tokyo-climb X auto-post formatter (OAuth 2.0 & PPU $0.015 mode)', () => {
  const { gyms, events } = loadDataset();

  it('formats upcoming hold-change digest with ZERO auto-linkable URLs ($0.015 tier) and <= 280 weighted chars', () => {
    const sampleEvents = [
      {
        id: 'ev1',
        gymId: 'bpump-ogikubo',
        type: 'hold_change_full' as const,
        title: '全面ホールド替え',
        startDate: '2026-12-03',
        endDate: '2026-12-04',
        source: { url: 'https://pump-climbing.com/', label: '公式', confidence: 'verified' as const, fetchedAt: '2026-12-01T00:00:00Z' },
      },
      {
        id: 'ev2',
        gymId: 'noborock-shibuya',
        type: 'hold_change_partial' as const,
        title: 'ルーフ壁セット替え',
        startDate: '2026-12-05',
        endDate: '2026-12-05',
        source: { url: 'https://noborock-climbing.com/', label: '公式', confidence: 'verified' as const, fetchedAt: '2026-12-01T00:00:00Z' },
      },
    ];

    const tweet = buildHoldChangeDigestTweet(gyms, sampleEvents, '2026-12-01');
    expect(tweet).not.toBeNull();
    expect(tweet!).toContain('B-PUMP');
    expect(tweet!).toContain('プロフィール');
    expect(containsAutoLinkedUrl(tweet!)).toBe(false);
    expect(computeXWeightedLength(tweet!)).toBeLessThanOrEqual(280);
  });

  it('returns null when no hold-change events fall within next 7 days', () => {
    const tweet = buildHoldChangeDigestTweet(gyms, [], '2026-12-01');
    expect(tweet).toBeNull();
  });

  it('builds valid OAuth 2.0 PKCE authorize URL and confidential-client refresh request', () => {
    const { url, codeVerifier } = buildOAuth2AuthorizeUrl({
      clientId: 'cid123',
      redirectUri: 'https://tokyo-climb.jp',
      state: 'state123',
    });
    expect(url).toContain('https://x.com/i/oauth2/authorize?');
    expect(url).toContain('offline.access');
    expect(url).toContain('tweet.write');
    expect(url).toContain('code_challenge_method=S256');
    expect(codeVerifier.length).toBeGreaterThanOrEqual(43);

    const req = buildOAuth2RefreshRequest('cid123', 'csec456', 'rtok789');
    expect(req.url).toBe('https://api.x.com/2/oauth2/token');
    expect(req.headers.Authorization).toBe(`Basic ${Buffer.from('cid123:csec456').toString('base64')}`);
    expect(req.body).toContain('grant_type=refresh_token');
    expect(req.body).toContain('refresh_token=rtok789');
    expect(events.length).toBeGreaterThanOrEqual(0);
  });

  it('builds a rotating English Tokyo gym spotlight tweet with ZERO URLs ($0.015 tier) and <= 280 chars', () => {
    const t1 = buildEnglishGymSpotlightTweet(gyms, '2026-12-01');
    const t2 = buildEnglishGymSpotlightTweet(gyms, '2026-12-04');
    expect(t1).not.toBe(t2);
    expect(t1).toContain('#bouldering');
    expect(t1).toContain('link in bio');
    expect(containsAutoLinkedUrl(t1)).toBe(false);
    expect(computeXWeightedLength(t1)).toBeLessThanOrEqual(280);
    expect(containsAutoLinkedUrl(t2)).toBe(false);
    expect(computeXWeightedLength(t2)).toBeLessThanOrEqual(280);
  });

  it('writes the gym count from the dataset instead of a fixed number', () => {
    const holdChange = {
      id: 'ev-count',
      gymId: 'bpump-ogikubo',
      type: 'hold_change_full' as const,
      title: '全面ホールド替え',
      startDate: '2026-12-03',
      endDate: '2026-12-04',
      source: { url: 'https://pump-climbing.com/', label: '公式', confidence: 'verified' as const, fetchedAt: '2026-12-01T00:00:00Z' },
    };
    const subset = gyms.slice(0, 12);

    expect(buildHoldChangeDigestTweet(gyms, [holdChange], '2026-12-01')).toContain(`全${gyms.length}ジム`);
    expect(buildHoldChangeDigestTweet(subset, [holdChange], '2026-12-01')).toContain('全12ジム');
    expect(buildEnglishGymSpotlightTweet(gyms, '2026-12-01')).toContain(`${gyms.length}-gym English guide`);
    expect(buildEnglishGymSpotlightTweet(subset, '2026-12-01')).toContain('12-gym English guide');
  });
});
