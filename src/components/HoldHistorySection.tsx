import { formatHoldIntervalLabel, summarizeHoldHistory, type HoldHistoryRecord } from '@/lib/hold-history';
import { formatDateRangeJa } from '@/lib/ui-helpers';

interface Props {
  gymId: string;
  records: readonly HoldHistoryRecord[];
  todayStr: string;
}

/** 公式サイトから集めたホールド替えの記録を回ごとに並べ、記録が十分あれば間隔の目安を出す。 */
export function HoldHistorySection({ gymId, records, todayStr }: Props) {
  const { sessions, typicalIntervalDays } = summarizeHoldHistory(records, gymId);
  if (sessions.length === 0) return null;
  const newestFirst = [...sessions].reverse();

  return (
    <div className="mt-3 rounded-2xl bg-white p-4 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200/70 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700/70">
      <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">これまでのホールド替えの記録</h3>
      {typicalIntervalDays !== null && (
        <p className="mt-1.5 font-bold text-teal-800 dark:text-teal-300">
          {sessions.length}回の記録から見た間隔の目安：{formatHoldIntervalLabel(typicalIntervalDays)}ごと
        </p>
      )}
      <ul className="mt-2 space-y-1">
        {newestFirst.map((s) => (
          <li key={s.startDate} className="flex flex-wrap items-center gap-1.5">
            <span>{formatDateRangeJa(s.startDate, s.endDate)}</span>
            {s.type === 'hold_change_partial' && (
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold dark:bg-slate-800">一部</span>
            )}
            {s.startDate > todayStr && (
              <span className="rounded bg-orange-100 px-1.5 py-0.5 text-[10px] font-bold text-orange-800 dark:bg-orange-950 dark:text-orange-300">
                予定
              </span>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
        2026年8月以降に公式サイト・公式の告知から集めた記録です。告知されなかったホールド替えは含みません。
      </p>
    </div>
  );
}
