import type { WeeklyHours } from '@/lib/schema';

export interface FeedArticle {
  title: string;
  body: string;
  url: string;
  publishedAt?: string;
}

export interface ExtractContext {
  gymId: string;
  sourceLabel: string;
  storeKeyword?: string;
  /** 早じまいの日の開店時刻に使う、そのジムの通常の営業時間 */
  regularHours?: WeeklyHours;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface DateRangeSpan extends DateRange {
  /** 正規化後の文字列での位置 */
  index: number;
  endIndex: number;
}
