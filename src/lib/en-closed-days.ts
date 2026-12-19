import type { Gym } from './schema';
import { EN_DAY_LABELS } from './i18n-en';
import { formatEnClose } from './en-area-facts';

const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;

/**
 * 英語ジムページの定休日の注記。gyms.json の通常営業時間（祝日の行を含む）だけから組み立てる。
 * 営業判定（schedule.ts）は祝日の行を曜日より優先するので、祝日が定休日に重なっても祝日の時間で営業する。
 */
export function buildEnClosedDayNote(gym: Gym): string {
  const closed = DAYS.filter((d) => gym.regularHours[d] === null).map((d) => EN_DAY_LABELS[d]);
  const holiday = gym.regularHours.holiday;
  const holidayText = holiday
    ? `National holidays: ${holiday.open} – ${formatEnClose(holiday.close)}, even when they fall on a closed day.`
    : 'Closed on national holidays.';
  if (closed.length === 0) {
    return `Open every day of the week. ${holidayText} Wall-reset closures are listed below.`;
  }
  return `Regular closed day: ${closed.join(', ')}. ${holidayText}`;
}
