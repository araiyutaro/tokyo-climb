import type { ScheduleEvent } from '@/lib/schema';

interface Period {
  start: string;
  end: string;
}

const WHOLE: Period = { start: '2026-12-28', end: '2027-01-04' };
const JANUARY: Period = { start: '2027-01-01', end: '2027-01-04' };
const DECEMBER: Period = { start: '2026-12-28', end: '2026-12-31' };

/**
 * 公式サイトで年末年始の営業を確認できていない期間（ジム別）。通常の営業時間を営業予定と見せないために使う。
 * 期間の途中の告知（休業・営業時間変更）を登録した日は、登録内容を優先する。
 * 告知で期間の全体が分かったジムは、ここから外す。
 */
export const UNCONFIRMED_PERIODS: Readonly<Record<string, Period>> = {
  'rocky-shinjuku': JANUARY,
  'rocky-ryogoku': JANUARY,
  'rocky-funabashi': JANUARY,
  'energy-urawa': DECEMBER,
  'dbouldering-hachioji': WHOLE,
  'quail-nerima': WHOLE,
  'nextgen-niiza': WHOLE,
  'fish-and-bird-toyocho': WHOLE,
  'rhino-and-bird-nishinippori': WHOLE,
  'underground-jujo': WHOLE,
  'beta-akebonobashi': WHOLE,
  'jam-session-mitaka': WHOLE,
  'dogwood-takatsu': WHOLE,
  'stonemagic-sagamihara': WHOLE,
  'maboo-musashimurayama': WHOLE,
  'dbouldering-nishihachioji': WHOLE,
  'zero-saitama': WHOLE,
  'bum-yokohama': WHOLE,
  'dbouldering-kasukabe': WHOLE,
  'dbouldering-kawasaki': WHOLE,
  'dbouldering-shinkoiwa': WHOLE,
  'dbouldering-yachiyo': WHOLE,
};

const NOTICE_TYPES: ReadonlySet<ScheduleEvent['type']> = new Set(['closed', 'hours_change', 'hold_change_full']);

/** その日の年末年始の営業が未確認か。 */
export function isYearEndUnconfirmed(gymId: string, date: string, events: readonly ScheduleEvent[]): boolean {
  const period = UNCONFIRMED_PERIODS[gymId];
  if (!period || date < period.start || date > period.end) return false;
  return !events.some(
    (e) => e.gymId === gymId && NOTICE_TYPES.has(e.type) && e.startDate <= date && date <= e.endDate,
  );
}
