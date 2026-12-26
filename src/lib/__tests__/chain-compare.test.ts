import { describe, expect, it } from 'vitest';
import { buildChainCompareRows, CHAIN_COMPARE_SLUGS } from '../chain-compare';
import { loadDataset } from '../data';
import { CLIMB_FEATURES, filterGymsByFeature, getClimbFeatureBySlug } from '../features';
import overrides from '../../../data/overrides.json';

const rowsOf = (slug: string) => buildChainCompareRows(filterGymsByFeature(getClimbFeatureBySlug(slug)!, loadDataset().gyms));
const row = (slug: string, id: string) => rowsOf(slug).find((r) => r.gym.id === id)!;

describe('チェーン別特集の比較表', () => {
  it('チェーンの特集だけに出し、掲載店舗をすべて並べる', () => {
    expect([...CHAIN_COMPARE_SLUGS].sort()).toEqual(['basecamp-dbouldering', 'bpump', 'dbouldering', 'noborock', 'rocky']);
    expect(rowsOf('noborock')).toHaveLength(8);
    expect(rowsOf('bpump')).toHaveLength(5);
  });

  it('平日と土日祝の1日料金を分け、昼間だけ・女性だけの料金を使わない', () => {
    expect(row('noborock', 'noborock-shibuya')).toMatchObject({ weekdayPriceYen: 1890, weekendPriceYen: 2190, rentalShoesYen: 300 });
    expect(row('bpump', 'bpump-ogikubo')).toMatchObject({ weekdayPriceYen: 2530, weekendPriceYen: 2530, registrationFeeYen: 2200 });
    expect(row('bpump', 'bpump-akiba')).toMatchObject({ weekdayPriceYen: 2420, weekendPriceYen: 2420 });
    // 「通日(10:00~CLOSE)」は時間限定ではなく1日料金
    expect(row('bpump', 'pump2-kawasaki').weekendPriceYen).toBe(2420);
  });

  it('曜日別の営業時間と定休日を出す', () => {
    expect(row('noborock', 'noborock-mizonokuchi').hours).toEqual({ weekday: '10:00〜23:00（水曜定休）', saturday: '10:00〜20:00', sunday: '10:00〜19:00' });
    expect(row('bpump', 'bpump-akiba').hours).toEqual({ weekday: '12:00〜23:00', saturday: '11:00〜21:00', sunday: '10:00〜21:00' });
  });
});

describe('B-PUMP・NOBOROCK の使い分けの節', () => {
  const sections = (slug: string) => getClimbFeatureBySlug(slug)?.sections ?? [];

  it('公式の全店舗であることを題名に書き、節には公式サイトの出典を付ける', () => {
    expect(getClimbFeatureBySlug('bpump')?.title).toContain('全5店舗');
    expect(getClimbFeatureBySlug('noborock')?.title).toContain('全8店舗');
    expect(sections('bpump').length).toBeGreaterThanOrEqual(3);
    expect(sections('noborock').length).toBeGreaterThanOrEqual(3);
    for (const s of CLIMB_FEATURES.flatMap((f) => f.sections ?? [])) {
      expect(s.sources.length).toBeGreaterThan(0);
      for (const { url } of s.sources) expect(url).toMatch(/^https:\/\/(pump-climbing|noborock-climbing)\.com\//);
    }
  });

  it('子どもの利用時間と2店目の費用を書く', () => {
    const pump = JSON.stringify(sections('bpump'));
    for (const t of ['18:30', '15:00', '21:30', '1,100円', '17,160円']) expect(pump).toContain(t);
    const nobo = JSON.stringify(sections('noborock'));
    for (const t of ['10:00〜19:00', '13時', '21時', '6,980円', '8,000円', '制限解除試験']) expect(nobo).toContain(t);
  });
});

it('B-PUMP 横浜は12/31〜1/2が休業（公式の年末年始案内）', () => {
  const closed = overrides.events.find((e) => e.gymId === 'bpump-yokohama' && e.type === 'closed');
  expect(closed).toMatchObject({ startDate: '2026-12-31', endDate: '2027-01-02' });
});
