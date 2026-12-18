import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { loadDataset } from '@/lib/data';
import { loadGymFacts } from '@/lib/gym-facts';
import { buildPriceList, filterPriceRows } from '@/lib/price-list';
import PricesPage from '../page';

const list = buildPriceList(loadDataset().gyms, loadGymFacts());

function bodyRows() {
  return within(screen.getByRole('table')).getAllByRole('row').slice(1);
}

describe('/prices 料金比較ページ', () => {
  afterEach(cleanup);

  it('見出しと、最安・中央値・最高の1日料金を出す', () => {
    render(<PricesPage />);
    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('料金');
    const summary = screen.getByTestId('price-summary').textContent ?? '';
    expect(summary).toContain(`${list.stats.count}`);
    expect(summary).toContain(list.stats.min.toLocaleString('en-US'));
    expect(summary).toContain(list.stats.max.toLocaleString('en-US'));
  });

  it('1日料金が取れる全ジムを表に並べ、各ジムのページへリンクする', () => {
    render(<PricesPage />);
    const rows = bodyRows();
    expect(rows).toHaveLength(list.rows.length);
    const firstLink = within(rows[0]).getByRole('link');
    expect(firstLink.getAttribute('href')).toBe(`/gyms/${list.rows[0].gymId}`);
  });

  it('キッズ可で絞り込むと、条件に合うジムだけが残る', () => {
    render(<PricesPage />);
    fireEvent.click(screen.getByLabelText('キッズ利用可'));
    const expected = filterPriceRows(list.rows, { kids: true, parking: false, shower: false });
    expect(bodyRows()).toHaveLength(expected.length);
    expect(expected.length).toBeLessThan(list.rows.length);
  });

  it('sitemap に /prices を含める', () => {
    expect(sitemap().some((e) => e.url.endsWith('/prices'))).toBe(true);
  });
});
