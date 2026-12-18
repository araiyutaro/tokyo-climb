import { loadGymFacts } from './gym-facts';
import { median } from './gym-price-helpers';
import type { GymFacts } from './schema';

export interface RentalPriceStats {
  /** 料金を公式サイトで確認できたジムの数 */
  count: number;
  min: number;
  median: number;
  max: number;
}

export interface RentalSummary {
  /** 料金・設備を確認したジムの数 */
  factsCount: number;
  shoes: RentalPriceStats | null;
  chalk: RentalPriceStats | null;
}

function toStats(amounts: readonly number[]): RentalPriceStats | null {
  if (amounts.length === 0) return null;
  return {
    count: amounts.length,
    min: Math.min(...amounts),
    median: median(amounts),
    max: Math.max(...amounts),
  };
}

/** 掲載ジムのレンタルシューズ・チョークの料金を集計する */
export function buildRentalSummary(facts: readonly GymFacts[]): RentalSummary {
  const pick = (key: 'rentalShoesYen' | 'rentalChalkYen') =>
    facts.flatMap((f) => (typeof f[key] === 'number' ? [f[key] as number] : []));
  return {
    factsCount: facts.length,
    shoes: toStats(pick('rentalShoesYen')),
    chalk: toStats(pick('rentalChalkYen')),
  };
}

export function getRentalSummary(): RentalSummary {
  return buildRentalSummary(loadGymFacts());
}
