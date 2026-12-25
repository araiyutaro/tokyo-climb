import type { ReactNode } from 'react';
import { ExternalLink, History } from 'lucide-react';
import { formatDateJa } from '@/lib/ui-helpers';

interface LastHoldChange {
  date: string;
  daysAgo: number;
  title: string;
  sourceUrl?: string;
}

interface Props {
  lastHoldChange?: LastHoldChange;
  /** 公式の告知から読み取れるセットの傾向（gym-profiles.json）。 */
  resetPattern?: string;
  /** これまでの記録の一覧（HoldHistorySection）。記録が無いジムでは渡さない。 */
  children?: ReactNode;
}

const RECENT_DAYS = 7;

function formatDaysAgo(daysAgo: number): string {
  if (daysAgo === 0) return '本日';
  if (daysAgo === 1) return '昨日';
  return `${daysAgo}日前`;
}

function resolveHeading(hasLast: boolean, hasPattern: boolean): string {
  if (hasLast) return '最終ホールド替え情報・セット傾向';
  if (hasPattern) return 'ホールド替えのセット傾向';
  return 'ホールド替えの記録';
}

/**
 * ジム詳細ページのホールド替えの節。
 * 記録が無いジムでは「記録が無い」とは書かず、分かっているセット傾向だけを出す。
 * 出せる内容が一つも無ければ節ごと出さない。
 */
export function HoldChangeSummary({ lastHoldChange, resetPattern, children }: Props) {
  if (!lastHoldChange && !resetPattern && !children) return null;
  const isRecent = lastHoldChange !== undefined && lastHoldChange.daysAgo <= RECENT_DAYS;
  const boxTone = isRecent
    ? 'bg-teal-50 text-teal-950 ring-1 ring-teal-200 dark:bg-teal-950/60 dark:text-teal-100 dark:ring-teal-800'
    : 'bg-slate-50 text-slate-700 ring-1 ring-slate-200/70 dark:bg-slate-800/60 dark:text-slate-300 dark:ring-slate-700/70';

  return (
    <section className="mt-5">
      <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-white">
        <History className="h-4 w-4 text-teal-600 dark:text-teal-400" />
        {resolveHeading(lastHoldChange !== undefined, Boolean(resetPattern))}
      </h2>
      {(lastHoldChange || resetPattern) && (
        <div className={`mt-2 rounded-2xl p-4 text-xs leading-relaxed ${boxTone}`}>
          {lastHoldChange ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-extrabold">
                  {formatDateJa(lastHoldChange.date)}（{formatDaysAgo(lastHoldChange.daysAgo)}）
                </p>
                <p className="mt-1 opacity-90">{lastHoldChange.title}</p>
              </div>
              {lastHoldChange.sourceUrl && (
                <a
                  href={lastHoldChange.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold underline"
                >
                  公式記事を見る <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ) : (
            <p className="text-slate-600 dark:text-slate-300">{resetPattern}</p>
          )}
        </div>
      )}
      {children}
    </section>
  );
}
