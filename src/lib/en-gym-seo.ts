import { formatYen } from './gym-facts';
import { pickAdultPrices } from './gym-seo';
import { getEnGymProfile } from './i18n-en';
import type { Gym, GymFacts } from './schema';

type Hours = Gym['regularHours'];
type Range = Hours['mon'];

const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
const DAY_EN = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' } as const;

const rangeKey = (r: Range) => (r === null ? 'closed' : `${r.open}–${r.close}`);

/** 連続する曜日を Mon–Fri のようにまとめる */
function dayRuns(days: readonly (typeof DAYS)[number][]): string {
  const runs = DAYS.reduce<(typeof DAYS)[number][][]>((acc, day, i) => {
    if (!days.includes(day)) return acc;
    const last = acc[acc.length - 1];
    return last && last[last.length - 1] === DAYS[i - 1] ? [...acc.slice(0, -1), [...last, day]] : [...acc, [day]];
  }, []);
  return runs
    .map((run) => (run.length === 1 ? DAY_EN[run[0]] : `${DAY_EN[run[0]]}–${DAY_EN[run[run.length - 1]]}`))
    .join(' / ');
}

/** 通常の営業時間を英語の 1 行にする（例: Mon–Fri 10:00–23:00, Sat–Sun & holidays 10:00–21:00）。 */
export function summarizeWeeklyHoursEn(hours: Hours): string {
  const holidayKey = rangeKey(hours.holiday);
  const keys = [...new Set(DAYS.map((d) => rangeKey(hours[d])))];
  if (keys.length === 1 && keys[0] === holidayKey && holidayKey !== 'closed') return `daily ${holidayKey}`;

  // 祝日は、同じ時間の曜日のうち日曜を含む組に付ける。無ければ別の項目にする。
  const holidayWithSunday = rangeKey(hours.sun) === holidayKey;
  const openParts = keys
    .filter((key) => key !== 'closed')
    .map((key) => {
      const label = dayRuns(DAYS.filter((d) => rangeKey(hours[d]) === key));
      return `${label}${holidayWithSunday && key === holidayKey ? ' & holidays' : ''} ${key}`;
    });
  const closedDays = dayRuns(DAYS.filter((d) => hours[d] === null));
  const closed = [closedDays, holidayKey === 'closed' ? 'holidays' : ''].filter(Boolean).join(' & ');
  return [
    ...openParts,
    holidayKey !== 'closed' && !holidayWithSunday ? `holidays ${holidayKey}` : '',
    closed ? `closed ${closed}` : '',
  ]
    .filter(Boolean)
    .join(', ');
}

/** 英語版の検索結果に出る説明文。記録のある料金と通常の営業時間を、実際の値で入れる。 */
export function buildEnGymDescription(gym: Gym, facts: GymFacts | null): string {
  const profile = getEnGymProfile(gym);
  const prices = (facts ? pickAdultPrices(facts) : []).flatMap((p) =>
    p.labelEn ? [`${p.labelEn}: ${formatYen(p.amountYen, 'en')}`] : [],
  );
  return [
    `${profile.enName}, ${profile.enPrefecture} (${profile.enStation}).`,
    prices.length > 0 ? `${prices.join('; ')}.` : '',
    `Regular hours: ${summarizeWeeklyHoursEn(gym.regularHours)}.`,
    profile.enHighlight,
  ]
    .filter(Boolean)
    .join(' ');
}
