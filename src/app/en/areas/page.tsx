import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Globe, MapPin, Mountain } from 'lucide-react';
import { loadDataset } from '@/lib/data';
import { EN_AREA_GUIDES } from '@/lib/en-areas';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Tokyo Bouldering Gyms by Neighborhood (7 Areas) | Tokyo Climb EN',
  description:
    'Browse 65 Tokyo, Yokohama, Saitama & Chiba bouldering gyms by neighborhood—Shinjuku/Shibuya, Ogikubo/Kichijoji, Akihabara/East Tokyo, Ikebukuro, Minato/Shinagawa, Tama, and Suburbs.',
  alternates: {
    canonical: '/en/areas',
    languages: {
      ja: '/',
      en: '/en/areas',
    },
  },
};

export default function EnAreasIndexPage() {
  const { gyms } = loadDataset();
  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'Tokyo Climb EN', path: '/en' },
    { name: 'Gyms by Neighborhood', path: '/en/areas' },
  ]);

  return (
    <div className="min-h-screen bg-stone-50 pb-16 dark:bg-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/92 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/en"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-amber-700 dark:text-slate-300"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to EN Guide
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-900 hover:text-white dark:border-zinc-700 dark:text-slate-200"
            >
              <Globe className="h-3.5 w-3.5" />
              日本語
            </Link>
            <Link href="/en" className="inline-flex items-center gap-1.5 text-sm font-extrabold">
              <Mountain className="h-4 w-4 text-amber-600" />
              Tokyo Climb EN
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-6 sm:px-6">
        <section className="rounded-3xl bg-gradient-to-br from-zinc-900 via-stone-900 to-amber-950 p-6 text-white shadow-sm sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-200">
            <MapPin className="h-3.5 w-3.5" />
            7 Neighborhood Guides · {gyms.length} Gyms Tracked
          </span>
          <h1 className="mt-3 text-2xl font-black leading-tight sm:text-3xl">
            Tokyo Bouldering Gyms by Neighborhood
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            Pick the district closest to your hotel or itinerary to check live JST opening hours, hold-change reset closures, transit hubs, and local visitor tips across Greater Tokyo.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {EN_AREA_GUIDES.map((area) => {
            const count = gyms.filter((g) => g.area === area.id).length;
            return (
              <Link
                key={area.id}
                href={`/en/areas/${area.id}`}
                className="group flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-extrabold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                      {area.vibeBadge}
                    </span>
                    <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-zinc-800 dark:text-slate-200">
                      {count} Gyms
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-black text-zinc-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                    {area.nameEn}
                  </h2>
                  <p className="mt-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                    Key Stations: {area.stationHubs}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {area.lead}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 dark:text-amber-400">
                  Explore {area.shortNameEn} Gyms
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </section>

        <AdSlot variant="detail" />

        <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-stone-200/90 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
          <div>
            <h2 className="text-sm font-black text-zinc-900 dark:text-white">
              Prefer browsing by train line or visitor topic?
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              Explore our 6 Tokyo Rail-Line Gym Maps or 12 In-Depth Visitor Guides (Kyu/Dan chart, 3-day itinerary, Top 10 gym comparison, Mitake outdoor).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/en/lines"
              className="rounded-xl bg-amber-500 px-3.5 py-2 text-xs font-extrabold text-zinc-950 hover:bg-amber-400"
            >
              6 Rail-Line Gym Maps →
            </Link>
            <Link
              href="/en/guides"
              className="rounded-xl bg-stone-100 px-3.5 py-2 text-xs font-extrabold text-slate-800 hover:bg-stone-200 dark:bg-zinc-800 dark:text-slate-100"
            >
              12 Visitor Guides →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
