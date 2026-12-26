import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  Info,
  Mountain,
} from 'lucide-react';
import {
  CLIMB_TIP_CATEGORY_MAP,
  buildClimbTipArticleJsonLd,
  buildClimbTipFaqJsonLd,
  getAllClimbTips,
  getClimbTipBySlug,
  getRelatedClimbTips,
} from '@/lib/tips';
import { getClimbFeatureBySlug } from '@/lib/features';
import { getTipDataSections } from '@/lib/tip-data-sections';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';

export function generateStaticParams() {
  return getAllClimbTips().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tip = getClimbTipBySlug(slug);
  if (!tip) return { title: '記事が見つかりません | Tokyo Climb' };
  return {
    title: `${tip.title} | Tokyo Climb`,
    description: tip.description,
    keywords: tip.keywords,
    alternates: { canonical: `/tips/${tip.slug}` },
  };
}

export default async function ClimbTipDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tip = getClimbTipBySlug(slug);
  if (!tip) notFound();

  const siteUrl = getSiteUrl();
  const relatedTips = getRelatedClimbTips(tip);
  const relatedFeature = getClimbFeatureBySlug(tip.relatedFeatureSlug);
  const sections = [...tip.sections, ...getTipDataSections(tip.slug)];

  const breadcrumb = buildBreadcrumbJsonLd(siteUrl, [
    { name: 'ホーム', path: '/' },
    { name: 'ボルダリングガイド', path: '/tips' },
    { name: tip.shortTitle, path: `/tips/${tip.slug}` },
  ]);
  const articleJsonLd = buildClimbTipArticleJsonLd(tip, siteUrl);
  const faqJsonLd = buildClimbTipFaqJsonLd(tip);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/tips" className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 dark:text-slate-300">
            <ArrowLeft className="h-4 w-4" />
            ガイド一覧へ
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-extrabold">
            <Mountain className="h-4 w-4 text-teal-600" />
            Tokyo Climb
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-6 px-4 pt-6 sm:px-6">
        <article data-track-read="tip" className="space-y-6 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className="rounded-full bg-teal-50 px-3 py-1 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
              {CLIMB_TIP_CATEGORY_MAP[tip.category].label} · {tip.tag}
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              読了目安 {tip.readingMinutes}分
            </span>
            <span className="text-slate-400">更新：{tip.updatedAt}</span>
          </div>

          <h1 className="text-2xl font-black leading-tight text-slate-900 dark:text-white sm:text-3xl">
            {tip.title}
          </h1>

          <div className="rounded-2xl bg-teal-50/70 p-4 dark:bg-teal-950/30">
            <p className="text-xs font-black text-teal-800 dark:text-teal-300">この記事の{tip.summaryPoints.length}ポイント</p>
            <ul className="mt-2 space-y-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 sm:text-sm">
              {tip.summaryPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            {sections.map((sec) => (
              <section key={sec.id} className="space-y-2.5">
                <h2 className="border-l-4 border-teal-600 pl-3 text-lg font-black text-slate-900 dark:text-white">
                  {sec.heading}
                </h2>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {sec.body}
                </p>
                {sec.bullets && (
                  <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {sec.tipBox && (
                  <div className="flex items-start gap-2 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                    <span>{sec.tipBox}</span>
                  </div>
                )}
                {sec.sources && sec.sources.length > 0 && (
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    出典：
                    {sec.sources.map((s, i) => (
                      <span key={s.url}>
                        {i > 0 && '・'}
                        <a
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 hover:text-teal-700 dark:hover:text-teal-300"
                        >
                          {s.label}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </section>
            ))}
          </div>

          {relatedFeature && (
            <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
              <Link
                href={`/features/${relatedFeature.slug}`}
                className="flex items-center justify-between gap-3 rounded-2xl bg-teal-600 p-4 text-white transition-colors hover:bg-teal-700"
              >
                <div>
                  <span className="text-[10px] font-bold text-teal-100">関連特集から探す</span>
                  <p className="mt-0.5 text-sm font-black">{relatedFeature.shortTitle}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0" />
              </Link>
            </div>
          )}
        </article>

        <AdSlot variant="detail" />

        <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-white">
            <HelpCircle className="h-5 w-5 text-teal-600" />
            よくある質問
          </h2>
          <div className="space-y-2.5">
            {tip.faqs.map((f) => (
              <div
                key={f.question}
                className="rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed dark:bg-slate-800/60"
              >
                <h3 className="font-extrabold text-slate-900 dark:text-white">Q. {f.question}</h3>
                <p className="mt-1.5 text-slate-600 dark:text-slate-300">A. {f.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedTips.length > 0 && (
          <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-black text-slate-900 dark:text-white">あわせて読みたいガイド</h2>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {relatedTips.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/tips/${rel.slug}`}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs hover:border-teal-400 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40"
                >
                  <span className="text-[10px] font-bold text-teal-700 dark:text-teal-400">
                    {CLIMB_TIP_CATEGORY_MAP[rel.category].label}
                  </span>
                  <p className="mt-1 font-extrabold text-slate-900 dark:text-white">
                    {rel.shortTitle}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
