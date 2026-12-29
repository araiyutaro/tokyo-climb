import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Globe,
  HelpCircle,
  History,
  MapPin,
  Mountain,
} from 'lucide-react';
import { formatDayHours } from '@/lib/day-hours-text';
import { loadDataset } from '@/lib/data';
import { buildEnAreaFaqs, buildEnAreaHighlights } from '@/lib/en-area-facts';
import { loadGymFacts } from '@/lib/gym-facts';
import { EN_AREA_GUIDES, buildEnAreaFaqJsonLd, getEnAreaById } from '@/lib/en-areas';
import { getEnGymProfile } from '@/lib/i18n-en';
import { evaluateGymDayStatus, getJstDateParts } from '@/lib/schedule';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { getStatusMeta } from '@/lib/ui-helpers';
import { AdSlot } from '@/components/AdSlot';
import { LiveGymStatus } from '@/components/LiveGymStatus';
import { pickLiveStatusEvents } from '@/lib/live-status';
import { buildLanguageAlternates } from '@/lib/hreflang';

export const revalidate = 86400;

export function generateStaticParams() {
  return EN_AREA_GUIDES.map((a) => ({ area: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area } = await params;
  const guide = getEnAreaById(area);
  if (!guide) return { title: 'Area Not Found | Tokyo Climb EN' };
  return {
    title: `${guide.title} | Tokyo Climb EN`,
    description: guide.description,
    alternates: {
      canonical: `/en/areas/${guide.id}`,
      languages: buildLanguageAlternates(`/areas/${guide.id}`, `/en/areas/${guide.id}`),
    },
    openGraph: {
      title: `${guide.title} | Tokyo Climb EN`,
      description: guide.description,
      type: 'website',
      locale: 'en_US',
    },
  };
}

export default async function EnAreaDetailPage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area } = await params;
  const guide = getEnAreaById(area);
  if (!guide) notFound();

  const { gyms, events } = loadDataset();
  const areaGyms = gyms.filter((g) => g.area === guide.id);
  const jst = getJstDateParts(new Date());

  const statuses = areaGyms
    // 並び順と「Open Today」の件数は日付単位の状態で決める。分単位の営業状態は LiveGymStatus が計算する
    .map((gym) => evaluateGymDayStatus(gym, jst.dateStr, events))
    .sort((a, b) => {
      const wA = getStatusMeta(a.status).sortWeight;
      const wB = getStatusMeta(b.status).sortWeight;
      if (wA !== wB) return wA - wB;
      return a.gym.name.localeCompare(b.gym.name, 'en');
    });

  const openCount = statuses.filter(
    (s) => s.status === 'open' || s.status === 'closing_soon' || s.status === 'scheduled_open',
  ).length;

  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'Tokyo Climb EN', path: '/en' },
    { name: 'Gyms by Neighborhood', path: '/en/areas' },
    { name: guide.shortNameEn, path: `/en/areas/${guide.id}` },
  ]);
  const gymFacts = loadGymFacts();
  const highlights = buildEnAreaHighlights(guide.id, gyms, gymFacts);
  const faqs = buildEnAreaFaqs(guide.id, gyms, gymFacts);
  const faqJsonLd = buildEnAreaFaqJsonLd(faqs);
  const otherAreas = EN_AREA_GUIDES.filter((a) => a.id !== guide.id);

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
          <Link
            href="/en/areas"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-amber-700 dark:text-slate-300"
          >
            <ArrowLeft className="h-4 w-4" />
            All 7 Neighborhoods
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href={`/areas/${guide.id}`}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-900 hover:text-white dark:border-zinc-700 dark:text-slate-200"
            >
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
        {/* Hero */}
        <section className="rounded-3xl bg-gradient-to-br from-zinc-900 via-stone-900 to-amber-950 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-amber-500/25 px-3 py-1 text-amber-200">
              {guide.vibeBadge}
            </span>
            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-200">
              Open Today (JST {jst.dateStr}): {openCount} / {areaGyms.length} Gyms
            </span>
          </div>
          <h1 className="mt-3 text-2xl font-black leading-tight sm:text-3xl">{guide.title}</h1>
          <p className="mt-2 text-xs font-bold text-amber-200/90">
            Key Stations: {guide.stationHubs}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-slate-200 sm:text-sm">{guide.lead}</p>
        </section>

        {/* Gym Cards */}
        <section className="space-y-3">
          <h2 className="text-lg font-black text-zinc-900 dark:text-white">
            {guide.nameEn} Climbing Gyms ({statuses.length})
          </h2>
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
            {statuses.map((ds) => {
              const enProfile = getEnGymProfile(ds.gym);
              return (
                <Link
                  key={ds.gym.id}
                  href={`/en/gyms/${ds.gym.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs transition-all hover:border-amber-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        {ds.gym.chain && (
                          <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-zinc-800 dark:text-slate-300">
                            {ds.gym.chain}
                          </span>
                        )}
                        <h3 className="mt-1 text-base font-extrabold text-zinc-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                          {enProfile.enName}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          {ds.gym.name}
                        </p>
                      </div>
                      <LiveGymStatus
                        gym={ds.gym}
                        events={pickLiveStatusEvents(ds.gym.id, events, jst.dateStr)}
                        locale="en"
                        badgeClassName="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold"
                        dotClassName="h-1.5 w-1.5 rounded-full"
                      />
                    </div>

                    <p className="mt-2 flex items-center gap-1 text-xs text-slate-600 dark:text-slate-300">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                      {enProfile.enStation}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs">
                      <span className="inline-flex items-center gap-1 font-bold text-zinc-900 dark:text-white">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {formatDayHours(ds, { locale: 'en' }) ?? 'Closed Today'}
                      </span>
                      {ds.lastHoldChange && (
                        <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-300">
                          <History className="h-3.5 w-3.5" />
                          Reset:{' '}
                          {ds.lastHoldChange.daysAgo === 0
                            ? 'Today'
                            : `${ds.lastHoldChange.daysAgo}d ago`}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-2.5 text-[11px] font-bold text-slate-500 dark:border-zinc-800 dark:text-slate-400">
                    <span>Weekly Hours, Access & Reset Calendar</span>
                    <span className="text-amber-600 dark:text-amber-400">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Visitor Tips */}
        <section className="rounded-3xl border border-stone-200/90 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="flex items-center gap-2 text-base font-black text-zinc-900 dark:text-white">
            <CheckCircle2 className="h-5 w-5 text-amber-600" />
            {guide.nameEn} at a Glance
          </h2>
          <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
            {highlights.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </section>

        <AdSlot variant="detail" />

        {/* FAQ */}
        <section className="rounded-3xl border border-stone-200/90 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="flex items-center gap-2 text-base font-black text-zinc-900 dark:text-white">
            <HelpCircle className="h-5 w-5 text-amber-600" />
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-stone-50 p-4 text-xs leading-relaxed dark:bg-zinc-800/60 sm:text-sm"
              >
                <h3 className="font-extrabold text-zinc-900 dark:text-white">Q. {faq.q}</h3>
                <p className="mt-1.5 text-slate-600 dark:text-slate-300">A. {faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-links */}
        <section className="rounded-3xl border border-stone-200/90 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-sm font-black text-zinc-900 dark:text-white">
            Explore Other Tokyo Climbing Neighborhoods
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {otherAreas.map((other) => (
              <Link
                key={other.id}
                href={`/en/areas/${other.id}`}
                className="rounded-full bg-stone-100 px-3.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-amber-500 hover:text-zinc-950 dark:bg-zinc-800 dark:text-slate-200"
              >
                {other.shortNameEn}
              </Link>
            ))}
            <Link
              href="/en/lines"
              className="rounded-full bg-amber-50 px-3.5 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-500 hover:text-zinc-950 dark:bg-amber-950/60 dark:text-amber-300"
            >
              6 Rail-Line Gym Maps →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
