import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { loadGymFacts } from '@/lib/gym-facts';
import type { Gym, GymFacts } from '@/lib/schema';
import { buildGymGroupInsights, getGymGroupInsights, summarizeProfileLead } from '@/lib/gym-group-insights';

const hours = (close: string, closedMon = false) => ({
  mon: closedMon ? null : { open: '12:00', close },
  tue: { open: '12:00', close },
  wed: { open: '12:00', close },
  thu: { open: '12:00', close },
  fri: { open: '12:00', close },
  sat: { open: '10:00', close: '21:00' },
  sun: { open: '10:00', close: '21:00' },
  holiday: { open: '10:00', close: '21:00' },
});

function gym(id: string, name: string, close = '22:00', closedMon = false): Gym {
  const base = loadDataset().gyms[0];
  return { ...base, id, name, regularHours: hours(close, closedMon) } as Gym;
}

const p = (audience: string, plan: string, amountYen: number, labelJa: string) => ({ audience, plan, amountYen, labelJa });

function facts(gymId: string, overrides: Partial<GymFacts> = {}): GymFacts {
  return { gymId, checkedAt: '2026-12-18', sourceUrls: ['https://x.example/'], prices: [], ...overrides } as GymFacts;
}

describe('buildGymGroupInsights', () => {
  const gyms = [gym('a', 'Aジム', '23:00'), gym('b', 'Bジム', '22:00', true), gym('c', 'Cジム', '26:00')];
  const list = [
    facts('a', {
      prices: [p('adult', 'weekdayDay', 2000, '一般 平日'), p('adult', 'month', 13000, '月パス')] as GymFacts['prices'],
      disciplines: ['boulder', 'lead'],
      firstTimePack: { amountYen: 3300, labelJa: 'お試しパック' },
    }),
    facts('b', {
      prices: [
        p('adult', 'weekdayDay', 1500, '昼割（平日10:00～18:00）'),
        p('adult', 'day', 2400, '一般 1日'),
        p('adult', 'month', 15000, '月パス'),
      ] as GymFacts['prices'],
    }),
  ];
  const insights = buildGymGroupInsights(gyms, list);

  it('1日料金の幅と中央値を、時間限定の料金を除いて出す', () => {
    expect(insights.dayPrice).toEqual({ min: 2000, max: 2400, median: 2200, count: 2, cheapestNames: ['Aジム'] });
  });

  it('通い放題の月パスの幅を出す', () => {
    expect(insights.monthPass).toEqual({ min: 13000, max: 15000, count: 2 });
  });

  it('平日も遅くまで開いているジムを、閉店時刻つきで出す', () => {
    expect(insights.lateGyms).toEqual(['Cジム（翌2:00まで）', 'Aジム（23:00まで）']);
  });

  it('ロープの壁・初回向けパック・平日の定休日を出す', () => {
    expect(insights.ropeGyms).toEqual(['Aジム（リード）']);
    expect(insights.firstTimePackGyms).toEqual(['Aジム（お試しパック 3,300円）']);
    expect(insights.weeklyClosedGyms).toEqual(['Bジム（月曜定休）']);
  });

  it('料金を確認できたジムの数と確認日を出す', () => {
    expect(insights.factsCount).toBe(2);
    expect(insights.gymCount).toBe(3);
    expect(insights.checkedAt).toBe('2026年12月18日');
  });
});

describe('時間限定の料金', () => {
  it('「平日(~4h)」のような時間制の料金は 1 日料金に入れない', () => {
    const g = [gym('u', 'Uジム')];
    const f = [
      facts('u', {
        prices: [p('adult', 'weekdayDay', 1800, '一般 平日(~4h)'), p('adult', 'weekdayDay', 2200, '一般 平日通日/土日祝')] as GymFacts['prices'],
      }),
    ];
    expect(buildGymGroupInsights(g, f).dayPrice?.min).toBe(2200);
  });
});

describe('性別で分かれる料金', () => {
  it('女性料金が先に書かれていても、男性（一般）料金を 1 日料金にする', () => {
    const g = [gym('w', 'Wジム')];
    const f = [
      facts('w', {
        prices: [p('adult', 'weekdayDay', 1490, '女性 1日利用料 平日'), p('adult', 'weekdayDay', 1890, '男性 1日利用料 平日')] as GymFacts['prices'],
      }),
    ];
    expect(buildGymGroupInsights(g, f).dayPrice?.min).toBe(1890);
  });
});

describe('summarizeProfileLead', () => {
  it('紹介文の最初の一文を返す', () => {
    expect(summarizeProfileLead('最初の文です。次の文です。')).toBe('最初の文です。');
  });

  it('長すぎる一文は句点の前で切らずにそのまま返す', () => {
    const long = 'あ'.repeat(130) + '。';
    expect(summarizeProfileLead(long)).toBe(long);
  });
});

describe('実データ', () => {
  it('全エリアで料金の幅を出せる', () => {
    const { gyms } = loadDataset();
    const areas = [...new Set(gyms.map((g) => g.area))];
    for (const area of areas) {
      const insights = getGymGroupInsights(gyms.filter((g) => g.area === area));
      expect(insights.dayPrice, area).not.toBeNull();
      expect(insights.factsCount, area).toBeLessThanOrEqual(insights.gymCount);
    }
    expect(loadGymFacts().length).toBeGreaterThan(60);
  });
});
