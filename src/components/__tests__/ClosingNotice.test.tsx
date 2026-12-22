import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ClosingNotice } from '../ClosingNotice';
import { loadDataset } from '@/lib/data';

const gym = () => loadDataset().gyms.find((g) => g.id === 'basecamp-shinbashi')!;

describe('Urban Base Camp 新橋の閉店の告知', () => {
  it('公式の閉店のお知らせ（2026-11-20）を最終営業日・原文・出典つきで持つ', () => {
    const notice = gym().closingNotice!;
    expect(notice.lastOpenDate).toBe('2027-07-25');
    expect(notice.announcedAt).toBe('2026-11-20');
    expect(notice.quote).toContain('2027年7月25日をもちまして閉店することとなりました。');
    expect(notice.sourceUrl).toBe('https://b-camp.jp/shinbashi/pickup/859/');
  });

  it('閉店前は閉店予定日と原文・出典リンクを出す', () => {
    render(<ClosingNotice gymName="Urban Base Camp 新橋" notice={gym().closingNotice!} todayStr="2026-12-22" />);
    const box = screen.getByTestId('closing-notice');
    expect(box.textContent).toContain('Urban Base Camp 新橋は2027年7月25日（日）の営業をもって閉店予定です');
    expect(box.textContent).toContain('2027年7月25日をもちまして閉店することとなりました。');
    expect(screen.getByRole('link', { name: /閉店のお知らせ/ }).getAttribute('href')).toBe(
      'https://b-camp.jp/shinbashi/pickup/859/',
    );
  });

  it('閉店日を過ぎたら閉店したと出す', () => {
    render(<ClosingNotice gymName="Urban Base Camp 新橋" notice={gym().closingNotice!} todayStr="2027-07-26" />);
    expect(screen.getByTestId('closing-notice').textContent).toContain('2027年7月25日（日）の営業をもって閉店しました');
  });

  it('告知の無いジムには closingNotice が無い', () => {
    expect(loadDataset().gyms.find((g) => g.id === 'basecamp-shinjuku')!.closingNotice).toBeUndefined();
  });
});
