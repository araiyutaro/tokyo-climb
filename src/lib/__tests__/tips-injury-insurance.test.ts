import { describe, expect, it } from 'vitest';
import { getAllClimbTips, getClimbTipBySlug } from '@/lib/tips';

const SLUG = 'bouldering-injury-accident-insurance';

describe('ボルダリングのけが・事故と保険の記事', () => {
  const tip = getClimbTipBySlug(SLUG);
  const text = JSON.stringify(tip);

  it('事故の件数は、集計の期間と一緒に書く', () => {
    const accidents = JSON.stringify(tip?.sections.find((s) => s.id === 'accidents'));
    for (const w of ['26件', '2011年2月', '2024年10月', '12件', '64％', '岩場']) expect(accidents).toContain(w);
    expect(accidents).toContain('https://www.cao.go.jp/consumer/content/20250804_iken2.pdf');
  });

  it('スポーツ安全保険は、人数・区分・対象外を書く', () => {
    const section = JSON.stringify(tip?.sections.find((s) => s.id === 'sports-anzen'));
    for (const w of ['4名以上', '団体', '2,000円', '5,000円', '800円', '1,450円', '往復', '2027年3月31日']) {
      expect(section, w).toContain(w);
    }
    expect(text).toContain('疲労骨折');
    expect(text).toContain('山岳登はん');
  });

  it('個人で入る場合の例は、会員向けであることと受付の状況を書く', () => {
    const section = JSON.stringify(tip?.sections.find((s) => s.id === 'individual'));
    for (const w of ['日山協山岳共済会', '会員', '6,290円', '5メートル以下', '2月中旬']) expect(section, w).toContain(w);
  });

  it('保険をすすめる書き方や、補償を約束する書き方をしない', () => {
    for (const w of ['おすすめの保険', '必ず補償', '絶対に', '加入すべき', '最安']) expect(text).not.toContain(w);
    expect(text).toContain('約款');
  });

  it('すべての節に出典があり、ほかの記事からリンクされている', () => {
    for (const s of tip?.sections ?? []) expect(s.sources?.length ?? 0, s.id).toBeGreaterThan(0);
    expect(tip?.sections.length).toBeGreaterThanOrEqual(5);
    expect(getAllClimbTips().filter((t) => t.relatedTipSlugs.includes(SLUG)).length).toBeGreaterThanOrEqual(3);
  });
});
