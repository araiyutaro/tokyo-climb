import { describe, expect, it } from 'vitest';
import { getAllClimbTips } from '../tips';

/** ロープクライミングとキッズの記事。グレードの換算や効果、子どもの危険度を出典なしに言い切らない。 */
const textOf = (slug: string) => JSON.stringify(getAllClimbTips().find((t) => t.slug === slug));

describe('ロープクライミングとキッズの記事', () => {
  it.each([
    ['tokyo-lead-climbing-gyms-guide', ['！', '最も安全', '必ず', '5.10a〜5.10c', '爽快', '保持力もアップ', '主要リードジムでレンタル可能']],
    ['kids-and-family-bouldering-tokyo', ['！', '大人以上に', '何より大切', '必ず', '一気に上が', '高く評価されています', '自然に身につく']],
  ] as const)('%s', (slug, banned) => {
    const text = textOf(slug);
    for (const p of banned) expect(text, p).not.toContain(p);
  });
});
