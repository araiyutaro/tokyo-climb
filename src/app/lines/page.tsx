import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Mountain, TrainFront } from 'lucide-react';
import { loadDataset } from '@/lib/data';
import { RAIL_LINES, filterGymsByRailLine } from '@/lib/lines';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';
import { buildLanguageAlternates } from '@/lib/hreflang';

export const metadata: Metadata = {
  title: '路線別 東京ボルダリングジム特集｜山手線・中央線・総武線・東横線・京王線・田園都市線 | Tokyo Climb',
  description:
    '通勤・通学で使う路線から東京・首都圏のボルダリングジムを検索！JR山手線・中央線・総武線・東急東横線・京王線・東急田園都市線の6大路線ごとに駅近ジムを比較できます。',
  alternates: { canonical: '/lines', languages: buildLanguageAlternates('/lines', '/en/lines') },
};

export default function RailLinesIndexPage() {
  const { gyms } = loadDataset();
  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'ホーム', path: '/' },
    { name: '路線別ジム特集', path: '/lines' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
            <ArrowLeft className="h-4 w-4" />
            全{gyms.length}ジム一覧へ
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-extrabold">
            <Mountain className="h-4 w-4 text-teal-600" />
            Tokyo Climb
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-6 sm:px-6">
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-zinc-900 to-amber-950 p-6 text-white shadow-md sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-amber-200">
            <TrainFront className="h-3.5 w-3.5" />
            通勤・通学ルートから探す 6大路線ガイド
          </span>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            路線別 東京ボルダリングジム特集
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            「仕事帰りに乗り換えなしで寄れるジム」「定期券内でハシゴできるジム」をJR山手線・中央線・総武線・東急東横線・京王線・田園都市線の6大路線別にまとめました。
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {RAIL_LINES.map((line) => {
            const matched = filterGymsByRailLine(line, gyms);
            return (
              <Link
                key={line.slug}
                href={`/lines/${line.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                    <span className={`rounded-full px-3 py-0.5 ${line.lineColorClass}`}>
                      {line.badge}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      沿線 {matched.length}店舗
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                    {line.name}のボルダリングジム
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {line.lead}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {line.keyStations.slice(0, 6).map((st) => (
                      <span
                        key={st}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 dark:text-amber-400">
                  {line.shortName}沿線のジム一覧を見る
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </section>

        <AdSlot variant="detail" />
      </main>
    </div>
  );
}
