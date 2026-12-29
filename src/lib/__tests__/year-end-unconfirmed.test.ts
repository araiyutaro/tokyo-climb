import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { getEnStatusMeta } from '@/lib/i18n-en';
import { evaluateGymDayStatus } from '@/lib/schedule';
import { getStatusMeta } from '@/lib/ui-helpers';
import { buildYearEndSchedule } from '@/lib/year-end';
import { UNCONFIRMED_PERIODS } from '@/lib/year-end-unconfirmed';

const dataset = loadDataset();
const gym = (id: string) => dataset.gyms.find((g) => g.id === id)!;
const at = (jst: string) => new Date(`${jst}:00+09:00`);

describe('年末年始の営業を確認できていないジムの営業状況', () => {
  it('通常なら営業時間内でも「営業中」とせず、未確認とする', () => {
    for (const id of ['dbouldering-hachioji', 'nextgen-niiza', 'rocky-shinjuku']) {
      const ds = evaluateGymDayStatus(gym(id), '2027-01-01', dataset.events, at('2027-01-01T15:00'));
      expect(ds.status, id).toBe('unconfirmed');
      expect(ds.minutesUntilClose, id).toBeUndefined();
      expect(ds.minutesUntilOpen, id).toBeUndefined();
    }
  });

  it('時刻を渡さない日付指定の判定でも、営業予定とせず未確認とする', () => {
    expect(evaluateGymDayStatus(gym('rocky-ryogoku'), '2027-01-02', dataset.events).status).toBe('unconfirmed');
  });

  it('告知を登録した日・期間の前後・告知のあるジムは今までどおり判定する', () => {
    const status = (id: string, d: string) => evaluateGymDayStatus(gym(id), d, dataset.events, at(`${d}T15:00`)).status;
    expect(status('rocky-shinjuku', '2026-12-31')).toBe('temp_closed');
    expect(status('rocky-shinjuku', '2027-01-05')).toBe('open');
    expect(status('dbouldering-hachioji', '2027-01-05')).toBe('open');
    expect(status('rocky-shinagawa', '2027-01-02')).toBe('open');
  });

  it('表で「告知を確認できていない」とするジムは、すべて未確認の期間を持つ', () => {
    const { unannounced } = buildYearEndSchedule(dataset.gyms, dataset.events, '2026-12-29');
    expect(unannounced.map((g) => g.id).filter((id) => !UNCONFIRMED_PERIODS[id])).toEqual([]);
    const ids = new Set(dataset.gyms.map((g) => g.id));
    expect(Object.keys(UNCONFIRMED_PERIODS).filter((id) => !ids.has(id))).toEqual([]);
  });

  it('日本語・英語とも、営業中と区別できる表示名を持つ', () => {
    expect(getStatusMeta('unconfirmed').label).toBe('年末年始の営業は未確認');
    expect(getEnStatusMeta('unconfirmed').label).toBe('Holiday hours unconfirmed');
  });
});
