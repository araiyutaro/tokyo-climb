import type { GymGroupInsights } from '@/lib/gym-group-insights';
import { formatYen } from '@/lib/gym-facts';

const yen = (amount: number) => formatYen(amount, 'ja');

interface Row {
  label: string;
  value: string;
}

function buildRows(insights: GymGroupInsights): Row[] {
  const { dayPrice, monthPass } = insights;
  const rows: Row[] = [];
  if (dayPrice) {
    rows.push({
      label: '1日料金（大人）',
      value:
        dayPrice.min === dayPrice.max && dayPrice.count > 1
          ? `${dayPrice.count}店舗とも${yen(dayPrice.min)}`
          : `${yen(dayPrice.min)}〜${yen(dayPrice.max)}（中央値${yen(dayPrice.median)}、${dayPrice.count}店舗）。いちばん安いのは${dayPrice.cheapestNames.join('、')}`,
    });
  }
  if (monthPass) {
    rows.push({
      label: '月パス（通い放題）',
      value:
        monthPass.min === monthPass.max && monthPass.count > 1
          ? `${monthPass.count}店舗とも${yen(monthPass.min)}`
          : `${yen(monthPass.min)}〜${yen(monthPass.max)}（${monthPass.count}店舗）`,
    });
  }
  const lists: [string, string[]][] = [
    ['平日も23時以降まで営業', insights.lateGyms],
    ['ロープの壁', insights.ropeGyms],
    ['初回向けのパック・料金', insights.firstTimePackGyms],
    ['毎週の定休日', insights.weeklyClosedGyms],
  ];
  for (const [label, names] of lists) {
    if (names.length > 0) rows.push({ label, value: names.join('、') });
  }
  return rows;
}

/** エリア・路線ページ用。公式サイトで確認した料金・設備と営業時間から、そのまとまりのジムを比べる */
export function GymGroupInsightsSection({ label, insights }: { label: string; insights: GymGroupInsights }) {
  if (insights.factsCount === 0) return null;
  const rows = buildRows(insights);

  return (
    <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{`${label}のジムを比べる`}</h2>
      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        {`${insights.checkedAt}までに公式サイトで料金・設備を確認できた${insights.factsCount}店舗（掲載${insights.gymCount}店舗のうち）と、通常の営業時間から集計しました。料金は時間限定の割引を除いた大人の1日料金（平日料金があるジムは平日料金、性別で分かれるジムは男性（一般）料金）です。`}
      </p>
      <dl className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 text-xs dark:divide-slate-800 dark:border-slate-800">
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-[10rem_1fr] sm:gap-3">
            <dt className="font-bold text-slate-500 dark:text-slate-400">{row.label}</dt>
            <dd className="leading-relaxed text-slate-800 [overflow-wrap:anywhere] dark:text-slate-200">{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        料金の条件（男女別・初月の料金など）や祝日の営業は、各ジムのページと公式サイトで確認してください。
      </p>
    </section>
  );
}
