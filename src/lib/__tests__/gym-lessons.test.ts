import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { GYM_LESSONS, GYM_LESSON_KIND_LABELS, GYM_LESSON_KIND_ORDER, type GymLessonKind } from '@/lib/gym-lessons';
import { getTipDataSections } from '@/lib/tip-data-sections';
import { getAllClimbTips, getClimbTipBySlug } from '@/lib/tips';

const SLUG = 'climbing-lessons-for-adults-tokyo';
const gyms = loadDataset().gyms;
const entries = Object.entries(GYM_LESSONS).flatMap(([id, list]) => list.map((l) => [`${id} ${l.name}`, id, l] as const));
const yen = (s: string) => [...s.normalize('NFKC').replace(/[,，]/g, '').matchAll(/\d{3,}/g)].map(([n]) => Number(n));
const having = (kind: GymLessonKind) => Object.keys(GYM_LESSONS).filter((id) => GYM_LESSONS[id].some((l) => l.kind === kind));

describe('ジムの大人向けの講習', () => {
  it.each(entries)('%s: 掲載ジムで、料金の数字が公式の記載にある', (_label, id, l) => {
    expect(gyms.some((g) => g.id === id)).toBe(true);
    for (const n of yen(l.fee)) expect(yen(l.text)).toContain(n);
    expect(l.target.length).toBeGreaterThan(1);
    expect(l.fee.length).toBeGreaterThan(1);
    expect(l.when.length).toBeGreaterThan(1);
    expect(l.sources.length).toBeGreaterThan(0);
    for (const url of l.sources) expect(url).toMatch(/^https?:\/\//);
  });

  it('推測の言い回しを載せない', () => {
    for (const [label, , l] of entries) {
      expect(`${l.target}${l.fee}${l.when}${l.note}`, label).not.toMatch(/みられる|と思われ|かもしれ/);
    }
  });

  it('5種類とも、講習を確認できたジムがある', () => {
    expect(having('free').length).toBeGreaterThanOrEqual(15);
    for (const kind of GYM_LESSON_KIND_ORDER) expect(having(kind).length, kind).toBeGreaterThanOrEqual(8);
  });

  it('指導の無い有料ビレイと、古い告知しか無い講習は載せない', () => {
    expect(JSON.stringify(GYM_LESSONS['pump1-kawaguchi'])).not.toContain('有料ビレイ');
    expect(GYM_LESSONS['stonemagic-sagamihara']).toBeUndefined();
  });
});

describe('大人の講習の記事', () => {
  it('一覧は、種類ごとに講習を確認できたジムを全部挙げる', () => {
    const sections = getTipDataSections(SLUG);
    expect(sections).toHaveLength(GYM_LESSON_KIND_ORDER.length);
    GYM_LESSON_KIND_ORDER.forEach((kind, i) => {
      expect(sections[i].heading).toContain(GYM_LESSON_KIND_LABELS[kind]);
      expect(sections[i].heading).toContain(`${having(kind).length}店舗`);
      for (const id of having(kind)) {
        expect(sections[i].bullets?.join('\n')).toContain(gyms.find((g) => g.id === id)!.name);
      }
    });
    expect(JSON.stringify(sections)).toContain('とは限りません');
  });

  it('要点の店舗数が、データから数えた値と合う', () => {
    const text = getClimbTipBySlug(SLUG)!.summaryPoints.join('\n');
    expect(text).toContain(`${having('free').length}店舗`);
    expect(text).toContain(`${having('rope').length}店舗`);
  });

  it('予約・利用料・ロープの条件を書く', () => {
    const text = JSON.stringify(getClimbTipBySlug(SLUG));
    for (const w of ['予約', '利用料', '登録料', 'ビレイ', '中学生以下']) expect(text).toContain(w);
  });

  it('ほかの記事からリンクされている', () => {
    expect(getAllClimbTips().filter((t) => t.relatedTipSlugs.includes(SLUG)).length).toBeGreaterThanOrEqual(3);
  });
});

describe('グレードの記事の GIRI.GIRI の例', () => {
  it('小学生のクラスの条件だと分かるように書く', () => {
    expect(JSON.stringify(getClimbTipBySlug('bouldering-grades-explained'))).toContain('小学生リード入門クラス');
  });
});
