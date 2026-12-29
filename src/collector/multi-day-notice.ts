import { addDaysToDateStr, getDayKeyForDateStr, getJapaneseHolidayName } from '@/lib/schedule';
import type { TimeRange, WeeklyHours } from '@/lib/schema';
import type { DateRange, DateRangeSpan } from './types';

export interface DayNotice extends DateRange {
  kind: 'closed' | 'hours';
  specialHours?: TimeRange;
}

type DayPlan = { kind: 'closed' } | { kind: 'open'; hours: TimeRange } | { kind: 'early_close'; close: string };

/** 「1/18,19」のように、曜日も「月日」も付かない日付 */
const BARE_DATE = /(?<![\d/:.])(\d{1,2})\/(\d{1,2})(?:\s*[,、・]\s*(\d{1,2}))?(?![\d/:])/g;
const OPEN_RANGE = /(\d{1,2}):(\d{2})\s*〜\s*(?:closed?\s*)?(\d{1,2}):(\d{2})/i;
/** 「15:00 左壁close」のような一部の壁の終了は、時刻の直後に語が来ないので当たらない */
const EARLY_CLOSE = /(\d{1,2}):(\d{2})\s*(?:完全)?\s*(?:close|閉店|クローズ)/i;
const CLOSED_ALL_DAY = /臨時休業|全館休業|終日\s*(?:休業|閉店|close|クローズ)|休業日|休館日/i;
const ONLY_SEPARATORS = /^[\s、,・]*$/;
/** 日付の後ろのどこまでを、その日の説明とみなすか */
const DAY_TEXT_MAX_CHARS = 60;

const toHhmm = (hour: string, minute: string) => `${hour.padStart(2, '0')}:${minute}`;

/** 曜日付きで別に書かれている日付と同じ月日のときだけ、「1/18,19」形式も日付として拾う。 */
function collectBareDates(body: string, known: readonly DateRangeSpan[]): DateRangeSpan[] {
  const knownDates = new Set(known.flatMap((s) => [s.startDate, s.endDate]));
  return [...body.matchAll(BARE_DATE)].flatMap((match) => {
    const monthDay = `-${match[1].padStart(2, '0')}-${match[2].padStart(2, '0')}`;
    const startDate = [...knownDates].find((d) => d.endsWith(monthDay));
    if (!startDate) return [];
    const nextDay = addDaysToDateStr(startDate, 1);
    // 「1/18,19」の後ろの数字は、翌日のときだけ日付とみなす
    const endDate = match[3] && Number(match[3]) === Number(nextDay.slice(8)) ? nextDay : startDate;
    return [{ startDate, endDate, index: match.index, endIndex: match.index + match[0].length }];
  });
}

function readDayPlan(dayText: string): DayPlan | null {
  const range = OPEN_RANGE.exec(dayText);
  const early = EARLY_CLOSE.exec(dayText);
  const closed = CLOSED_ALL_DAY.exec(dayText);
  const first = [range, early, closed]
    .filter((m) => m !== null)
    .sort((a, b) => a.index - b.index)[0];
  if (!first) return null;
  if (first === closed) return { kind: 'closed' };
  if (first === range) {
    // 「18:30〜20:30 の間は閉店」のような中断は、その日の営業時間ではない
    if (/^.{0,8}(閉店|休業|利用不可|クローズ|貸切)/.test(dayText.slice(range.index + range[0].length))) return null;
    return { kind: 'open', hours: { open: toHhmm(range[1], range[2]), close: toHhmm(range[3], range[4]) } };
  }
  return { kind: 'early_close', close: toHhmm(first[1], first[2]) };
}

function toDayNotice(date: string, plan: DayPlan, regularHours?: WeeklyHours): DayNotice | null {
  if (plan.kind === 'closed') return { startDate: date, endDate: date, kind: 'closed' };
  if (plan.kind === 'open') return { startDate: date, endDate: date, kind: 'hours', specialHours: plan.hours };
  const regular = regularHours?.[getJapaneseHolidayName(date) ? 'holiday' : getDayKeyForDateStr(date)];
  if (!regular) return null;
  return { startDate: date, endDate: date, kind: 'hours', specialHours: { open: regular.open, close: plan.close } };
}

function mergeConsecutiveClosures(days: readonly DayNotice[]): DayNotice[] {
  return days.reduce<DayNotice[]>((acc, day) => {
    const last = acc[acc.length - 1];
    if (last?.kind === 'closed' && day.kind === 'closed' && addDaysToDateStr(last.endDate, 1) === day.startDate) {
      return [...acc.slice(0, -1), { ...last, endDate: day.endDate }];
    }
    return [...acc, day];
  }, []);
}

function listDates({ startDate, endDate }: DateRange): string[] {
  const dates: string[] = [];
  for (let d = startDate; d <= endDate; d = addDaysToDateStr(d, 1)) dates.push(d);
  return dates;
}

/**
 * 「1/17 17:00 閉店、1/18 終日休業」のように日ごとの予定が並ぶ本文を、日ごとに読み分ける。
 * 営業する日と休業する日の両方が読み取れたときだけ結果を返し、それ以外は空にする。
 *
 * @param body 正規化済みの本文（題名は日付の誤記があるため、日付の照合にだけ使う）
 * @param bodySpans 本文の日付
 * @param titleSpans 題名の日付
 */
export function readMultiDayNotice(
  body: string,
  bodySpans: readonly DateRangeSpan[],
  titleSpans: readonly DateRangeSpan[],
  regularHours?: WeeklyHours,
): DayNotice[] {
  const bare = collectBareDates(body, [...bodySpans, ...titleSpans]).filter(
    (b) => !bodySpans.some((s) => b.index < s.endIndex && b.endIndex > s.index),
  );
  const spans = [...bodySpans, ...bare].sort((a, b) => a.index - b.index);
  const texts = spans.map((s, i) =>
    body.slice(s.endIndex, Math.min(spans[i + 1]?.index ?? body.length, s.endIndex + DAY_TEXT_MAX_CHARS)),
  );

  const plans = new Map<string, DayPlan>();
  spans.forEach((span, i) => {
    // 「10/26（月）、10/27（火） 終日閉店」の前の日付は、次の日付と同じ予定になる
    const described = texts.findIndex((t, j) => j >= i && !ONLY_SEPARATORS.test(t));
    const plan = described === -1 ? null : readDayPlan(texts[described]);
    if (!plan) return;
    for (const date of listDates(span)) if (!plans.has(date)) plans.set(date, plan);
  });

  const kinds = new Set([...plans.values()].map((p) => (p.kind === 'closed' ? 'closed' : 'open')));
  if (kinds.size < 2) return [];

  const days = [...plans]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, plan]) => toDayNotice(date, plan, regularHours))
    .filter((d) => d !== null);
  return mergeConsecutiveClosures(days);
}
