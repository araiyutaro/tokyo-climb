import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadDataset, loadHoldHistory } from '../data';
import { buildCollectionCounts, buildHoldStats } from '../home-facts';
import type { HoldHistoryRecord } from '../hold-history';

const dataset = loadDataset();
const rec = (gymId: string, startDate: string, endDate: string, full = true): HoldHistoryRecord => ({
  gymId,
  startDate,
  endDate,
  type: full ? 'hold_change_full' : 'hold_change_partial',
});

describe('自動収集と手動登録の店舗数', () => {
  it('足すと掲載数になり、手動だけの店舗を自動に数えない', () => {
    const c = buildCollectionCounts(dataset.gyms);
    const manual = dataset.gyms.filter((g) => (g.collector?.adapter ?? 'manual-only') === 'manual-only').length;
    expect(c).toEqual({ auto: dataset.gyms.length - manual, manual });
    expect(manual).toBeGreaterThan(0);
  });

  // 収集が毎回失敗する店舗: 公式サイトが自動取得を断るかエラーを返す（quail・moripark）、
  // お知らせの更新が止まっていて全 5 店舗分が 1 ページに混ざる（zero-saitama。最新は Instagram と案内）
  it.each(['quail-nerima', 'moripark-sports-wall', 'zero-saitama'])('%s は手動で登録する店舗にする', (id) => {
    expect(dataset.gyms.find((g) => g.id === id)?.collector?.adapter).toBe('manual-only');
  });
});

describe('ホールド替えの集計', () => {
  it('全面の日数別の回数と、一部の回数を数える', () => {
    const stats = buildHoldStats([
      rec('a', '2026-10-01', '2026-10-01'),
      rec('a', '2026-11-01', '2026-11-02'),
      rec('b', '2026-11-10', '2026-11-13'),
      rec('b', '2026-12-10', '2026-12-10', false),
    ]);
    expect(stats).toEqual({
      sessions: 4, gyms: 2, full: 3, partial: 1, fullOneDay: 1, fullTwoDays: 1, fullLonger: 1, since: '2026-10-01',
    });
  });

  it('記録が無いときは null', () => {
    expect(buildHoldStats([])).toBeNull();
  });

  it('実データでも内訳の合計が一致する', () => {
    const s = buildHoldStats(loadHoldHistory(dataset.events))!;
    expect(s.full + s.partial).toBe(s.sessions);
    expect(s.fullOneDay + s.fullTwoDays + s.fullLonger).toBe(s.full);
  });
});

describe('仕組みと食い違う言い方を使わない', () => {
  const WORDS = ['毎日自動巡回', '全82店舗の公式サイト', '頻繁に発生', 'リアルタイム横断', '毎日6時間ごとに', '瞬時に', '独立系名店', '編集部書き下ろし'];
  it.each(['src/app/page.tsx', 'src/app/hold-changes/page.tsx', 'src/lib/seo-geo.ts'])('%s', (path) => {
    const text = readFileSync(join(process.cwd(), path), 'utf8');
    for (const w of WORDS) expect(text, `${path} に「${w}」`).not.toContain(w);
  });
});
