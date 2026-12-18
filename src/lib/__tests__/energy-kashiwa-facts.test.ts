import { describe, expect, it } from 'vitest';
import { getGymFacts } from '../gym-facts';
import { pickAdultDayPrice } from '../gym-price-helpers';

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
