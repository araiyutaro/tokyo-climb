import { formatCloseTime } from '@/lib/gym-price-helpers';
import type { Gym, ScheduleEvent } from '@/lib/schema';
import { addDaysToDateStr, resolveDayHours } from '@/lib/schedule';

/** 表に並べる年末年始の日数（12/28〜1/4）。 */
const YEAR_END_DAY_COUNT = 8;
const NOTICE_TYPES: ReadonlySet<ScheduleEvent['type']> = new Set(['closed', 'hours_change', 'hold_change_full']);

/**
 * 公式の予定表がまだ出ていない期間。告知が片方の月しか無いジムで、残りの日を通常営業と見せないために使う。
 * この期間でも、告知（休業・営業時間変更）を登録した日は登録内容を優先する。
 */
const UNCONFIRMED_PERIODS: Readonly<Record<string, { start: string; end: string }>> = {
  'rocky-shinjuku': { start: '2027-01-01', end: '2027-01-04' },
  'rocky-ryogoku': { start: '2027-01-01', end: '2027-01-04' },
  'rocky-funabashi': { start: '2027-01-01', end: '2027-01-04' },
  'energy-urawa': { start: '2026-12-28', end: '2026-12-31' },
};

export type YearEndCellKind = 'special' | 'closed' | 'regular' | 'regular_closed' | 'unconfirmed';

export interface YearEndCell {
  date: string;
  kind: YearEndCellKind;
  label: string;
}

export interface YearEndRow {
  gym: Gym;
  cells: YearEndCell[];
  sourceUrls: string[];
}

export interface YearEndSchedule {
  days: string[];
  rows: YearEndRow[];
  unannounced: Gym[];
  openCounts: Record<string, number>;
}

/** 今日から見た年末年始の8日（7〜12月は今年の年末、1〜6月は前年の年末）。 */
export function getYearEndDays(todayStr: string): string[] {
  const [y, m] = todayStr.split('-').map(Number);
  const start = `${m >= 7 ? y : y - 1}-12-28`;
  return Array.from({ length: YEAR_END_DAY_COUNT }, (_, i) => addDaysToDateStr(start, i));
}

const isOpenKind = (kind: YearEndCellKind | undefined): boolean => kind === 'special' || kind === 'regular';

function isUnconfirmed(gymId: string, date: string, notices: ScheduleEvent[]): boolean {
  const period = UNCONFIRMED_PERIODS[gymId];
  if (!period || date < period.start || date > period.end) return false;
  return !notices.some((e) => e.startDate <= date && date <= e.endDate);
}

function toCell(gym: Gym, date: string, events: ScheduleEvent[], notices: ScheduleEvent[]): YearEndCell {
  if (isUnconfirmed(gym.id, date, notices)) return { date, kind: 'unconfirmed', label: '未確認' };
  const r = resolveDayHours(gym, date, events);
  if (r.effectiveHours) {
    return {
      date,
      kind: r.isSpecialHours ? 'special' : 'regular',
      label: `${r.effectiveHours.open}〜${formatCloseTime(r.effectiveHours.close)}`,
    };
  }
  return r.closedReason === 'regular_closed'
    ? { date, kind: 'regular_closed', label: '定休日' }
    : { date, kind: 'closed', label: '休業' };
}

/** 年末年始の期間に休業・営業時間変更の登録があるジムの営業表。 */
export function buildYearEndSchedule(gyms: Gym[], events: ScheduleEvent[], todayStr: string): YearEndSchedule {
  const days = getYearEndDays(todayStr);
  const first = days[0];
  const last = days[days.length - 1];
  const noticesFor = (gymId: string) =>
    events.filter(
      (e) => e.gymId === gymId && NOTICE_TYPES.has(e.type) && e.startDate <= last && e.endDate >= first,
    );

  const rows = gyms.flatMap((gym): YearEndRow[] => {
    const notices = noticesFor(gym.id);
    if (notices.length === 0) return [];
    return [
      {
        gym,
        cells: days.map((d) => toCell(gym, d, events, notices)),
        sourceUrls: [...new Set(notices.map((e) => e.source.url))],
      },
    ];
  });
  const listed = new Set(rows.map((r) => r.gym.id));
  const openCounts = Object.fromEntries(
    days.map((d) => [d, rows.filter((r) => isOpenKind(r.cells.find((c) => c.date === d)?.kind)).length]),
  );
  return { days, rows, unannounced: gyms.filter((g) => !listed.has(g.id)), openCounts };
}
