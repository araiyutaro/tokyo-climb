import type { GymDayStatus } from './schedule';
import { formatTimeRange } from './ui-helpers';

interface DayHoursOptions {
  locale?: 'ja' | 'en';
  /** 「未確認」のバッジや案内が近くにあり、同じ断りを繰り返さなくてよい場所 */
  badgeShown?: boolean;
}

/**
 * その日の営業時間の文。年末年始の営業が未確認の日は、通常の時間をその日の時間と読めないように書く。
 * 休みの日は null を返すので、呼び出し側で「定休日」などを出す。
 */
export function formatDayHours(
  { status, effectiveHours }: Pick<GymDayStatus, 'status' | 'effectiveHours'>,
  { locale = 'ja', badgeShown = false }: DayHoursOptions = {},
): string | null {
  if (!effectiveHours) return null;
  const range = formatTimeRange(effectiveHours);
  if (status !== 'unconfirmed') return range;
  if (locale === 'en') return `Usually ${range}${badgeShown ? '' : ' (holiday hours unconfirmed)'}`;
  return `通常 ${range}${badgeShown ? '' : '（年末年始は未確認）'}`;
}
