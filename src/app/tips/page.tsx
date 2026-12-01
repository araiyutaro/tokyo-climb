import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpenText, Mountain } from 'lucide-react';
import { getAllClimbTips } from '@/lib/tips';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { ClimbTipsExplorer } from '@/components/ClimbTipsExplorer';
import { AdSlot } from '@/components/AdSlot';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'ボルダリング初心者ガイド・Tips集 | Tokyo Climb',
  description:
    'ボルダリング初心者の持ち物・服装・料金相場、グレード目安（8級〜初段）、安全マナー、ホールド替え巡回術、初めてのマイシューズ選び、チョーク・指皮ケアまで全6記事で解説。',
  alternates: { canonical: '/tips' },
};

export default function ClimbTipsIndexPage() {
  const tips = getAllClimbTips();
  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'ホーム', path: '/' },
    { name: 'ボルダリングガイド', path: '/tips' },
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
            ジム一覧へ戻る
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
            <BookOpenText className="h-3.5 w-3.5" />
            初心者〜中級クライマー向け · 全{tips.length}記事
          </span>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            ボルダリング初心者＆ジム活用ガイド（Tips集）
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            初回の服装・持ち物・マナーから、5級攻略のコツ・マイシューズ選び・ホールド替え巡回術まで東京クライマー向けにわかりやすく解説。
          </p>
        </section>

        <ClimbTipsExplorer initialTips={tips} />

        <AdSlot variant="detail" />
      </main>
    </div>
  );
}
