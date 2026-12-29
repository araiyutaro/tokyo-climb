import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { ScheduleEvent } from '@/lib/schema';
import { SpecialHoursLine } from '../SpecialHoursLine';

const event: ScheduleEvent = {
  id: 'auto-boulcom-tokyo-2027-01-17-x',
  gymId: 'boulcom-tokyo',
  type: 'hours_change',
  title: '【東京店】1/17(日) 営業時間変更、1/18(月)1/19(火)休業のお知らせ',
  startDate: '2027-01-17',
  endDate: '2027-01-17',
  specialHours: { open: '10:00', close: '17:00' },
  source: { url: 'https://boulcom.jp/post-1086/', label: '公式サイトRSS', confidence: 'auto', fetchedAt: '2026-12-29T00:00:00Z' },
};

describe('SpecialHoursLine', () => {
  it('営業時間変更の予定に、変更後の営業時間を出す', () => {
    expect(render(<SpecialHoursLine event={event} />).container.textContent).toBe('この日の営業時間: 10:00〜17:00');
  });

  it('複数日の予定では「期間中」とする', () => {
    const { container } = render(<SpecialHoursLine event={{ ...event, endDate: '2027-01-18' }} />);
    expect(container.textContent).toBe('期間中の営業時間: 10:00〜17:00');
  });

  it('英語版は英語で出す', () => {
    expect(render(<SpecialHoursLine event={event} lang="en" />).container.textContent).toBe('Hours: 10:00–17:00');
  });

  it('題名に同じ時間が書いてあれば重ねて出さない', () => {
    const { container } = render(<SpecialHoursLine event={{ ...event, title: '年末年始の特別営業時間（10:00〜17:00）' }} />);
    expect(container.textContent).toBe('');
  });

  it('休業など、営業時間の変更でない予定には何も出さない', () => {
    const { container } = render(
      <SpecialHoursLine event={{ ...event, type: 'hold_change_full', specialHours: undefined }} />,
    );
    expect(container.textContent).toBe('');
  });
});
