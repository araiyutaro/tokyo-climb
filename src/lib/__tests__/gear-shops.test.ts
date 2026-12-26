import { describe, expect, it } from 'vitest';
import { getClimbTipBySlug } from '@/lib/tips';
import { getEnGuideBySlug } from '@/lib/en-guides';

const tip = getClimbTipBySlug('tokyo-climbing-gear-shops-guide')!;
const section = (id: string) => {
  const found = tip.sections.find((s) => s.id === id);
  if (!found) throw new Error(`missing section: ${id}`);
  return found;
};

describe('クライミングシューズの店舗の記事', () => {
  it('検索される「店舗」「東京」「神奈川」をタイトルに含める', () => {
    for (const word of ['クライミングシューズ', '店舗', '東京', '神奈川']) expect(tip.title).toContain(word);
  });

  it('東京と神奈川の店を分けて、営業時間つきで載せる', () => {
    const tokyo = section('shops').bullets!.join('\n');
    for (const name of ['カラファテ 目白店', '山の店・本店', '登山本店', 'ヨドバシ新宿西口店', '池袋西口店']) {
      expect(tokyo).toContain(name);
    }
    const kanagawa = section('kanagawa').bullets!.join('\n');
    for (const name of ['好日山荘 横浜西口店', 'ヨドバシ横浜店', 'PUMP2']) expect(kanagawa).toContain(name);
  });

  it('試し履きは、公式サイトに案内があるジムだけを挙げる', () => {
    const gyms = section('gym-shops').bullets!.join('\n');
    for (const name of ['入間', '津田沼', '船橋', '海浜幕張']) expect(gyms).toContain(name);
  });

  it('年末年始は休業日と短縮営業を日付で書く', () => {
    const text = section('year-end').bullets!.join('\n');
    expect(text).toContain('12月31日〜1月3日は休業');
    expect(text).toContain('1月1日は休業');
  });

  it('店とジムの節に出典がある', () => {
    for (const id of ['shops', 'kanagawa', 'gym-shops', 'year-end', 'resole']) {
      expect(section(id).sources?.length, id).toBeGreaterThan(0);
    }
  });

  it('英語版に大きいサイズと試し履きできるジムを載せる', () => {
    const text = JSON.stringify(getEnGuideBySlug('buying-climbing-shoes-chalk-tokyo-gear-shops'));
    expect(text).toContain('30 cm');
    expect(text).toContain('Base Camp Iruma');
    expect(text).not.toContain('availability of a particular size is not published');
  });
});
