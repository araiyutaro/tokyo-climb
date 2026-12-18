import { pickAdultDayPrice, pickUnlimitedMonthPass, median } from './gym-price-helpers';
import type { Gym, GymFacts } from './schema';

type Price = GymFacts['prices'][number];

export interface PriceRow {
  gymId: string;
  name: string;
  area: Gym['area'];
  nearestStation: string;
  dayPrice: Price;
  registrationFeeYen?: number;
  rentalShoesYen?: number;
  monthPass?: Price;
  kidsAllowed?: boolean;
  parking?: boolean;
  shower?: boolean;
  taxIncluded?: boolean;
  checkedAt: string;
}

export interface PriceList {
  rows: PriceRow[];
  stats: { count: number; min: number; median: number; max: number };
}

export interface PriceFilter {
  kids: boolean;
  parking: boolean;
  shower: boolean;
}

export type PriceSortKey = 'day' | 'registration' | 'month';

function toRow(gym: Gym, facts: GymFacts, dayPrice: Price): PriceRow {
  return {
    gymId: gym.id,
    name: gym.name,
    area: gym.area,
    nearestStation: gym.nearestStation,
    dayPrice,
    registrationFeeYen: facts.registrationFeeYen,
    rentalShoesYen: facts.rentalShoesYen,
    monthPass: pickUnlimitedMonthPass(facts),
    kidsAllowed: facts.kids?.allowed,
    parking: facts.parking,
    shower: facts.shower,
    taxIncluded: facts.taxIncluded,
    checkedAt: facts.checkedAt,
  };
}

/** 大人の 1 日料金が取れるジムを、1 日料金の安い順に並べる。 */
export function buildPriceList(gyms: readonly Gym[], factsList: readonly GymFacts[]): PriceList {
  const gymById = new Map(gyms.map((g) => [g.id, g]));
  const rows = factsList
    .flatMap((facts) => {
      const gym = gymById.get(facts.gymId);
      const dayPrice = pickAdultDayPrice(facts);
      return gym && dayPrice ? [toRow(gym, facts, dayPrice)] : [];
    })
    .sort((a, b) => a.dayPrice.amountYen - b.dayPrice.amountYen || a.name.localeCompare(b.name, 'ja'));
  const amounts = rows.map((r) => r.dayPrice.amountYen);
  return {
    rows,
    stats: {
      count: rows.length,
      min: amounts.length ? Math.min(...amounts) : 0,
      median: amounts.length ? median(amounts) : 0,
      max: amounts.length ? Math.max(...amounts) : 0,
    },
  };
}

/** チェックした条件をすべて満たすジムだけを残す。記録が無いジムは条件を満たさないものとして扱う。 */
export function filterPriceRows(rows: readonly PriceRow[], filter: PriceFilter): PriceRow[] {
  return rows.filter(
    (r) =>
      (!filter.kids || r.kidsAllowed === true) &&
      (!filter.parking || r.parking === true) &&
      (!filter.shower || r.shower === true),
  );
}

const SORT_VALUE: Record<PriceSortKey, (r: PriceRow) => number | undefined> = {
  day: (r) => r.dayPrice.amountYen,
  registration: (r) => r.registrationFeeYen,
  month: (r) => r.monthPass?.amountYen,
};

/** 指定の金額の安い順。記録が無いジムは最後に回す（元の並びを保つ安定ソート）。 */
export function sortPriceRows(rows: readonly PriceRow[], key: PriceSortKey): PriceRow[] {
  const value = SORT_VALUE[key];
  return [...rows].sort((a, b) => {
    const va = value(a);
    const vb = value(b);
    if (va === undefined && vb === undefined) return 0;
    if (va === undefined) return 1;
    if (vb === undefined) return -1;
    return va - vb;
  });
}
