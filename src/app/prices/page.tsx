import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PriceTable } from '@/components/PriceTable';
import { loadDataset } from '@/lib/data';
import { loadGymFacts } from '@/lib/gym-facts';
import { buildPriceList } from '@/lib/price-list';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { getSiteUrl } from '@/lib/site';

export const revalidate = 86400;

export const metadata: Metadata = {
  title: '東京・近郊のボルダリングジム料金比較（1日料金・登録料・月パス） | Tokyo Climb',
  description:
    '東京と近郊のボルダリングジムの大人1日料金・登録料・レンタルシューズ・月パスを、各ジムの公式サイトで確認した値で一覧にしました。キッズ利用可・駐車場・シャワーで絞り込めます。',
  alternates: { canonical: '/prices' },
};

function yen(n: number): string {
  return `${n.toLocaleString('en-US')}円`;
}

export default function PricesPage() {
  const { gyms } = loadDataset();
  const list = buildPriceList(gyms, loadGymFacts());
  const withRegistration = list.rows.filter((r) => (r.registrationFeeYen ?? 0) > 0).length;
  const latestCheck = list.rows.reduce((max, r) => (r.checkedAt > max ? r.checkedAt : max), '');
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(getSiteUrl(), [
    { name: 'ホーム', path: '/' },
    { name: '料金比較', path: '/prices' },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-6 sm:px-6">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-900 dark:text-slate-300">
          <ArrowLeft className="h-4 w-4" />
          ホームへ
        </Link>
        <h1 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white">
          ボルダリングジムの料金比較（東京・近郊）
        </h1>
        <section
          data-testid="price-summary"
          className="space-y-2 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
        >
          <p>
            公式サイトで料金を確認できた{list.stats.count}ジムの大人1日料金は、最安{yen(list.stats.min)}、中央値
            {yen(list.stats.median)}、最高{yen(list.stats.max)}です。
          </p>
          <p>
            「大人1日料金」は、時間限定の料金（昼割・2時間など）を除いた大人の1日料金で、平日料金があれば平日の値です。男女で料金が分かれるジムは男性（一般）の料金を載せています。{list.stats.count}ジムのうち{withRegistration}ジムは、初めての日にこの料金とは別に登録料がかかります。
          </p>
          <p className="text-xs text-slate-500">
            金額は各ジムの公式サイトの記載（多くは税込）を{latestCheck}までに確認したものです。最新の料金と、初回の割引・パックの有無は各ジムのページと公式サイトで確かめてください。「―」は公式サイトで確認できなかった項目です。
          </p>
        </section>
        <PriceTable rows={list.rows} />
      </main>
    </div>
  );
}
