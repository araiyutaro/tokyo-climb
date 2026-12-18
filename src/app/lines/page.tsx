import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Mountain, TrainFront } from 'lucide-react';
import { loadDataset } from '@/lib/data';
import { RAIL_LINES, filterGymsByRailLine } from '@/lib/lines';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';
import { buildLanguageAlternates } from '@/lib/hreflang';
import { getGymGroupInsights } from '@/lib/gym-group-insights';
import { formatYen } from '@/lib/gym-facts';

export const metadata: Metadata = {
  title: '路線別 東京ボルダリングジム特集｜山手線・中央線・総武線・東横線・京王線・田園都市線 | Tokyo Climb',
  description:
    '通勤・通学で使う路線から東京・首都圏のボルダリングジムを探せます。JR山手線・中央線・総武線・東急東横線・京王線・東急田園都市線の6路線ごとに、ジムの数・大人1日料金・夜遅くまで開くジムの数を比べられます。',
  alternates: { canonical: '/lines', languages: buildLanguageAlternates('/lines', '/en/lines') },
};

export default function RailLinesIndexPage() {
  const { gyms } = loadDataset();
  const rows = RAIL_LINES.map((line) => {
    const matched = filterGymsByRailLine(line, gyms);
    return { line, count: matched.length, insights: getGymGroupInsights(matched) };
  });
  const breadcrumb = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'ホーム', path: '/' },
    { name: '路線別ジム特集', path: '/lines' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300">
            <ArrowLeft className="h-4 w-4" />
            全{gyms.length}ジム一覧へ
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-extrabold">
            <Mountain className="h-4 w-4 text-teal-600" />
            Tokyo Climb
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-6 sm:px-6">
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 via-zinc-900 to-amber-950 p-6 text-white shadow-md sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold text-amber-200">
            <TrainFront className="h-3.5 w-3.5" />
            通勤・通学ルートから探す 6路線ガイド
          </span>
          <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
            路線別 東京ボルダリングジム特集
          </h1>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm">
            通勤・通学で使う路線から、乗り換えなしで寄れるジムを探せるように、JR山手線・中央線・総武線・東急東横線・京王線・田園都市線の6路線別にまとめました。料金は各ジムの公式サイトで確認した値です。
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {RAIL_LINES.map((line) => {
            const matched = filterGymsByRailLine(line, gyms);
            return (
              <Link
                key={line.slug}
                href={`/lines/${line.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                    <span className={`rounded-full px-3 py-0.5 ${line.lineColorClass}`}>
                      {line.badge}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      沿線 {matched.length}店舗
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-extrabold text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                    {line.name}のボルダリングジム
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {line.lead}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {line.keyStations.slice(0, 6).map((st) => (
                      <span
                        key={st}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-amber-700 dark:text-amber-400">
                  {line.shortName}沿線のジム一覧を見る
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </section>

        <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="text-base font-black text-slate-900 dark:text-white">6路線を比べる</h2>
          <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            大人1日料金は、公式サイトで料金を確認できたジムの平日の1日料金（時間制・昼割を除く）の中央値と最安値です。性別で料金が分かれるジムは男性（一般）料金で数えています。複数の路線に入るジムは、それぞれの路線で数えています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead className="text-[11px] text-slate-500 dark:text-slate-400">
                <tr>
                  <th scope="col" className="py-2 pr-3 font-bold">路線</th>
                  <th scope="col" className="py-2 pr-3 font-bold">掲載ジム</th>
                  <th scope="col" className="py-2 pr-3 font-bold">大人1日料金（中央値／最安）</th>
                  <th scope="col" className="py-2 pr-3 font-bold">平日23時以降まで営業</th>
                  <th scope="col" className="py-2 font-bold">ロープの壁</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {rows.map(({ line, count, insights }) => (
                  <tr key={line.slug}>
                    <th scope="row" className="py-2 pr-3 font-extrabold text-slate-900 dark:text-white">
                      <Link href={`/lines/${line.slug}`} className="hover:text-amber-700 dark:hover:text-amber-400">
                        {line.shortName}
                      </Link>
                    </th>
                    <td className="py-2 pr-3">{count}店舗</td>
                    <td className="py-2 pr-3">
                      {insights.dayPrice
                        ? `${formatYen(insights.dayPrice.median, 'ja')}／${formatYen(insights.dayPrice.min, 'ja')}（${insights.dayPrice.count}店舗で確認）`
                        : '確認中'}
                    </td>
                    <td className="py-2 pr-3">{insights.lateGyms.length}店舗</td>
                    <td className="py-2">{insights.ropeGyms.length}店舗</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-2 rounded-3xl border border-slate-200/90 bg-white p-5 text-xs leading-relaxed text-slate-600 shadow-xs dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:p-6">
          <h2 className="text-base font-black text-slate-900 dark:text-white">沿線に含めるジムの決め方</h2>
          <p>
            各ジムの公式サイトが案内している最寄駅が、その路線の駅（直通運転で乗り換えなしに行ける駅を含む）か、その駅から歩いて行ける場所にあるジムを選んでいます。たとえば東急東横線には副都心線直通で行ける渋谷・池袋の店舗を、田園都市線には半蔵門線直通で行ける錦糸町の店舗を含めています。
          </p>
          <p>
            駅からの徒歩分数は各路線ページのカードに載せています。ROCKY 品川のように駅から離れていてバスも使える店舗もあるため、初めて行くときは詳細ページの地図リンクで道順を確認してください。
          </p>
        </section>

        <AdSlot variant="detail" />
      </main>
    </div>
  );
}
