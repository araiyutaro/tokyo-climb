import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Mountain, Sparkles } from 'lucide-react';
import { loadDataset } from '@/lib/data';
import { CLIMB_FEATURES, filterGymsByFeature } from '@/lib/features';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'チェーン・条件別 東京ボルダリングジム特集まとめ | Tokyo Climb',
  description:
    '駅チカ（徒歩5分以内）・B-PUMP・NOBOROCK・ロッキー・Base Camp・D.Bouldering・独立系名店まで、全70店舗から目的別・チェーン別に東京のボルダリングジムを比較できます。',
  alternates: { canonical: '/features' },
};

export default function ClimbFeaturesIndexPage() {
  const { gyms } = loadDataset();
  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'ホーム', path: '/' },
    { name: 'チェーン・条件別特集', path: '/features' },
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
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900 p-6 text-white shadow-md sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-teal-200">
            <Sparkles className="h-3.5 w-3.5" />
            東京・首都圏 {gyms.length}ジムをチェーン＆条件別に整理
          </span>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            チェーン・条件別 ボルダリングジム特集
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            駅チカ徒歩5分以内の仕事帰りジムから、B-PUMP・NOBOROCK・ロッキー・独立系名店まで、お目当ての切り口からジムを探せます。
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CLIMB_FEATURES.map((feat) => {
            const matched = filterGymsByFeature(feat, gyms);
            return (
              <Link
                key={feat.slug}
                href={`/features/${feat.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                    <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
                      {feat.badge}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      該当 {matched.length}店舗
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-400">
                    {feat.shortTitle}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {feat.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-teal-700 dark:text-teal-400">
                  対象ジム一覧を見る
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
