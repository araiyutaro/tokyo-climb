import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import sitemap from '@/app/sitemap';
import { loadDataset } from '@/lib/data';
import { buildYearEndSchedule } from '@/lib/year-end';
import YearEndPage from '../page';

// 全ジムの表を描くため、負荷の高い環境では既定の 5 秒を超えることがある
vi.setConfig({ testTimeout: 20_000 });

const dataset = loadDataset();

describe('/year-end 年末年始の営業ページ', () => {
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-22T03:00:00Z'));
  });
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it('見出しに年末年始と対象の年を出す', () => {
    render(<YearEndPage />);
    const h1 = screen.getByRole('heading', { level: 1 }).textContent ?? '';
    expect(h1).toContain('年末年始');
    expect(h1).toContain('2026');
  });

  it('告知が登録されたジムを表に並べ、各ジムのページへリンクする', () => {
    const schedule = buildYearEndSchedule(dataset.gyms, dataset.events, '2026-12-22');
    render(<YearEndPage />);
    const rows = within(screen.getByTestId('year-end-table')).getAllByRole('row').slice(1);
    expect(rows).toHaveLength(schedule.rows.length);
    const ogikubo = rows.find((r) => r.textContent?.includes('B-PUMP 荻窪'))!;
    expect(within(ogikubo).getAllByRole('link')[0].getAttribute('href')).toBe('/gyms/bpump-ogikubo');
    expect(ogikubo.textContent).toContain('休業');
  });

  it('24時を過ぎる閉店は「翌1:00」の形で書く', () => {
    render(<YearEndPage />);
    const table = screen.getByTestId('year-end-table').textContent ?? '';
    expect(table).toContain('10:00〜翌1:00');
    expect(table).not.toMatch(/〜2[4-9]:/);
  });

  it('日ごとの営業ジム数と、告知未確認のジムを出す', () => {
    const schedule = buildYearEndSchedule(dataset.gyms, dataset.events, '2026-12-22');
    render(<YearEndPage />);
    expect(screen.getByTestId('year-end-counts').textContent).toContain(`${schedule.openCounts['2027-01-01']}`);
    const unannounced = screen.getByTestId('year-end-unannounced').textContent ?? '';
    expect(unannounced).toContain('Dボルダリング 川崎');
  });

  it('「未確認」の日の意味と、営業ジム数に含めないことを書く', () => {
    render(<YearEndPage />);
    const main = screen.getByRole('main').textContent ?? '';
    expect(main).toMatch(/未確認は、[^。]*予定表[^。]*日/);
    expect(main).toMatch(/未確認の日は[^。]*含めていません/);
  });

  it('サイトマップに載る', () => {
    expect(sitemap().map((e) => e.url)).toEqual(expect.arrayContaining([expect.stringMatching(/\/year-end$/)]));
  });
});
