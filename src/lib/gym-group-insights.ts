import { formatYen, loadGymFacts } from './gym-facts';
import {
  ROPE_KINDS,
  ROPE_LABEL,
  earliestWeekdayClose,
  formatCloseTime,
  median,
  pickAdultDayPrice,
  pickUnlimitedMonthPass,
} from './gym-price-helpers';
import type { Gym, GymFacts } from './schema';

/** エリアや路線など、ジムのまとまりを公式で確認したデータから比べた結果 */
export interface GymGroupInsights {
  gymCount: number;
  /** 料金・設備を公式サイトで確認できたジムの数 */
  factsCount: number;
  checkedAt: string | null;
  dayPrice: { min: number; max: number; median: number; count: number; cheapestNames: string[] } | null;
  monthPass: { min: number; max: number; count: number } | null;
  /** 平日の営業日はどの日も 23 時以降まで開いているジム（閉店時刻つき） */
  lateGyms: string[];
  ropeGyms: string[];
  firstTimePackGyms: string[];
  /** 毎週決まった曜日が定休のジム */
  weeklyClosedGyms: string[];
}

const DAY_LABEL = { mon: '月', tue: '火', wed: '水', thu: '木', fri: '金', sat: '土', sun: '日' } as const;
const DAY_KEYS = Object.keys(DAY_LABEL) as (keyof typeof DAY_LABEL)[];
const LATE_CLOSE = '23:00';

const yen = (amount: number) => formatYen(amount, 'ja');

function formatJaDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}

function buildDayPrice(rows: readonly { gym: Gym; facts: GymFacts }[]): GymGroupInsights['dayPrice'] {
  const prices = rows.flatMap(({ gym, facts }) => {
    const price = pickAdultDayPrice(facts);
    return price ? [{ name: gym.name, amount: price.amountYen }] : [];
  });
  if (prices.length === 0) return null;
  const amounts = prices.map((p) => p.amount);
  const min = Math.min(...amounts);
  return {
    min,
    max: Math.max(...amounts),
    median: median(amounts),
    count: prices.length,
    cheapestNames: prices.filter((p) => p.amount === min).map((p) => p.name),
  };
}

function buildMonthPass(rows: readonly { facts: GymFacts }[]): GymGroupInsights['monthPass'] {
  const amounts = rows.flatMap(({ facts }) => {
    const pass = pickUnlimitedMonthPass(facts);
    return pass ? [pass.amountYen] : [];
  });
  if (amounts.length === 0) return null;
  return { min: Math.min(...amounts), max: Math.max(...amounts), count: amounts.length };
}

function buildLateGyms(gyms: readonly Gym[]): string[] {
  return gyms
    .flatMap((gym) => {
      const close = earliestWeekdayClose(gym);
      return close && close >= LATE_CLOSE ? [{ gym, close }] : [];
    })
    .sort((a, b) => b.close.localeCompare(a.close))
    .map(({ gym, close }) => `${gym.name}（${formatCloseTime(close)}まで）`);
}

function buildWeeklyClosed(gyms: readonly Gym[]): string[] {
  return gyms.flatMap((gym) => {
    const closed = DAY_KEYS.filter((d) => gym.regularHours[d] === null);
    return closed.length > 0 ? [`${gym.name}（${closed.map((d) => DAY_LABEL[d]).join('・')}曜定休）`] : [];
  });
}

export function buildGymGroupInsights(gyms: readonly Gym[], list: readonly GymFacts[]): GymGroupInsights {
  const byId = new Map(list.map((f) => [f.gymId, f]));
  const rows = gyms.flatMap((gym) => {
    const facts = byId.get(gym.id);
    return facts ? [{ gym, facts }] : [];
  });
  const dates = rows.map(({ facts }) => facts.checkedAt).sort();

  return {
    gymCount: gyms.length,
    factsCount: rows.length,
    checkedAt: dates.length > 0 ? formatJaDate(dates[dates.length - 1]) : null,
    dayPrice: buildDayPrice(rows),
    monthPass: buildMonthPass(rows),
    lateGyms: buildLateGyms(gyms),
    ropeGyms: rows.flatMap(({ gym, facts }) => {
      const kinds = ROPE_KINDS.filter((k) => facts.disciplines?.includes(k));
      return kinds.length > 0 ? [`${gym.name}（${kinds.map((k) => ROPE_LABEL[k]).join('・')}）`] : [];
    }),
    firstTimePackGyms: rows.flatMap(({ gym, facts }) =>
      facts.firstTimePack ? [`${gym.name}（${facts.firstTimePack.labelJa} ${yen(facts.firstTimePack.amountYen)}）`] : [],
    ),
    weeklyClosedGyms: buildWeeklyClosed(gyms),
  };
}

export function getGymGroupInsights(gyms: readonly Gym[]): GymGroupInsights {
  return buildGymGroupInsights(gyms, loadGymFacts());
}

/** 紹介文の最初の一文（一覧のカードに添える） */
export function summarizeProfileLead(summary: string): string {
  const end = summary.indexOf('。');
  return end >= 0 ? summary.slice(0, end + 1) : summary;
}
