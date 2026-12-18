import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadGymFacts } from '../gym-facts';
import { pickAdultDayPrice } from '../gym-price-helpers';
import { buildEnVisitorGuide } from '../en-visitor-guide';
import { EN_GRADE_CHART, EN_GRADE_CHART_NOTE } from '../i18n-en';
import { getAllClimbTips } from '../tips';
import { loadDataset } from '../data';
import { metadata } from '@/app/en/page';

const yen = (n: number) => `¥${n.toLocaleString('en-US')}`;

function range(values: readonly (number | undefined)[]) {
  const xs = values.filter((v): v is number => typeof v === 'number').sort((a, b) => a - b);
  return { n: xs.length, min: xs[0], max: xs[xs.length - 1] };
}

/** 公式サイトで確かめていない、ジム全体についての言い切り・誇張 */
const UNSOURCED_EN = [
  'Most Tokyo gyms',
  'almost every',
  'universally',
  'famously',
  'sandbagged',
  'feel stiff',
  'frequently',
  'Find the best',
];

describe('英語トップの来店ガイドを gym-facts.json から組み立てる', () => {
  const facts = loadGymFacts();
  const guide = buildEnVisitorGuide(facts);
  const text = guide.map((g) => `${g.title} ${g.body}`).join('\n');

  it('登録料・レンタル料の幅と件数がデータと一致する', () => {
    const reg = range(facts.map((f) => f.registrationFeeYen));
    const shoes = range(facts.map((f) => f.rentalShoesYen));
    // 時間限定の料金（昼割・4時間など）を除いた大人の 1 日料金
    const day = range(facts.map((f) => pickAdultDayPrice(f)?.amountYen));
    expect(text).toContain(`${yen(day.min)}–${yen(day.max)}`);
    expect(text).toContain(`${day.n} of the ${facts.length} gyms`);
    expect(text).toContain(`${yen(reg.min)}–${yen(reg.max)}`);
    expect(text).toContain(`${reg.n} of the ${facts.length} gyms`);
    expect(text).toContain(`${yen(shoes.min)}–${yen(shoes.max)}`);
    expect(text).toContain(`${shoes.n} of the ${facts.length} gyms`);
  });

  it('更衣室の件数がデータと一致する', () => {
    const lockers = facts.filter((f) => f.lockerRoom === true).length;
    expect(text).toContain(`${lockers} of the ${facts.length} gyms`);
  });

  it('4 項目以上あり、出典の無い一般論を含まない', () => {
    expect(guide.length).toBeGreaterThanOrEqual(4);
    for (const phrase of UNSOURCED_EN) expect(text, phrase).not.toContain(phrase);
  });
});

describe('英語トップの換算表と本文', () => {
  it('換算表は公式の対応ではないと明記し、主観の注記を載せない', () => {
    expect(EN_GRADE_CHART_NOTE).toContain('no official conversion');
    const notes = EN_GRADE_CHART.map((r) => r.note).join(' ');
    for (const phrase of UNSOURCED_EN) expect(notes, phrase).not.toContain(phrase);
  });

  it('コンポーネントとメタデータに出典の無い一般論が無い', () => {
    const source = readFileSync('src/components/EnTokyoClimbApp.tsx', 'utf8');
    const meta = JSON.stringify(metadata);
    for (const phrase of UNSOURCED_EN) {
      expect(source, phrase).not.toContain(phrase);
      expect(meta, phrase).not.toContain(phrase);
    }
  });

  it('メタデータのジム数が掲載数と一致する', () => {
    const { gyms } = loadDataset();
    const meta = JSON.stringify(metadata);
    const counts = [...meta.matchAll(/(\d+) (?:more|Tokyo|Gyms|gyms)/g)].map((m) => Number(m[1]));
    expect(counts.length).toBeGreaterThan(0);
    for (const c of counts) expect(c).toBe(gyms.length);
  });
});

describe('日本語のグレード記事', () => {
  const tip = getAllClimbTips().find((t) => t.sections.some((s) => s.id === 'grade-table'))!;
  const text = JSON.stringify(tip);

  it('V グレードとの対応は公式のものではないと書く', () => {
    expect(text).toContain('公式の対応表はありません');
  });

  it('出典の無い比較・言い切りを書かない', () => {
    for (const phrase of ['半〜1グレード難しく', '非常に多い', '概ね以下の感覚']) {
      expect(text, phrase).not.toContain(phrase);
    }
  });
});
