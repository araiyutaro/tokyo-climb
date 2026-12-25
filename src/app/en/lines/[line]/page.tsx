import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Globe,
  HelpCircle,
  MapPin,
  Mountain,
  TrainFront,
} from 'lucide-react';
import { loadDataset } from '@/lib/data';
import { buildEnGroupFaqs, buildEnGroupHighlights } from '@/lib/en-area-facts';
import { loadGymFacts } from '@/lib/gym-facts';
import {
  EN_RAIL_LINES,
  buildEnRailLineFaqJsonLd,
  getEnRailLineBySlug,
} from '@/lib/en-lines';
import { filterGymsByRailLine, getRailLineBySlug } from '@/lib/lines';
import { getEnGymProfile } from '@/lib/i18n-en';
import { evaluateGymDayStatus, getJstDateParts } from '@/lib/schedule';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { formatTimeRange } from '@/lib/ui-helpers';
import { AdSlot } from '@/components/AdSlot';
import { LiveGymStatus } from '@/components/LiveGymStatus';
import { pickLiveStatusEvents } from '@/lib/live-status';
import { buildLanguageAlternates } from '@/lib/hreflang';

export const revalidate = 86400;

export function generateStaticParams() {
  return EN_RAIL_LINES.map((l) => ({ line: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ line: string }>;
}): Promise<Metadata> {
  const { line } = await params;
  const enLine = getEnRailLineBySlug(line);
  if (!enLine) return {};
  return {
    title: `${enLine.title} | Tokyo Climb EN`,
    description: enLine.description,
    keywords: enLine.keywords,
    alternates: {
      canonical: `/en/lines/${enLine.slug}`,
      languages: buildLanguageAlternates(`/lines/${enLine.slug}`, `/en/lines/${enLine.slug}`),
    },
  };
}

export default async function EnRailLineDetailPage({
  params,
}: {
  params: Promise<{ line: string }>;
}) {
  const { line } = await params;
  const enLine = getEnRailLineBySlug(line);
  const jpLine = getRailLineBySlug(line);
  if (!enLine || !jpLine) notFound();

  const { gyms, events } = loadDataset();
  const matchedGyms = filterGymsByRailLine(jpLine, gyms);
  const jst = getJstDateParts(new Date());

  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'Tokyo Climb EN', path: '/en' },
    { name: 'Gyms by Train Line', path: '/en/lines' },
    { name: enLine.shortName, path: `/en/lines/${enLine.slug}` },
  ]);
  const gymFacts = loadGymFacts();
  const where = `near ${enLine.shortName} stations`;
  const highlights = buildEnGroupHighlights(where, matchedGyms, gymFacts);
  const faqs = buildEnGroupFaqs(where, matchedGyms, gymFacts);
  const faqJsonLd = buildEnRailLineFaqJsonLd(faqs);

  return (
    <div className="min-h-screen bg-stone-50 pb-16 dark:bg-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-white/92 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/en/lines" className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
            <ArrowLeft className="h-4 w-4" />
            All 6 Rail Lines
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href={`/lines/${enLine.slug}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:underline dark:text-slate-400"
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
        {/* Hero */}
        <section className="rounded-3xl bg-gradient-to-br from-zinc-900 via-stone-900 to-amber-950 p-6 text-white shadow-md sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 ${enLine.lineColorClass}`}>
              <TrainFront className="h-3.5 w-3.5" />
              {enLine.badge}
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-amber-200">
              {matchedGyms.length} Bouldering Gyms
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">{enLine.title}</h1>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm">{enLine.lead}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {enLine.keyStations.map((st) => (
              <span
                key={st}
                className="rounded-lg bg-white/12 px-2.5 py-1 text-[11px] font-bold text-stone-100"
              >
                {st}
              </span>
            ))}
          </div>
        </section>

        {/* Visitor Tips */}
        <section className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
          <h2 className="text-base font-black text-zinc-900 dark:text-white">
            {enLine.shortName} Gyms at a Glance
          </h2>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
            {highlights.map((t) => (
              <li key={t} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Gym Cards */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-zinc-900 dark:text-white">
            Bouldering Gyms Along the {enLine.shortName} ({matchedGyms.length})
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {matchedGyms.map((gym) => {
              const profile = getEnGymProfile(gym);
              // 今日の営業時間だけをサーバーで出す。分単位の営業状態は LiveGymStatus が計算する
              const dayStatus = evaluateGymDayStatus(gym, jst.dateStr, events);
              return (
                <Link
                  key={gym.id}
                  href={`/en/gyms/${gym.id}`}
                  className="flex flex-col justify-between rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                      <LiveGymStatus
                        gym={gym}
                        events={pickLiveStatusEvents(gym.id, events, jst.dateStr)}
                        locale="en"
                        showDot={false}
                        badgeClassName="rounded-full px-2.5 py-0.5"
                      />
                      {profile.touristPick && (
                        <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                          Tourist Pick
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2 text-base font-black text-zinc-900 dark:text-white">
                      {profile.enName}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300">
                      <MapPin className="h-3.5 w-3.5 text-amber-600" />
                      {profile.enStation}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {profile.enHighlight}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5 text-[11px] font-bold text-slate-500 dark:border-zinc-800 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      Today: {dayStatus.effectiveHours ? formatTimeRange(dayStatus.effectiveHours) : 'Closed'}
                    </span>
                    <span className="text-amber-700 dark:text-amber-400">Details →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <AdSlot variant="detail" />

        {/* FAQ */}
        <section className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-black text-zinc-900 dark:text-white">
            <HelpCircle className="h-5 w-5 text-amber-600" />
            {enLine.shortName} Climbing FAQs
          </h2>
          <div className="mt-3 space-y-3">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-stone-50 p-4 dark:bg-zinc-800/50">
                <h3 className="text-sm font-extrabold text-zinc-900 dark:text-white">Q. {faq.q}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                  A. {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Other Rail Lines */}
        <section className="rounded-3xl border border-stone-200/90 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-black text-zinc-900 dark:text-white">
            Explore Other Tokyo Rail Lines
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {EN_RAIL_LINES.filter((l) => l.slug !== enLine.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/en/lines/${other.slug}`}
                className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-bold text-slate-800 hover:border-amber-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-100"
              >
                {other.shortName}
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
