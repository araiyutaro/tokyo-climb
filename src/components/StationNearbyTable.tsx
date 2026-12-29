import Link from 'next/link';
import { formatDistanceJa } from '@/lib/geo';
import { formatYen } from '@/lib/gym-facts';
import type { NearbyGym } from '@/lib/station-nearby';

const yen = (amount: number | null) => (amount === null ? '—' : formatYen(amount, 'ja'));

function dayPriceText({ dayPriceYen, weekendOnlyPrice, timedPrice }: NearbyGym): string {
  if (timedPrice) return `${yen(timedPrice.amountYen)}（${timedPrice.condition}）`;
  return `${yen(dayPriceYen)}${weekendOnlyPrice ? '（土日）' : ''}`;
}

/** エリアページ用。中心の駅から近い順に、距離と料金を比べる */
export function StationNearbyTable({
  stationName,
  rows,
  showPriceNote,
}: {
  stationName: string;
  rows: readonly NearbyGym[];
  /** 表を続けて並べるときは、最後の表だけ true にする */
  showPriceNote: boolean;
}) {
  if (rows.length === 0) return null;

  return (
    <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
        {`${stationName}から近いボルダリングジム`}
      </h2>
      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        {`${stationName}からの直線距離が近い順に、${rows.length}店舗を並べました。隣のエリアのジムも含みます。実際の道のりは直線距離より長くなります。`}
      </p>
      <div className="overflow-x-auto rounded-2xl border border-slate-200/80 dark:border-slate-800">
        <table className="w-full min-w-[36rem] text-left text-xs">
          <thead className="bg-slate-50 text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
            <tr>
              <th scope="col" className="px-3 py-2 font-bold">ジム・最寄り駅</th>
              <th scope="col" className="px-3 py-2 font-bold">直線距離</th>
              <th scope="col" className="px-3 py-2 font-bold">1日料金</th>
              <th scope="col" className="px-3 py-2 font-bold">レンタルシューズ</th>
              <th scope="col" className="px-3 py-2 font-bold">登録料</th>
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
                <td className="whitespace-nowrap px-3 py-2.5">{`約${formatDistanceJa(row.distanceKm)}`}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{dayPriceText(row)}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{yen(row.rentalShoesYen)}</td>
                <td className="whitespace-nowrap px-3 py-2.5">{yen(row.registrationFeeYen)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {showPriceNote && (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          料金は大人の通常料金です（平日料金があれば平日、男女で分かれるジムは男性の料金）。「（土日）」は、公式サイトに土日の料金だけが載っているジムです。「（平日4時間）」「（平日12〜17時）」のような条件つきの料金は、1日料金が見当たらず、時間や時間帯で料金が決まるジムのものです。公式サイトで確認できなかった項目のほか、1日料金や登録料の設定が見当たらないジムも「—」にしています。ほかの時間帯の料金や初回向けのパックは、各ジムのページで確認してください。
        </p>
      )}
    </section>
  );
}
