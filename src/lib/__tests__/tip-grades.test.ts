import { describe, expect, it } from 'vitest';
import { getClimbTipBySlug } from '@/lib/tips';
import { loadDataset } from '@/lib/data';

const tip = () => getClimbTipBySlug('bouldering-grades-explained')!;
const section = () => tip().sections.find((s) => s.id === 'gym-grade-examples');

describe('グレード記事：各ジムが公式に書いている級の例', () => {
  it('公式ページの原文を載せる', () => {
    const text = JSON.stringify(section());
    for (const quote of [
      '初めての方は紺色テープの課題から挑戦してください',
      'グレーディングは外岩の段級グレードと同様になるように調整しています。',
      'セッション形式で5級（V0+/V1）まで登る',
      '6級～3段以上まで130課題以上用意しています。',
      '自分のペースでグレード順にテープ課題をトライしたり',
      '10種類のグレードに分けたコースがあります',
      '目標は5級を登れるようになること',
    ]) {
      expect(text, quote).toContain(quote);
    }
  });

  it('出典はすべて掲載ジムの公式サイトのドメインで、確認日を持つ', () => {
    const sec = section()!;
    expect(sec.sources?.length).toBeGreaterThanOrEqual(5);
    const hosts = new Set(
      loadDataset().gyms.flatMap((g) => (g.links.website ? [new URL(g.links.website).host] : [])),
    );
    for (const s of sec.sources!) {
      expect(hosts.has(new URL(s.url).host), s.url).toBe(true);
    }
    expect(sec.body).toContain('2026年12月22日');
  });

  it('出典の無い「B-PUMP荻窪は辛口」をやめ、更新日を上げる', () => {
    expect(JSON.stringify(tip())).not.toContain('やや辛口');
    expect(tip().updatedAt).toBe('2026-12-22');
  });
});
