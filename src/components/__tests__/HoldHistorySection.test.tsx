import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HoldHistorySection } from '../HoldHistorySection';

const rec = (startDate: string, type: 'hold_change_full' | 'hold_change_partial' = 'hold_change_full') => ({
  gymId: 'g',
  startDate,
  endDate: startDate,
  type,
});

describe('HoldHistorySection', () => {
  it('3 回以上の記録があれば、間隔の目安と回ごとの日付を出す', () => {
    render(
      <HoldHistorySection
        gymId="g"
        records={[rec('2026-10-18'), rec('2026-10-19'), rec('2026-11-15', 'hold_change_partial'), rec('2026-12-13')]}
        todayStr="2026-12-01"
      />,
    );
    expect(screen.getByText(/約4週間/)).toBeInTheDocument();
    expect(screen.getByText(/3回の記録/)).toBeInTheDocument();
    expect(screen.getByText('10/18(日) 〜 10/19(月)')).toBeInTheDocument();
    expect(screen.getByText('一部')).toBeInTheDocument();
    expect(screen.getByText('予定')).toBeInTheDocument();
  });

  it('2 回以下なら間隔は出さず、日付だけを出す', () => {
    render(<HoldHistorySection gymId="g" records={[rec('2026-10-18'), rec('2026-11-15')]} todayStr="2026-12-01" />);
    expect(screen.queryByText(/約\d+週間/)).toBeNull();
    expect(screen.getByText('11/15(日)')).toBeInTheDocument();
  });

  it('記録が無いジムでは何も出さない', () => {
    const { container } = render(<HoldHistorySection gymId="g" records={[rec('2026-10-18')].map((r) => ({ ...r, gymId: 'other' }))} todayStr="2026-12-01" />);
    expect(container).toBeEmptyDOMElement();
  });
});
