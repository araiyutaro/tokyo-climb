import { describe, expect, it } from 'vitest';
import { getClimbTipBySlug } from '@/lib/tips';

/** 2026-12 に書き直した記事。本文が薄いままにならないよう、節と FAQ の数を固定する */
const REWRITTEN_SLUGS = [
  'bouldering-3kyu-training-plan',
  'bouldering-finger-injury-prevention',
  'bouldering-warmup-and-mobility-routine',
  'mitake-outdoor-bouldering-day-trip',
  'solo-bouldering-tips-and-gym-picks',
  'tokyo-climbing-gear-shops-guide',
];

/** 根拠を示せない数値の言い切りや誇張。書き直した記事に戻さない */
const UNSUPPORTED = [
  /\d+割/,
  /数倍/,
  /\d+倍/,
  /劇的/,
  /絶大/,
  /最大原因/,
  /黄金比/,
  /1級上がる/,
  /鉄則/,
  /一発で/,
  /世界屈指/,
  /聖地/,
  /日本一/,
  /過半数/,
  /半数以上/,
  /1ミリも/,
  /都内屈指/,
  /3大定番/,
  /圧倒的/,
];

function fullText(slug: string): string {
  const tip = getClimbTipBySlug(slug);
  if (!tip) throw new Error(`missing tip: ${slug}`);
  return JSON.stringify(tip);
}

describe('書き直した tips の厚み', () => {
  it.each(REWRITTEN_SLUGS)('%s は 4 節以上・FAQ 3 問以上', (slug) => {
    const tip = getClimbTipBySlug(slug);
    expect(tip?.sections.length).toBeGreaterThanOrEqual(4);
    expect(tip?.faqs.length).toBeGreaterThanOrEqual(3);
    expect(tip!.updatedAt >= '2026-12-18').toBe(true);
  });

  it.each(REWRITTEN_SLUGS)('%s に根拠のない言い切りが無い', (slug) => {
    const text = fullText(slug);
    for (const pattern of UNSUPPORTED) expect(text, String(pattern)).not.toMatch(pattern);
  });

  it('指のケガの記事は受診を勧め、診断の代わりにならないと書く', () => {
    const text = fullText('bouldering-finger-injury-prevention');
    expect(text).toContain('医療機関');
    expect(text).toContain('診断や治療の代わりにはなりません');
  });

  it('スラブは奥に倒れた壁と書き、準備運動をマットの上で勧めない', () => {
    expect(fullText('bouldering-3kyu-training-plan')).not.toContain('手前に寝た');
    expect(fullText('bouldering-warmup-and-mobility-routine')).not.toContain('マットの隅');
  });
});
