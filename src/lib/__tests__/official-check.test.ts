import { describe, expect, it } from 'vitest';
import { OfficialCheckSchema } from '../schema';
import { buildOfficialCheckLabel } from '../official-check';
import { loadDataset } from '../data';

const check = {
  item: 'access' as const,
  checkedAt: '2026-12-11',
  sourceUrls: ['https://example-gym.jp/access/'],
};

describe('OfficialCheckSchema', () => {
  it('項目・確認日・出典 URL がそろっていれば通る', () => {
    expect(OfficialCheckSchema.parse(check).item).toBe('access');
  });

  it('出典が無い、日付の形式が違う、未知の項目は弾く', () => {
    expect(OfficialCheckSchema.safeParse({ ...check, sourceUrls: [] }).success).toBe(false);
    expect(OfficialCheckSchema.safeParse({ ...check, checkedAt: '2026/12/11' }).success).toBe(false);
    expect(OfficialCheckSchema.safeParse({ ...check, item: 'all' }).success).toBe(false);
  });
});

describe('buildOfficialCheckLabel', () => {
  it('確認した項目を決まった順で、項目ごとの確認日つきで並べる', () => {
    expect(
      buildOfficialCheckLabel([
        { item: 'yearEnd', checkedAt: '2026-12-13', sourceUrls: ['https://example-gym.jp/news/1'] },
        check,
        { item: 'address', checkedAt: '2026-12-11', sourceUrls: ['https://example-gym.jp/'] },
      ]),
    ).toBe(
      '公式サイトで確認した項目：住所（2026年12月11日）・最寄駅（2026年12月11日）・年末年始の営業（2026年12月13日）',
    );
  });

  it('確認記録が無いジムは null を返す（確認済みと見せない）', () => {
    expect(buildOfficialCheckLabel(undefined)).toBeNull();
    expect(buildOfficialCheckLabel([])).toBeNull();
  });
});

describe('実データの確認記録', () => {
  const { gyms } = loadDataset();

  it('同じ項目を二重に持たない', () => {
    for (const g of gyms) {
      const checks = g.officialChecks ?? [];
      expect(new Set(checks.map((c) => c.item)).size, g.id).toBe(checks.length);
    }
  });

  it('監査で照合したジムに確認記録が入っている', () => {
    expect(gyms.filter((g) => (g.officialChecks ?? []).length > 0).length).toBeGreaterThanOrEqual(30);
  });
});
