'use client';

import { useMemo, useState } from 'react';
import {
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Star,
} from 'lucide-react';
import {
  AREA_OPTIONS,
  type AreaId,
  type Gym,
  type ScheduleEvent,
  type ScheduleEventType,
} from '@/lib/schema';
import { buildMonthCalendar } from '@/lib/calendar';
import { buildGoogleCalendarUrl, downloadIcsFile } from '@/lib/calendar-export';
import {
  formatDateJa,
  formatDateRangeJa,
  getConfidenceLabel,
  getEventTypeMeta,
} from '@/lib/ui-helpers';
import { SpecialHoursLine } from '@/components/SpecialHoursLine';

interface MonthlyCalendarProps {
  gyms: Gym[];
  events: ScheduleEvent[];
  todayStr: string;
  favorites: Set<string>;
  onSelectGym: (gymId: string, dateStr: string) => void;
}

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

const TYPE_FILTER_OPTIONS: { type: ScheduleEventType; label: string }[] = [
  { type: 'hold_change_full', label: '全面ホールド替え休業' },
  { type: 'closed', label: '臨時休業' },
  { type: 'hold_change_partial', label: '一部壁ホールド替え' },
  { type: 'hours_change', label: '時短・特別営業' },
  { type: 'event', label: 'イベント・コンペ' },
];

export function MonthlyCalendar({
  gyms,
  events,
  todayStr,
  favorites,
  onSelectGym,
}: MonthlyCalendarProps) {
  const [todayYear, todayMonth] = todayStr.split('-').map(Number);
  const [year, setYear] = useState(todayYear);
  const [month, setMonth] = useState(todayMonth);
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [selectedArea, setSelectedArea] = useState<AreaId | 'all'>('all');
  const [selectedTypes, setSelectedTypes] = useState<Set<ScheduleEventType>>(new Set());

  const gymMap = useMemo(() => new Map(gyms.map((g) => [g.id, g])), [gyms]);

  const cells = useMemo(() => {
    return buildMonthCalendar(year, month, gyms, events, {
      todayStr,
      gymIds: onlyFavorites ? Array.from(favorites) : undefined,
      areas: selectedArea === 'all' ? undefined : [selectedArea],
      types: selectedTypes.size > 0 ? Array.from(selectedTypes) : undefined,
    });
  }, [year, month, gyms, events, todayStr, onlyFavorites, favorites, selectedArea, selectedTypes]);

  const selectedCell = useMemo(
    () => cells.find((c) => c.dateStr === selectedDate),
    [cells, selectedDate],
  );

  const monthPrefix = `${year}-${String(month).padStart(2, '0')}`;
  const monthStart = `${monthPrefix}-01`;
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const monthEnd = `${monthPrefix}-${String(lastDay).padStart(2, '0')}`;

  const monthEvents = useMemo(() => {
    return events
      .filter((ev) => {
        if (ev.endDate < monthStart || ev.startDate > monthEnd) return false;
        const gym = gymMap.get(ev.gymId);
        if (!gym) return false;
        if (onlyFavorites && !favorites.has(ev.gymId)) return false;
        if (selectedArea !== 'all' && gym.area !== selectedArea) return false;
        if (selectedTypes.size > 0 && !selectedTypes.has(ev.type)) return false;
        return true;
      })
      .sort((a, b) => a.startDate.localeCompare(b.startDate));
  }, [events, monthStart, monthEnd, gymMap, onlyFavorites, favorites, selectedArea, selectedTypes]);

  const goPrevMonth = () => {
    if (month === 1) {
      setYear((y) => y - 1);
      setMonth(12);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (month === 12) {
      setYear((y) => y + 1);
      setMonth(1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  const goToday = () => {
    setYear(todayYear);
    setMonth(todayMonth);
    setSelectedDate(todayStr);
  };

  const toggleType = (type: ScheduleEventType) => {
    setSelectedTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  return (
    <section className="space-y-4">
      {/* Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrevMonth}
              aria-label="前の月"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h2 className="min-w-[120px] text-center text-lg font-bold text-slate-900 dark:text-white">
              {year}年 {month}月
            </h2>
            <button
              type="button"
              onClick={goNextMonth}
              aria-label="次の月"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goToday}
              className="ml-1 rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 active:scale-95 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              今月
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value as AreaId | 'all')}
              aria-label="エリアで絞り込み"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 focus:border-slate-400 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="all">全エリア</option>
              {AREA_OPTIONS.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.label}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors active:scale-95 ${
                onlyFavorites
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Star className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-white' : ''}`} />
              お気に入りのみ ({favorites.size})
            </button>
          </div>
        </div>

        {/* Event Type Legend / Toggle Filters */}
        <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap">
          {TYPE_FILTER_OPTIONS.map(({ type, label }) => {
            const meta = getEventTypeMeta(type);
            const active = selectedTypes.has(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => toggleType(type)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold transition-all active:scale-95 ${
                  active
                    ? 'bg-slate-900 text-white ring-2 ring-slate-900/20 dark:bg-white dark:text-slate-900'
                    : selectedTypes.size === 0
                      ? meta.pillClass
                      : 'bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:bg-slate-800 dark:text-slate-500'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    active ? 'bg-white dark:bg-slate-900' : meta.dotClass
                  }`}
                />
                {label}
              </button>
            );
          })}
          {selectedTypes.size > 0 && (
            <button
              type="button"
              onClick={() => setSelectedTypes(new Set())}
              className="shrink-0 rounded-full px-2.5 py-1 text-xs font-medium text-slate-500 underline hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            >
              フィルタ解除
            </button>
          )}
        </div>
      </div>

      {/* Main Split: Calendar Grid + Selected Day Panel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          {/* Weekday Headers */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50 text-center text-xs font-bold dark:border-slate-800 dark:bg-slate-900/80">
            {WEEKDAYS.map((day, idx) => (
              <div
                key={day}
                className={`py-2 ${
                  idx === 0
                    ? 'text-rose-600 dark:text-rose-400'
                    : idx === 6
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Cells */}
          <div className="grid grid-cols-7 divide-x divide-y divide-slate-100 dark:divide-slate-800">
            {cells.map((cell) => {
              const isSelected = cell.dateStr === selectedDate;
              return (
                <button
                  key={cell.dateStr}
                  type="button"
                  onClick={() => setSelectedDate(cell.dateStr)}
                  className={`flex min-h-[76px] flex-col items-start p-1.5 text-left transition-colors sm:min-h-[104px] sm:p-2 ${
                    !cell.isCurrentMonth
                      ? 'bg-slate-50/70 text-slate-400 dark:bg-slate-950/60 dark:text-slate-600'
                      : 'bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/70'
                  } ${
                    isSelected
                      ? 'bg-slate-50/80 ring-2 ring-inset ring-slate-900 dark:bg-slate-800/80 dark:ring-white'
                      : ''
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        cell.isToday
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : cell.isHoliday || cell.dayOfWeek === 0
                            ? 'text-rose-600 dark:text-rose-400'
                            : cell.dayOfWeek === 6
                              ? 'text-blue-600 dark:text-blue-400'
                              : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {cell.dayOfMonth}
                    </span>
                    {cell.holidayName && (
                      <span className="hidden truncate text-[9px] font-medium text-rose-500 dark:text-rose-400 sm:inline">
                        {cell.holidayName}
                      </span>
                    )}
                  </div>

                  {/* Mobile dots */}
                  <div className="mt-1.5 flex flex-wrap gap-1 sm:hidden">
                    {cell.items.slice(0, 5).map((item) => (
                      <span
                        key={item.event.id}
                        className={`h-2 w-2 rounded-full ${getEventTypeMeta(item.event.type).dotClass}`}
                      />
                    ))}
                  </div>

                  {/* Desktop pills */}
                  <div className="mt-1 hidden w-full space-y-1 sm:block">
                    {cell.items.slice(0, 3).map((item) => {
                      const meta = getEventTypeMeta(item.event.type);
                      return (
                        <div
                          key={item.event.id}
                          className={`truncate rounded px-1.5 py-0.5 text-[10px] font-semibold ${meta.pillClass}`}
                          title={`${item.gymName}: ${item.event.title}`}
                        >
                          {item.gymName}
                        </div>
                      );
                    })}
                    {cell.items.length > 3 && (
                      <div className="px-1 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        +{cell.items.length - 3}件
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Detail Panel (tap any event to open Gym Detail Sheet!) */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {formatDateJa(selectedDate)} の予定
              </h3>
              {selectedCell?.holidayName && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                  {selectedCell.holidayName}
                </p>
              )}
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {selectedCell?.items.length ?? 0}件
            </span>
          </div>

          {!selectedCell || selectedCell.items.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500 dark:text-slate-400">
              この日に登録されているホールド替え・休業・イベント情報はありません。
            </p>
          ) : (
            <div className="mt-3 space-y-2.5">
              {selectedCell.items.map(({ event, gymName }) => {
                const meta = getEventTypeMeta(event.type);
                return (
                  <div
                    key={event.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectGym(event.gymId, selectedDate)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectGym(event.gymId, selectedDate);
                      }
                    }}
                    className={`cursor-pointer rounded-xl border p-3 text-xs transition-all hover:shadow-xs active:scale-[0.985] ${meta.cardClass}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">{gymName}</span>
                      <span className="rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-900 dark:bg-slate-900/70 dark:text-slate-100">
                        {meta.shortLabel}
                      </span>
                    </div>
                    <p className="mt-1 font-semibold">{event.title}</p>
                    <SpecialHoursLine event={event} />
                    <p className="mt-0.5 text-[11px] opacity-80">
                      期間: {formatDateRangeJa(event.startDate, event.endDate)}
                    </p>
                    {event.description && (
                      <p className="mt-1 text-[11px] leading-relaxed opacity-90">
                        {event.description}
                      </p>
                    )}
                    <div
                      className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px]"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        {gymMap.get(event.gymId) && (
                          <>
                            <a
                              href={buildGoogleCalendarUrl(gymMap.get(event.gymId)!, event)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[28px] items-center gap-1 rounded-md bg-white/85 px-2 py-1 text-[11px] font-semibold text-slate-800 ring-1 ring-black/10 hover:bg-white dark:bg-slate-900/75 dark:text-slate-100"
                            >
                              <CalendarPlus className="h-3 w-3" />
                              カレンダー追加
                            </a>
                            <button
                              type="button"
                              onClick={() => downloadIcsFile(gymMap.get(event.gymId)!, event)}
                              className="inline-flex min-h-[28px] items-center gap-1 rounded-md bg-white/85 px-2 py-1 text-[11px] font-semibold text-slate-800 ring-1 ring-black/10 hover:bg-white dark:bg-slate-900/75 dark:text-slate-100"
                            >
                              <Download className="h-3 w-3" />
                              .ics
                            </button>
                          </>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectGym(event.gymId, selectedDate)}
                          className="min-h-[28px] px-1 font-bold underline"
                        >
                          店舗詳細 ›
                        </button>
                        <a
                          href={event.source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[28px] items-center gap-0.5 px-1 font-semibold underline"
                        >
                          元ページ <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Monthly Chronological Feed */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          {year}年{month}月のホールド替え・休業・イベント一覧（{monthEvents.length}件）
        </h3>
        {monthEvents.length === 0 ? (
          <p className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            この月の該当予定はまだ登録されていません。
          </p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
            {monthEvents.map((ev) => {
              const gym = gymMap.get(ev.gymId);
              const meta = getEventTypeMeta(ev.type);
              return (
                <li
                  key={ev.id}
                  onClick={() => onSelectGym(ev.gymId, ev.startDate)}
                  className="flex cursor-pointer flex-col gap-1.5 rounded-xl px-2 py-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                        {formatDateRangeJa(ev.startDate, ev.endDate)}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${meta.pillClass}`}
                      >
                        {meta.shortLabel}
                      </span>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        {gym?.name}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-700 dark:text-slate-300">{ev.title}</p>
                  </div>
                  <div
                    className="flex items-center gap-2 self-start sm:self-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectGym(ev.gymId, ev.startDate)}
                      className="rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900"
                    >
                      詳細
                    </button>
                    <a
                      href={ev.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      公式確認 <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
