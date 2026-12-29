import { summarizeHoldHistory, type HoldHistoryRecord, type HoldSession } from './hold-history';
import type { Gym } from './schema';

const DAY_MS = 86_400_000;

export interface CollectionCounts {
  /** ホールド替え・臨時休業を公式サイトから自動で集めている店舗の数 */
  auto: number;
  /** 公式の告知を見て手動で登録している店舗の数 */
  manual: number;
}

export interface HoldStats {
  sessions: number;
  gyms: number;
  full: number;
  partial: number;
  fullOneDay: number;
  fullTwoDays: number;
  fullLonger: number;
  /** 最も古い記録の開始日 */
  since: string;
}

export function buildCollectionCounts(gyms: readonly Gym[]): CollectionCounts {
  const manual = gyms.filter((g) => (g.collector?.adapter ?? 'manual-only') === 'manual-only').length;
  return { auto: gyms.length - manual, manual };
}

function lengthInDays(s: HoldSession): number {
  return Math.round((Date.parse(s.endDate) - Date.parse(s.startDate)) / DAY_MS) + 1;
}

/** ホールド替えの記録（予定を含む）を、続いた作業を 1 回にまとめて数える。 */
export function buildHoldStats(records: readonly HoldHistoryRecord[]): HoldStats | null {
  if (records.length === 0) return null;
  const gymIds = [...new Set(records.map((r) => r.gymId))];
  const sessions = gymIds.flatMap((id) => summarizeHoldHistory(records, id).sessions);
  const fullDays = sessions.filter((s) => s.type === 'hold_change_full').map(lengthInDays);
  return {
    sessions: sessions.length,
    gyms: gymIds.length,
    full: fullDays.length,
    partial: sessions.length - fullDays.length,
    fullOneDay: fullDays.filter((d) => d === 1).length,
    fullTwoDays: fullDays.filter((d) => d === 2).length,
    fullLonger: fullDays.filter((d) => d >= 3).length,
    since: sessions.map((s) => s.startDate).sort()[0],
  };
}
