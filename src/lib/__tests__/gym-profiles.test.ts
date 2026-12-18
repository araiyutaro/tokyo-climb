import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import { PROFILE_UNREADABLE_GYM_IDS, getGymEditorialProfile, loadGymProfiles } from '../gym-profiles';
import { GymProfileSchema } from '../schema';
import { AREA_LABEL_MAP } from '../ui-helpers';
import { getClimbTipBySlug } from '../tips';

describe('GymProfileSchema', () => {
  const base = {
    gymId: 'example-gym',
    checkedAt: '2026-12-18',
    sourceUrls: ['https://example-gym.jp/'],
    summary: '新宿駅から徒歩5分のボルダリングジムです。2フロアに壁があります。',
    wallHighlights: ['新宿駅から徒歩5分', '2フロアの壁', 'キッズ壁あり'],
  };

  it('出典と確認日のある紹介文は通り、出典が無いものや特徴が 3 件でないものは弾く', () => {
    expect(GymProfileSchema.parse(base).gymId).toBe('example-gym');
    expect(GymProfileSchema.safeParse({ ...base, sourceUrls: [] }).success).toBe(false);
    expect(GymProfileSchema.safeParse({ ...base, wallHighlights: ['a', 'b'] }).success).toBe(false);
  });
});

describe('getGymEditorialProfile', () => {
  const { gyms } = loadDataset();

  it('紹介文の記録が無いジムでは、駅とエリアだけの短い紹介にし、推測や一般論を足さない', () => {
    const gym = { ...gyms[0], id: 'no-profile-gym', name: 'サンプルジム', nearestStation: '新宿駅 徒歩5分' };
    const profile = getGymEditorialProfile(gym);
    expect(profile.summary).toBe(`サンプルジムは、${AREA_LABEL_MAP[gym.area]}エリアのクライミングジムです。最寄り駅は「新宿駅 徒歩5分」です。`);
    expect(profile.wallHighlights).toEqual([]);
    expect(profile.bestFor).toBeUndefined();
    expect(profile.visitTips).toBeUndefined();
    expect(profile.sourceUrls).toEqual([]);
  });
});

describe('data/gym-profiles.json（実データ）', () => {
  const { gyms } = loadDataset();
  const byId = new Map(gyms.map((g) => [g.id, g]));
  const profiles = loadGymProfiles();

  it('公式サイトを取得できなかったジムを除き、全ジムに紹介文がある', () => {
    const missing = gyms.map((g) => g.id).filter((id) => !profiles.some((p) => p.gymId === id));
    expect(missing.filter((id) => !PROFILE_UNREADABLE_GYM_IDS.includes(id))).toEqual([]);
  });

  it('掲載中のジムだけを指し、同じジムが 2 回出ない', () => {
    const ids = profiles.map((p) => p.gymId);
    expect(ids.filter((id) => !byId.has(id))).toEqual([]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('出典 URL は、そのジムの公式サイトと同じドメイン', () => {
    const host = (u: string) => new URL(u).hostname.replace(/^www\./, '');
    const offenders = profiles.flatMap((p) =>
      p.sourceUrls.filter((u) => host(u) !== host(byId.get(p.gymId)!.links.website)).map((u) => `${p.gymId}: ${u}`),
    );
    expect(offenders).toEqual([]);
  });

  it('紹介文は店舗ごとに違い、公式に無い評価の決まり文句を使わない', () => {
    expect(new Set(profiles.map((p) => p.summary)).size).toBe(profiles.length);
    const banned = /日本屈指|ワールドカップ級|辛口|本格派|愛され|混みやす|狙い目|クライマー目線/;
    const offenders = profiles.flatMap((p) =>
      [p.summary, p.bestFor ?? '', ...(p.visitTips ?? []), p.resetPattern ?? '', ...p.wallHighlights]
        .filter((t) => banned.test(t))
        .map((t) => `${p.gymId}: ${t}`),
    );
    expect(offenders).toEqual([]);
  });

  it('紹介文は 60 字以上で、特徴はちょうど 3 件', () => {
    for (const p of profiles) {
      expect(p.summary.length, p.gymId).toBeGreaterThanOrEqual(60);
      expect(p.wallHighlights, p.gymId).toHaveLength(3);
    }
  });
});

describe('tips guides', () => {
  it('ensures the 6 flagship Japanese tips guides have deep multi-section content', () => {
    const coreSlugs = [
      'bouldering-first-time-guide',
      'bouldering-grades-explained',
      'climbing-gym-etiquette',
      'hold-change-strategy',
      'first-climbing-shoes-guide',
      'chalk-and-skincare-tips',
    ];

    for (const slug of coreSlugs) {
      const tip = getClimbTipBySlug(slug);
      expect(tip, `Missing core tip ${slug}`).toBeDefined();
      expect(tip!.sections.length, `${slug} should have at least 4 sections`).toBeGreaterThanOrEqual(4);
      expect(tip!.faqs.length, `${slug} should have at least 3 FAQs`).toBeGreaterThanOrEqual(3);

      const visibleChars =
        tip!.summaryPoints.join('').length +
        tip!.sections
          .map((s) => s.heading + s.body + (s.bullets?.join('') ?? '') + (s.tipBox ?? ''))
          .join('').length +
        tip!.faqs.map((f) => f.question + f.answer).join('').length;

      expect(visibleChars, `${slug} visible Japanese text should be >= 1400 chars`).toBeGreaterThanOrEqual(1400);
    }
  });
});
