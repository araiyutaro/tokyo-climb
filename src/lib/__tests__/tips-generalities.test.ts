import { describe, expect, it } from 'vitest';
import { getAllClimbTips } from '../tips';
import { CLIMB_FEATURES } from '../features';
import { loadGymFacts } from '../gym-facts';

/**
 * 公式サイトで確かめていない一般論・誇張を、記事と特集で言い切らない。
 * ジム全体について書くときは、gym-facts.json で確認できた件数を使う。
 */
const UNSOURCED = [
  'ほとんどの都内ジム',
  '店舗が大半',
  '多くの人が',
  '多くのジム',
  '多くの店舗',
  'ジムのほとんど',
  'のが一般的です',
  '圧倒的',
  '最強',
  '劇的',
  '大幅に',
  '人が多い',
  '数年の継続トレーニング',
];

const content = [
  ...getAllClimbTips().map((t) => [t.slug, JSON.stringify(t)] as const),
  ...CLIMB_FEATURES.map((f) => [`feature:${f.slug}`, JSON.stringify(f)] as const),
];

describe('記事・特集に出典の無い一般論を書かない', () => {
  it.each(content)('%s', (_slug, text) => {
    for (const phrase of UNSOURCED) expect(text, phrase).not.toContain(phrase);
  });
});

describe('記事に書いた件数が gym-facts.json と合っている', () => {
  const facts = loadGymFacts();
  const text = content.map(([, t]) => t).join('');

  it('子どもも利用できるジム', () => {
    const n = facts.filter((f) => f.kids?.allowed === true).length;
    expect(text).toContain(`確認した${facts.length}店のうち${n}店は子どもも利用できる`);
  });

  it('更衣室を確認できたジム', () => {
    const n = facts.filter((f) => f.lockerRoom === true).length;
    expect(text).toContain(`${facts.length}店のうち${n}店で更衣室を確認`);
  });

  it('レンタルシューズの料金を確認できたジム', () => {
    const n = facts.filter((f) => typeof f.rentalShoesYen === 'number').length;
    expect(text).toContain(`${facts.length}店のうち${n}店でレンタルシューズの料金を確認`);
  });
});
