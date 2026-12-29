import Link from 'next/link';
import { StackTable } from '@/components/StackTable';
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
      <StackTable
        columns={COLUMNS}
        wideClass="sm:min-w-[52rem]"
        rows={rows.map((row) => ({
          key: row.gym.id,
          head: (
            <>
              <Link
                href={`/gyms/${row.gym.id}`}
                className="font-bold text-indigo-700 hover:underline dark:text-indigo-400"
              >
                {row.gym.name}
              </Link>
              <span className="mt-0.5 block text-slate-500 dark:text-slate-400">{row.gym.nearestStation}</span>
            </>
          ),
          cells: [
            // 曜日ごとに時間が違う店は長くなるので、広い画面でも折り返す
            <span key="weekday" className="sm:whitespace-normal">{row.hours.weekday}</span>,
            row.hours.saturday,
            row.hours.sunday,
            yen(row.weekdayPriceYen),
            yen(row.weekendPriceYen),
            yen(row.registrationFeeYen),
            yen(row.rentalShoesYen),
          ],
        }))}
      />
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        料金は大人の1日料金です（男女で分かれる店舗は男性の料金）。「—」は、公式サイトで確認できなかったか、その料金の設定が見当たらない項目です。祝日・年末年始・ホールド替えの日の営業時間は、各店のページで確認できます。
      </p>
    </section>
  );
}
