import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { GYM_MEMBERSHIPS, MEMBERSHIP_FIELDS, buildMembershipRows } from '@/lib/gym-memberships';
import { getTipDataSections } from '@/lib/tip-data-sections';
import { getAllClimbTips, getClimbTipBySlug } from '@/lib/tips';

const SLUG = 'bouldering-gym-membership-ticket-rules';
const gyms = loadDataset().gyms;
const entries = Object.entries(GYM_MEMBERSHIPS);
const numbers = (s: string) => [...s.normalize('NFKC').replace(/,/g, '').matchAll(/\d+/g)].map(([n]) => n);

describe('回数券・月パス・休会退会・再入場・駐輪場の案内', () => {
  it.each(entries)('%s: 掲載ジムで、数字が公式の記載にあり、出典がある', (id, item) => {
    expect(gyms.some((g) => g.id === id)).toBe(true);
    const source = numbers(item.text);
    const rows = buildMembershipRows(id);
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
    expect(buildMembershipRows('no-such-gym')).toEqual([]);
  });
});

describe('回数券・月パスの決まりの記事', () => {
  it.each(MEMBERSHIP_FIELDS)('$heading の節に、確認できたジムを全部挙げる', ({ key, heading }) => {
    const rows = gyms.filter((g) => GYM_MEMBERSHIPS[g.id]?.[key]);
    const section = getTipDataSections(SLUG).find((s) => s.id === `data-membership-${key}`);
    expect(rows.length).toBeGreaterThan(0);
    expect(section?.heading).toBe(`${heading}の案内があるジム（${rows.length}店舗）`);
    for (const g of rows) expect(section?.bullets?.join('\n')).toContain(g.name);
  });

  it('記載が無いことの意味を書く', () => {
    expect(JSON.stringify(getTipDataSections(SLUG))).toContain('とは限りません');
  });

  it('申し込む前に確かめることを書き、ほかの記事からリンクされている', () => {
    const text = JSON.stringify(getClimbTipBySlug(SLUG));
    for (const w of ['回数券', '月パス', '有効期限', '自動', '退会', '休会', '再入場', '駐輪', '返金']) expect(text).toContain(w);
    const linked = getAllClimbTips().filter((t) => t.relatedTipSlugs.includes(SLUG)).map((t) => t.slug);
    expect(linked).toContain('bouldering-pass-and-budget-guide');
    expect(linked.length).toBeGreaterThanOrEqual(3);
  });

  it('要点の店舗数が、データから数えた値と合う', () => {
    const tickets = entries.filter(([, r]) => r.ticket !== '').length;
    expect(getClimbTipBySlug(SLUG)?.summaryPoints.join('\n')).toContain(`回数券の案内があるジムは${tickets}店舗`);
  });
});
