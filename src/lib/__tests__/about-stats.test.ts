import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { loadGymFacts } from '@/lib/gym-facts';
import { loadGymProfiles } from '@/lib/gym-profiles';
import type { Gym, GymFacts, GymProfile } from '@/lib/schema';
import { SITE_CHANGELOG, buildAboutStats, formatJstDate } from '@/lib/about-stats';

function gym(id: string, name: string, adapter: string): Gym {
  const { gyms } = loadDataset();
  return { ...gyms[0], id, name, collector: { adapter } } as Gym;
}

const facts = (gymId: string, checkedAt: string, sourceUrls: string[]): GymFacts =>
  ({ gymId, checkedAt, sourceUrls, prices: [] }) as unknown as GymFacts;

const profile = (gymId: string, checkedAt: string, sourceUrls: string[]): GymProfile =>
  ({ gymId, checkedAt, sourceUrls, summary: 'x', wallHighlights: ['a', 'b', 'c'] }) as unknown as GymProfile;

describe('formatJstDate', () => {
  it('UTC の時刻を JST の日付にする', () => {
    expect(formatJstDate('2026-12-17T22:26:39.384Z')).toBe('2026年12月18日');
    expect(formatJstDate('2026-12-18')).toBe('2026年12月18日');
  });
});

describe('buildAboutStats', () => {
  const gyms = [gym('a', 'Aジム', 'html-news'), gym('b', 'Bジム', 'manual-only'), gym('c', 'Cジム', 'wordpress-rss')];
  const stats = buildAboutStats({
    gyms,
    facts: [facts('a', '2026-12-18', ['https://a.example/price']), facts('c', '2026-12-17', ['https://c.example/'])],
    profiles: [profile('a', '2026-12-18', ['https://a.example/', 'https://a.example/price'])],
    eventsUpdatedAt: '2026-12-17T22:26:39.384Z',
  });

  it('掲載数・確認済みの数・確認できなかったジムを数える', () => {
    expect(stats.gymCount).toBe(3);
    expect(stats.factsCount).toBe(2);
    expect(stats.profileCount).toBe(1);
    expect(stats.uncheckedGymNames).toEqual(['Bジム']);
  });

  it('自動収集と手動のジムを分ける', () => {
    expect(stats.autoCollectCount).toBe(2);
    expect(stats.manualOnlyCount).toBe(1);
  });

  it('参照した公式ページは重複を除いて数え、最新の確認日を返す', () => {
    expect(stats.sourceUrlCount).toBe(3);
    expect(stats.latestCheckedAt).toBe('2026年12月18日');
    expect(stats.eventsCollectedAt).toBe('2026年12月18日');
  });
});

describe('実データ', () => {
  it('料金・設備を確認できなかったのは、紹介文も書けなかった 3 店舗だけ', () => {
    const { gyms, eventsUpdatedAt } = loadDataset();
    const stats = buildAboutStats({ gyms, facts: loadGymFacts(), profiles: loadGymProfiles(), eventsUpdatedAt });
    expect(stats.gymCount).toBe(gyms.length);
    expect(stats.uncheckedGymNames).toHaveLength(gyms.length - stats.factsCount);
    expect(stats.uncheckedGymNames.length).toBeLessThanOrEqual(3);
  });

  it('更新履歴は新しい順で、日付の形式がそろっている', () => {
    const dates = SITE_CHANGELOG.map((e) => e.date);
    expect(dates).toEqual([...dates].sort().reverse());
    for (const e of SITE_CHANGELOG) expect(e.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(SITE_CHANGELOG.length).toBeGreaterThanOrEqual(5);
  });
});
