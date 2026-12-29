import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CalendarDays, Mountain } from 'lucide-react';
import { loadDataset } from '@/lib/data';
import { getJstDateParts } from '@/lib/schedule';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { getSiteUrl } from '@/lib/site';
import { buildYearEndSchedule, getYearEndDays, type YearEndCellKind } from '@/lib/year-end';
import { formatDateJa } from '@/lib/ui-helpers';
import { AdSlot } from '@/components/AdSlot';

// 「今日」から対象の年末年始を決めるので、日ごとに作り直す。
export const revalidate = 86400;

function seasonLabel(): string {
  const first = getYearEndDays(getJstDateParts(new Date()).dateStr)[0];
  const y = Number(first.slice(0, 4));
  return `${y}〜${y + 1}`;
}

export function generateMetadata(): Metadata {
  return {
    title: `東京・近郊のボルダリングジム 年末年始の営業（${seasonLabel()}） | Tokyo Climb`,
    description:
      '東京・近郊のボルダリングジムの年末年始（12/28〜1/4）の休業日と特別営業時間を、各ジムの公式告知から一覧にしました。日ごとに営業しているジムの数も分かります。',
    alternates: { canonical: '/year-end' },
  };
}

const CELL_CLASS: Record<YearEndCellKind, string> = {
  special: 'font-bold text-amber-800 dark:text-amber-300',
  closed: 'font-bold text-rose-700 dark:text-rose-300',
  regular: 'text-slate-700 dark:text-slate-300',
  regular_closed: 'text-slate-400 dark:text-slate-500',
  unconfirmed: 'text-slate-500 italic dark:text-slate-400',
};

export default function YearEndPage() {
  const dataset = loadDataset();
  const todayStr = getJstDateParts(new Date()).dateStr;
  const schedule = buildYearEndSchedule(dataset.gyms, dataset.events, todayStr);
  const label = seasonLabel();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'ホーム', path: '/' },
    { name: '年末年始の営業', path: '/year-end' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            トップへ戻る
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-white">
            <Mountain className="h-4 w-4" />
            Tokyo Climb
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-6 sm:px-6">
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
            <CalendarDays className="h-3.5 w-3.5" />
            各ジムの公式告知から
          </div>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            ボルダリングジム 年末年始の営業（{label}）
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            掲載{dataset.gyms.length}ジムのうち、年末年始（{formatDateJa(schedule.days[0])}〜{formatDateJa(schedule.days[schedule.days.length - 1])}）の休業や営業時間の変更を公式サイトの告知で確認できた{schedule.rows.length}ジムの営業表です。
            <span className="font-bold text-amber-800 dark:text-amber-300">太字の時間</span>は告知による特別営業時間、
            <span className="font-bold text-rose-700 dark:text-rose-300">休業</span>は告知による休業日です。未確認は、公式の予定表がまだ出ていない日です。それ以外の日は、通常の営業時間（祝日は祝日の営業時間）を載せています。
            告知は変わることがあるので、出かける前に各ジムの公式サイトやSNSで確かめてください。
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">日ごとの営業ジム数（表の{schedule.rows.length}ジムのうち）</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">未確認の日は、営業ジム数に含めていません。</p>
          <ul data-testid="year-end-counts" className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {schedule.days.map((d) => (
              <li key={d} className="rounded-xl border border-slate-200/90 bg-white px-2 py-2 text-center dark:border-slate-800 dark:bg-slate-900">
                <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400">{formatDateJa(d)}</span>
                <span className="block text-base font-extrabold text-slate-900 dark:text-white">{schedule.openCounts[d]}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">ジム別の年末年始の営業表</h2>
          {schedule.rows.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-300">この年末年始の告知は、まだ登録していません。</p>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-200/90 bg-white dark:border-slate-800 dark:bg-slate-900">
              <table data-testid="year-end-table" className="min-w-[860px] text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60">
                  <tr>
                    <th scope="col" className="sticky left-0 bg-slate-50 px-3 py-2 font-bold dark:bg-slate-800">ジム</th>
                    {schedule.days.map((d) => (
                      <th key={d} scope="col" className="px-2 py-2 font-bold whitespace-nowrap">{formatDateJa(d)}</th>
                    ))}
                    <th scope="col" className="px-2 py-2 font-bold">出典</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.rows.map((row) => (
                    <tr key={row.gym.id} className="border-t border-slate-100 dark:border-slate-800">
                      <th scope="row" className="sticky left-0 bg-white px-3 py-2 font-bold dark:bg-slate-900">
                        <Link href={`/gyms/${row.gym.id}`} className="text-slate-900 hover:underline dark:text-white">
                          {row.gym.name}
                        </Link>
                      </th>
                      {row.cells.map((c) => (
                        <td key={c.date} className={`px-2 py-2 whitespace-nowrap ${CELL_CLASS[c.kind]}`}>{c.label}</td>
                      ))}
                      <td className="px-2 py-2 whitespace-nowrap">
                        {row.sourceUrls.map((url, i) => (
                          <a key={url} href={url} target="_blank" rel="noopener noreferrer" className="mr-1 text-sky-700 underline dark:text-sky-300">
                            告知{row.sourceUrls.length > 1 ? i + 1 : ''}
                          </a>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <AdSlot variant="detail" />

        <section className="space-y-2">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">年末年始の告知をまだ確認できていないジム（{schedule.unannounced.length}）</h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            公式サイトで今季の年末年始の告知を確認できていないジムです。通常どおり営業するとは限らないため、各ジムの公式サイトやSNSで確かめてください。告知を確認でき次第、表に加えます。
          </p>
          <ul data-testid="year-end-unannounced" className="flex flex-wrap gap-2">
            {schedule.unannounced.map((g) => (
              <li key={g.id}>
                <Link href={`/gyms/${g.id}`} className="inline-block rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                  {g.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
