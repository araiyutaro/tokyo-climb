import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { GymGroupInsightsSection } from '@/components/GymGroupInsightsSection';
import type { GymGroupInsights } from '@/lib/gym-group-insights';

afterEach(cleanup);

const base: GymGroupInsights = {
  gymCount: 5,
  factsCount: 4,
  checkedAt: '2026年12月18日',
  dayPrice: { min: 1870, max: 2530, median: 2200, count: 4, cheapestNames: ['Aジム'] },
  monthPass: { min: 9900, max: 14960, count: 3 },
  lateGyms: ['Aジム（23:00まで）'],
  ropeGyms: [],
  firstTimePackGyms: ['Bジム（お試しパック 3,300円）'],
  weeklyClosedGyms: ['Cジム（月曜定休）'],
};

describe('GymGroupInsightsSection', () => {
  it('集計の範囲と、データのある項目だけを出す', () => {
    const { container } = render(<GymGroupInsightsSection label="新宿・渋谷" insights={base} />);
    const text = container.textContent ?? '';
    expect(screen.getByRole('heading', { level: 2, name: '新宿・渋谷のジムを比べる' })).toBeTruthy();
    expect(text).toContain('2026年12月18日までに公式サイトで料金・設備を確認できた4店舗（掲載5店舗のうち）');
    expect(text).toContain('1,870円〜2,530円（中央値2,200円、4店舗）');
    expect(text).toContain('いちばん安いのはAジム');
    expect(text).toContain('9,900円〜14,960円（3店舗）');
    expect(text).toContain('Aジム（23:00まで）');
    expect(text).toContain('Bジム（お試しパック 3,300円）');
    expect(text).toContain('Cジム（月曜定休）');
    expect(text).not.toContain('ロープ');
  });

  it('料金を確認できたジムが無ければ何も出さない', () => {
    const { container } = render(
      <GymGroupInsightsSection label="x" insights={{ ...base, factsCount: 0, dayPrice: null, monthPass: null }} />,
    );
    expect(container.textContent).toBe('');
  });
});
