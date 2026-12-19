import { describe, expect, it } from 'vitest';
import { buildEnAreaFaqs, buildEnAreaHighlights } from '../en-area-facts';
import { loadDataset } from '../data';
import { loadGymFacts } from '../gym-facts';
import { AREA_OPTIONS } from '../schema';

const { gyms } = loadDataset();
const facts = loadGymFacts();
const HYPE = /mecca|legendary|famous|world-class|best|most |often|typically|usually|generally|crowd|quiet|welcoming|beloved|premier|unmatched/i;

describe('英語エリアページの要点と FAQ（データから組み立てる）', () => {
  it.each(AREA_OPTIONS.map((a) => a.id))('%s は要点 3 件以上・FAQ 3 件以上で、宣伝文句や推測を含まない', (area) => {
    const highlights = buildEnAreaHighlights(area, gyms, facts);
    const faqs = buildEnAreaFaqs(area, gyms, facts);
    expect(highlights.length).toBeGreaterThanOrEqual(3);
    expect(faqs.length).toBeGreaterThanOrEqual(3);
    const text = [...highlights, ...faqs.flatMap((f) => [f.q, f.a])].join(' ');
    expect(text).not.toMatch(HYPE);
  });

  it('PUMP 系列の登録料は店舗ごとにかかると書く（公式の料金ページ）', () => {
    const text = buildEnAreaFaqs('kanagawa-saitama', gyms, facts).map((f) => f.a).join(' ');
    expect(text).not.toMatch(/no second registration fee/i);
  });

  it('登録料の幅は、そのエリアの gym-facts の最小〜最大と一致する', () => {
    const area = 'shinjuku-shibuya';
    const ids = new Set(gyms.filter((g) => g.area === area).map((g) => g.id));
    const regs = facts.filter((f) => ids.has(f.gymId) && f.registrationFeeYen !== undefined).map((f) => f.registrationFeeYen!);
    const text = buildEnAreaFaqs(area, gyms, facts).map((f) => f.a).join(' ');
    const fmt = (n: number) => `¥${n.toLocaleString('en-US')}`;
    expect(text).toContain(fmt(Math.min(...regs)));
    expect(text).toContain(fmt(Math.max(...regs)));
  });

  it('平日 22 時以降まで営業するジムは、営業時間データどおりに挙げる', () => {
    const area = 'shinjuku-shibuya';
    const late = gyms.filter(
      (g) => g.area === area && (['mon', 'tue', 'wed', 'thu', 'fri'] as const).some((d) => (g.regularHours[d]?.close ?? '00:00') >= '22:00'),
    );
    const text = buildEnAreaHighlights(area, gyms, facts).join(' ');
    expect(text).toContain(`${late.length} of`);
  });
});

describe('Codex 指摘の再発防止', () => {
  it('未確認の設備を「0 件」と断定しない（港・品川は shower 未確認）', () => {
    const text = buildEnAreaHighlights('minato-shinagawa', gyms, facts).join(' ');
    expect(text).not.toMatch(/0 mention showers/);
    expect(text).toMatch(/not checked for/);
  });

  it('深夜まで営業するジムに会員限定の注記があれば添える（D.Bouldering 横浜）', () => {
    const text = buildEnAreaFaqs('kanagawa-saitama', gyms, facts).map((f) => f.a).join(' ');
    expect(text).toMatch(/D\.Bouldering Yokohama \(until 02:00 next day; some hours are for registered members only/);
  });

  it('祝日の閉店時刻も 24 時以降を翌日表記にする', () => {
    const text = buildEnAreaFaqs('kanagawa-saitama', gyms, facts).map((f) => f.a).join(' ');
    expect(text).not.toMatch(/2[4-9]:\d\d/);
  });
});
