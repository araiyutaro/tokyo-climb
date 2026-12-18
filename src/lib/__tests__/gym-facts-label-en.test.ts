import { describe, expect, it } from 'vitest';
import gymFacts from '../../../data/gym-facts.json';

type Price = { labelJa: string; labelEn?: string; amountYen: number };
const rows = (gymFacts.facts as Array<{ gymId: string; prices: Price[] }>).flatMap((f) =>
  f.prices.map((p) => ({ gymId: f.gymId, ...p })),
);

/** 「18:30」「4時間」「15歳」などの数字。全角は半角にそろえ、「19時」と「19:00」は同じ扱いにする。 */
function numbers(s: string): string[] {
  const half = s.normalize('NFKC');
  return [...half.matchAll(/\d+(?::\d{2})?/g)].map((m) => m[0].replace(/:00$/, '')).sort();
}

describe('料金の英語ラベル', () => {
  it('すべての料金行に英語ラベルがある', () => {
    const missing = rows.filter((r) => !r.labelEn).map((r) => `${r.gymId}: ${r.labelJa}`);
    expect(missing).toEqual([]);
  });

  it('英語ラベルに日本語が残っていない', () => {
    const bad = rows.filter((r) => r.labelEn && /[぀-ヿ一-鿿]/.test(r.labelEn));
    expect(bad.map((r) => `${r.gymId}: ${r.labelEn}`)).toEqual([]);
  });

  it('日本語ラベルの数字（時刻・時間・年齢など）が英語ラベルにも残っている', () => {
    const bad = rows.filter((r) => r.labelEn && numbers(r.labelEn).join() !== numbers(r.labelJa).join());
    expect(bad.map((r) => `${r.gymId}: ${r.labelJa} → ${r.labelEn}`)).toEqual([]);
  });

  it('同じ日本語ラベルは同じ英語ラベルに訳す', () => {
    const map = new Map<string, Set<string>>();
    for (const r of rows) {
      if (!r.labelEn) continue;
      map.set(r.labelJa, (map.get(r.labelJa) ?? new Set()).add(r.labelEn));
    }
    const inconsistent = [...map].filter(([, s]) => s.size > 1).map(([ja]) => ja);
    expect(inconsistent).toEqual([]);
  });
});
