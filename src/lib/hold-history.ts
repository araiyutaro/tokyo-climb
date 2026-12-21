import { z } from 'zod';
import type { ScheduleEvent } from './schema';

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/** 3 日以内に続くホールド替えの記録は、同じ回の作業（複数日に分けたセット）として 1 回に数える。 */
const SAME_SESSION_GAP_DAYS = 3;
/** 間隔を出すのに必要な最少の回数。2 回だけの間隔は偶然の差が大きく、誤解を招く。 */
const MIN_SESSIONS_FOR_INTERVAL = 3;

export const HoldHistoryRecordSchema = z
  .object({
    gymId: z.string().min(1),
    startDate: z.string().regex(DATE_REGEX),
    endDate: z.string().regex(DATE_REGEX),
    type: z.enum(['hold_change_full', 'hold_change_partial']),
  })
  .refine((r) => r.endDate >= r.startDate, { message: 'endDate must be on or after startDate' });

export type HoldHistoryRecord = z.infer<typeof HoldHistoryRecordSchema>;

export const HoldHistoryFileSchema = z.object({
  updatedAt: z.string().min(1),
  records: z.array(HoldHistoryRecordSchema),
});

export type HoldHistoryFile = z.infer<typeof HoldHistoryFileSchema>;

export interface HoldSession {
  startDate: string;
  endDate: string;
  type: HoldHistoryRecord['type'];
}

export interface HoldHistorySummary {
  sessions: HoldSession[];
  /** 回と回の開始日の間隔（日）の中央値。記録が少ないときは null。 */
  typicalIntervalDays: number | null;
}

function isHoldChange(type: ScheduleEvent['type']): type is HoldHistoryRecord['type'] {
  return type === 'hold_change_full' || type === 'hold_change_partial';
}

function compareRecords(a: HoldHistoryRecord, b: HoldHistoryRecord): number {
  return a.gymId.localeCompare(b.gymId) || a.startDate.localeCompare(b.startDate);
}

function daysBetween(from: string, to: string): number {
  const [fy, fm, fd] = from.split('-').map(Number);
  const [ty, tm, td] = to.split('-').map(Number);
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000);
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}

/**
 * 既存の履歴に、イベントのうちホールド替えだけを足す。同じジム・同じ開始日の記録は既存を残す。
 * 収集元から消えた過去の記録も消さない。
 * LIMITATION: 自動抽出の誤りも履歴に残る。誤りを見つけたら hold-history.json から手で除く。
 */
export function mergeHoldHistory(
  records: readonly HoldHistoryRecord[],
  events: readonly ScheduleEvent[],
): HoldHistoryRecord[] {
  const byKey = new Map(records.map((r) => [`${r.gymId}|${r.startDate}`, r]));
  for (const e of events) {
    if (!isHoldChange(e.type)) continue;
    const key = `${e.gymId}|${e.startDate}`;
    if (!byKey.has(key)) {
      byKey.set(key, { gymId: e.gymId, startDate: e.startDate, endDate: e.endDate, type: e.type });
    }
  }
  return [...byKey.values()].sort(compareRecords);
}

/** 1 ジムの履歴を「回」にまとめ、記録が十分あれば回の間隔の中央値を出す。 */
export function summarizeHoldHistory(records: readonly HoldHistoryRecord[], gymId: string): HoldHistorySummary {
  const mine = records.filter((r) => r.gymId === gymId).sort(compareRecords);
  const sessions = mine.reduce<HoldSession[]>((acc, r) => {
    const last = acc[acc.length - 1];
    if (last && daysBetween(last.endDate, r.startDate) <= SAME_SESSION_GAP_DAYS) {
      const merged: HoldSession = {
        startDate: last.startDate,
        endDate: r.endDate > last.endDate ? r.endDate : last.endDate,
        type: last.type === 'hold_change_full' || r.type === 'hold_change_full' ? 'hold_change_full' : 'hold_change_partial',
      };
      return [...acc.slice(0, -1), merged];
    }
    return [...acc, { startDate: r.startDate, endDate: r.endDate, type: r.type }];
  }, []);

  if (sessions.length < MIN_SESSIONS_FOR_INTERVAL) return { sessions, typicalIntervalDays: null };
  const intervals = sessions.slice(1).map((s, i) => daysBetween(sessions[i].startDate, s.startDate));
  return { sessions, typicalIntervalDays: median(intervals) };
}

export function formatHoldIntervalLabel(days: number): string {
  return days >= 14 ? `約${Math.round(days / 7)}週間` : `約${days}日`;
}
