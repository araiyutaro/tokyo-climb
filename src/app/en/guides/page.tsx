import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, Clock, Globe, Mountain } from 'lucide-react';
import { getAllEnGuides } from '@/lib/en-guides';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Tokyo Bouldering Visitor Guides (Etiquette, Grades, Reviews & Itineraries) | Tokyo Climb EN',
  description:
    'In-depth English guides for climbers visiting Tokyo: B-PUMP Ogikubo vs Akihabara comparison, Japanese Kyu/Dan to V-grade chart, gym etiquette, rental costs, and 1-week itineraries.',
  alternates: {
    canonical: '/en/guides',
    languages: {
      ja: '/tips',
      en: '/en/guides',
      'x-default': '/en/guides',
    },
  },
  openGraph: {
    title: 'Tokyo Bouldering Visitor Guides (English) | Tokyo Climb',
    description: 'Essential guides for international climbers visiting Tokyo bouldering gyms.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function EnglishGuidesIndexPage() {
  const guides = getAllEnGuides();
  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'Tokyo Bouldering Guide (EN)', path: '/en' },
    { name: 'Visitor Guides', path: '/en/guides' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/en"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300"
          >
            <ArrowLeft className="h-4 w-4" />
            All 60 Tokyo Gyms
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/tips"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Globe className="h-3.5 w-3.5" />
              日本語ガイド
            </Link>
            <Link href="/en" className="hidden items-center gap-1.5 text-sm font-extrabold sm:inline-flex">
              <Mountain className="h-4 w-4 text-amber-600" />
              Tokyo Climb EN
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-6 sm:px-6">
        <section className="rounded-3xl bg-gradient-to-br from-zinc-900 via-stone-900 to-amber-950 p-6 text-white shadow-md sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-amber-200">
            <BookOpen className="h-3.5 w-3.5" />
            {guides.length} In-Depth English Climbing Guides
          </span>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            Tokyo Bouldering Visitor Guides
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            From decoding Japanese Kyu/Dan grades and gym etiquette to choosing between B-PUMP Ogikubo and Akihabara, everything you need for an unforgettable climbing trip in Japan.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/en/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                    {guide.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock className="h-3 w-3" />
                    {guide.readingMinutes} min read
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-extrabold leading-snug text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                  {guide.shortTitle}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {guide.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 dark:text-amber-400">
                Read full guide
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </section>

        <AdSlot variant="detail" />
      </main>
    </div>
  );
}
