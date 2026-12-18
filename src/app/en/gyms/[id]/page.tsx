import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Mountain,
  Navigation,
} from 'lucide-react';
import { loadDataset } from '@/lib/data';
import type { DayKey } from '@/lib/schema';
import {
  evaluateGymDayStatus,
  getDayKeyForDateStr,
  getJstDateParts,
  getUpcomingEventsForGym,
} from '@/lib/schedule';
import { findNearbyGyms, getSiteUrl } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import {
  EN_AREA_LABELS,
  EN_DAY_LABELS,
  buildEnGymJsonLd,
  getEnGymProfile,
  getEnStatusMeta,
} from '@/lib/i18n-en';
import { formatTimeRange } from '@/lib/ui-helpers';
import { AdSlot } from '@/components/AdSlot';
import { getGymFacts } from '@/lib/gym-facts';
import { GymFactsSection } from '@/components/GymFactsSection';

export const revalidate = 86400;

const WEEK_ORDER: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', 'holiday'];

export function generateStaticParams() {
  const { gyms } = loadDataset();
  return gyms.map((gym) => ({ id: gym.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const { gyms } = loadDataset();
  const gym = gyms.find((g) => g.id === id);
  if (!gym) return { title: 'Gym Not Found | Tokyo Climb' };

  const profile = getEnGymProfile(gym);
  const title = `${profile.enName} — Hours, Access & Reset Schedule | Tokyo Climb`;
  const description = `${profile.enName} (${profile.enStation}, ${EN_AREA_LABELS[gym.area]}). ${profile.enHighlight} Check live JST opening hours and upcoming hold-change closures.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/en/gyms/${gym.id}`,
      languages: {
        ja: `/gyms/${gym.id}`,
        en: `/en/gyms/${gym.id}`,
        'x-default': `/gyms/${gym.id}`,
      },
    },
    openGraph: {
      title,
      description,
      type: 'article',
      locale: 'en_US',
    },
  };
}

export default async function EnglishGymDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const dataset = loadDataset();
  const gym = dataset.gyms.find((g) => g.id === id);
  if (!gym) notFound();

  const profile = getEnGymProfile(gym);
  const gymFacts = getGymFacts(gym.id);
  const now = new Date();
  const jst = getJstDateParts(now);
  const dayStatus = evaluateGymDayStatus(gym, jst.dateStr, dataset.events, now);
  const statusMeta = getEnStatusMeta(dayStatus.status);
  const activeDayKey: DayKey = dayStatus.isHoliday
    ? 'holiday'
    : getDayKeyForDateStr(dayStatus.dateStr);
  const upcoming = getUpcomingEventsForGym(gym.id, jst.dateStr, dataset.events, 60);
  const nearbyGyms = findNearbyGyms(gym, dataset.gyms, 4);

  const closedEnDays = (['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const)
    .filter((d) => gym.regularHours[d] === null)
    .map((d) => EN_DAY_LABELS[d]);

  const siteUrl = getSiteUrl();
  const structuredData = buildEnGymJsonLd(gym, siteUrl);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteUrl, [
    { name: 'Tokyo Bouldering Guide (EN)', path: '/en' },
    { name: profile.enName, path: `/en/gyms/${gym.id}` },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/en"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All {dataset.gyms.length} Tokyo Gyms
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href={`/gyms/${gym.id}`}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Globe className="h-3.5 w-3.5" />
              日本語
            </Link>
            <Link
              href="/en"
              className="hidden items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-white sm:inline-flex"
            >
              <Mountain className="h-4 w-4 text-amber-600" />
              Tokyo Climb
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-5 px-4 pt-6 sm:px-6">
        <article className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${statusMeta.badgeClass}`}>
              <span className={`h-2 w-2 rounded-full ${statusMeta.dotClass}`} />
              {statusMeta.label}
            </span>
            <Link
              href={`/en/areas/${gym.area}`}
              className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            >
              {EN_AREA_LABELS[gym.area]}
            </Link>
            {profile.touristPick && (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                ★ Top Visitor Pick
              </span>
            )}
          </div>

          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {profile.enName}
            </h1>
            <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
              Japanese Name: {gym.name} · {profile.enPrefecture}
            </p>
          </div>

          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {profile.enHighlight}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Today&apos;s Hours ({jst.dateStr} JST)
              </span>
              <p className="mt-1 flex items-center gap-1.5 text-lg font-black text-slate-900 dark:text-white">
                <Clock className="h-4.5 w-4.5 text-amber-600" />
                {dayStatus.effectiveHours ? formatTimeRange(dayStatus.effectiveHours) : statusMeta.label}
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                {closedEnDays.length > 0
                  ? `Regular closed day: ${closedEnDays.join(', ')} (often open on national holidays).`
                  : 'Generally open daily (check official feed for occasional reset closures).'}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/70">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Nearest Station & Access
              </span>
              <p className="mt-1 flex items-start gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <span>{profile.enStation}</span>
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Address (for taxi/maps): {gym.address}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {gym.links.googleMaps && (
              <a
                href={gym.links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-blue-700"
              >
                <Navigation className="h-4 w-4" />
                Open in Google Maps
              </a>
            )}
            <a
              href={gym.links.website}
              data-track-event="official_link_click"
              data-track-item-id={gym.id}
              data-track-source="detail_en"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900"
            >
              Official Website <ExternalLink className="h-3.5 w-3.5" />
            </a>
            {gym.links.instagram && (
              <a
                href={gym.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-pink-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-pink-700"
              >
                Instagram <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </article>

        {/* Visitor Practical Checklist */}
        <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 dark:text-white">
            <BookOpen className="h-4.5 w-4.5 text-amber-600" />
            Practical Visitor Guide for {profile.enName}
          </h2>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Planning a drop-in session at {profile.enName} in {EN_AREA_LABELS[gym.area]}? Japanese climbing gyms operate smoothly for solo travelers and visiting climbers once you know a few local norms:
          </p>
          <ul className="space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Registration &amp; Fees:</strong> Expect a one-time registration fee (typically ¥1,000–¥2,200) plus a day pass (¥2,000–¥2,700). Bring a photo ID or passport, and carry some yen cash or an IC card (Suica/PASMO) as backup.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Rental Gear &amp; Socks:</strong> Climbing shoes and chalk are widely available to rent at reception. Thin socks are required when wearing rental shoes.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>
                <strong>Local Etiquette &amp; Grades:</strong> Take off street shoes at the entrance, wear slippers (never climbing shoes) in restrooms, and note that Japanese Kyu/Dan grades (especially 4-Kyu / V2–V3 and up) often feel stiffer than North American or European gym grades.
              </span>
            </li>
          </ul>
          <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
            <Link
              href="/en/guides/complete-guide-bouldering-tokyo"
              className="rounded-xl bg-amber-50 px-3 py-2 text-amber-900 hover:bg-amber-100 dark:bg-amber-950/50 dark:text-amber-200"
            >
              Read: Complete Tokyo Bouldering Guide →
            </Link>
            <Link
              href="/en/guides/tokyo-gym-etiquette-and-rental"
              className="rounded-xl bg-slate-100 px-3 py-2 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
            >
              Read: Etiquette &amp; Rental Gear Guide →
            </Link>
            <Link
              href="/en/guides/japanese-climbing-grades-explained"
              className="rounded-xl bg-slate-100 px-3 py-2 text-slate-800 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
            >
              Read: Kyu-to-V Grade Chart →
            </Link>
          </div>
        </section>

        {gymFacts && (
          <div className="rounded-3xl border border-slate-200/90 bg-white px-5 pb-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <GymFactsSection gymName={profile.enName} facts={gymFacts} locale="en" />
          </div>
        )}

        {/* Upcoming Resets / Closures */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="flex items-center gap-1.5 text-sm font-black text-slate-900 dark:text-white">
            <CalendarClock className="h-4.5 w-4.5 text-amber-600" />
            Upcoming Hold Changes & Closures (Next 60 Days · {upcoming.length})
          </h2>
          {upcoming.length === 0 ? (
            <p className="mt-2 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-400">
              No scheduled full resets or special closures are currently detected in our automated feed. Because some Tokyo gyms announce partial wall closures or private bookings via Instagram Stories, we recommend checking {profile.enName}&apos;s official links above right before heading out.
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {upcoming.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs dark:border-amber-900/70 dark:bg-amber-950/30"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold text-amber-950 dark:text-amber-200">
                    <span className="inline-flex items-center gap-1">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {ev.startDate === ev.endDate ? ev.startDate : `${ev.startDate} – ${ev.endDate}`}
                    </span>
                    <span className="rounded bg-white/80 px-2 py-0.5 text-[10px] text-slate-900 dark:bg-slate-900 dark:text-slate-100">
                      {ev.type === 'hold_change_full'
                        ? 'Full Reset (Closed)'
                        : ev.type === 'hold_change_partial'
                          ? 'Partial Wall Reset'
                          : ev.type === 'closed'
                            ? 'Temporary Closure'
                            : 'Schedule Notice'}
                    </span>
                  </div>
                  <p className="mt-1 font-semibold text-slate-800 dark:text-slate-200">
                    {ev.title}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Weekly Opening Hours */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-black text-slate-900 dark:text-white">
            Regular Weekly Hours (JST)
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
            {WEEK_ORDER.map((dk) => {
              const isToday = dk === activeDayKey;
              return (
                <div
                  key={dk}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 font-bold ${
                    isToday
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                      : 'bg-slate-50 text-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
                  }`}
                >
                  <span>{EN_DAY_LABELS[dk]}</span>
                  <span>{gym.regularHours[dk] ? formatTimeRange(gym.regularHours[dk]) : 'Closed'}</span>
                </div>
              );
            })}
          </div>
        </section>

        <AdSlot variant="detail" />

        {/* Nearby Gyms */}
        {nearbyGyms.length > 0 && (
          <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-sm font-black text-slate-900 dark:text-white">
              Nearby Bouldering Gyms
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Handy backup options near {profile.enName} in case of a reset closure or busy evening session.
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {nearbyGyms.map((near) => {
                const nearProfile = getEnGymProfile(near.gym);
                return (
                  <Link
                    key={near.gym.id}
                    href={`/en/gyms/${near.gym.id}`}
                    className="rounded-2xl border border-slate-200/80 p-3 text-xs hover:border-amber-400 dark:border-slate-800"
                  >
                    <div className="flex items-center justify-between font-extrabold text-slate-900 dark:text-white">
                      <span>{nearProfile.enName}</span>
                      <span className="text-amber-700 dark:text-amber-400">
                        {near.distanceKm.toFixed(1)} km
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      {nearProfile.enStation}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
