import { describe, expect, it } from 'vitest';
import { buildGymSeoDescription, buildGymSeoTitle } from '../gym-seo';
import type { ScheduleEvent } from '../schema';

const TODAY = '2026-12-14';

function event(partial: Partial<ScheduleEvent> & Pick<ScheduleEvent, 'type' | 'startDate' | 'endDate'>): ScheduleEvent {
  return {
    id: `ev-${partial.type}-${partial.startDate}`,
    gymId: 'bpump-akiba',
    title: 'テスト',
    source: { url: 'https://example.com/', label: '公式', confidence: 'verified', fetchedAt: '2026-12-01' },
    ...partial,
  };
}

describe('buildGymSeoTitle', () => {
  it('予定が無いジムは、検索されやすい項目を並べた標準のタイトルにする', () => {
    expect(buildGymSeoTitle('B-PUMP 秋葉原', [], TODAY)).toBe(
      'B-PUMP 秋葉原の営業時間・ホールド替え・休業日・アクセス | Tokyo Climb',
    );
  });

  it('30 日以内のホールド替えがあれば日付を先頭に出す', () => {
    const events = [event({ type: 'hold_change_partial', startDate: '2026-12-18', endDate: '2026-12-19' })];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY)).toBe(
      'B-PUMP 秋葉原のホールド替えは12月18日｜営業時間・休業日・アクセス | Tokyo Climb',
    );
  });

  it('ホールド替えの当日・期間中は「本日」と書く', () => {
    const events = [event({ type: 'hold_change_full', startDate: '2026-12-13', endDate: '2026-12-14' })];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY)).toBe(
      'B-PUMP 秋葉原は本日ホールド替え｜営業時間・休業日・アクセス | Tokyo Climb',
    );
  });

  it('31 日以上先・終了済みのホールド替えと、ホールド替え以外の予定はタイトルに出さない', () => {
    const events = [
      event({ type: 'hold_change_full', startDate: '2027-01-20', endDate: '2027-01-20' }),
      event({ type: 'hold_change_full', startDate: '2026-12-10', endDate: '2026-12-11' }),
      event({ type: 'closed', startDate: '2026-12-16', endDate: '2026-12-16' }),
    ];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY)).toBe(
      'B-PUMP 秋葉原の営業時間・ホールド替え・休業日・アクセス | Tokyo Climb',
    );
  });

  it('複数あるときは最も早いホールド替えを使う', () => {
    const events = [
      event({ type: 'hold_change_full', startDate: '2026-12-25', endDate: '2026-12-25' }),
      event({ type: 'hold_change_partial', startDate: '2026-12-20', endDate: '2026-12-20' }),
    ];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY)).toContain('ホールド替えは12月20日');
  });
});

describe('buildGymSeoDescription', () => {
  const base = 'B-PUMP 秋葉原（秋葉原駅 徒歩5分）の特徴を解説。';

  it('予定が無ければ元の説明文をそのまま返す', () => {
    expect(buildGymSeoDescription(base, [], TODAY)).toBe(base);
  });

  it('ホールド替えと休業の予定を先頭で知らせる', () => {
    const events = [
      event({ type: 'closed', startDate: '2026-12-31', endDate: '2027-01-02' }),
      event({ type: 'hold_change_full', startDate: '2026-12-18', endDate: '2026-12-18' }),
    ];
    expect(buildGymSeoDescription(base, events, TODAY)).toBe(
      `【ホールド替え】12月18日（全面）【休業】12月31日〜1月2日。${base}`,
    );
  });

  it('一部のホールド替えは「一部」と書き、複数日は期間で示す', () => {
    const events = [event({ type: 'hold_change_partial', startDate: '2026-12-18', endDate: '2026-12-19' })];
    expect(buildGymSeoDescription(base, events, TODAY)).toBe(`【ホールド替え】12月18日〜12月19日（一部）。${base}`);
  });
});
