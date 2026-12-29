'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CalendarDays,
  Clock,
  Compass,
  Globe,
  Map as MapIcon,
  Mountain,
  RefreshCw,
  Star,
} from 'lucide-react';
import { AREA_OPTIONS, type CollectorRunMeta, type Gym, type ScheduleEvent } from '@/lib/schema';
import { evaluateGymDayStatus, getJstDateParts, type GymDayStatus } from '@/lib/schedule';
import { haversineDistanceKm, type Coordinates } from '@/lib/geo';
import { trackEvent } from '@/lib/analytics';
import { getTokyoPoolUrl } from '@/lib/site';
import {
  addClimbVisit,
  CLIMB_LOG_STORAGE_KEY,
  computeClimbStats,
  hasVisitedOnDate,
  removeClimbVisit,
  type ClimbGrade,
  type ClimbVisit,
} from '@/lib/climb-log';
import { RAIL_LINES } from '@/lib/lines';
import { TodayGymList } from './TodayGymList';
import { MonthlyCalendar } from './MonthlyCalendar';
import { BottomTabBar, type AppTab } from './BottomTabBar';
import { GymDetailSheet } from './GymDetailSheet';
import { ThemeToggle } from './ThemeToggle';
import { PullToRefresh } from './PullToRefresh';
import { ClimbLogSummary } from './ClimbLogSummary';

// Lazy-load Leaflet map ONLY when Map tab is selected (0 bytes on initial load!)
const GymMapView = dynamic(() => import('./GymMapView').then((m) => m.GymMapView), {
  ssr: false,
  loading: () => (
    <div className="flex h-[62vh] min-h-[420px] items-center justify-center rounded-2xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      マップを読み込み中...
    </div>
  ),
});

interface TokyoClimbAppProps {
  gyms: Gym[];
  events: ScheduleEvent[];
  eventsUpdatedAt: string;
  syncStatus: CollectorRunMeta[];
  initialNowIso: string;
}

const FAVORITES_KEY = 'tokyo-climb:favorites:v1';

function formatJstClock(date: Date): string {
  const jst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  const hh = String(jst.getUTCHours()).padStart(2, '0');
  const mm = String(jst.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm} JST`;
}

function formatUpdatedAtJst(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const jst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  const m = jst.getUTCMonth() + 1;
  const day = jst.getUTCDate();
  const hh = String(jst.getUTCHours()).padStart(2, '0');
  const mm = String(jst.getUTCMinutes()).padStart(2, '0');
  return `${m}/${day} ${hh}:${mm}`;
}

export function TokyoClimbApp({
  gyms,
  events,
  eventsUpdatedAt,
  syncStatus,
  initialNowIso,
}: TokyoClimbAppProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AppTab>('today');
  const [now, setNow] = useState<Date>(() => new Date(initialNowIso));
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());
  const [visits, setVisits] = useState<ClimbVisit[]>([]);
  const [detailDayStatus, setDetailDayStatus] = useState<GymDayStatus | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);

  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const gymMap = useMemo(() => new Map(gyms.map((g) => [g.id, g])), [gyms]);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (
      tabParam === 'today' ||
      tabParam === 'map' ||
      tabParam === 'favorites' ||
      tabParam === 'calendar'
    ) {
      setActiveTab(tabParam);
    }
  }, []);

  useEffect(() => {
    try {
      const rawFav = window.localStorage.getItem(FAVORITES_KEY);
      if (rawFav) {
        const parsed = JSON.parse(rawFav);
        if (Array.isArray(parsed)) {
          setFavorites(new Set(parsed.filter((v) => typeof v === 'string')));
        }
      }
      const rawVisits = window.localStorage.getItem(CLIMB_LOG_STORAGE_KEY);
      if (rawVisits) {
        const parsed = JSON.parse(rawVisits);
        if (Array.isArray(parsed)) {
          setVisits(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastText(msg);
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(10);
      } catch {
        // Ignore on unsupported devices
      }
    }
  }, []);

  useEffect(() => {
    if (!toastText) return;
    const t = setTimeout(() => setToastText(null), 2200);
    return () => clearTimeout(t);
  }, [toastText]);

  const toggleFavorite = (gymId: string) => {
    const gymName = gymMap.get(gymId)?.shortName ?? gymMap.get(gymId)?.name ?? 'ジム';
    trackEvent(favorites.has(gymId) ? 'favorite_remove' : 'favorite_add', { item_id: gymId });
    setFavorites((prev) => {
      const next = new Set(prev);
      const willAdd = !next.has(gymId);
      if (willAdd) next.add(gymId);
      else next.delete(gymId);
      try {
        window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(next)));
      } catch {
        // Ignore storage errors
      }
      showToast(willAdd ? `★ ${gymName} をお気に入りに追加` : `${gymName} をお気に入りから解除`);
      return next;
    });
  };

  const handleLogVisit = (
    gymId: string,
    dateStr: string,
    note?: string,
    maxGrade?: ClimbGrade,
  ) => {
    const gymName = gymMap.get(gymId)?.shortName ?? gymMap.get(gymId)?.name ?? 'ジム';
    setVisits((prev) => {
      const next = addClimbVisit(prev, gymId, dateStr, note, maxGrade);
      try {
        window.localStorage.setItem(CLIMB_LOG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    showToast(
      maxGrade
        ? `🧗 ${gymName}（最高${maxGrade}）の登攀ログを記録しました！`
        : `🧗 ${gymName} の登攀ログを記録しました！`,
    );
  };

  const handleDeleteVisit = (visitId: string) => {
    setVisits((prev) => {
      const next = removeClimbVisit(prev, visitId);
      try {
        window.localStorage.setItem(CLIMB_LOG_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    showToast('登攀ログを削除しました');
  };

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestLocation = useCallback((onSuccess?: () => void) => {
    if (!('geolocation' in navigator)) {
      setLocationError('お使いのブラウザは位置情報（GPS）に対応していません。');
      return;
    }
    setLocating(true);
    setLocationError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setLocating(false);
        onSuccess?.();
      },
      (err) => {
        setLocating(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocationError(
            '位置情報の利用が許可されていません。ブラウザの設定から位置情報を許可すると「近い順」が使えます。',
          );
        } else {
          setLocationError('現在地の取得に失敗しました。電波状況を確認してもう一度お試しください。');
        }
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 },
    );
  }, []);

  const jstParts = getJstDateParts(now);

  const handleSelectGymOnDate = useCallback(
    (gymId: string, dateStr: string) => {
      const gym = gymMap.get(gymId);
      if (!gym) return;
      const status = evaluateGymDayStatus(gym, dateStr, events, now);
      setDetailDayStatus(status);
    },
    [gymMap, events, now],
  );

  const handleCloseDetail = useCallback(() => {
    setDetailDayStatus(null);
  }, []);

  const handlePullRefresh = useCallback(async () => {
    setNow(new Date());
    router.refresh();
    await new Promise((resolve) => setTimeout(resolve, 400));
  }, [router]);

  const climbStats = useMemo(
    () => computeClimbStats(visits, jstParts.dateStr),
    [visits, jstParts.dateStr],
  );

  const okCount = syncStatus.filter((s) => s.status === 'ok').length;
  // skipped は手動で登録している店舗なので、自動収集の母数に入れない
  const autoCount = syncStatus.filter((s) => s.status !== 'skipped').length;

  const detailDistanceKm =
    detailDayStatus && userLocation && detailDayStatus.gym.coordinates
      ? haversineDistanceKm(userLocation, detailDayStatus.gym.coordinates)
      : undefined;

  return (
    <div className="climb-canvas min-h-screen pb-8 transition-colors duration-200 md:pb-16">
      {/* Sticky Top Header */}
      <header className="pt-safe sticky top-0 z-30 border-b border-stone-200/80 bg-white/88 backdrop-blur-xl dark:border-zinc-800/90 dark:bg-zinc-950/88">
        <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 md:py-3">
          <div className="flex items-center justify-between gap-2.5">
            {/* Brand */}
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-amber-600 text-white shadow-sm shadow-amber-500/20 dark:from-amber-500 dark:to-orange-600 dark:text-zinc-950 md:h-9 md:w-9">
                <Mountain className="h-4.5 w-4.5 md:h-5 md:w-5" />
              </div>
              <div>
                <h1 className="text-sm font-black tracking-tight text-zinc-900 dark:text-white md:text-lg">
                  Tokyo Climb
                </h1>
                <p className="text-[10px] font-bold tracking-wide text-amber-700 dark:text-amber-400 md:text-[11px]">
                  TOKYO BOULDERING · {gyms.length} GYMS LIVE
                </p>
              </div>
            </div>

            {/* Desktop Tab Switcher */}
            <nav
              aria-label="表示切替"
              className="hidden items-center rounded-xl bg-slate-100 p-1 dark:bg-slate-900 dark:ring-1 dark:ring-slate-800 md:flex"
            >
              <button
                type="button"
                onClick={() => handleSelectTab('today')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-bold transition-all ${
                  activeTab === 'today'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Compass className="h-4 w-4" />
                今日一覧
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('map')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-bold transition-all ${
                  activeTab === 'map'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <MapIcon className="h-4 w-4" />
                マップ
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('favorites')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-bold transition-all ${
                  activeTab === 'favorites'
                    ? 'bg-white text-amber-700 shadow-xs dark:bg-slate-800 dark:text-amber-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Star className={`h-4 w-4 ${activeTab === 'favorites' ? 'fill-amber-400' : ''}`} />
                マイジム
                {favorites.size > 0 && (
                  <span className="rounded-full bg-amber-100 px-1.5 text-[11px] font-extrabold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    {favorites.size}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => handleSelectTab('calendar')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-bold transition-all ${
                  activeTab === 'calendar'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <CalendarDays className="h-4 w-4" />
                カレンダー
              </button>
            </nav>

            {/* Right Utility Controls */}
            <div className="flex items-center gap-1.5 md:gap-2">
              <div className="hidden items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:inline-flex md:px-3 md:py-1.5 md:text-xs">
                <Clock className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                {formatJstClock(now)}
              </div>

              <Link
                href="/en"
                aria-label="English Guide"
                className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-extrabold text-slate-800 transition-colors hover:bg-slate-900 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 md:px-3 md:py-1.5 md:text-xs"
              >
                <Globe className="h-3.5 w-3.5" />
                EN
              </Link>

              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Always-Visible Quick Feature Sub-Nav */}
        <div className="border-t border-stone-200/70 bg-stone-50/70 dark:border-zinc-800/80 dark:bg-zinc-900/60">
          <nav
            aria-label="特集・ボルダリングガイドナビ"
            className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto whitespace-nowrap px-4 py-1.5 text-[11px] font-bold [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6"
          >
            <span className="shrink-0 text-[10px] font-extrabold text-slate-400">特集・ガイド:</span>
            <Link
              href="/hold-changes"
              className="shrink-0 rounded-full bg-white px-3 py-1 text-teal-800 shadow-2xs ring-1 ring-teal-200/80 transition-colors hover:bg-teal-600 hover:text-white dark:bg-zinc-800 dark:text-teal-300 dark:ring-teal-900/70"
            >
              ホールド替え速報
            </Link>
            <Link
              href="/features/near-station"
              className="shrink-0 rounded-full bg-white px-3 py-1 text-emerald-800 shadow-2xs ring-1 ring-emerald-200/80 transition-colors hover:bg-emerald-600 hover:text-white dark:bg-zinc-800 dark:text-emerald-300 dark:ring-emerald-900/70"
            >
              駅徒歩3分以内
            </Link>
            <Link
              href="/late-night"
              className="shrink-0 rounded-full bg-white px-3 py-1 text-indigo-800 shadow-2xs ring-1 ring-indigo-200/80 transition-colors hover:bg-indigo-600 hover:text-white dark:bg-zinc-800 dark:text-indigo-300 dark:ring-indigo-900/70"
            >
              深夜・24時間営業
            </Link>
            <Link
              href="/prices"
              className="shrink-0 rounded-full bg-white px-3 py-1 text-rose-800 shadow-2xs ring-1 ring-rose-200/80 transition-colors hover:bg-rose-600 hover:text-white dark:bg-zinc-800 dark:text-rose-300 dark:ring-rose-900/70"
            >
              料金比較
            </Link>
            <Link
              href="/lines"
              className="shrink-0 rounded-full bg-white px-3 py-1 text-orange-800 shadow-2xs ring-1 ring-orange-200/80 transition-colors hover:bg-orange-600 hover:text-white dark:bg-zinc-800 dark:text-orange-300 dark:ring-orange-900/70"
            >
              路線別（山手・中央線）
            </Link>
            <Link
              href="/features"
              className="shrink-0 rounded-full bg-white px-3 py-1 text-amber-900 shadow-2xs ring-1 ring-amber-200/80 transition-colors hover:bg-amber-600 hover:text-white dark:bg-zinc-800 dark:text-amber-300 dark:ring-amber-900/70"
            >
              チェーン別特集（全6選）
            </Link>
            <Link
              href="/tips"
              className="shrink-0 rounded-full bg-teal-600 px-3 py-1 text-white transition-colors hover:bg-teal-700"
            >
              初心者＆上達ガイド
            </Link>
            <Link
              href="/gear"
              className="shrink-0 rounded-full bg-white px-3 py-1 text-slate-700 shadow-2xs ring-1 ring-slate-200/90 transition-colors hover:bg-slate-900 hover:text-white dark:bg-zinc-800 dark:text-slate-200 dark:ring-zinc-700"
            >
              ギア・チョーク
            </Link>
            <a
              href={getTokyoPoolUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('pool_crosslink_click', { source: 'header_subnav' })}
              className="shrink-0 rounded-full bg-sky-50 px-3 py-1 text-sky-800 ring-1 ring-sky-200 transition-colors hover:bg-sky-600 hover:text-white dark:bg-sky-950/70 dark:text-sky-300 dark:ring-sky-900"
            >
              東京プールナビ ↗
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content wrapped with native Pull-to-Refresh */}
      <PullToRefresh onRefresh={handlePullRefresh}>
        <main className="mx-auto max-w-7xl space-y-4 px-3.5 pt-4 sm:px-6 md:pt-5">
          {/* Athletic Chalk & Boulder Hero Strip */}
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-zinc-900 via-stone-900 to-zinc-800 px-4 py-3.5 text-white shadow-md shadow-zinc-900/15 ring-1 ring-white/10 dark:from-zinc-900 dark:via-zinc-900 dark:to-amber-950/60 sm:px-5 sm:py-4">
            <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-amber-500/20 blur-2xl" />
            <div className="relative flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-amber-400">
                  Real-time Climbing Radar
                </p>
                <p className="mt-0.5 text-sm font-black tracking-tight sm:text-base">
                  東京・近郊{gyms.length}ジムの営業状況とホールド替え
                </p>
              </div>
              <div className="num-tabular flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-1.5 backdrop-blur-xs">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  JST {formatJstClock(now)}
                </span>
                <span className="rounded-xl bg-amber-500/20 px-3 py-1.5 text-amber-200 ring-1 ring-amber-400/30">
                  自動収集 {okCount}/{autoCount}
                </span>
              </div>
            </div>
          </section>

          {activeTab === 'calendar' ? (
            <MonthlyCalendar
              gyms={gyms}
              events={events}
              todayStr={jstParts.dateStr}
              favorites={favorites}
              onSelectGym={handleSelectGymOnDate}
            />
          ) : activeTab === 'map' ? (
            <GymMapView
              gyms={gyms}
              events={events}
              now={now}
              todayStr={jstParts.dateStr}
              favorites={favorites}
              userLocation={userLocation}
              locating={locating}
              onRequestLocation={handleRequestLocation}
              onOpenGymDetail={(ds) => setDetailDayStatus(ds)}
            />
          ) : (
            <div className="space-y-4">
              {activeTab === 'favorites' && (
                <ClimbLogSummary
                  visits={visits}
                  stats={climbStats}
                  gyms={gyms}
                  onDeleteVisit={handleDeleteVisit}
                  onSelectGym={(gymId) => handleSelectGymOnDate(gymId, jstParts.dateStr)}
                />
              )}
              <TodayGymList
                gyms={gyms}
                events={events}
                now={now}
                todayStr={jstParts.dateStr}
                favorites={favorites}
                visitStatsByGym={climbStats.byGym}
                favoritesOnlyTab={activeTab === 'favorites'}
                userLocation={userLocation}
                locating={locating}
                locationError={locationError}
                onRequestLocation={handleRequestLocation}
                onToggleFavorite={toggleFavorite}
                onOpenGymDetail={(ds) => setDetailDayStatus(ds)}
                onSwitchToAllTab={() => handleSelectTab('today')}
              />
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="mx-auto mt-10 max-w-7xl space-y-5 border-t border-slate-200 px-4 pt-6 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400 sm:px-6">
          {/* Discovery & SEO Directory Links */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-slate-700 dark:text-slate-300">特集ガイド:</span>
              <Link
                href="/features"
                className="rounded-lg bg-teal-600 px-2.5 py-1 font-bold text-white hover:bg-teal-700"
              >
                チェーン・条件別ジム特集（全6選）
              </Link>
              <Link
                href="/tips"
                className="rounded-lg bg-emerald-600 px-2.5 py-1 font-bold text-white hover:bg-emerald-700"
              >
                ボルダリング初心者ガイド
              </Link>
              <Link
                href="/hold-changes"
                className="rounded-lg bg-teal-50 px-2.5 py-1 font-bold text-teal-800 hover:bg-teal-100 dark:bg-teal-950/60 dark:text-teal-300"
              >
                ホールド替え速報・予定
              </Link>
              <Link
                href="/late-night"
                className="rounded-lg bg-indigo-50 px-2.5 py-1 font-bold text-indigo-800 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
              >
                深夜・24時間営業ジム
              </Link>
              <Link
                href="/year-end"
                className="rounded-lg bg-amber-50 px-2.5 py-1 font-bold text-amber-800 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300"
              >
                年末年始の営業
              </Link>
              <Link
                href="/prices"
                className="rounded-lg bg-rose-50 px-2.5 py-1 font-bold text-rose-800 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
              >
                料金比較（1日料金・月パス）
              </Link>
              <Link
                href="/gear"
                className="rounded-lg bg-amber-50 px-2.5 py-1 font-bold text-amber-900 hover:bg-amber-100 dark:bg-amber-950/60 dark:text-amber-300"
              >
                ギア・消耗品ガイド
              </Link>
              <a
                href={getTokyoPoolUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('pool_crosslink_click', { source: 'footer' })}
                className="rounded-lg bg-sky-50 px-2.5 py-1 font-bold text-sky-800 hover:bg-sky-100 dark:bg-sky-950/60 dark:text-sky-300"
              >
                姉妹サイト: 東京プールナビ（公営プール検索）↗
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-slate-700 dark:text-slate-300">路線別:</span>
              <Link
                href="/lines"
                className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900 hover:bg-amber-200 dark:bg-amber-950/70 dark:text-amber-300"
              >
                全6路線まとめ
              </Link>
              {RAIL_LINES.map((line) => (
                <Link
                  key={line.slug}
                  href={`/lines/${line.slug}`}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  {line.shortName}
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-slate-700 dark:text-slate-300">エリア別:</span>
              {AREA_OPTIONS.map((area) => (
                <Link
                  key={area.id}
                  href={`/areas/${area.id}`}
                  className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                >
                  {area.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-slate-200/70 pt-4 dark:border-slate-800/70 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <RefreshCw className="h-3.5 w-3.5" />
                最終データ更新: {formatUpdatedAtJst(eventsUpdatedAt)} JST
              </span>
              {syncStatus.length > 0 && (
                <span>
                  自動収集成功: {okCount} / {autoCount} 店舗
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <p>
                ※ 突発的な臨時休業やSNS限定告知（Instagramストーリー等）は各店舗の公式リンクより最新情報をご確認ください。
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="font-semibold text-slate-700 underline hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                >
                  運営者・編集方針
                </Link>
                <Link
                  href="/privacy"
                  className="font-semibold text-slate-700 underline hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                >
                  プライバシーポリシー
                </Link>
                <Link
                  href="/contact"
                  className="font-semibold text-slate-700 underline hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                >
                  お問い合わせ・情報修正
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </PullToRefresh>

      {/* Native Tactile Toast Feedback */}
      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-1/2 z-[1200] -translate-x-1/2 animate-[sheet-up_0.18s_ease-out] whitespace-nowrap rounded-full bg-slate-900/95 px-4 py-2 text-xs font-bold text-white shadow-lg backdrop-blur-md dark:bg-slate-100/95 dark:text-slate-900 md:bottom-6"
        >
          {toastText}
        </div>
      )}

      {/* Native Mobile Bottom Tab Bar */}
      <BottomTabBar
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        favoritesCount={favorites.size}
      />

      {/* Native Gym Detail Bottom Sheet / Modal */}
      <GymDetailSheet
        dayStatus={detailDayStatus}
        todayStr={jstParts.dateStr}
        distanceKm={detailDistanceKm}
        allEvents={events}
        isFavorite={detailDayStatus ? favorites.has(detailDayStatus.gym.id) : false}
        visitedToday={
          detailDayStatus
            ? hasVisitedOnDate(visits, detailDayStatus.gym.id, jstParts.dateStr)
            : false
        }
        visitSummary={detailDayStatus ? climbStats.byGym[detailDayStatus.gym.id] : undefined}
        onLogVisit={handleLogVisit}
        onToggleFavorite={toggleFavorite}
        onClose={handleCloseDetail}
      />
    </div>
  );
}
