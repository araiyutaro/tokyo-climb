import type { Gym, GymFacts } from './schema';

type Price = GymFacts['prices'][number];

const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;

export const ROPE_LABEL = { lead: 'リード', toprope: 'トップロープ', autobelay: 'オートビレイ' } as const;
export const ROPE_KINDS = Object.keys(ROPE_LABEL) as (keyof typeof ROPE_LABEL)[];

/** 通い放題ではない回数制のパス（「月7回分」など）は月パスとして扱わない */
const COUNT_LIMITED_PASS = /回分/;

/** 昼割・「12~17時」・「4時間」のような時間限定の料金は 1 日料金として扱わない */
const TIME_LIMITED_PRICE = /昼|\d+\s*時間|\d+\s*h(?![a-z])|\d{1,2}\s*[:：]?\s*\d{0,2}\s*[~～〜∼]\s*\d{0,2}/;

export function median(values: readonly number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

export function findAdult(prices: readonly Price[], plans: readonly Price['plan'][]): Price | undefined {
  for (const plan of plans) {
    const hit = prices.find((p) => p.audience === 'adult' && p.plan === plan);
    if (hit) return hit;
  }
  return undefined;
}

/** 大人の 1 日料金。平日料金があればそれを、時間限定の料金は除いて選ぶ */
const FEMALE_ONLY_PRICE = /女性/;

/**
 * 大人の 1 日料金。時間限定の料金は除き、平日料金を優先する。
 * 性別で料金が分かれるジムは、男性（一般）料金を使う（女性料金は比較の基準にしない）。
 */
export function pickAdultDayPrice(facts: GymFacts): Price | undefined {
  const candidates = facts.prices.filter((p) => !TIME_LIMITED_PRICE.test(p.labelJa));
  return (
    findAdult(candidates.filter((p) => !FEMALE_ONLY_PRICE.test(p.labelJa)), ['weekdayDay', 'day']) ??
    findAdult(candidates, ['weekdayDay', 'day'])
  );
}

/** 「通日(10:00~CLOSE)」のように、時刻が書いてあっても終日使える料金 */
const FULL_DAY_PRICE = /通日/;

/** 大人の土日祝の 1 日料金。曜日で分けていないジムは共通の 1 日料金。選び方は pickAdultDayPrice と同じ */
export function pickAdultWeekendPrice(facts: GymFacts): Price | undefined {
  const candidates = facts.prices.filter((p) => FULL_DAY_PRICE.test(p.labelJa) || !TIME_LIMITED_PRICE.test(p.labelJa));
  return (
    findAdult(candidates.filter((p) => !FEMALE_ONLY_PRICE.test(p.labelJa)), ['weekendDay', 'day']) ??
    findAdult(candidates, ['weekendDay', 'day'])
  );
}

export interface TimedPrice {
  amountYen: number;
  /** 「平日4時間」「平日12〜17時」 */
  condition: string;
}

/** 時間や時間帯で決まる大人の平日料金。1 日料金が無いジムの目安に使う */
export function pickAdultTimedWeekdayPrice(facts: GymFacts): TimedPrice | null {
  const price = findAdult(facts.prices, ['weekdayDay']);
  const range = price?.labelJa.match(/(\d{1,2})\s*[~～〜∼]\s*(\d{1,2})時/);
  const duration = price?.labelJa.match(/\d+\s*時間/);
  if (!price || !(range || duration)) return null;
  return {
    amountYen: price.amountYen,
    condition: range ? `平日${range[1]}〜${range[2]}時` : `平日${duration![0]}`,
  };
}

/** 大人の通い放題の月パス（回数制のパスは除く） */
export function pickUnlimitedMonthPass(facts: GymFacts): Price | undefined {
  return facts.prices.find((p) => p.audience === 'adult' && p.plan === 'month' && !COUNT_LIMITED_PASS.test(p.labelJa));
}

/** 平日の営業日のうち、いちばん早い閉店時刻。平日すべて定休なら null */
export function earliestWeekdayClose(gym: Gym): string | null {
  const closes = WEEKDAYS.flatMap((d) => {
    const hours = gym.regularHours[d];
    return hours ? [hours.close] : [];
  });
  if (closes.length === 0) return null;
  return closes.reduce((min, c) => (c < min ? c : min));
}

/** "26:00" → "翌2:00"。24 時以降の深夜跨ぎ表記を読みやすくする */
export function formatCloseTime(close: string): string {
  const [h, m] = close.split(':');
  const hour = Number(h);
  return hour >= 24 ? `翌${hour - 24}:${m}` : close;
}
