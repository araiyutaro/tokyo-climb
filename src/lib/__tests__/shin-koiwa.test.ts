import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { EN_GYM_PROFILES } from '../i18n-en';
import { loadGymProfiles } from '../gym-profiles';

const GYM_EDITORIAL_PROFILES = Object.fromEntries(loadGymProfiles().map((p) => [p.gymId, p]));

const { gyms } = loadDataset();

// https://www.d-b-c.jp/top/shin-koiwa/ （2026-12-16 確認）
// 「〒132-0021 東京都江戸川区中央4-15-13」「JR総武線「新小岩」駅南口より徒歩12分」
// 「＜月パス会員利用可能時間＞24時間（年中無休）」
// 「＜都度利用受付時間＞平日 13:00～22:00（L.O.なし）土日祝 11:00～20:00（L.O.18:00）」
describe('ディーボルダリングプラス新小岩', () => {
  const gym = gyms.find((g) => g.id === 'dbouldering-shinkoiwa');

  it('所在地・最寄駅を掲載する', () => {
    expect(gym?.chain).toBe('D.Bouldering');
    expect(gym?.address).toContain('江戸川区中央4-15-13');
    expect(gym?.nearestStation).toContain('新小岩駅 南口 徒歩12分');
  });

  it('営業時間は都度利用の受付時間で、会員の 24 時間利用と混同しない', () => {
    const h = gym!.regularHours;
    for (const day of ['mon', 'tue', 'wed', 'thu', 'fri'] as const) {
      expect(h[day]).toEqual({ open: '13:00', close: '22:00' });
    }
    for (const day of ['sat', 'sun', 'holiday'] as const) {
      expect(h[day]).toEqual({ open: '11:00', close: '20:00' });
    }
    expect(gym?.notes).toContain('月パス会員');
    expect(gym?.notes).toContain('最終受付18:00');
  });

  it('日英の紹介文がある', () => {
    expect(GYM_EDITORIAL_PROFILES['dbouldering-shinkoiwa']?.summary).toContain('新小岩');
    expect(EN_GYM_PROFILES['dbouldering-shinkoiwa']?.enStation).toContain('12 min');
    expect(EN_GYM_PROFILES['dbouldering-shinkoiwa']?.enHighlight).toContain('members');
  });

  it('閉店した旧グリーンアローは復活させない', () => {
    expect(gyms.some((g) => g.id.startsWith('greenarrow'))).toBe(false);
  });
});

describe('総店舗数の表記', () => {
  const files = [
    'src/app/features/page.tsx',
    'src/app/hold-changes/page.tsx',
    'src/app/layout.tsx',
    'src/app/manifest.ts',
    'src/app/tips/[slug]/opengraph-image.tsx',
    'src/lib/features.ts',
    'src/lib/seo-geo.ts',
    'src/lib/tips.ts',
  ];

  // src/app/page.tsx と src/app/en/page.tsx は件数をデータから計算する（en 側は en-visitor-guide.test.ts で検査）
  it.each(files)('%s は掲載データの件数と一致する', (file) => {
    const text = readFileSync(file, 'utf8');
    const counts = [
      ...text.matchAll(/(?:全|東京|近郊|ボルダリングジム)(\d{2,})(?:店舗|ジム)|(\d{2,}) Gyms/g),
    ]
      .map((m) => Number(m[1] ?? m[2]))
      .filter((n) => n >= 50); // チェーン別などの内訳の件数は除く
    expect(counts.length).toBeGreaterThan(0);
    expect(new Set(counts)).toEqual(new Set([gyms.length]));
  });
});
