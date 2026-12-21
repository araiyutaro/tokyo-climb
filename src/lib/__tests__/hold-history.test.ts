import { describe, it, expect } from 'vitest';
import {
  HoldHistoryFileSchema,
  mergeHoldHistory,
  summarizeHoldHistory,
  formatHoldIntervalLabel,
  type HoldHistoryRecord,
} from '../hold-history';
import type { ScheduleEvent } from '../schema';
import historyJson from '../../../data/hold-history.json';
import gymsJson from '../../../data/gyms.json';

function ev(gymId: string, type: ScheduleEvent['type'], startDate: string, endDate = startDate): ScheduleEvent {
  return {
    id: `${gymId}-${startDate}-${type}`,
    gymId,
    type,
    title: 't',
    startDate,
    endDate,
    source: { url: 'https://example.com/', label: 'x', confidence: 'auto', fetchedAt: '2026-12-21T00:00:00Z' },
  };
}

const rec = (gymId: string, startDate: string, endDate = startDate, type: HoldHistoryRecord['type'] = 'hold_change_full'): HoldHistoryRecord => ({
  gymId,
  startDate,
  endDate,
  type,
});

describe('mergeHoldHistory', () => {
  it('ホールド替えのイベントだけを履歴に足し、同じジム・同じ開始日は重複させない', () => {
    const existing = [rec('a', '2026-10-01')];
    const merged = mergeHoldHistory(existing, [
      ev('a', 'hold_change_full', '2026-10-01'),
      ev('a', 'hold_change_partial', '2026-11-01', '2026-11-02'),
      ev('a', 'closed', '2026-11-10'),
      ev('b', 'event', '2026-11-10'),
    ]);
    expect(merged).toEqual([rec('a', '2026-10-01'), rec('a', '2026-11-01', '2026-11-02', 'hold_change_partial')]);
  });

  it('収集元から消えた過去の記録も残す（履歴は消さない）', () => {
    const existing = [rec('a', '2026-08-01'), rec('b', '2026-09-01')];
    expect(mergeHoldHistory(existing, [])).toEqual(existing);
  });

  it('引数の配列を書き換えず、ジム・日付順に並べた新しい配列を返す', () => {
    const existing = [rec('b', '2026-09-01'), rec('a', '2026-10-01')];
    const copy = structuredClone(existing);
    const merged = mergeHoldHistory(existing, [ev('a', 'hold_change_full', '2026-08-01')]);
    expect(existing).toEqual(copy);
    expect(merged.map((r) => `${r.gymId}${r.startDate}`)).toEqual(['a2026-08-01', 'a2026-10-01', 'b2026-09-01']);
  });
});

describe('summarizeHoldHistory', () => {
  it('3 日以内に続く記録は 1 回のホールド替えにまとめる（全面替えを優先）', () => {
    const s = summarizeHoldHistory(
      [rec('a', '2026-10-18', '2026-10-18', 'hold_change_partial'), rec('a', '2026-10-19'), rec('a', '2026-11-15'), rec('x', '2026-10-01')],
      'a',
    );
    expect(s.sessions).toEqual([
      { startDate: '2026-10-18', endDate: '2026-10-19', type: 'hold_change_full' },
      { startDate: '2026-11-15', endDate: '2026-11-15', type: 'hold_change_full' },
    ]);
  });

  it('3 回以上の記録があれば、開始日の間隔の中央値を出す', () => {
    const s = summarizeHoldHistory([rec('a', '2026-10-01'), rec('a', '2026-10-29'), rec('a', '2026-11-26'), rec('a', '2026-12-31')], 'a');
    expect(s.typicalIntervalDays).toBe(28);
  });

  it('2 回以下なら間隔は出さない（記録が少なすぎて誤解を招くため）', () => {
    expect(summarizeHoldHistory([rec('a', '2026-10-01'), rec('a', '2026-11-01')], 'a').typicalIntervalDays).toBeNull();
    expect(summarizeHoldHistory([], 'a')).toEqual({ sessions: [], typicalIntervalDays: null });
  });
});

describe('formatHoldIntervalLabel', () => {
  it('2 週以上は週単位、それ未満は日単位で丸める', () => {
    expect(formatHoldIntervalLabel(28)).toBe('約4週間');
    expect(formatHoldIntervalLabel(31)).toBe('約4週間');
    expect(formatHoldIntervalLabel(10)).toBe('約10日');
  });
});

describe('data/hold-history.json', () => {
  const file = HoldHistoryFileSchema.parse(historyJson);
  const gymIds = new Set((gymsJson as { gyms: { id: string }[] }).gyms.map((g) => g.id));

  it('すべての記録が実在するジムを指し、ジム・開始日の組は一意', () => {
    const keys = new Set<string>();
    for (const r of file.records) {
      expect(gymIds.has(r.gymId), r.gymId).toBe(true);
      const key = `${r.gymId}|${r.startDate}`;
      expect(keys.has(key), key).toBe(false);
      keys.add(key);
    }
  });

  it('収集を始めた 2026 年 8 月以降の記録を初期値として持つ', () => {
    expect(file.records.length).toBeGreaterThanOrEqual(50);
    expect(file.records.some((r) => r.gymId === 'basecamp-shinbashi' && r.startDate === '2026-10-18')).toBe(true);
    expect(file.records.every((r) => r.startDate >= '2026-08-01')).toBe(true);
  });
});
