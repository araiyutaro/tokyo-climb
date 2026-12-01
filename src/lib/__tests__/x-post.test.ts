import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import {
  buildHoldChangeDigestTweet,
  buildOAuth1Header,
  computeXWeightedLength,
} from '../x-post';

describe('tokyo-climb X auto-post formatter', () => {
  const { gyms, events } = loadDataset();

  it('formats upcoming hold-change digest within X 280 weighted-char limit', () => {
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

    const tweet = buildHoldChangeDigestTweet(gyms, sampleEvents, '2026-12-01', 'https://tokyo-climb.jp');
    expect(tweet).not.toBeNull();
    expect(tweet!).toContain('B-PUMP');
    expect(tweet!).toContain('https://tokyo-climb.jp/hold-changes');
    expect(computeXWeightedLength(tweet!)).toBeLessThanOrEqual(280);
  });

  it('returns null when no hold-change events fall within next 7 days', () => {
    const tweet = buildHoldChangeDigestTweet(gyms, [], '2026-12-01', 'https://tokyo-climb.jp');
    expect(tweet).toBeNull();
  });

  it('builds a valid OAuth 1.0a Authorization header', () => {
    const header = buildOAuth1Header({
      method: 'POST',
      url: 'https://api.x.com/2/tweets',
      consumerKey: 'ck',
      consumerSecret: 'cs',
      token: 'tk',
      tokenSecret: 'ts',
      timestamp: '1700000000',
      nonce: 'abc123',
    });
    expect(header.startsWith('OAuth ')).toBe(true);
    expect(header).toContain('oauth_signature_method="HMAC-SHA1"');
    expect(header).toContain('oauth_signature="');
    expect(events.length).toBeGreaterThanOrEqual(0);
  });
});
