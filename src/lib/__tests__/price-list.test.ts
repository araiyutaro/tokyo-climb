import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { loadGymFacts } from '../gym-facts';
import { pickAdultDayPrice } from '../gym-price-helpers';
import { buildPriceList, filterPriceRows, sortPriceRows } from '../price-list';

describe('料金比較の一覧', () => {
  const { gyms } = loadDataset();
  const facts = loadGymFacts();
  const list = buildPriceList(gyms, facts);

  it('大人の1日料金が取れるジムだけを、安い順に並べる', () => {
    const expected = facts.filter((f) => pickAdultDayPrice(f)).length;
    expect(list.rows).toHaveLength(expected);
    expect(list.rows.length).toBeGreaterThan(50);
    const amounts = list.rows.map((r) => r.dayPrice.amountYen);
    expect(amounts).toEqual([...amounts].sort((a, b) => a - b));
  });

  it('各行の金額とラベルは gym-facts.json の値そのまま', () => {
    for (const row of list.rows) {
      const f = facts.find((x) => x.gymId === row.gymId)!;
      expect(row.dayPrice).toEqual(pickAdultDayPrice(f));
      expect(row.registrationFeeYen).toBe(f.registrationFeeYen);
      expect(row.rentalShoesYen).toBe(f.rentalShoesYen);
      expect(row.name).toBe(gyms.find((g) => g.id === row.gymId)!.name);
    }
  });

  it('最安・中央値・最高の1日料金を集計する', () => {
    const amounts = list.rows.map((r) => r.dayPrice.amountYen);
    expect(list.stats.min).toBe(Math.min(...amounts));
    expect(list.stats.max).toBe(Math.max(...amounts));
    expect(list.stats.count).toBe(list.rows.length);
    expect(list.stats.median).toBeGreaterThanOrEqual(list.stats.min);
    expect(list.stats.median).toBeLessThanOrEqual(list.stats.max);
  });

  it('キッズ可・駐車場あり・シャワーありで絞り込める（記録が無いジムは除く）', () => {
    const kids = filterPriceRows(list.rows, { kids: true, parking: false, shower: false });
    expect(kids.length).toBeGreaterThan(0);
    expect(kids.every((r) => r.kidsAllowed === true)).toBe(true);
    const both = filterPriceRows(list.rows, { kids: true, parking: true, shower: false });
    expect(both.every((r) => r.kidsAllowed === true && r.parking === true)).toBe(true);
    expect(filterPriceRows(list.rows, { kids: false, parking: false, shower: false })).toEqual(list.rows);
  });

  it('登録料の安い順に並べ替えられ、登録料の記録が無いジムは最後に回す', () => {
    const sorted = sortPriceRows(list.rows, 'registration');
    const withFee = sorted.filter((r) => r.registrationFeeYen !== undefined);
    const fees = withFee.map((r) => r.registrationFeeYen!);
    expect(fees).toEqual([...fees].sort((a, b) => a - b));
    const firstMissing = sorted.findIndex((r) => r.registrationFeeYen === undefined);
    if (firstMissing >= 0) expect(sorted.slice(firstMissing).every((r) => r.registrationFeeYen === undefined)).toBe(true);
    expect(sortPriceRows(list.rows, 'day')).toEqual(list.rows);
  });
});
