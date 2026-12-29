import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { loadGymFacts } from '@/lib/gym-facts';
import type { Gym, GymFacts } from '@/lib/schema';
import { getClimbTipBySlug } from '@/lib/tips';
import {
  TIP_DATA_SECTION_SLUGS,
  buildTipDataSections,
  formatCloseTime,
  getTipDataSections,
} from '@/lib/tip-data-sections';

const baseHours = {
  mon: { open: '12:00', close: '23:00' },
  tue: { open: '12:00', close: '23:00' },
  wed: { open: '12:00', close: '23:00' },
  thu: { open: '12:00', close: '23:00' },
  fri: { open: '12:00', close: '23:00' },
  sat: { open: '10:00', close: '21:00' },
  sun: { open: '10:00', close: '21:00' },
  holiday: { open: '10:00', close: '21:00' },
};

function gym(id: string, name: string, overrides: Partial<Gym> = {}): Gym {
  const { gyms } = loadDataset();
  return { ...gyms[0], id, name, area: 'テスト', regularHours: baseHours, ...overrides } as Gym;
}

function facts(gymId: string, overrides: Partial<GymFacts> = {}): GymFacts {
  return {
    gymId,
    checkedAt: '2026-12-18',
    sourceUrls: ['https://example.com/price/'],
    prices: [],
    ...overrides,
  } as GymFacts;
}

const price = (
  audience: GymFacts['prices'][number]['audience'],
  plan: GymFacts['prices'][number]['plan'],
  amountYen: number,
  labelJa: string,
) => ({ audience, plan, amountYen, labelJa });

describe('formatCloseTime', () => {
  it('24 時以降は「翌」をつけて表す', () => {
    expect(formatCloseTime('23:00')).toBe('23:00');
    expect(formatCloseTime('24:00')).toBe('翌0:00');
    expect(formatCloseTime('26:00')).toBe('翌2:00');
  });
});

describe('buildTipDataSections: 月パスの損益分岐', () => {
  const gyms = [gym('a', 'Aジム'), gym('b', 'Bジム'), gym('c', 'Cジム')];
  const list = [
    facts('a', {
      prices: [
        price('adult', 'day', 2000, '一般 1日'),
        price('adult', 'month', 13000, '月パス 一般'),
      ],
    }),
    facts('b', {
      prices: [
        price('adult', 'weekdayDay', 1000, '昼割（平日10:00～18:00）男性'),
        price('adult', 'weekdayDay', 1500, '男性 平日'),
        price('adult', 'day', 1200, '女性 1日'),
        price('adult', 'month', 7000, 'サブスク 男性'),
      ],
    }),
    // 回数分のパスは通い放題ではないので計算に入れない
    facts('c', {
      prices: [
        price('adult', 'weekdayDay', 2400, '一般 平日'),
        price('adult', 'month', 16000, '月パス（月7回分）'),
      ],
    }),
  ];

  const sections = buildTipDataSections('bouldering-pass-and-budget-guide', gyms, list);

  it('通い放題の月パスがあるジムだけで、平日1日料金で割った回数を出す', () => {
    expect(sections).toHaveLength(1);
    const [sec] = sections;
    expect(sec.heading).toContain('2店舗');
    // a: 13000/2000 = 6.5 → 7 回、b: 7000/1500 = 4.67 → 5 回
    expect(sec.bullets).toEqual(['月5回で元が取れる: Bジム（月パス7,000円・平日1日1,500円）', '月7回で元が取れる: Aジム（月パス13,000円・1日2,000円）']);
    expect(sec.body).toContain('2026年12月18日');
    expect(sec.body).not.toContain('Cジム');
    expect(sec.body).toContain('元が取れる');
  });

  it('時間限定の料金しか無いジムは計算に入れない', () => {
    const limited = [
      facts('a', {
        prices: [
          price('adult', 'weekdayDay', 1760, '施設利用料 平日 12~17時 一般'),
          price('adult', 'weekdayDay', 1520, '一般 13:00∼18:00(平日）'),
          price('adult', 'month', 13200, '全店共通フリーパス'),
        ],
      }),
    ];
    expect(buildTipDataSections('bouldering-pass-and-budget-guide', gyms, limited)).toEqual([]);
  });

  it('料金が足りないジムしか無ければ節を出さない', () => {
    expect(buildTipDataSections('bouldering-pass-and-budget-guide', gyms, [facts('a')])).toEqual([]);
  });
});

describe('buildTipDataSections: ロープの壁', () => {
  it('リード・トップロープ・オートビレイのあるジムを種類つきで並べる', () => {
    const gyms = [gym('a', 'Aジム'), gym('b', 'Bジム'), gym('c', 'Cジム')];
    const list = [
      facts('a', { disciplines: ['boulder', 'lead', 'autobelay'] }),
      facts('b', { disciplines: ['boulder', 'toprope'] }),
      facts('c', { disciplines: ['boulder'] }),
    ];
    const [sec] = buildTipDataSections('tokyo-lead-climbing-gyms-guide', gyms, list);
    expect(sec.heading).toContain('2店舗');
    expect(sec.bullets).toEqual(['Aジム: リード・オートビレイ', 'Bジム: トップロープ']);
    expect(sec.body).toContain('リードができるのは1店舗');
    expect(sec.body).toContain('オートビレイがあるのは1店舗');
  });
});

describe('buildTipDataSections: 子どもの利用', () => {
  it('利用できないジムの数と、子ども料金の最安を並べる', () => {
    const gyms = [gym('a', 'Aジム'), gym('b', 'Bジム'), gym('c', 'Cジム')];
    const list = [
      facts('a', {
        kids: { allowed: true, conditionJa: '小学生以上・保護者同伴' },
        prices: [price('junior', 'weekdayDay', 1300, '小学生 平日'), price('junior', 'weekendDay', 1500, '小学生 休日')],
      }),
      facts('b', { kids: { allowed: false, conditionJa: '小学生以下は利用できません。中学生から利用できます' } }),
      facts('c', { kids: { allowed: true } }),
    ];
    const [sec] = buildTipDataSections('kids-and-family-bouldering-tokyo', gyms, list);
    expect(sec.body).toContain('3店舗');
    expect(sec.body).toContain('Bジムは「小学生以下は利用できません。中学生から利用できます」と案内しています');
    expect(sec.body).toContain('子どもも利用できると案内しているのは2店舗');
    expect(sec.body).not.toContain('子どもは利用できない');
    expect(sec.bullets).toBeUndefined();
  });

  it('子ども料金は、東京都とそれ以外に分けて安い順に最寄り駅つきで並べる', () => {
    const kids = { allowed: true };
    const gyms = [gym('a', 'Aジム'), gym('b', 'Bジム'), gym('c', 'Cジム', { prefecture: '千葉県', nearestStation: '柏駅 徒歩4分 / 豊四季駅 徒歩9分' })];
    const list = [
      facts('a', { kids, prices: [price('junior', 'weekdayDay', 1300, '小学生 平日'), price('junior', 'weekendDay', 1500, '小学生 休日')] }),
      facts('b', { kids, prices: [price('kids', 'day', 1000, 'キッズ')] }),
      facts('c', { kids, prices: [price('kids', 'day', 900, '小学生')] }),
    ];
    const [, tokyo, others] = buildTipDataSections('kids-and-family-bouldering-tokyo', gyms, list);
    expect(tokyo.heading).toMatch(/東京都内.*2店舗/);
    expect(tokyo.bullets).toEqual(['Bジム: キッズ 1,000円｜荻窪駅 徒歩1分', 'Aジム: 小学生 平日 1,300円｜荻窪駅 徒歩1分']);
    expect(others.heading).toMatch(/神奈川.*1店舗/);
    expect(others.bullets).toEqual(['Cジム: 小学生 900円｜柏駅 徒歩4分']);
  });

  it('記事の要点に書いた店の数は、実データと合う', () => {
    const checked = loadGymFacts().filter((f) => f.kids);
    const priced = checked.filter((f) => f.prices.some((p) => p.audience === 'kids' || p.audience === 'junior'));
    const points = getClimbTipBySlug('kids-and-family-bouldering-tokyo')!.summaryPoints.join('');
    expect(points).toContain(`${checked.length}店のうち${checked.filter((f) => f.kids?.allowed).length}店は子どもも利用できる`);
    expect(points).toContain(`${checked.length}店のうち${priced.length}店は、公式サイトに子ども`);
  });
});

describe('buildTipDataSections: 仕事帰り', () => {
  it('平日の閉店が23時以降のジムを閉店時刻ごとにまとめる', () => {
    const late = { ...baseHours, fri: { open: '12:00', close: '26:00' } };
    const early = { ...baseHours, mon: { open: '12:00', close: '22:00' } };
    const closedMon = { ...baseHours, mon: null, tue: { open: '12:00', close: '23:30' }, wed: { open: '12:00', close: '23:30' }, thu: { open: '12:00', close: '23:30' }, fri: { open: '12:00', close: '23:30' } };
    const gyms = [
      gym('a', 'Aジム'),
      gym('b', 'Bジム', { regularHours: late }),
      gym('c', 'Cジム', { regularHours: early }),
      gym('d', 'Dジム', { regularHours: closedMon }),
    ];
    const list = [
      facts('a', { prices: [price('adult', 'evening', 1600, 'ナイト 一般')] }),
      facts('b', { prices: [price('adult', 'evening', 1800, 'ナイト 一般')] }),
    ];
    const [sec] = buildTipDataSections('bouldering-after-work-checklist', gyms, list);
    expect(sec.heading).toContain('3店舗');
    // 平日で一番早い閉店時刻でまとめる（b は月〜木が 23:00）
    expect(sec.bullets).toEqual(['23:30まで: Dジム', '23:00まで: Aジム、Bジム']);
    expect(sec.body).toContain('夜間料金を公式サイトに載せているのは2店舗');
    expect(sec.body).toContain('中央値は1,700円');
  });
});

describe('buildTipDataSections: 1人で行く', () => {
  const kanagawa = { prefecture: '神奈川県', nearestStation: '川崎駅 徒歩5分' } as const;
  const gyms = [gym('a', 'Aジム', { nearestStation: '四ツ谷駅 徒歩4分 / 麹町駅 徒歩6分' }), gym('b', 'Bジム'), gym('c', 'Cジム', kanagawa), gym('d', 'Dジム')];
  const pack = (amountYen: number, labelJa: string) => ({ firstTimePack: { amountYen, labelJa } });

  it('初回向けパックのあるジムを、東京都とそれ以外に分けて最寄り駅つきで並べる', () => {
    const list = [facts('a', pack(3300, 'お試し1日パック（一般）')), facts('b', pack(2750, '初めてパック')), facts('c', pack(2000, '体験コース')), facts('d')];
    const [tokyo, others] = buildTipDataSections('solo-bouldering-tips-and-gym-picks', gyms, list);
    expect(tokyo.heading).toMatch(/東京都内.*2店舗/);
    expect(tokyo.bullets).toEqual(['Bジム: 初めてパック 2,750円｜荻窪駅 徒歩1分', 'Aジム: お試し1日パック（一般） 3,300円｜四ツ谷駅 徒歩4分']);
    expect(others.heading).toMatch(/神奈川.*1店舗/);
    expect(others.bullets).toEqual(['Cジム: 体験コース 2,000円｜川崎駅 徒歩5分']);
  });

  it('オートビレイのあるジムは、別の節で都県ごとに並べる', () => {
    const list = [facts('a', { ...pack(3300, 'パック'), disciplines: ['boulder', 'autobelay'] }), facts('c', { disciplines: ['autobelay'] }), facts('d')];
    const sections = buildTipDataSections('solo-bouldering-tips-and-gym-picks', gyms, list);
    const autobelay = sections.find((x) => x.id === 'data-autobelay')!;
    expect(autobelay.bullets).toEqual(['東京都: Aジム', '神奈川県: Cジム']);
    expect(sections[0].body).not.toContain('オートビレイ');
  });

  it('該当するジムが無い節は出さない', () => {
    const sections = buildTipDataSections('solo-bouldering-tips-and-gym-picks', gyms, [facts('c', pack(2000, '体験コース'))]);
    expect(sections.map((x) => x.id)).toEqual(['data-first-time-packs-suburbs']);
  });
});

describe('実データ', () => {
  it('対象の 4 記事はどれも節を 1 つ以上持つ', () => {
    for (const slug of TIP_DATA_SECTION_SLUGS) {
      expect(getTipDataSections(slug).length, slug).toBeGreaterThan(0);
    }
  });

  it('対象外の記事には節を足さない', () => {
    expect(getTipDataSections('bouldering-first-time-guide')).toEqual([]);
  });

  it('月パスの計算は男性料金・通い放題パスで行う', () => {
    const facts = loadGymFacts();
    const [sec] = getTipDataSections('bouldering-pass-and-budget-guide');
    expect(sec.bullets?.join('')).not.toMatch(/回分/);
    for (const f of facts) {
      const day = f.prices.find((p) => p.audience === 'adult' && (p.plan === 'weekdayDay' || p.plan === 'day'));
      if (day) expect(day.labelJa, f.gymId).not.toContain('女性');
    }
  });

  it('PUMP2 川崎はロープの壁があるジムに入る', () => {
    const [sec] = getTipDataSections('tokyo-lead-climbing-gyms-guide');
    expect(sec.bullets?.some((b) => b.startsWith('PUMP2'))).toBe(true);
  });

  it('Dボルダリング横浜の深夜営業は「翌2:00」と書く', () => {
    const [sec] = getTipDataSections('bouldering-after-work-checklist');
    expect(sec.bullets?.[0]).toMatch(/^翌2:00まで: .*横浜/);
  });
});
