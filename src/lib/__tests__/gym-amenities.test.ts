import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { GYM_AMENITIES, AMENITY_FIELDS, buildAmenityRows } from '@/lib/gym-amenities';
import { getTipDataSections } from '@/lib/tip-data-sections';
import { getAllClimbTips, getClimbTipBySlug } from '@/lib/tips';

const SLUG = 'bouldering-gym-shower-locker-payment-board';
const gyms = loadDataset().gyms;
const entries = Object.entries(GYM_AMENITIES);
const numbers = (s: string) => [...s.normalize('NFKC').replace(/,/g, '').matchAll(/\d+/g)].map(([n]) => n);

describe('シャワー・ロッカー・トレーニング・支払い・飲食の案内', () => {
  it.each(entries)('%s: 掲載ジムで、数字が公式の記載にあり、出典がある', (id, item) => {
    expect(gyms.some((g) => g.id === id)).toBe(true);
    const source = numbers(item.text);
    const rows = buildAmenityRows(id);
    expect(rows.length).toBeGreaterThan(0);
    for (const { text } of rows) {
      for (const n of numbers(text)) expect(source, `${text} の ${n}`).toContain(n);
      expect(text).not.toMatch(/みられる|と思われ|かもしれ|記載なし|です。|ます。/);
    }
    expect(item.sources.length).toBeGreaterThan(0);
    for (const url of item.sources) expect(url).toMatch(/^https?:\/\//);
    expect(item.checkedAt).toBe('2026-12-27');
  });

  it('確認できていないジムは行を作らない', () => {
    expect(buildAmenityRows('no-such-gym')).toEqual([]);
  });
});

describe('ジムの設備と支払い方法の記事', () => {
  it.each(AMENITY_FIELDS)('$heading の節に、確認できたジムを全部挙げる', ({ key, heading }) => {
    const rows = gyms.filter((g) => GYM_AMENITIES[g.id]?.[key]);
    const section = getTipDataSections(SLUG).find((s) => s.id === `data-amenity-${key}`);
    expect(rows.length).toBeGreaterThan(0);
    expect(section?.heading).toBe(`${heading}の案内があるジム（${rows.length}店舗）`);
    for (const g of rows) expect(section?.bullets?.join('\n')).toContain(g.name);
  });

  it('記載が無いことの意味を書く', () => {
    expect(JSON.stringify(getTipDataSections(SLUG))).toContain('とは限りません');
  });

  it('行く前に確かめることを書き、ほかの記事からリンクされている', () => {
    const text = JSON.stringify(getClimbTipBySlug(SLUG));
    for (const w of ['シャワー', '更衣室', 'ロッカー', '貴重品', '現金', 'キャッシュレス', 'MoonBoard', 'Kilter', '飲食']) expect(text).toContain(w);
    const linked = getAllClimbTips().filter((t) => t.relatedTipSlugs.includes(SLUG)).map((t) => t.slug);
    expect(linked).toContain('bouldering-after-work-checklist');
    expect(linked.length).toBeGreaterThanOrEqual(3);
  });

  it('要点の店舗数が、データから数えた値と合う', () => {
    const showers = entries.filter(([, r]) => /シャワー/.test(r.shower) && !/シャワーはない|使用中止/.test(r.shower)).length;
    expect(getClimbTipBySlug(SLUG)?.summaryPoints.join('\n')).toContain(`使えるシャワーの案内があるジムは${showers}店舗`);
  });
});
