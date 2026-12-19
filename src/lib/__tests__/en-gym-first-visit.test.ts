import { describe, expect, it } from 'vitest';
import { buildEnFirstVisitItems } from '../en-gym-first-visit';
import { getGymFacts } from '../gym-facts';
import { loadDataset } from '../data';

describe('英語ジムページの初回来店ガイド', () => {
  it('B-PUMP 荻窪は公式で確かめた登録料・1日料金・レンタル料金を出す', () => {
    const items = buildEnFirstVisitItems(getGymFacts('bpump-ogikubo'));
    const text = items.map((i) => `${i.label} ${i.text}`).join(' ');
    expect(text).toContain('¥2,200');
    expect(text).toContain('Adult, weekdays, full day');
    expect(text).toContain('¥2,530');
    expect(text).toContain('¥220');
    expect(text).toContain('¥110');
    expect(text).toContain('2026-12-18');
  });

  it('登録料の記録が無いジムでは登録料の金額を書かない', () => {
    const items = buildEnFirstVisitItems(getGymFacts('noborock-shibuya'));
    expect(items.map((i) => i.text).join(' ')).not.toMatch(/registration fee (is|of) ¥/i);
  });

  it('料金の記録が無いジムは公式サイトでの確認を促す 1 項目だけにする', () => {
    const items = buildEnFirstVisitItems(null);
    expect(items).toHaveLength(1);
    expect(items[0].text).toMatch(/official site/);
  });

  it('全ジムで出典の無い相場の幅（¥1,000–¥2,200 など）を書かない', () => {
    for (const gym of loadDataset().gyms) {
      const text = buildEnFirstVisitItems(getGymFacts(gym.id)).map((i) => i.text).join(' ');
      expect(text).not.toMatch(/typically|widely available|often feel/);
    }
  });
});
