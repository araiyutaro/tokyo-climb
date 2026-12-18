import { describe, expect, it } from 'vitest';
import { buildRentalSummary, getRentalSummary } from '../rental-summary';
import type { GymFacts } from '../schema';

const facts = (gymId: string, shoes?: number, chalk?: number): GymFacts =>
  ({ gymId, checkedAt: '2026-12-18', sourceUrls: ['https://example.com'], prices: [], rentalShoesYen: shoes, rentalChalkYen: chalk }) as unknown as GymFacts;

describe('buildRentalSummary', () => {
  it('レンタルシューズとチョークの料金を、確認できたジムの数・最安・中央値・最高で集計する', () => {
    const s = buildRentalSummary([facts('a', 220, 110), facts('b', 330), facts('c', 500, 300), facts('d')]);
    expect(s.factsCount).toBe(4);
    expect(s.shoes).toEqual({ count: 3, min: 220, median: 330, max: 500 });
    expect(s.chalk).toEqual({ count: 2, min: 110, median: 205, max: 300 });
  });

  it('料金を確認できたジムが無ければ null', () => {
    expect(buildRentalSummary([facts('a')]).shoes).toBeNull();
  });

  it('実データでは、シューズの料金を確認できたジムが 50 件以上ある', () => {
    const s = getRentalSummary();
    expect(s.shoes!.count).toBeGreaterThanOrEqual(50);
    expect(s.shoes!.min).toBeLessThanOrEqual(s.shoes!.median);
  });
});
