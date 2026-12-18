'use client';

import { trackEvent } from '@/lib/analytics';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Clock,
  ExternalLink,
  Filter,
  Globe,
  Info,
  MapPin,
  Mountain,
  Navigation,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { AREA_OPTIONS, type AreaId, type Gym, type ScheduleEvent } from '@/lib/schema';
import { evaluateGymDayStatus, getJstDateParts } from '@/lib/schedule';
import {
  EN_AREA_LABELS,
  EN_GRADE_CHART,
  EN_GRADE_CHART_NOTE,
  getEnGymProfile,
  getEnStatusMeta,
} from '@/lib/i18n-en';
import { formatTimeRange } from '@/lib/ui-helpers';
import type { EnVisitorGuideItem } from '@/lib/en-visitor-guide';
import { ThemeToggle } from './ThemeToggle';

interface EnTokyoClimbAppProps {
  gyms: Gym[];
  events: ScheduleEvent[];
  initialNowIso: string;
  visitorGuide: readonly EnVisitorGuideItem[];
}

function formatJstClock(date: Date): string {
  const jst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  const hh = String(jst.getUTCHours()).padStart(2, '0');
  const mm = String(jst.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm} JST`;
}

export function EnTokyoClimbApp({ gyms, events, initialNowIso, visitorGuide }: EnTokyoClimbAppProps) {
  const [now, setNow] = useState<Date>(() => new Date(initialNowIso));
  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<AreaId | 'all'>('all');
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [onlyTouristPicks, setOnlyTouristPicks] = useState(false);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(t);
  }, []);

  const jst = getJstDateParts(now);

  const evaluated = useMemo(() => {
    return gyms.map((gym) => ({
      gym,
      profile: getEnGymProfile(gym),
      dayStatus: evaluateGymDayStatus(gym, jst.dateStr, events, now),
    }));
  }, [gyms, events, jst.dateStr, now]);

  const openCount = evaluated.filter(
    (x) => x.dayStatus.status === 'open' || x.dayStatus.status === 'closing_soon',
  ).length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return evaluated
      .filter(({ gym, profile, dayStatus }) => {
        if (selectedArea !== 'all' && gym.area !== selectedArea) return false;
        if (onlyOpen && dayStatus.status !== 'open' && dayStatus.status !== 'closing_soon') {
          return false;
        }
        if (onlyTouristPicks && !profile.touristPick) return false;
        if (q) {
          const hay = `${profile.enName} ${gym.name} ${profile.enStation} ${profile.enHighlight} ${EN_AREA_LABELS[gym.area]}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        const aOpen = a.dayStatus.status === 'open' || a.dayStatus.status === 'closing_soon' ? 0 : 1;
        const bOpen = b.dayStatus.status === 'open' || b.dayStatus.status === 'closing_soon' ? 0 : 1;
        if (aOpen !== bOpen) return aOpen - bOpen;
        const aPick = a.profile.touristPick ? 0 : 1;
        const bPick = b.profile.touristPick ? 0 : 1;
        if (aPick !== bPick) return aPick - bPick;
        return a.profile.enName.localeCompare(b.profile.enName);
      });
  }, [evaluated, selectedArea, onlyOpen, onlyTouristPicks, query]);

  return (
    <div className="climb-canvas min-h-screen pb-16 transition-colors duration-200">
      <header className="pt-safe sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-xl dark:border-zinc-800/90 dark:bg-zinc-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-amber-600 text-white shadow-sm dark:from-amber-500 dark:to-orange-600 dark:text-zinc-950">
              <Mountain className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-black tracking-tight text-zinc-900 dark:text-white">
                Tokyo Climb <span className="text-amber-600 dark:text-amber-400">EN</span>
              </p>
              <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                TOKYO BOULDERING GUIDE · {gyms.length} GYMS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:inline-flex">
              <Clock className="h-3.5 w-3.5" />
              {formatJstClock(now)}
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-extrabold text-slate-800 shadow-2xs transition-colors hover:bg-slate-900 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            >
              <Globe className="h-3.5 w-3.5" />
              日本語
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 pt-5 sm:px-6">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-900 via-stone-900 to-amber-950 p-6 text-white shadow-md sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-amber-500/20 blur-2xl" />
          <div className="relative max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-200 ring-1 ring-emerald-400/30">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {openCount} / {gyms.length} Gyms Open Now ({formatJstClock(now)})
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1 text-amber-200">
                Live Reset & Closure Tracker
              </span>
            </div>
            <h1 className="text-2xl font-black tracking-tight sm:text-4xl">
              Tokyo Bouldering Gym Guide
            </h1>
            <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
              Visiting Japan and want to climb? Browse live JST opening hours, hold-change closure alerts, station access, rental info, and Kyu/Dan-to-V-grade conversions across {gyms.length} top Tokyo, Yokohama, Saitama & Chiba climbing gyms.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
              <Link
                href="/en/guides"
                className="rounded-xl bg-amber-500 px-4 py-2 text-zinc-950 hover:bg-amber-400"
              >
                12 In-Depth Visitor Guides →
              </Link>
              <Link
                href="/en/lines"
                className="rounded-xl bg-white/15 px-4 py-2 text-white backdrop-blur-xs hover:bg-white/25"
              >
                6 Rail-Line Gym Maps →
              </Link>
              <Link
                href="/en/areas"
                className="rounded-xl bg-white/15 px-4 py-2 text-white backdrop-blur-xs hover:bg-white/25"
              >
                7 Neighborhood Guides →
              </Link>
              <a
                href="#visitor-guide"
                className="rounded-xl bg-white/15 px-4 py-2 text-white backdrop-blur-xs hover:bg-white/25"
              >
                Etiquette & Rental Quick Tips ↓
              </a>
              <a
                href="#grade-chart"
                className="rounded-xl bg-white/15 px-4 py-2 text-white backdrop-blur-xs hover:bg-white/25"
              >
                Kyu/Dan ↔ V-Grade Chart
              </a>
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-2.5 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by gym or area (e.g. B-PUMP, Shibuya, Shinjuku, Akihabara...)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-9 text-[16px] text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white sm:text-sm"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => setOnlyTouristPicks((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 font-bold ${
                  onlyTouristPicks
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Top Visitor Picks
              </button>
              <button
                type="button"
                onClick={() => setOnlyOpen((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 font-bold ${
                  onlyOpen
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                Open Now ({openCount})
              </button>
            </div>
          </div>

          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-0.5 text-xs [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <button
              type="button"
              onClick={() => setSelectedArea('all')}
              className={`shrink-0 rounded-full px-3 py-1.5 font-bold ${
                selectedArea === 'all'
                  ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              All Areas ({gyms.length})
            </button>
            {AREA_OPTIONS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setSelectedArea(a.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 font-bold ${
                  selectedArea === a.id
                    ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {EN_AREA_LABELS[a.id]}
              </button>
            ))}
          </div>
        </section>

        {/* Gym Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400">
            <span>Showing {filtered.length} climbing gyms</span>
            <span>Sorted by live status & traveler popularity</span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map(({ gym, profile, dayStatus }) => {
              const statusMeta = getEnStatusMeta(dayStatus.status);
              return (
                <article
                  key={gym.id}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${statusMeta.badgeClass}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotClass}`} />
                        {statusMeta.label}
                      </span>
                      <div className="flex items-center gap-1">
                        {profile.touristPick && (
                          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                            ★ Must-Visit
                          </span>
                        )}
                        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {profile.enPrefecture}
                        </span>
                      </div>
                    </div>

                    <Link href={`/en/gyms/${gym.id}`} className="group block">
                      <h2 className="mt-2 text-base font-extrabold text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                        {profile.enName}
                      </h2>
                    </Link>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {profile.enStation}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {profile.enHighlight}
                    </p>

                    <div className="mt-3 rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 dark:bg-slate-800/70 dark:text-slate-100">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-amber-600" />
                        Today:{' '}
                        {dayStatus.effectiveHours
                          ? formatTimeRange(dayStatus.effectiveHours)
                          : statusMeta.label}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs font-bold dark:border-slate-800">
                    <Link
                      href={`/en/gyms/${gym.id}`}
                      className="text-amber-700 hover:underline dark:text-amber-400"
                    >
                      Hours & Reset Info →
                    </Link>
                    <div className="flex items-center gap-2">
                      {gym.links.googleMaps && (
                        <a
                          href={gym.links.googleMaps}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1 text-[11px] text-blue-700 hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300"
                        >
                          <Navigation className="h-3 w-3" />
                          Maps
                        </a>
                      )}
                      <a
                        href={gym.links.website}
                        onClick={() => trackEvent('official_link_click', { item_id: gym.id, source: 'list_en' })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                      >
                        Site <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Visitor Guide */}
        <section
          id="visitor-guide"
          className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-7"
        >
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-black text-slate-900 dark:text-white">
              First Time Bouldering in Tokyo? Quick Visitor Guide
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {visitorGuide.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed dark:bg-slate-800/60"
              >
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-slate-600 dark:text-slate-300">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Japanese Grade Conversion Table */}
        <section
          id="grade-chart"
          className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-7"
        >
          <h2 className="text-lg font-black text-slate-900 dark:text-white">
            Japanese Bouldering Grades (Kyu / Dan) ↔ V-Grade & Font Scale
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Japanese gyms grade from <strong>8 Kyu (easiest)</strong> down to <strong>1 Kyu</strong>, then move up to <strong>Shodan (初段), Nidan (二段)</strong>.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  <th className="py-2 pr-3 font-extrabold">Japanese Grade</th>
                  <th className="py-2 pr-3 font-extrabold">V-Scale</th>
                  <th className="py-2 pr-3 font-extrabold">Font Scale</th>
                  <th className="py-2 font-extrabold">Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {EN_GRADE_CHART.map((row) => (
                  <tr key={row.jp}>
                    <td className="py-2 pr-3 font-extrabold text-slate-900 dark:text-white">
                      {row.jp}
                    </td>
                    <td className="py-2 pr-3 font-bold text-amber-700 dark:text-amber-400">
                      {row.vGrade}
                    </td>
                    <td className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                      {row.font}
                    </td>
                    <td className="py-2 text-slate-600 dark:text-slate-400">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">{EN_GRADE_CHART_NOTE}</p>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <span>
            Tokyo Climb — Independent live bouldering guide for Tokyo & Greater Japan.
          </span>
          <div className="flex items-center gap-4 font-bold">
            <Link href="/" className="underline">
              Japanese Version (日本語)
            </Link>
            <a href="mailto:info@tokyo-climb.jp" className="underline">
              Contact (info@tokyo-climb.jp)
            </a>
            <Link href="/about" className="underline">
              About
            </Link>
            <Link href="/en/privacy" className="underline">
              Privacy
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
