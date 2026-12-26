import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { ALONE_LABELS, ALONE_ORDER, GYM_REGISTRATION } from '@/lib/gym-registration';
import { getTipDataSections } from '@/lib/tip-data-sections';
import { getAllClimbTips, getClimbTipBySlug } from '@/lib/tips';

const SLUG = 'bouldering-gym-registration-minor-consent';
const gyms = loadDataset().gyms;
const entries = Object.entries(GYM_REGISTRATION);
const numbers = (s: string) => [...s.normalize('NFKC').replace(/,/g, '').matchAll(/\d+/g)].map(([n]) => n);

describe('ジムの初回の登録と未成年の条件', () => {
  it.each(entries)('%s: 掲載ジムで、数字が公式の記載にある', (id, r) => {
    expect(gyms.some((g) => g.id === id)).toBe(true);
    const source = numbers(r.text);
    for (const s of [r.register, r.consent, r.age, r.lesson]) {
      for (const n of numbers(s)) expect(source, `${s} の ${n}`).toContain(n);
      expect(s).not.toMatch(/みられる|と思われ|かもしれ|記載なし|です。|ます。/);
    }
    expect(`${r.register}${r.consent}${r.age}${r.lesson}`.length).toBeGreaterThan(5);
    expect(r.sources.length).toBeGreaterThan(0);
    for (const url of r.sources) expect(url).toMatch(/^https?:\/\//);
    expect(r.checkedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it('掲載ジムの大半で確認できている', () => {
    expect(entries.length).toBeGreaterThanOrEqual(gyms.length * 0.7);
  });
});

describe('初回の登録と同意書の記事', () => {
  const inGroup = (key: string) => gyms.filter((g) => GYM_REGISTRATION[g.id]?.alone === key);

  it('保護者なしで行ける学年ごとに、確認できたジムを全部挙げる', () => {
    const sections = getTipDataSections(SLUG);
    for (const key of ALONE_ORDER) {
      const rows = inGroup(key);
      const section = sections.find((s) => s.id === `data-alone-${key}`);
      if (rows.length === 0) {
        expect(section).toBeUndefined();
        continue;
      }
      expect(section?.heading).toContain(ALONE_LABELS[key]);
      expect(section?.heading).toContain(`${rows.length}店舗`);
      for (const g of rows) expect(section?.bullets?.join('\n')).toContain(g.name);
    }
  });

  it('保護者の署名・同意書を確認できたジムを全部挙げる', () => {
    const rows = gyms.filter((g) => GYM_REGISTRATION[g.id]?.consent);
    const section = getTipDataSections(SLUG).find((s) => s.id === 'data-consent');
    expect(section?.heading).toContain(`${rows.length}店舗`);
    for (const g of rows) expect(section?.bullets?.join('\n')).toContain(g.name);
    expect(section?.body).toContain('とは限りません');
  });

  it('準備に必要なことを書き、ほかの記事からリンクされている', () => {
    const text = JSON.stringify(getClimbTipBySlug(SLUG));
    for (const w of ['同意書', '誓約書', '保護者', '18歳未満', '登録料']) expect(text).toContain(w);
    expect(getAllClimbTips().filter((t) => t.relatedTipSlugs.includes(SLUG)).length).toBeGreaterThanOrEqual(3);
  });

  it('題名と要点の店舗数が、データから数えた値と合う', () => {
    const tip = getClimbTipBySlug(SLUG)!;
    const required = entries.filter(([, r]) => r.consent && !r.consent.includes('みなされる'));
    const points = tip.summaryPoints.join('\n');
    expect(tip.title).toContain(`${entries.length}店`);
    expect(points).toContain(`${entries.length}店のうち${required.length}店`);
    expect(points).toContain(`${inGroup('junior').length}店が中学生から、${inGroup('high').length}店が高校生から`);
    expect(points).toContain(`ジムも${inGroup('elementary-upper').length}店ある`);
  });
});
