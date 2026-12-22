import { AlertTriangle } from 'lucide-react';
import type { ClosingNotice as ClosingNoticeData } from '@/lib/schema';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'] as const;

function formatJaDateWithWeekday(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${y}年${m}月${d}日（${weekday}）`;
}

function formatJaDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}

type Props = {
  gymName: string;
  notice: ClosingNoticeData;
  /** JST の今日（YYYY-MM-DD）。最終営業日を過ぎたかの判定に使う。 */
  todayStr: string;
};

export function ClosingNotice({ gymName, notice, todayStr }: Props) {
  const lastDay = formatJaDateWithWeekday(notice.lastOpenDate);
  const closed = todayStr > notice.lastOpenDate;
  return (
    <section
      data-testid="closing-notice"
      className="mt-4 rounded-2xl border border-rose-200 bg-rose-50/70 p-4 text-sm leading-relaxed text-rose-950 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-100"
    >
      <p className="flex items-start gap-1.5 font-extrabold">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
        {closed
          ? `${gymName}は${lastDay}の営業をもって閉店しました。`
          : `${gymName}は${lastDay}の営業をもって閉店予定です。`}
      </p>
      <p className="mt-1.5 text-xs">
        公式のお知らせ（{formatJaDate(notice.announcedAt)}）の記載：「{notice.quote}」
      </p>
      <p className="mt-1.5 text-xs">
        <a
          href={notice.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold underline underline-offset-2"
        >
          閉店のお知らせ（公式）
        </a>
        {notice.extraLinks?.map((link) => (
          <span key={link.url}>
            {'・'}
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline underline-offset-2"
            >
              {link.label}
            </a>
          </span>
        ))}
        <span className="text-rose-800/80 dark:text-rose-200/80">
          （{formatJaDate(notice.checkedAt)}確認）
        </span>
      </p>
    </section>
  );
}
