import type { ClimbFeatureSlug } from './features';
import { loadGymFacts } from './gym-facts';
import { formatCloseTime, pickAdultDayPrice, pickAdultWeekendPrice } from './gym-price-helpers';
import type { Gym } from './schema';

/** 店舗別の比較表を出す特集（同じチェーンの店舗だけを集めたもの） */
export const CHAIN_COMPARE_SLUGS: readonly ClimbFeatureSlug[] = [
  'bpump',
  'noborock',
  'rocky',
  'basecamp-dbouldering',
  'dbouldering',
];

export interface ChainCompareRow {
  gym: Gym;
  hours: { weekday: string; saturday: string; sunday: string };
  weekdayPriceYen: number | null;
  weekendPriceYen: number | null;
  registrationFeeYen: number | null;
  rentalShoesYen: number | null;
}

const WEEKDAYS = [
  ['mon', '月'],
  ['tue', '火'],
  ['wed', '水'],
  ['thu', '木'],
  ['fri', '金'],
] as const;

type DayHours = Gym['regularHours']['mon'];

const formatHours = (hours: DayHours) => (hours ? `${hours.open}〜${formatCloseTime(hours.close)}` : '定休');

/** 平日の営業時間。曜日で違えば「月・火 …／水 …」と分け、定休の曜日は末尾に添える */
function formatWeekdayHours(gym: Gym): string {
  const groups = new Map<string, string[]>();
  for (const [key, label] of WEEKDAYS) {
    const hours = gym.regularHours[key];
    if (hours) groups.set(formatHours(hours), [...(groups.get(formatHours(hours)) ?? []), label]);
  }
  if (groups.size === 0) return '定休';
  const closed = WEEKDAYS.filter(([key]) => !gym.regularHours[key]).map(([, label]) => label);
  const open =
    groups.size === 1
      ? [...groups.keys()][0]
      : [...groups].map(([hours, days]) => `${days.join('・')} ${hours}`).join('／');
  return closed.length > 0 ? `${open}（${closed.join('・')}曜定休）` : open;
}

export function buildChainCompareRows(gyms: readonly Gym[]): ChainCompareRow[] {
  const byId = new Map(loadGymFacts().map((f) => [f.gymId, f]));
  return gyms.map((gym) => {
    const facts = byId.get(gym.id);
    return {
      gym,
      hours: {
        weekday: formatWeekdayHours(gym),
        saturday: formatHours(gym.regularHours.sat),
        sunday: formatHours(gym.regularHours.sun),
      },
      weekdayPriceYen: (facts && pickAdultDayPrice(facts)?.amountYen) ?? null,
      weekendPriceYen: (facts && pickAdultWeekendPrice(facts)?.amountYen) ?? null,
      registrationFeeYen: facts?.registrationFeeYen ?? null,
      rentalShoesYen: facts?.rentalShoesYen ?? null,
    };
  });
}
