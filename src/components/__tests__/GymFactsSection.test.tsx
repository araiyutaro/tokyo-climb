import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { GymFactsSection } from '../GymFactsSection';
import { GymFactsSchema } from '@/lib/schema';

const facts = GymFactsSchema.parse({
  gymId: 'example-gym',
  checkedAt: '2026-12-18',
  sourceUrls: ['https://example-gym.jp/price/', 'https://example-gym.jp/first/'],
  registrationFeeYen: 1650,
  prices: [{ audience: 'adult', plan: 'day', amountYen: 2200, labelJa: '一般 1日' }],
  rentalShoesYen: 330,
  taxIncluded: true,
  notes: '2027年1月に料金改定の予告あり',
});

describe('GymFactsSection', () => {
  it('料金と設備を表にし、確認日と公式の出典リンクを示す', () => {
    render(<GymFactsSection gymName="サンプルジム" facts={facts} locale="ja" />);
    expect(screen.getByRole('heading', { name: 'サンプルジムの料金と設備' })).toBeTruthy();
    expect(screen.getByText('初回登録料')).toBeTruthy();
    expect(screen.getByText('2,200円')).toBeTruthy();
    expect(screen.getByText(/金額は税込。2026年12月18日に公式サイトで確認/)).toBeTruthy();
    expect(screen.getByText('2027年1月に料金改定の予告あり')).toBeTruthy();
    const links = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
    expect(links).toEqual(['https://example-gym.jp/price/', 'https://example-gym.jp/first/']);
  });

  it('英語では英語の見出しと円記号で示し、日本語の注記は出さない', () => {
    render(<GymFactsSection gymName="Sample Gym" facts={facts} locale="en" />);
    expect(screen.getByRole('heading', { name: 'Sample Gym: prices & facilities' })).toBeTruthy();
    expect(screen.getByText('¥1,650')).toBeTruthy();
    expect(screen.queryByText('2027年1月に料金改定の予告あり')).toBeNull();
    expect(document.body.textContent).not.toMatch(/[（）。]/);
    expect(document.body.textContent).toContain('2026-12-18 (Official page / Official page 2). Prices may change.');
  });

  it('記録が無ければ何も描画しない', () => {
    const { container } = render(<GymFactsSection gymName="サンプルジム" facts={null} locale="ja" />);
    expect(container.innerHTML).toBe('');
  });
});
