import type { Metadata } from 'next';
import Link from 'next/link';
import { formatJstDate } from '@/lib/about-stats';
import { loadDataset, loadHoldHistory } from '@/lib/data';
import { buildCollectionCounts, buildHoldStats, type CollectionCounts } from '@/lib/home-facts';
import { getAllClimbTips } from '@/lib/tips';
import { TokyoClimbApp } from '@/components/TokyoClimbApp';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    languages: {
      ja: '/',
      en: '/en',
      'x-default': '/',
    },
  },
};

const buildHomeFaqs = (gymCount: number, counts: CollectionCounts, readCount: number) => [
  {
    q: '東京のボルダリングジムのホールド替え・臨時休業はどうやって収集していますか？',
    a: `掲載${gymCount}店舗のうち${counts.auto}店舗は、公式サイトのお知らせやカレンダーから6時間ごとに自動で集めています（直近の収集で読み取れたのは${readCount}店舗）。残りの${counts.manual}店舗は、公式の告知を見て手動で登録しています。SNSだけの告知など、反映できていないものもあるので、お出かけ前に公式サイトをご確認ください。`,
  },
  {
    q: '仕事帰りや週末に「今すぐ登れるジム」だけ絞り込めますか？',
    a: 'はい。日本の祝日カレンダーと現在時刻（JST）をもとに、「今営業中」「近い順（GPS）」「路線別（山手線・中央線・総武線・東横線・京王線・田園都市線）」で絞り込めます。',
  },
  {
    q: '登った記録や完登グレードを保存する機能はありますか？',
    a: '各ジムの詳細シートから「今日登った！」と最高完登グレード（8級〜二段+）をワンタップ記録でき、「マイジム」タブで累計回数・制覇ジム数・グレード分布・連続登攀週数を振り返れます。',
  },
  {
    q: '海外から東京へ旅行に来る友人向けの英語ページはありますか？',
    a: `はい。ヘッダーの「EN」ボタンまたは /en から、掲載${gymCount}店舗の英語アクセス情報・日本のジムマナー・レンタル料金・級/段とVグレードのおおよその対応表を確認できます。`,
  },
];

export default function HomePage() {
  const dataset = loadDataset();
  const counts = buildCollectionCounts(dataset.gyms);
  const holdStats = buildHoldStats(loadHoldHistory(dataset.events));
  const homeFaqs = buildHomeFaqs(
    dataset.gyms.length,
    counts,
    dataset.syncStatus.filter((s) => s.status === 'ok').length,
  );
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <TokyoClimbApp
        gyms={dataset.gyms}
        events={dataset.events}
        eventsUpdatedAt={dataset.eventsUpdatedAt}
        syncStatus={dataset.syncStatus}
        initialNowIso={new Date().toISOString()}
      />
      <section className="mx-auto max-w-7xl space-y-6 px-4 pb-24 pt-2 text-slate-700 dark:text-slate-300 sm:px-6 md:pb-14">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <h2 className="text-lg font-black text-slate-900 dark:text-white">
            ホールド替えでジムは何日休む？
          </h2>
          <p className="mt-2 text-xs leading-relaxed sm:text-sm">
            ボルダリングジムは、定休日のほかに、ホールド替え（ルートセット）で休業したり、一部の壁を閉めたりすることがあります。
            {holdStats && (
              <>
                このサイトに{formatJstDate(holdStats.since)}以降の分として記録したホールド替えは、{holdStats.gyms}店舗・{holdStats.sessions}回です（予定を含む）。全面のホールド替えは{holdStats.full}回で、期間は1日が{holdStats.fullOneDay}回、2日が{holdStats.fullTwoDays}回、3日以上が{holdStats.fullLonger}回でした。残りの{holdStats.partial}回は一部の壁だけのホールド替えです。
              </>
            )}
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
            <Link href="/hold-changes" className="rounded-2xl bg-slate-50 p-4 hover:bg-teal-50/70 dark:bg-slate-800/60">
              <h3 className="font-extrabold text-slate-900 dark:text-white">ホールド替え速報・予定</h3>
              <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                最近ホールド替えが終わったジムと、これからの全面・一部のホールド替えの予定を日付順に確認。
              </p>
            </Link>
            <Link href="/lines" className="rounded-2xl bg-slate-50 p-4 hover:bg-amber-50/70 dark:bg-slate-800/60">
              <h3 className="font-extrabold text-slate-900 dark:text-white">6路線のジム一覧</h3>
              <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                山手線・中央線・総武線・東横線・京王線・田園都市線の沿線にあるジムを一覧に。
              </p>
            </Link>
            <Link href="/tips" className="rounded-2xl bg-slate-50 p-4 hover:bg-emerald-50/70 dark:bg-slate-800/60">
              <h3 className="font-extrabold text-slate-900 dark:text-white">ボルダリングの記事</h3>
              <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                服装・持ち物、級/段グレードの目安、ジムマナー、シューズの選び方など。
              </p>
            </Link>
          </div>
          <div className="mt-5 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-black text-slate-900 dark:text-white">
                ボルダリングの基礎ガイド
              </h3>
              <Link href="/tips" className="text-xs font-bold text-teal-700 hover:underline dark:text-teal-400">
                全{getAllClimbTips().length}記事を見る →
              </Link>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-3">
              <Link href="/tips/bouldering-first-time-guide" className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40">
                <p className="font-extrabold text-slate-900 dark:text-white">初心者の持ち物・服装・初回料金相場</p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">予約要否・空いている時間帯・当日の流れ</p>
              </Link>
              <Link href="/tips/bouldering-grades-explained" className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40">
                <p className="font-extrabold text-slate-900 dark:text-white">グレード（8級〜初段）目安＆5級攻略</p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">傾斜別コツとケガしない練習頻度</p>
              </Link>
              <Link href="/tips/climbing-gym-etiquette" className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40">
                <p className="font-extrabold text-slate-900 dark:text-white">安全ルールとジムマナー</p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">落下範囲・トイレ・ブラッシング配慮</p>
              </Link>
              <Link href="/tips/hold-change-strategy" className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40">
                <p className="font-extrabold text-slate-900 dark:text-white">ホールド替え前後の楽しみ方＆巡回術</p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">新品フリクション狙いと休業回避</p>
              </Link>
              <Link href="/tips/first-climbing-shoes-guide" className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40">
                <p className="font-extrabold text-slate-900 dark:text-white">初めてのマイシューズ選びガイド</p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">試し履き4ポイント・予算・リソール目安</p>
              </Link>
              <Link href="/tips/chalk-and-skincare-tips" className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3 hover:border-teal-400 dark:border-slate-800 dark:bg-slate-800/40">
                <p className="font-extrabold text-slate-900 dark:text-white">液体vs粉チョーク＆指皮ケア・テーピング</p>
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">都心ジム規制・マメ予防・保湿ルーティン</p>
              </Link>
            </div>
          </div>
          <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">よくある質問（FAQ）</h3>
            {homeFaqs.map((f) => (
              <div key={f.q} className="rounded-2xl bg-slate-50 p-3.5 text-xs leading-relaxed dark:bg-slate-800/60">
                <p className="font-extrabold text-slate-900 dark:text-white">Q. {f.q}</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">A. {f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
