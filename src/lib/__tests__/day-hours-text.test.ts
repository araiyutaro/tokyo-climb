import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { formatDayHours } from '../day-hours-text';
import { evaluateGymDayStatus } from '../schedule';
import { buildGymShareText } from '../seo';

const { gyms, events } = loadDataset();
const statusOn = (id: string, date: string) => evaluateGymDayStatus(gyms.find((g) => g.id === id)!, date, events);
// 休業の告知が無く、期間（12/28〜1/4）の間は未確認のまま扱う日
const unconfirmed = { ...statusOn('dbouldering-kawasaki', '2027-02-02'), status: 'unconfirmed' as const };
const confirmed = statusOn('dbouldering-kawasaki', '2027-02-02');

describe('その日の営業時間の文', () => {
  it('未確認の日は、通常の時間だと分かるように書く', () => {
    expect(formatDayHours(unconfirmed)).toBe('通常 10:00 – 23:00（年末年始は未確認）');
    expect(formatDayHours(unconfirmed, { locale: 'en' })).toBe('Usually 10:00 – 23:00 (holiday hours unconfirmed)');
  });

  it('未確認のバッジが隣にある場所では、短く書く', () => {
    expect(formatDayHours(unconfirmed, { badgeShown: true })).toBe('通常 10:00 – 23:00');
    expect(formatDayHours(unconfirmed, { locale: 'en', badgeShown: true })).toBe('Usually 10:00 – 23:00');
  });

  it('確認できている日は、時間だけを書く', () => {
    expect(formatDayHours(confirmed)).toBe('10:00 – 23:00');
    expect(formatDayHours(confirmed, { locale: 'en' })).toBe('10:00 – 23:00');
  });

  it('休みの日は null を返す', () => {
    expect(formatDayHours({ ...confirmed, effectiveHours: null })).toBeNull();
  });

  it('共有の文面でも、未確認の日の通常の時間を「本日」と書かない', () => {
    const text = buildGymShareText(unconfirmed);
    expect(text).toContain('通常 10:00 – 23:00');
    expect(text).toContain('年末年始の営業は未確認');
    expect(text).not.toContain('本日 10:00');
    expect(buildGymShareText(confirmed)).toContain('本日 10:00 – 23:00');
  });
});
