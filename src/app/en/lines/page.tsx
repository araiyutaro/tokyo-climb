import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Globe, Mountain, TrainFront } from 'lucide-react';
import { loadDataset } from '@/lib/data';
import { EN_RAIL_LINES } from '@/lib/en-lines';
import { filterGymsByRailLine, getRailLineBySlug } from '@/lib/lines';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';
import { buildLanguageAlternates } from '@/lib/hreflang';

export const metadata: Metadata = {
  title: 'Tokyo Bouldering Gyms by Train Line (JR Yamanote, Chuo, Sobu, Toyoko, Keio) | Tokyo Climb EN',
  description:
    'Find the best Tokyo bouldering gyms directly along your train line—JR Yamanote Loop, JR Chuo Rapid (B-PUMP Ogikubo), JR Sobu, Tokyu Toyoko (Yokohama), Keio, and Den-en-toshi Lines.',
  alternates: {
    canonical: '/en/lines',
    languages: buildLanguageAlternates('/lines', '/en/lines'),
  },
};

export default function EnLinesIndexPage() {
  const { gyms } = loadDataset();
  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'Tokyo Climb EN', path: '/en' },
    { name: 'Gyms by Train Line', path: '/en/lines' },
  ]);

  return (
    <div className="min-h-screen bg-stone-50 pb-16 dark:bg-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/92 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/en" className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
            <ArrowLeft className="h-4 w-4" />
            Back to EN Guide
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/lines" className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:underline dark:text-slate-400">
              <Globe className="h-3.5 w-3.5" />
              日本語版
            </Link>
            <Link href="/en" className="inline-flex items-center gap-1.5 text-sm font-extrabold">
              <Mountain className="h-4 w-4 text-amber-600" />
              Tokyo Climb EN
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-6 sm:px-6">
        <section className="rounded-3xl bg-gradient-to-br from-zinc-900 via-stone-900 to-amber-950 p-6 text-white shadow-md sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-amber-200">
            <TrainFront className="h-3.5 w-3.5" />
            6 Major Tokyo Rail Corridors
          </span>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            Tokyo Bouldering Gyms by Train Line
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            Navigating Tokyo is easiest by rail line. Pick the train line closest to your hotel or sightseeing route to compare walk times, opening hours, and live hold-change closures.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {EN_RAIL_LINES.map((enLine) => {
            const jpLine = getRailLineBySlug(enLine.slug)!;
            const matchedGyms = filterGymsByRailLine(jpLine, gyms);
            return (
              <Link
                key={enLine.slug}
                href={`/en/lines/${enLine.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full px-3 py-0.5 text-[11px] font-extrabold ${enLine.lineColorClass}`}>
                      {enLine.badge}
                    </span>
                    <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">
                      {matchedGyms.length} gyms
                    </span>
                  </div>
                  <h2 className="mt-2.5 text-lg font-black text-zinc-900 dark:text-white">
                    {enLine.name}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {enLine.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {enLine.keyStations.slice(0, 6).map((st) => (
                      <span
                        key={st}
                        className="rounded-lg bg-stone-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-zinc-800 dark:text-slate-200"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 group-hover:translate-x-0.5 dark:text-amber-400">
                  Explore {enLine.shortName} Gyms
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            );
          })}
        </section>

        <AdSlot variant="detail" />
      </main>
    </div>
  );
}
