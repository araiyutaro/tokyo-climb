import type { ScheduleEvent } from '@/lib/schema';

interface SpecialHoursLineProps {
  event: ScheduleEvent;
  lang?: 'ja' | 'en';
}

/** 営業時間変更の予定に、変更後の営業時間を 1 行で出す。題名に同じ時間があるときは出さない。 */
export function SpecialHoursLine({ event, lang = 'ja' }: SpecialHoursLineProps) {
  if (event.type !== 'hours_change' || !event.specialHours) return null;
  const { open, close } = event.specialHours;
  if (event.title.includes(`${open}〜${close}`)) return null;

  const jaLabel = event.startDate === event.endDate ? 'この日の営業時間' : '期間中の営業時間';
  return (
    <p className="mt-1 font-bold">
      {lang === 'en' ? `Hours: ${open}–${close}` : `${jaLabel}: ${open}〜${close}`}
    </p>
  );
}
