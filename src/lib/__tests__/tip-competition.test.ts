import { describe, expect, it } from 'vitest';
import { getAllClimbTips, getClimbTipBySlug } from '@/lib/tips';

const SLUG = 'bouldering-japan-cup-2027-watch-guide';

const tip = () => {
  const found = getClimbTipBySlug(SLUG);
  if (!found) throw new Error(`missing tip: ${SLUG}`);
  return found;
};
const section = (id: string) => {
  const found = tip().sections.find((s) => s.id === id);
  if (!found) throw new Error(`missing section: ${id}`);
  return found;
};
const textOf = (id: string) => JSON.stringify(section(id));

describe('ジャパンカップ2027の観戦の記事', () => {
  it('3種目の日程と会場を載せる', () => {
    const text = textOf('schedule');
    for (const word of ['2月6日（土）・7日（日）', '駒沢', '2月21日（日）', '佐賀県多久市', '3月6日（土）・7日（日）', '三重県伊賀市']) {
      expect(text).toContain(word);
    }
  });

  it('チケットは2026年大会の内容だと明記し、2027年は未発表と書く', () => {
    const text = textOf('ticket');
    expect(section('ticket').heading).toContain('2026年');
    expect(text).toContain('2027年大会のチケット');
    expect(text).toContain('まだ見つかりません');
    expect(text).toContain('入れ替え制');
  });

  it('順位は現行の競技規則のポイント制で説明する', () => {
    const text = textOf('scoring');
    for (const word of ['25ポイント', '10ポイント', '0.1ポイント', '24.7ポイント']) expect(text).toContain(word);
    expect(JSON.stringify(tip())).not.toContain('完登数で決ま');
  });

  it('出場資格は A選手登録と年齢を書く', () => {
    const text = textOf('entry');
    expect(text).toContain('A選手登録');
    expect(text).toContain('16歳');
    expect(text).toContain('40名');
  });

  it('すべての節に出典がある', () => {
    for (const s of tip().sections) expect(s.sources?.length ?? 0, s.id).toBeGreaterThan(0);
  });

  it('ほかの記事から3本以上リンクされている', () => {
    const from = getAllClimbTips().filter((t) => t.relatedTipSlugs.includes(SLUG));
    expect(from.length).toBeGreaterThanOrEqual(3);
  });
});
