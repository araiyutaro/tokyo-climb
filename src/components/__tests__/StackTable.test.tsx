import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ChainCompareTable } from '../ChainCompareTable';
import { PriceTable } from '../PriceTable';
import { StackTable } from '../StackTable';
import { StationNearbyTable } from '../StationNearbyTable';
import { buildChainCompareRows } from '@/lib/chain-compare';
import { loadDataset } from '@/lib/data';
import { loadGymFacts } from '@/lib/gym-facts';
import { buildPriceList } from '@/lib/price-list';
import { AREA_HUB_STATIONS, buildNearbyGyms } from '@/lib/station-nearby';

const columns = ['ジム', '直線距離', '1日料金'];
const rows = [
  { key: 'a', head: 'Aジム', cells: ['約690m', '1,890円'] },
  { key: 'b', head: 'Bジム', cells: ['約2.0km', '2,200円'] },
];

describe('スマホで縦に並ぶ表', () => {
  it('各セルに項目名を付け、広い画面では隠す', () => {
    const { container } = render(<StackTable columns={columns} rows={rows} wideClass="sm:min-w-[36rem]" />);
    const label = container.querySelector('tbody tr td:last-child span')!;
    expect(label.textContent).toBe('1日料金');
    expect(label.className).toContain('sm:hidden');
  });

  it('横幅の下限は広い画面だけにする', () => {
    const { container } = render(<StackTable columns={columns} rows={rows} wideClass="sm:min-w-[36rem]" />);
    const classes = container.querySelector('table')!.className.split(' ');
    expect(classes).toContain('sm:min-w-[36rem]');
    expect(classes.filter((c) => c.startsWith('min-w-'))).toEqual([]);
  });

  it('縦に並べても、表・行の見出し・セルの役割を読み上げに伝える', () => {
    const { container } = render(<StackTable columns={columns} rows={rows} wideClass="sm:min-w-[36rem]" />);
    expect(container.querySelectorAll('table[role="table"]')).toHaveLength(1);
    expect([...container.querySelectorAll('th[role="rowheader"]')].map((h) => h.textContent)).toEqual(['Aジム', 'Bジム']);
    expect(container.querySelectorAll('td[role="cell"]')).toHaveLength(4);
  });

  it('駅から近いジム・チェーン別・料金の一覧の表は、どれもスマホで縦に並べる', () => {
    const { gyms } = loadDataset();
    const [hub] = AREA_HUB_STATIONS['ikebukuro-north'];
    const tables = [
      <StationNearbyTable key="s" stationName={hub.name} rows={buildNearbyGyms(hub, gyms, loadGymFacts())} showPriceNote />,
      <ChainCompareTable key="c" label="NOBOROCK" rows={buildChainCompareRows(gyms.slice(0, 5))} />,
      <PriceTable key="p" rows={buildPriceList(gyms, loadGymFacts()).rows} />,
    ];
    for (const ui of tables) {
      const { container, unmount } = render(ui);
      expect(container.querySelectorAll('tbody tr').length).toBeGreaterThan(0);
      for (const cell of container.querySelectorAll('td')) {
        expect(cell.querySelector('span.sm\\:hidden')).not.toBeNull();
      }
      unmount();
    }
  });
});
