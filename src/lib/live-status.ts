import type { ScheduleEvent } from '@/lib/schema';
import { addDaysToDateStr } from '@/lib/schedule';

const HOURS_AFFECTING_TYPES: ReadonlySet<ScheduleEvent['type']> = new Set([
  'hold_change_full',
  'closed',
  'hours_change',
]);

/**
 * LiveGymStatus に渡すイベントを絞る。営業時間の判定（resolveDayHours）に効く種類だけを残し、
 * 深夜跨ぎの判定で前日を見るため、前日以降に終わるものを含める。
 */
export function pickLiveStatusEvents(
  gymId: string,
  events: readonly ScheduleEvent[],
  todayStr: string,
): ScheduleEvent[] {
  const fromDateStr = addDaysToDateStr(todayStr, -1);
  return events.filter(
    (ev) => ev.gymId === gymId && HOURS_AFFECTING_TYPES.has(ev.type) && ev.endDate >= fromDateStr,
  );
}
