import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { getGymFacts } from '../gym-facts';
import { GYM_MEMBERSHIPS } from '../gym-memberships';
import { pickAdultDayPrice } from '../gym-price-helpers';
import { loadGymProfiles } from '../gym-profiles';

/** 2026-12-18 に https://nrg-climbing.jp/kashiwa/price/ ほかで確認した値 */
describe('エナジークライミングジム 柏の料金・設備', () => {
  const facts = getGymFacts('energy-kashiwa');

  it('料金ページの値が登録されている', () => {
    expect(facts).not.toBeNull();
    expect(facts!.registrationFeeYen).toBe(1000);
    expect(facts!.rentalShoesYen).toBe(330);
    expect(facts!.rentalChalkYen).toBe(110);
    expect(facts!.firstTimePack?.amountYen).toBe(3520);
    expect(facts!.prices.map((p) => p.amountYen).sort((a, b) => a - b)).toEqual([
      1430, 1540, 1540, 1540, 1870, 1980, 13500,
    ]);
  });

  it('大人の 1 日料金は昼割を除いた平日 1 日利用（1,870 円）', () => {
    expect(pickAdultDayPrice(facts!)?.amountYen).toBe(1870);
  });

  it('子どもは保護者同伴、駐車場と更衣室がある', () => {
    expect(facts!.kids).toEqual({ allowed: true, conditionJa: '小学生以上のお子様も保護者同伴で利用できます' });
    expect(facts!.parking).toBe(true);
    expect(facts!.lockerRoom).toBe(true);
  });
});

/** 2026-12-30 に https://nrg-climbing.jp/kashiwa/ と /beginners/ で確認した内容 */
describe('エナジークライミングジム 柏の紹介文', () => {
  const profile = loadGymProfiles().find((p) => p.gymId === 'energy-kashiwa');

  it('毎月替わるマンスリー壁と、課題が4〜5か月残る壁を書く', () => {
    expect(profile?.summary).toContain('マンスリー壁');
    expect(profile?.summary).toContain('100°・110°・120°');
    expect(profile?.resetPattern).toContain('毎月');
    expect(profile?.resetPattern).toContain('4〜5か月');
    expect(profile?.visitTips?.join('')).toContain('1,210円');
  });

  it('プリペイドカードは、公式の2つのページで額が違うことを書く', () => {
    expect(GYM_MEMBERSHIPS['energy-kashiwa'].ticket).toContain('23,000円');
  });
});

describe('ジムの注記', () => {
  it('公式に根拠の無い「老舗」「屈指」を使わない', () => {
    expect(loadDataset().gyms.filter((g) => /老舗|屈指/.test(g.notes ?? '')).map((g) => g.id)).toEqual([]);
  });
});
