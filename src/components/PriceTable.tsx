'use client';

import Link from 'next/link';
import { Fragment, useMemo, useState } from 'react';
import { StackTable } from '@/components/StackTable';
import { filterPriceRows, sortPriceRows, type PriceFilter, type PriceRow, type PriceSortKey } from '@/lib/price-list';
import { AREA_LABEL_MAP } from '@/lib/ui-helpers';

const FILTERS: Array<{ key: keyof PriceFilter; label: string }> = [
  { key: 'kids', label: 'キッズ利用可' },
  { key: 'parking', label: '駐車場あり' },
  { key: 'shower', label: 'シャワーあり' },
];

const SORTS: Array<{ key: PriceSortKey; label: string }> = [
  { key: 'day', label: '1日料金が安い順' },
  { key: 'registration', label: '登録料が安い順' },
  { key: 'month', label: '月パスが安い順' },
];

const COLUMNS = ['ジム', '大人1日料金', '登録料', 'シューズ', '月パス', 'キッズ', '駐車場', 'シャワー'];

function yen(amount: number | undefined): string {
  if (amount === undefined) return '―';
  return amount === 0 ? '無料' : `${amount.toLocaleString('en-US')}円`;
}

function mark(value: boolean | undefined): string {
  if (value === undefined) return '―';
  return value ? '○' : '×';
}

export function PriceTable({ rows }: { rows: readonly PriceRow[] }) {
  const [filter, setFilter] = useState<PriceFilter>({ kids: false, parking: false, shower: false });
  const [sortKey, setSortKey] = useState<PriceSortKey>('day');
  const visible = useMemo(() => sortPriceRows(filterPriceRows(rows, filter), sortKey), [rows, filter, sortKey]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        {FILTERS.map(({ key, label }) => (
          <label key={key} className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
            <input
              type="checkbox"
              checked={filter[key]}
              onChange={(e) => setFilter((f) => ({ ...f, [key]: e.target.checked }))}
            />
            {label}
          </label>
        ))}
        <label className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
          並べ替え
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as PriceSortKey)}
            className="rounded border border-slate-300 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-900"
          >
            {SORTS.map(({ key, label }) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <span className="text-xs text-slate-500">{visible.length}件</span>
      </div>
      <StackTable
        columns={COLUMNS}
        wideClass="sm:min-w-[720px]"
        rows={visible.map((r) => ({
          key: r.gymId,
          head: (
            <>
              <Link href={`/gyms/${r.gymId}`} className="font-bold text-slate-900 hover:underline dark:text-white">
                {r.name}
              </Link>
              <span className="block text-[10px] text-slate-500">
                {AREA_LABEL_MAP[r.area]}・{r.nearestStation}
              </span>
            </>
          ),
          cells: [
            <Fragment key="day">
              <span className="font-bold">{yen(r.dayPrice.amountYen)}</span>
              <span className="ml-1 text-[10px] text-slate-500 sm:ml-0 sm:block">{r.dayPrice.labelJa}</span>
            </Fragment>,
            yen(r.registrationFeeYen),
            yen(r.rentalShoesYen),
            yen(r.monthPass?.amountYen),
            mark(r.kidsAllowed),
            mark(r.parking),
            mark(r.shower),
          ],
        }))}
      />
    </div>
  );
}
