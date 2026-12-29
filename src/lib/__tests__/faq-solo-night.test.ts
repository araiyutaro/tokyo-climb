import { describe, expect, it } from 'vitest';
import { getAllClimbTips } from '../tips';

describe('夜に1人で行くときの質問', () => {
  const faqs = getAllClimbTips().flatMap((t) => t.faqs ?? []);

  it('このサイトで確かめられない「大丈夫ですか」という聞き方をしない', () => {
    expect(faqs.some((f) => f.question === '女性1人で夜のジムに行っても大丈夫ですか？')).toBe(false);
  });

  it('確かめる項目を答える', () => {
    const a = faqs.find((f) => f.question === '夜に1人で行くとき、ジムを選ぶ前に何を確かめればよいですか？')?.answer ?? '';
    for (const w of ['駅からの', '更衣室', '閉店時刻', '帰りの電車']) expect(a).toContain(w);
    expect(a).not.toContain('安心');
  });
});
