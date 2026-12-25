import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HoldChangeSummary } from '../HoldChangeSummary';

const LAST = { date: '2026-12-20', daysAgo: 5, title: '全面ホールド替え', sourceUrl: 'https://example.com/news/1' };

describe('HoldChangeSummary', () => {
  it('記録があるときは日付・経過日数・公式記事へのリンクを出す', () => {
    render(<HoldChangeSummary lastHoldChange={LAST} resetPattern="月 1 回の入れ替えです。" />);
    expect(screen.getByRole('heading', { name: /最終ホールド替え情報・セット傾向/ })).toBeTruthy();
    expect(screen.getByText(/5日前/)).toBeTruthy();
    expect(screen.getByText('全面ホールド替え')).toBeTruthy();
    expect(screen.getByRole('link', { name: /公式記事を見る/ }).getAttribute('href')).toBe(LAST.sourceUrl);
  });

  it('記録が無くセット傾向があるときは、傾向だけを出し「記録はまだありません」と書かない', () => {
    render(<HoldChangeSummary resetPattern="セット予定は月ごとに公式ニュースで告知されます。" />);
    expect(screen.getByRole('heading', { name: 'ホールド替えのセット傾向' })).toBeTruthy();
    expect(screen.getByText('セット予定は月ごとに公式ニュースで告知されます。')).toBeTruthy();
    expect(screen.queryByText(/記録はまだありません/)).toBeNull();
  });

  it('記録・セット傾向・履歴のどれも無いときは節ごと出さない', () => {
    const { container } = render(<HoldChangeSummary />);
    expect(container.innerHTML).toBe('');
  });

  it('記録もセット傾向も無いが履歴があるときは、履歴だけを見出しつきで出す', () => {
    render(
      <HoldChangeSummary>
        <p>履歴の中身</p>
      </HoldChangeSummary>,
    );
    expect(screen.getByRole('heading', { name: 'ホールド替えの記録' })).toBeTruthy();
    expect(screen.getByText('履歴の中身')).toBeTruthy();
    expect(screen.queryByText(/記録はまだありません/)).toBeNull();
  });
});
