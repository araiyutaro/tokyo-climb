'use client';

import { trackEvent } from '@/lib/analytics';
import { buildNoResultsParams } from '@/lib/filter-tracking';
import { Fragment, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpDown,
  Calendar,
  Filter,
  Loader2,
  LocateFixed,
  Search,
  Star,
  X,
} from 'lucide-react';
import { AREA_OPTIONS, type AreaId, type Gym, type ScheduleEvent } from '@/lib/schema';
import {
  addDaysToDateStr,
  evaluateGymDayStatus,
  getJapaneseHolidayName,
  type GymDayStatus,
} from '@/lib/schedule';
import { haversineDistanceKm, type Coordinates } from '@/lib/geo';
import type { GymVisitSummary } from '@/lib/climb-log';
import { getActivePromotions, loadPromotions } from '@/lib/promotions';
import { formatDateJa, getStatusMeta } from '@/lib/ui-helpers';
import { GymCard } from './GymCard';
import { AdSlot } from './AdSlot';
import { NativePromoCard } from './NativePromoCard';

interface TodayGymListProps {
  gyms: Gym[];
  events: ScheduleEvent[];
  now: Date;
  todayStr: string;
  favorites: Set<string>;
  visitStatsByGym: Record<string, GymVisitSummary>;
  favoritesOnlyTab?: boolean;
  userLocation: Coordinates | null;
  locating: boolean;
  locationError: string | null;
  onRequestLocation: (onSuccess?: () => void) => void;
  onToggleFavorite: (gymId: string) => void;
  onOpenGymDetail: (dayStatus: GymDayStatus) => void;
  onSwitchToAllTab?: () => void;
}

type SortMode = 'status' | 'fresh_set' | 'nearest';

const NO_RESULTS_DELAY_MS = 1500;

export function TodayGymList({
  gyms,
  events,
  now,
  todayStr,
  favorites,
  visitStatsByGym,
  favoritesOnlyTab = false,
  userLocation,
  locating,
  locationError,
  onRequestLocation,
  onToggleFavorite,
  onOpenGymDetail,
  onSwitchToAllTab,
}: TodayGymListProps) {
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [selectedArea, setSelectedArea] = useState<AreaId | 'all'>('all');
  const [selectedChain, setSelectedChain] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyOpenNow, setOnlyOpenNow] = useState(false);
  const [excludeClosed, setExcludeClosed] = useState(false);
  const [onlyFavoritesFilter, setOnlyFavoritesFilter] = useState(false);
  const [sortMode, setSortMode] = useState<SortMode>('status');

  const chainOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const g of gyms) {
      const key = g.chain || '独立系';
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => {
        if (a.name === '独立系') return 1;
        if (b.name === '独立系') return -1;
        if (b.count !== a.count) return b.count - a.count;
        return a.name.localeCompare(b.name, 'ja');
      });
  }, [gyms]);

  const effectiveOnlyFavorites = favoritesOnlyTab || onlyFavoritesFilter;
  const isViewingToday = selectedDate === todayStr;
  const holidayName = getJapaneseHolidayName(selectedDate);

  const evaluatedAll = useMemo(() => {
    return gyms.map((gym) => {
      const dayStatus = evaluateGymDayStatus(gym, selectedDate, events, now);
      const distanceKm =
        userLocation && gym.coordinates
          ? haversineDistanceKm(userLocation, gym.coordinates)
          : undefined;
      return { dayStatus, distanceKm };
    });
  }, [gyms, selectedDate, events, now, userLocation]);

  const summarySource = useMemo(
    () =>
      favoritesOnlyTab
        ? evaluatedAll.filter((item) => favorites.has(item.dayStatus.gym.id))
        : evaluatedAll,
    [evaluatedAll, favoritesOnlyTab, favorites],
  );

  const summary = useMemo(() => {
    let openNow = 0;
    let holdChangeOrAlert = 0;
    let closedAllDay = 0;
    for (const { dayStatus: item } of summarySource) {
      if (
        item.status === 'open' ||
        item.status === 'closing_soon' ||
        item.status === 'scheduled_open'
      ) {
        openNow += 1;
      }
      if (item.status === 'hold_change_closed' || item.status === 'temp_closed') {
        closedAllDay += 1;
        holdChangeOrAlert += 1;
      } else if (item.hasPartialHoldChange || item.isSpecialHours || item.hasEvent) {
        holdChangeOrAlert += 1;
      }
    }
    return { openNow, holdChangeOrAlert, closedAllDay };
  }, [summarySource]);

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return evaluatedAll
      .filter(({ dayStatus: item }) => {
        if (effectiveOnlyFavorites && !favorites.has(item.gym.id)) return false;
        if (!favoritesOnlyTab && selectedArea !== 'all' && item.gym.area !== selectedArea) {
          return false;
        }
        if (
          !favoritesOnlyTab &&
          selectedChain !== 'all' &&
          (item.gym.chain || '独立系') !== selectedChain
        ) {
          return false;
        }
        if (
          onlyOpenNow &&
          isViewingToday &&
          item.status !== 'open' &&
          item.status !== 'closing_soon'
        ) {
          return false;
        }
        if (
          excludeClosed &&
          (item.status === 'hold_change_closed' ||
            item.status === 'temp_closed' ||
            item.status === 'regular_closed')
        ) {
          return false;
        }
        if (q) {
          const hay =
            `${item.gym.name} ${item.gym.chain ?? ''} ${item.gym.nearestStation} ${item.gym.address}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        // Pure distance sort when user explicitly chose "近い順"
        if (sortMode === 'nearest') {
          const dA = a.distanceKm ?? Number.POSITIVE_INFINITY;
          const dB = b.distanceKm ?? Number.POSITIVE_INFINITY;
          if (dA !== dB) return dA - dB;
        }

        const favA = favorites.has(a.dayStatus.gym.id) ? 0 : 1;
        const favB = favorites.has(b.dayStatus.gym.id) ? 0 : 1;
        if (favA !== favB) return favA - favB;

        if (sortMode === 'fresh_set') {
          const daysA = a.dayStatus.lastHoldChange?.daysAgo ?? Number.POSITIVE_INFINITY;
          const daysB = b.dayStatus.lastHoldChange?.daysAgo ?? Number.POSITIVE_INFINITY;
          if (daysA !== daysB) return daysA - daysB;
        }

        const wA = getStatusMeta(a.dayStatus.status).sortWeight;
        const wB = getStatusMeta(b.dayStatus.status).sortWeight;
        if (wA !== wB) return wA - wB;

        return a.dayStatus.gym.name.localeCompare(b.dayStatus.gym.name, 'ja');
      });
  }, [
    evaluatedAll,
    effectiveOnlyFavorites,
    favorites,
    favoritesOnlyTab,
    selectedArea,
    selectedChain,
    onlyOpenNow,
    isViewingToday,
    excludeClosed,
    searchQuery,
    sortMode,
  ]);

  // 絞り込みの結果が 0 件になった条件を記録する（入力途中の連続送信を避けるため少し待つ）
  const resultCount = filteredAndSorted.length;
  useEffect(() => {
    if (resultCount > 0 || favoritesOnlyTab) return;
    const params = buildNoResultsParams({
      query: searchQuery,
      tab: isViewingToday ? 'all' : 'other_day',
      area: selectedArea,
      flags: {
        chain: selectedChain !== 'all',
        open: onlyOpenNow,
        exclude_closed: excludeClosed,
        favorites: onlyFavoritesFilter,
      },
    });
    if (!params) return;
    const timer = window.setTimeout(() => trackEvent('filter_no_results', params), NO_RESULTS_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [
    resultCount,
    favoritesOnlyTab,
    searchQuery,
    isViewingToday,
    selectedArea,
    selectedChain,
    onlyOpenNow,
    excludeClosed,
    onlyFavoritesFilter,
  ]);

  const handleNearestClick = () => {
    if (sortMode === 'nearest') {
      setSortMode('status');
      return;
    }
    if (userLocation) {
      setSortMode('nearest');
    } else {
      onRequestLocation(() => setSortMode('nearest'));
    }
  };

  const tomorrowStr = addDaysToDateStr(todayStr, 1);
  const dayAfterStr = addDaysToDateStr(todayStr, 2);
  const infeedPromo = useMemo(() => {
    const active = getActivePromotions(loadPromotions(), 'infeed', todayStr);
    return active.length > 0 ? active[0] : null;
  }, [todayStr]);

  if (favoritesOnlyTab && favorites.size === 0) {
    return (
      <section className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-xs dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 dark:bg-amber-950/70">
          <Star className="h-7 w-7 fill-amber-400" />
        </div>
        <h2 className="mt-4 text-base font-extrabold text-slate-900 dark:text-white">
          よく行くジムをお気に入り登録しよう
        </h2>
        <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          各ジムカードの右上の ★ をタップすると、このタブに普段通うジムだけを一瞬でまとめて表示できます。
        </p>
        {onSwitchToAllTab && (
          <button
            type="button"
            onClick={onSwitchToAllTab}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white active:scale-95 dark:bg-white dark:text-slate-900"
          >
            全{gyms.length}店舗から選ぶ
          </button>
        )}
      </section>
    );
  }

  return (
    <section className="space-y-4">
      {/* Date Selector + Quick Stats */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedDate(todayStr)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold transition-all active:scale-95 sm:text-sm ${
                selectedDate === todayStr
                  ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              今日 {formatDateJa(todayStr)}
            </button>
            <button
              type="button"
              onClick={() => setSelectedDate(tomorrowStr)}
              className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold transition-all active:scale-95 sm:text-sm ${
                selectedDate === tomorrowStr
                  ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              明日 {formatDateJa(tomorrowStr)}
            </button>
            <button
              type="button"
              onClick={() => setSelectedDate(dayAfterStr)}
              className={`shrink-0 rounded-xl px-3 py-2 text-xs font-bold transition-all active:scale-95 sm:text-sm ${
                selectedDate === dayAfterStr
                  ? 'bg-slate-900 text-white shadow-xs dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              明後日 {formatDateJa(dayAfterStr)}
            </button>
            <label className="relative inline-flex shrink-0 items-center">
              <Calendar className="pointer-events-none absolute left-2.5 h-4 w-4 text-slate-400" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => e.target.value && setSelectedDate(e.target.value)}
                aria-label="日付を選択"
                className="rounded-xl border border-slate-200 bg-slate-50 py-1.5 pl-8 pr-2.5 text-xs font-semibold text-slate-700 focus:border-slate-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 sm:text-sm"
              />
            </label>
            {holidayName && (
              <span className="shrink-0 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:ring-rose-800">
                祝日: {holidayName}
              </span>
            )}
          </div>

          {/* Mini KPI summary */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {isViewingToday ? '現在営業中' : '営業予定'}:{' '}
              <strong className="text-sm">{summary.openNow}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-orange-50 px-2.5 py-1 text-orange-800 dark:bg-orange-950/60 dark:text-orange-300">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              ホールド替え・予定あり:{' '}
              <strong className="text-sm">{summary.holdChangeOrAlert}</strong>
            </span>
            {summary.closedAllDay > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-50 px-2.5 py-1 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                終日休業: <strong className="text-sm">{summary.closedAllDay}</strong>
              </span>
            )}
          </div>
        </div>

        {/* Search + Quick Filter Toggles */}
        <div className="mt-3 flex flex-col gap-2.5 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ジム名・最寄り駅・チェーンで検索（例: 三鷹、NOBOROCK...）"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-9 text-[16px] text-slate-800 placeholder:text-slate-500 focus:border-slate-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-slate-500 dark:focus:bg-slate-800 sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="検索をクリア"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-500 hover:bg-slate-200 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <button
              type="button"
              onClick={handleNearestClick}
              disabled={locating}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all active:scale-95 ${
                sortMode === 'nearest'
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
              title="GPSで現在地を取得し、近いジム順に並べ替え"
            >
              {locating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <LocateFixed className="h-3.5 w-3.5" />
              )}
              {locating ? '測位中...' : '近い順'}
            </button>

            <button
              type="button"
              onClick={() => setSortMode((m) => (m === 'fresh_set' ? 'status' : 'fresh_set'))}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all active:scale-95 ${
                sortMode === 'fresh_set'
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
              title="最後にホールド替えを行った日が新しい順に並べ替え"
            >
              <ArrowUpDown className="h-3.5 w-3.5" />
              セット新しい順
            </button>

            {isViewingToday && (
              <button
                type="button"
                onClick={() => setOnlyOpenNow((v) => !v)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all active:scale-95 ${
                  onlyOpenNow
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Filter className="h-3.5 w-3.5" />
                今開いている
              </button>
            )}

            <button
              type="button"
              onClick={() => setExcludeClosed((v) => !v)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all active:scale-95 ${
                excludeClosed
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              休業を除外
            </button>

            {!favoritesOnlyTab && (
              <button
                type="button"
                onClick={() => setOnlyFavoritesFilter((v) => !v)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all active:scale-95 ${
                  onlyFavoritesFilter
                    ? 'bg-amber-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Star className={`h-3.5 w-3.5 ${onlyFavoritesFilter ? 'fill-white' : ''}`} />
                お気に入り ({favorites.size})
              </button>
            )}
          </div>
        </div>

        {locationError && (
          <p className="mt-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-200 dark:ring-amber-800">
            {locationError}
          </p>
        )}

        {/* Area & Chain Pills */}
        {!favoritesOnlyTab && (
          <div className="mt-2.5 space-y-2">
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setSelectedArea('all')}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                  selectedArea === 'all'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                全エリア ({gyms.length})
              </button>
              {AREA_OPTIONS.map((area) => (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedArea(area.id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                    selectedArea === area.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {area.label}
                </button>
              ))}
            </div>

            <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
              <button
                type="button"
                onClick={() => setSelectedChain('all')}
                className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all active:scale-95 ${
                  selectedChain === 'all'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                全チェーン
              </button>
              {chainOptions.map((chain) => (
                <button
                  key={chain.name}
                  type="button"
                  onClick={() =>
                    setSelectedChain((cur) => (cur === chain.name ? 'all' : chain.name))
                  }
                  className={`shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all active:scale-95 ${
                    selectedChain === chain.name
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {chain.name} ({chain.count})
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
        <span>
          <strong className="text-slate-800 dark:text-slate-100">{filteredAndSorted.length}</strong>{' '}
          / {favoritesOnlyTab ? favorites.size : gyms.length} 店舗を表示
          {sortMode === 'nearest'
            ? '（現在地から近い順）'
            : sortMode === 'fresh_set'
              ? '（セットが新しい順）'
              : !favoritesOnlyTab && favorites.size > 0
                ? '（お気に入り店舗を上部に固定）'
                : ''}
        </span>
        <span className="hidden text-[11px] text-slate-400 dark:text-slate-500 sm:inline">
          カードをタップで週間時間・詳細予定を表示
        </span>
      </div>

      {/* Gym Cards Grid */}
      {filteredAndSorted.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            条件に一致するジムが見つかりませんでした
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            フィルタを解除するか、別のエリア・日付をお試しください。
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {filteredAndSorted.map(({ dayStatus, distanceKm }, idx) => (
            <Fragment key={dayStatus.gym.id}>
              <GymCard
                dayStatus={dayStatus}
                distanceKm={distanceKm}
                visitSummary={visitStatsByGym[dayStatus.gym.id]}
                isFavorite={favorites.has(dayStatus.gym.id)}
                onToggleFavorite={onToggleFavorite}
                onOpenDetail={onOpenGymDetail}
              />
              {!favoritesOnlyTab && idx === 5 && (
                <>
                  <div className="flex flex-col justify-between gap-3 rounded-3xl border border-teal-200/80 bg-gradient-to-r from-teal-50 via-emerald-50/70 to-white p-4 shadow-2xs dark:border-teal-900/60 dark:from-teal-950/40 dark:via-emerald-950/30 dark:to-zinc-900 sm:flex-row sm:items-center md:col-span-2 lg:col-span-3">
                    <div>
                      <span className="text-[10px] font-extrabold text-teal-700 dark:text-teal-300">
                        人気特集＆初心者ガイド
                      </span>
                      <p className="mt-0.5 text-sm font-black text-slate-900 dark:text-white">
                        チェーン別（B-PUMP/NOBOROCK/ロッキー）・駅徒歩3分・初心者向け攻略ガイド
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 text-xs">
                      <Link
                        href="/features"
                        className="rounded-xl bg-teal-600 px-3 py-1.5 font-bold text-white hover:bg-teal-700"
                      >
                        ジム特集（全6選）
                      </Link>
                      <Link
                        href="/tips"
                        className="rounded-xl bg-white px-3 py-1.5 font-bold text-teal-800 ring-1 ring-teal-200 hover:bg-teal-50 dark:bg-zinc-800 dark:text-teal-300 dark:ring-teal-900"
                      >
                        初心者ガイド（6記事）
                      </Link>
                    </div>
                  </div>
                  <NativePromoCard item={infeedPromo} className="md:col-span-2 lg:col-span-3" />
                  <AdSlot variant="infeed" className="md:col-span-2 lg:col-span-3" />
                </>
              )}
            </Fragment>
          ))}
        </div>
      )}
    </section>
  );
}
