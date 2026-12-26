import Link from 'next/link';
import type { ChainCompareRow } from '@/lib/chain-compare';
import { formatYen } from '@/lib/gym-facts';

const yen = (amount: number | null) => (amount === null ? '—' : formatYen(amount, 'ja'));

const COLUMNS = ['店舗・最寄り駅', '平日', '土曜', '日曜', '1日料金 平日', '1日料金 土日祝', '登録料', 'シューズ'];

/** チェーン別の特集用。店舗ごとの営業時間と大人の料金を並べる */
export function ChainCompareTable({ label, rows }: { label: string; rows: readonly ChainCompareRow[] }) {
  if (rows.length === 0) return null;

  return (
    <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{`${label}の店舗別の営業時間と料金`}</h2>
      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
        <table className="w-full min-w-[52rem] text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              {COLUMNS.map((column) => (
                <th key={column} scope="col" className="px-3 py-2 font-bold">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-800 dark:divide-slate-800 dark:text-slate-200">
            {rows.map((row) => (
              <tr key={row.gym.id}>
                <th scope="row" className="px-3 py-2.5 font-normal">
                  <Link
                    href={`/gyms/${row.gym.id}`}
                    className="font-bold text-indigo-700 hover:underline dark:text-indigo-400"
                  >
                    {row.gym.name}
                  </Link>
                  <span className="mt-0.5 block text-slate-500 dark:text-slate-400">{row.gym.nearestStation}</span>
                </th>
                <td className="px-3 py-2.5">{row.hours.weekday}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{row.hours.saturday}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{row.hours.sunday}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{yen(row.weekdayPriceYen)}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{yen(row.weekendPriceYen)}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{yen(row.registrationFeeYen)}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{yen(row.rentalShoesYen)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        料金は大人の1日料金です（男女で分かれる店舗は男性の料金）。「—」は、公式サイトで確認できなかったか、その料金の設定が見当たらない項目です。祝日・年末年始・ホールド替えの日の営業時間は、各店のページで確認できます。
      </p>
    </section>
  );
}
