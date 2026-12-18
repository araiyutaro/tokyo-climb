import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import AboutPage from '../page';
import { loadDataset } from '@/lib/data';
import { loadGymFacts } from '@/lib/gym-facts';
import { SITE_CHANGELOG } from '@/lib/about-stats';

afterEach(cleanup);

describe('/about', () => {
  it('情報の確認方法を、確認できた店舗数と確認日の数字で示す', () => {
    const { container } = render(<AboutPage />);
    const text = container.textContent ?? '';
    expect(screen.getByRole('heading', { level: 2, name: /情報の確認方法/ })).toBeTruthy();
    expect(text).toContain(`${loadDataset().gyms.length}店舗`);
    expect(text).toContain(`${loadGymFacts().length}店舗`);
    expect(text).toContain('6時間ごと');
  });

  it('更新履歴をすべて日付つきで出す', () => {
    const { container } = render(<AboutPage />);
    const text = container.textContent ?? '';
    expect(screen.getByRole('heading', { level: 2, name: /更新履歴/ })).toBeTruthy();
    for (const entry of SITE_CHANGELOG) expect(text).toContain(entry.text);
  });

  it('根拠のない言い切りや、このサイトと関係のない分野を書かない', () => {
    const { container } = render(<AboutPage />);
    const text = container.textContent ?? '';
    for (const phrase of ['全店舗を独自解説付き', '必ず各ジム公式', '税制', '実力派']) {
      expect(text, phrase).not.toContain(phrase);
    }
  });
});
