import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Backpack, ExternalLink, Lightbulb, Mountain } from 'lucide-react';
import { getActivePromotions, loadPromotions } from '@/lib/promotions';
import { getJstDateParts } from '@/lib/schedule';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';
import { formatYen } from '@/lib/gym-facts';
import { getRentalSummary, type RentalPriceStats } from '@/lib/rental-summary';

const RELATED_TIPS = [
  { slug: 'first-climbing-shoes-guide', label: '初めてのクライミングシューズの選び方' },
  { slug: 'chalk-and-skincare-tips', label: 'チョークの使い方と指皮のケア' },
  { slug: 'tokyo-climbing-gear-shops-guide', label: '東京のクライミングギアショップ' },
] as const;

function describeStats(stats: RentalPriceStats | null): string {
  if (!stats) return '確認中';
  const yen = (n: number) => formatYen(n, 'ja');
  return `${stats.count}店舗で確認：${yen(stats.min)}〜${yen(stats.max)}（中央値 ${yen(stats.median)}）`;
}

export const metadata: Metadata = {
  title: '東京ボルダリング 定番ギア・消耗品ガイド（チョーク・ブラシ・ケア） | Tokyo Climb',
  description:
    'ボルダリングジム通いで使う消耗品とギア（液体チョーク・粉チョーク・ブラシ・テーピング・指皮ケア・シューズ）の選び方と、掲載ジムで確認したレンタルシューズ・チョークの料金をまとめました。',
  alternates: { canonical: '/gear' },
};

export default function GearGuidePage() {
  const jst = getJstDateParts(new Date());
  const allPromotions = loadPromotions();
  const gearItems = getActivePromotions(allPromotions, 'gear', jst.dateStr);
  const rental = getRentalSummary();
  const hasAffiliateLinks = gearItems.some((item) => Boolean(item.affiliateUrl));

  const breadcrumbJsonLd = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'ホーム', path: '/' },
    { name: '定番ギア・消耗品ガイド', path: '/gear' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            トップへ戻る
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-white"
          >
            <Mountain className="h-4 w-4" />
            Tokyo Climb
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 pt-6 sm:px-6">
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
              <Backpack className="h-3.5 w-3.5" />
              クライマー持ち物チェック
            </span>
            {hasAffiliateLinks && (
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                ※本ページはプロモーション（PR）を含みます
              </span>
            )}
          </div>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            都内ボルダリングジム通いの定番ギア・消耗品ガイド
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            ジム通いでよく使う消耗品とギアの役割と選び方をまとめました。シューズやチョークは借りられるジムも多いので、まずは下の「掲載ジムのレンタル料金」で、借りた場合の費用を確かめてから買うかどうかを決めると無駄がありません。
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {gearItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {item.badge}
                  </span>
                  {item.affiliateUrl && (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                      PR
                    </span>
                  )}
                </div>

                <h2 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                  {item.subtitle}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>

                {item.tip && (
                  <div className="mt-3 flex items-start gap-2 rounded-2xl bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
                    <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span>{item.tip}</span>
                  </div>
                )}
              </div>

              {item.affiliateUrl && (
                <div className="mt-4 pt-2">
                  <a
                    href={item.affiliateUrl}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-transform hover:bg-slate-800 active:scale-95 dark:bg-white dark:text-slate-900"
                  >
                    {item.ctaLabel ?? '詳細を見る'}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="text-base font-black text-slate-900 dark:text-white">掲載ジムのレンタル料金</h2>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Tokyo Climb が料金・設備を確認した{rental.factsCount}店舗のうち、公式サイトにレンタル料金が載っているジムの集計です。初回は無料で借りられるジムや、初回パックに含まれるジムもあります。
          </p>
          <dl className="grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/60">
              <dt className="font-bold text-slate-500 dark:text-slate-400">レンタルシューズ（1回）</dt>
              <dd className="mt-1 font-extrabold text-slate-900 dark:text-white">{describeStats(rental.shoes)}</dd>
            </div>
            <div className="rounded-2xl bg-slate-50 p-3 dark:bg-slate-800/60">
              <dt className="font-bold text-slate-500 dark:text-slate-400">レンタルチョーク（1回）</dt>
              <dd className="mt-1 font-extrabold text-slate-900 dark:text-white">{describeStats(rental.chalk)}</dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            各ジムの料金は、それぞれの詳細ページの「料金と設備」で確認できます。
          </p>
        </section>

        <section className="space-y-2 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="text-base font-black text-slate-900 dark:text-white">あわせて読みたい記事</h2>
          <ul className="space-y-1.5 text-xs font-bold">
            {RELATED_TIPS.map((tip) => (
              <li key={tip.slug}>
                <Link href={`/tips/${tip.slug}`} className="text-teal-700 hover:underline dark:text-teal-400">
                  {tip.label} →
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <AdSlot variant="detail" />

        <footer className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-500 dark:text-slate-400">
          <Link href="/" className="font-bold text-slate-700 hover:underline dark:text-slate-300">
            ← 今日の営業ジム一覧を見る
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/hold-changes" className="hover:underline">
              ホールド替え速報
            </Link>
            <Link href="/late-night" className="hover:underline">
              深夜・24hジム
            </Link>
            <Link href="/about" className="hover:underline">
              このサイトについて
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
