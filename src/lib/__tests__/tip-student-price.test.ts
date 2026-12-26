import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { loadGymFacts } from '@/lib/gym-facts';
import { listStudentPrices, pickStudentDayPrice } from '@/lib/student-prices';
import { getTipDataSections } from '@/lib/tip-data-sections';
import { getAllClimbTips, getClimbTipBySlug } from '@/lib/tips';
import type { GymFacts } from '@/lib/schema';

const SLUG = 'bouldering-student-price-tokyo';

const tip = () => {
  const found = getClimbTipBySlug(SLUG);
  if (!found) throw new Error(`missing tip: ${SLUG}`);
  return found;
};
const textOf = (id: string) => {
  const found = tip().sections.find((s) => s.id === id);
  if (!found) throw new Error(`missing section: ${id}`);
  return JSON.stringify(found);
};
const facts = (prices: GymFacts['prices']): GymFacts => ({
  gymId: 'x',
  checkedAt: '2026-12-18',
  sourceUrls: ['https://example.com/'],
  prices,
});
const all = () => listStudentPrices(loadDataset().gyms, loadGymFacts());

describe('pickStudentDayPrice', () => {
  it('平日の1日料金を優先し、昼だけ・時間制・曜日限定の料金は選ばない', () => {
    const picked = pickStudentDayPrice(
      facts([
        { audience: 'student', plan: 'day', amountYen: 1100, labelJa: '学生DAY（毎週金曜）' },
        { audience: 'student', plan: 'weekdayDay', amountYen: 1320, labelJa: '学生 平日・昼間（OPEN～18:30）' },
        { audience: 'student', plan: 'weekdayDay', amountYen: 1500, labelJa: '平日 4時間 学生' },
        { audience: 'student', plan: 'weekdayDay', amountYen: 1870, labelJa: '学生 平日・通日' },
      ]),
    );
    expect(picked?.amountYen).toBe(1870);
  });

  it('「高校・大学生」の料金も学生料金として扱い、年齢だけで決まる料金は除く', () => {
    expect(
      pickStudentDayPrice(facts([{ audience: 'highschool', plan: 'weekdayDay', amountYen: 1300, labelJa: '平日 高校・大学生' }]))?.amountYen,
    ).toBe(1300);
    expect(
      pickStudentDayPrice(facts([{ audience: 'student', plan: 'weekdayDay', amountYen: 1700, labelJa: 'U22（22才以下の方） 終日' }])),
    ).toBeUndefined();
  });
});

describe('学生料金の記事', () => {
  it('一覧に出るジムは、どこも一般より学生のほうが安い', () => {
    const rows = all();
    expect(rows.length).toBeGreaterThan(50);
    for (const r of rows) expect(r.student, r.gym.id).toBeLessThan(r.adult);
  });

  it('要点に書いた店舗数・中央値・最安が、データから計算した値と合う', () => {
    const rows = all();
    const mid = (v: number[]) => [...v].sort((a, b) => a - b)[Math.floor(v.length / 2)];
    const yen = (n: number) => `${n.toLocaleString('en-US')}円`;
    const summary = tip().summaryPoints.join('\n');
    expect(rows.length % 2).toBe(1);
    expect(summary).toContain(`${rows.length}店舗`);
    expect(summary).toContain(yen(mid(rows.map((r) => r.student))));
    expect(summary).toContain(yen(mid(rows.map((r) => r.adult))));
    expect(summary).toContain(yen(Math.min(...rows.map((r) => r.student))));
  });

  it('データの節に全店舗を1回ずつ載せる', () => {
    const [section] = getTipDataSections(SLUG);
    const text = (section.bullets ?? []).join('\n');
    for (const r of all()) expect(text.split(`${r.gym.name}（`).length, r.gym.name).toBe(2);
  });

  it('学生の範囲と年齢の上限の違いを書く', () => {
    const text = textOf('who');
    for (const word of ['大学院生', '専門', '30歳未満', '29歳', '22歳以下']) expect(text).toContain(word);
  });

  it('学生証を出す頻度の違いを書く', () => {
    const text = textOf('student-id');
    for (const word of ['毎回', '年度ごと', '初回', '有効期限']) expect(text).toContain(word);
  });

  it('時間・曜日が限られる安い料金と月パスを、対象の条件と一緒に書く', () => {
    expect(textOf('limited')).toContain('890円');
    expect(textOf('limited')).toContain('18:30');
    expect(textOf('limited')).toContain('祝祭日を除く');
    for (const word of ['4,980円', '11,000円', '9,500円', '8,000円']) expect(textOf('month')).toContain(word);
  });

  it('すべての節に出典があり、3本以上の記事から案内されている', () => {
    for (const s of tip().sections) expect(s.sources?.length ?? 0, s.id).toBeGreaterThan(0);
    expect(getAllClimbTips().filter((t) => t.relatedTipSlugs.includes(SLUG)).length).toBeGreaterThanOrEqual(3);
  });
});
