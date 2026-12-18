import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import LinesPage, { metadata } from '../page';
import { RAIL_LINES, filterGymsByRailLine } from '@/lib/lines';
import { getGymGroupInsights } from '@/lib/gym-group-insights';
import { formatYen } from '@/lib/gym-facts';
import { loadDataset } from '@/lib/data';

afterEach(cleanup);

describe('/lines', () => {
  it('6 路線を、確認済みの料金・夜遅くまで開くジム・ロープ壁の数で比べる表を出す', () => {
    render(LinesPage());
    const heading = screen.getByRole('heading', { level: 2, name: '6路線を比べる' });
    const table = heading.closest('section')!.querySelector('table')!;
    const { gyms } = loadDataset();
    for (const line of RAIL_LINES) {
      const matched = filterGymsByRailLine(line, gyms);
      const insights = getGymGroupInsights(matched);
      const row = within(table).getByText(line.shortName).closest('tr')!;
      const text = row.textContent ?? '';
      expect(text).toContain(`${matched.length}`);
      if (insights.dayPrice) expect(text).toContain(formatYen(insights.dayPrice.median, 'ja'));
      expect(text).toContain(`${insights.lateGyms.length}`);
      expect(text).toContain(`${insights.ropeGyms.length}`);
    }
  });

  it('路線ページの選び方（どのジムを沿線に含めるか）を説明する', () => {
    const { container } = render(LinesPage());
    expect(screen.getByRole('heading', { level: 2, name: '沿線に含めるジムの決め方' })).toBeTruthy();
    expect(container.textContent).toContain('最寄駅');
  });

  it('「6大路線」のような根拠のない格付けを使わない', () => {
    const { container } = render(LinesPage());
    expect(container.textContent).not.toContain('6大路線');
    expect(String(metadata.description)).not.toContain('6大路線');
  });
});

describe('/lines の料金の注記', () => {
  it('性別で料金が分かれるジムは男性（一般）料金で数えることを書く', () => {
    const { container } = render(LinesPage());
    expect(container.textContent).toContain('男性（一般）料金');
  });
});
