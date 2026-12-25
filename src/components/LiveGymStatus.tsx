'use client';

import { useEffect, useState } from 'react';
import type { Gym, ScheduleEvent } from '@/lib/schema';
import { evaluateGymDayStatus, formatMinutesToDuration, getJstDateParts } from '@/lib/schedule';
import { getStatusMeta } from '@/lib/ui-helpers';
import { getEnStatusMeta } from '@/lib/i18n-en';

const PENDING_LABEL = { ja: '営業状況を確認中', en: 'Checking status' } as const;
const PENDING_BADGE_CLASS =
  'bg-slate-50 text-slate-500 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:ring-slate-700';
const PENDING_DOT_CLASS = 'bg-slate-300 dark:bg-slate-600';

interface LiveGymStatusProps {
  gym: Gym;
  /** pickLiveStatusEvents で絞ったそのジムのイベント */
  events: ScheduleEvent[];
  locale?: 'ja' | 'en';
  /** 閉店まで・開店までの残り時間を出す（日本語のみ） */
  showCountdown?: boolean;
  showDot?: boolean;
  /** バッジの大きさ・余白（色はステータスから決まる） */
  badgeClassName?: string;
  dotClassName?: string;
  countdownClassName?: string;
}

/**
 * 営業状態のバッジ。静的 HTML ではビルド時刻の状態を断定しないよう、
 * マウント前は「確認中」を出し、マウント後に現在時刻で計算し直して 60 秒ごとに更新する。
 */
export function LiveGymStatus({
  gym,
  events,
  locale = 'ja',
  showCountdown = false,
  showDot = true,
  badgeClassName = 'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold',
  dotClassName = 'h-2 w-2 rounded-full',
  countdownClassName = 'text-xs font-semibold text-slate-600 dark:text-slate-300',
}: LiveGymStatusProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(timer);
  }, []);

  if (!now) {
    return (
      <span data-testid="live-gym-status" data-status="pending" className={`${badgeClassName} ${PENDING_BADGE_CLASS}`}>
        {showDot && <span className={`${dotClassName} ${PENDING_DOT_CLASS}`} />}
        {PENDING_LABEL[locale]}
      </span>
    );
  }

  const dayStatus = evaluateGymDayStatus(gym, getJstDateParts(now).dateStr, events, now);
  const meta = locale === 'en' ? getEnStatusMeta(dayStatus.status) : getStatusMeta(dayStatus.status);
  const countdown =
    showCountdown && locale === 'ja'
      ? dayStatus.minutesUntilClose !== undefined
        ? `閉店まであと${formatMinutesToDuration(dayStatus.minutesUntilClose)}`
        : dayStatus.minutesUntilOpen !== undefined
          ? `開店まで${formatMinutesToDuration(dayStatus.minutesUntilOpen)}`
          : null
      : null;

  return (
    <>
      <span data-testid="live-gym-status" data-status={dayStatus.status} className={`${badgeClassName} ${meta.badgeClass}`}>
        {showDot && <span className={`${dotClassName} ${meta.dotClass}`} />}
        {meta.label}
      </span>
      {countdown && <span className={countdownClassName}>{countdown}</span>}
    </>
  );
}
