import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { getGymEditorialProfile } from '../gym-profiles';
import { buildGymFaqs } from '../gym-faqs';
import { getGymFacts } from '../gym-facts';

/**
 * ジムページの本文（紹介文・壁の特徴・FAQ）に、半数以上のジムで一字一句同じ文が出ていないかを調べる。
 * 金額・時刻・駅名などがジムごとに違う文は、データに基づく文として数えない。
 * 注意書きやナビゲーションの定型文はページの部品側にあり、ここでは対象外。
 */
const MIN_LENGTH = 20;
const SHARE_LIMIT = 0.5;

function sentences(text: string): string[] {
  return text
    .split(/(?<=[。！？])/)
    .map((s) => s.trim())
    .filter((s) => s.length >= MIN_LENGTH);
}

describe('ジムページの本文に定型文を増やさない', () => {
  it(`一字一句同じ文が ${SHARE_LIMIT * 100}% 以上のジムに出ない`, () => {
    const { gyms } = loadDataset();
    const counts = new Map<string, number>();
    for (const gym of gyms) {
      const profile = getGymEditorialProfile(gym);
      const faqs = buildGymFaqs(gym, getGymFacts(gym.id));
      const texts = [
        profile.summary,
        ...profile.wallHighlights,
        profile.bestFor ?? '',
        ...(profile.visitTips ?? []),
        profile.resetPattern ?? '',
        ...faqs.flatMap((f) => [f.question, f.answer]),
      ];
      for (const s of new Set(texts.flatMap(sentences))) counts.set(s, (counts.get(s) ?? 0) + 1);
    }
    const shared = [...counts].filter(([, n]) => n >= gyms.length * SHARE_LIMIT).map(([s, n]) => `${n}: ${s}`);
    expect(shared, shared.join('\n')).toEqual([]);
  });
});
