'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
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
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full min-w-[720px] text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="px-3 py-2">ジム</th>
              <th className="px-3 py-2">大人1日料金</th>
              <th className="px-3 py-2">登録料</th>
              <th className="px-3 py-2">シューズ</th>
              <th className="px-3 py-2">月パス</th>
              <th className="px-3 py-2">キッズ</th>
              <th className="px-3 py-2">駐車場</th>
              <th className="px-3 py-2">シャワー</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {visible.map((r) => (
              <tr key={r.gymId}>
                <td className="px-3 py-2">
                  <Link href={`/gyms/${r.gymId}`} className="font-bold text-slate-900 hover:underline dark:text-white">
                    {r.name}
                  </Link>
                  <div className="text-[10px] text-slate-500">
                    {AREA_LABEL_MAP[r.area]}・{r.nearestStation}
                  </div>
                </td>
                <td className="px-3 py-2">
                  <span className="font-bold">{yen(r.dayPrice.amountYen)}</span>
                  <div className="text-[10px] text-slate-500">{r.dayPrice.labelJa}</div>
                </td>
                <td className="px-3 py-2">{yen(r.registrationFeeYen)}</td>
                <td className="px-3 py-2">{yen(r.rentalShoesYen)}</td>
                <td className="px-3 py-2">{yen(r.monthPass?.amountYen)}</td>
                <td className="px-3 py-2">{mark(r.kidsAllowed)}</td>
                <td className="px-3 py-2">{mark(r.parking)}</td>
                <td className="px-3 py-2">{mark(r.shower)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
