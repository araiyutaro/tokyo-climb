import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import GearPage, { metadata } from '../page';
import { getRentalSummary } from '@/lib/rental-summary';
import { formatYen } from '@/lib/gym-facts';
import { loadPromotions } from '@/lib/promotions';

afterEach(cleanup);

const UNSUPPORTED = /劇的|1級変わる|最適|必需品|王道|本当に|厳選|公式推奨|必須|かなり防げ|300〜500円|PD9|東京粉末|クライムオン|SoiLL|Lapis/;

describe('/gear', () => {
  it('掲載ジムで確認したレンタル料金をまとめて出す', () => {
    const { container } = render(GearPage());
    expect(screen.getByRole('heading', { level: 2, name: '掲載ジムのレンタル料金' })).toBeTruthy();
    const s = getRentalSummary();
    const text = container.textContent ?? '';
    expect(text).toContain(`${s.shoes!.count}店舗`);
    expect(text).toContain(formatYen(s.shoes!.median, 'ja'));
    expect(text).toContain(formatYen(s.shoes!.min, 'ja'));
    expect(text).toContain(formatYen(s.shoes!.max, 'ja'));
  });

  it('関連する記事（シューズ選び・チョークと指皮・ギアショップ）へリンクする', () => {
    const { container } = render(GearPage());
    for (const slug of ['first-climbing-shoes-guide', 'chalk-and-skincare-tips', 'tokyo-climbing-gear-shops-guide']) {
      expect(container.querySelector(`a[href="/tips/${slug}"]`), slug).not.toBeNull();
    }
  });

  it('ページの文言と PR 枠の説明に、根拠のない断定や未確認の銘柄名を使わない', () => {
    const { container } = render(GearPage());
    expect(container.textContent).not.toMatch(UNSUPPORTED);
    expect(String(metadata.description)).not.toMatch(UNSUPPORTED);
    expect(JSON.stringify(loadPromotions())).not.toMatch(UNSUPPORTED);
  });
});
