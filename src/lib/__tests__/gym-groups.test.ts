import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { GROUP_KIND_LABELS, GROUP_KIND_ORDER, GYM_GROUPS, buildGroupRows } from '@/lib/gym-groups';
import { getTipDataSections } from '@/lib/tip-data-sections';
import { getAllClimbTips, getClimbTipBySlug } from '@/lib/tips';

const SLUG = 'bouldering-gym-private-rental-group-discount';
const gyms = loadDataset().gyms;
const entries = Object.entries(GYM_GROUPS);
const numbers = (s: string) => [...s.normalize('NFKC').replace(/,/g, '').matchAll(/\d+/g)].map(([n]) => n);

describe('貸切・団体の案内', () => {
  it.each(entries)('%s: 掲載ジムで、数字が公式の記載にあり、出典がある', (id, item) => {
    expect(gyms.some((g) => g.id === id)).toBe(true);
    const source = numbers(item.text);
    const rows = buildGroupRows(id);
    expect(rows.length).toBeGreaterThan(0);
    for (const { text } of rows) {
      for (const n of numbers(text)) expect(source, `${text} の ${n}`).toContain(n);
      expect(text).not.toMatch(/みられる|と思われ|かもしれ|記載なし|です。|ます。/);
    }
    expect(item.sources.length).toBeGreaterThan(0);
    for (const url of item.sources) expect(url).toMatch(/^https?:\/\//);
    expect(item.checkedAt).toBe('2026-12-27');
  });

  it('分類は、書かれている内容と合う', () => {
    for (const [id, item] of entries) {
      if (item.kind === 'charter') expect(item.charter, id).not.toBe('');
      if (item.kind === 'group') expect(item.group + item.booking + item.team, id).not.toBe('');
      if (item.kind === 'contact') expect(item.booking, id).not.toBe('');
      if (item.kind === 'unknown') expect(item.charter + item.group + item.booking + item.team, id).toBe('');
    }
  });

  it('確認できていないジムは行を作らない', () => {
    expect(buildGroupRows('no-such-gym')).toEqual([]);
  });
});

describe('貸切・団体割引の記事', () => {
  it('分類ごとに、確認できたジムを全部挙げる', () => {
    const sections = getTipDataSections(SLUG);
    for (const kind of GROUP_KIND_ORDER) {
      const rows = gyms.filter((g) => GYM_GROUPS[g.id]?.kind === kind);
      const section = sections.find((s) => s.id === `data-group-${kind}`);
      if (rows.length === 0) {
        expect(section).toBeUndefined();
        continue;
      }
      expect(section?.heading).toBe(`${GROUP_KIND_LABELS[kind]}（${rows.length}店舗）`);
      for (const g of rows) expect(section?.bullets?.join('\n')).toContain(g.name);
    }
    expect(JSON.stringify(sections)).toContain('とは限りません');
  });

  it('申し込む前に確かめることを書き、ほかの記事からリンクされている', () => {
    const text = JSON.stringify(getClimbTipBySlug(SLUG));
    for (const w of ['貸切', '団体', '登録料', 'レンタル', '予約', '誓約書', 'サークル']) expect(text).toContain(w);
    expect(getAllClimbTips().filter((t) => t.relatedTipSlugs.includes(SLUG)).length).toBeGreaterThanOrEqual(3);
  });

  it('要点の店舗数が、データから数えた値と合う', () => {
    const count = (kind: string) => entries.filter(([, r]) => r.kind === kind).length;
    expect(getClimbTipBySlug(SLUG)?.summaryPoints.join('\n')).toContain(`貸切の案内があるジムは${count('charter')}店舗`);
  });
});
