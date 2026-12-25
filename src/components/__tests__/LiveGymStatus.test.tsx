import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LiveGymStatus } from '../LiveGymStatus';
import { loadDataset } from '@/lib/data';
import type { Gym, ScheduleEvent } from '@/lib/schema';

const HOURS = { open: '10:00', close: '22:00' };
const baseGym = loadDataset().gyms[0];
const gym: Gym = {
  ...baseGym,
  id: 'test-gym',
  regularHours: { mon: HOURS, tue: HOURS, wed: HOURS, thu: HOURS, fri: HOURS, sat: HOURS, sun: HOURS, holiday: HOURS },
};
const noEvents: ScheduleEvent[] = [];

// 2026-12-24（木・祝日ではない）の JST 時刻を UTC に直して設定する
const setJst = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  vi.setSystemTime(new Date(Date.UTC(2026, 11, 24, h - 9, m)));
};

const badge = () => screen.getByTestId('live-gym-status');

describe('LiveGymStatus', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('サーバー側の初回描画では営業状態を断定せず、確認中の表示を出す', () => {
    setJst('23:00');
    const html = renderToStaticMarkup(<LiveGymStatus gym={gym} events={noEvents} showCountdown />);
    expect(html).toContain('営業状況を確認中');
    expect(html).not.toContain('営業時間外');
    expect(html).not.toContain('営業中');
    expect(html).not.toContain('閉店まで');
    expect(html).toContain('data-status="pending"');
  });

  it('英語の初回描画も確認中の表示になる', () => {
    setJst('12:00');
    const html = renderToStaticMarkup(<LiveGymStatus gym={gym} events={noEvents} locale="en" />);
    expect(html).toContain('Checking status');
    expect(html).not.toContain('Open Now');
  });

  it('営業時間内なら、マウント後に営業中と閉店までの残り時間を出す', () => {
    setJst('12:00');
    render(<LiveGymStatus gym={gym} events={noEvents} showCountdown />);
    expect(badge()).toHaveTextContent('営業中');
    expect(badge()).toHaveAttribute('data-status', 'open');
    expect(screen.getByText('閉店まであと10時間')).toBeInTheDocument();
  });

  it('開店前は開店までの残り時間を出す', () => {
    setJst('09:30');
    render(<LiveGymStatus gym={gym} events={noEvents} showCountdown />);
    expect(badge()).toHaveTextContent('まもなく開店');
    expect(screen.getByText('開店まで30分')).toBeInTheDocument();
  });

  it('営業時間外なら営業時間外と出し、残り時間は出さない', () => {
    setJst('23:00');
    render(<LiveGymStatus gym={gym} events={noEvents} showCountdown />);
    expect(badge()).toHaveTextContent('営業時間外');
    expect(screen.queryByText(/閉店まで|開店まで/)).toBeNull();
  });

  it('showCountdown を付けなければ残り時間は出さない', () => {
    setJst('12:00');
    render(<LiveGymStatus gym={gym} events={noEvents} />);
    expect(badge()).toHaveTextContent('営業中');
    expect(screen.queryByText(/閉店まで/)).toBeNull();
  });

  it('60 秒ごとに計算し直し、時間が進むと表示が変わる', () => {
    setJst('20:59');
    render(<LiveGymStatus gym={gym} events={noEvents} showCountdown />);
    expect(badge()).toHaveTextContent('営業中');
    expect(screen.getByText('閉店まであと1時間1分')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(60_000);
    });
    expect(badge()).toHaveTextContent('まもなく閉店');
    expect(screen.getByText('閉店まであと1時間')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(60 * 60_000);
    });
    expect(badge()).toHaveTextContent('営業時間外');
  });

  it('臨時休業のイベントがあれば臨時休業と出す', () => {
    setJst('12:00');
    const closed = {
      id: 'c1',
      gymId: 'test-gym',
      type: 'closed',
      title: '臨時休業',
      startDate: '2026-12-24',
      endDate: '2026-12-24',
      source: { url: 'https://example.com', confidence: 'verified' },
    } as ScheduleEvent;
    render(<LiveGymStatus gym={gym} events={[closed]} />);
    expect(badge()).toHaveTextContent('臨時休業');
  });

  it('英語では英語のラベルを出す', () => {
    setJst('12:00');
    const { unmount } = render(<LiveGymStatus gym={gym} events={noEvents} locale="en" />);
    expect(badge()).toHaveTextContent('Open Now');
    unmount();

    setJst('23:00');
    render(<LiveGymStatus gym={gym} events={noEvents} locale="en" />);
    expect(badge()).toHaveTextContent('Closed Now');
  });
});
