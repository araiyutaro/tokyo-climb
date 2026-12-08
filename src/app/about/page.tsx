import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CalendarClock, CheckCircle2, Mail, MapPin, Mountain, RefreshCw, ShieldCheck, UserCheck } from 'lucide-react';
import { loadDataset } from '@/lib/data';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'このサイトについて・運営者情報と編集方針 | Tokyo Climb',
  description:
    'Tokyo Climb の特徴、運営者情報、一次情報にもとづくデータ検証・編集方針、スケジュール自動収集の仕組み、お問い合わせ方法についてご紹介します。',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  const dataset = loadDataset();

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            トップへ戻る
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-white">
            <Mountain className="h-4 w-4 text-teal-600" />
            Tokyo Climb
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-5 px-4 pt-6 sm:px-6">
        <article className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">About Tokyo Climb</p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Tokyo Climb について（運営者情報・編集方針）
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <strong>Tokyo Climb</strong> は、「今日これから登りに行ける東京・首都圏のボルダリングジム」と「ホールド替え（セット替え）による休業・壁制限・新課題情報」、そして初心者から中上級者まで役立つ実践的なクライミングガイドを一箇所にまとめたクライマー向け総合情報サイトです。
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <MapPin className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                主要 {dataset.gyms.length} 店舗を網羅
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                B-PUMP、NOBOROCK、ROCKY、Base Camp、D.Bouldering など主要チェーンから首都圏の実力派独立系ジムまで、全店舗を独自解説付きで掲載しています。
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <RefreshCw className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
              <h2 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                6時間ごとに自動巡回＋手動検証
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                各ジムの公式サイト・ニュースフィード・公式カレンダーからホールド替えや臨時休業、特別営業時間を自動収集し、手動チェックで精度を保っています。
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/60">
              <CalendarClock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
              <h2 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
                日本語・英語バイリンガル対応
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                国内クライマー向けの路線別・特徴別ガイドに加え、海外からの旅行者向けに英語ガイド（/en）や級・段とVグレード換算表も提供しています。
              </p>
            </div>
          </div>

          <section className="mt-7 space-y-3 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
              <UserCheck className="h-4.5 w-4.5 text-teal-600" />
              運営者情報とサイト立ち上げの背景
            </h2>
            <p>
              当サイトは、東京都内を中心に首都圏のボルダリングジムへ通う個人開発者・クライマー（Tokyo Climb 編集部）によって企画・開発・運営されています。「仕事帰りや休日にジムへ向かったらホールド替えで臨時休業だった」「祝日営業のルールが店舗ごとに違って毎回調べ直すのが大変」という自身の経験から、クライマーが本当に欲しい情報を一画面で比較できる実用ツールを目指して立ち上げました。
            </p>
            <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/70 text-xs dark:border-slate-800 dark:bg-slate-800/50">
              <dl className="divide-y divide-slate-200/70 dark:divide-slate-800">
                <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                  <dt className="font-bold text-slate-500 dark:text-slate-400">サイト名</dt>
                  <dd className="col-span-2 font-semibold text-slate-900 dark:text-white">Tokyo Climb（https://tokyo-climb.jp）</dd>
                </div>
                <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                  <dt className="font-bold text-slate-500 dark:text-slate-400">運営・編集</dt>
                  <dd className="col-span-2 font-semibold text-slate-900 dark:text-white">Tokyo Climb 編集部（個人運営）</dd>
                </div>
                <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                  <dt className="font-bold text-slate-500 dark:text-slate-400">主な対象エリア</dt>
                  <dd className="col-span-2 font-semibold text-slate-900 dark:text-white">東京都・神奈川県・埼玉県・千葉県の主要クライミングジム {dataset.gyms.length} 店舗</dd>
                </div>
                <div className="grid grid-cols-3 gap-2 px-4 py-2.5">
                  <dt className="font-bold text-slate-500 dark:text-slate-400">連絡先</dt>
                  <dd className="col-span-2 font-semibold text-slate-900 dark:text-white">
                    <a href="mailto:info@tokyo-climb.jp" className="text-indigo-700 underline dark:text-indigo-400">
                      info@tokyo-climb.jp
                    </a>
                    （<Link href="/contact" className="text-indigo-700 underline dark:text-indigo-400">お問い合わせページ</Link>）
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          <section className="mt-7 space-y-3 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
              データ収集・一次情報検証および編集ポリシー
            </h2>
            <p>
              当サイトでは、読者に誤ったアクセス先や休業情報を案内しないよう、以下の検証基準でコンテンツを管理しています。
            </p>
            <ul className="space-y-2 text-xs leading-relaxed sm:text-sm">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>
                  <strong>一次情報の参照を徹底：</strong>営業時間・定休日・住所・移転・閉店情報および税制・マナー解説は、必ず各ジム公式サイト・公式SNS・公的機関の一次情報と照合して掲載しています。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>
                  <strong>祝日・深夜営業の厳密判定：</strong>日本の国民の祝日カレンダーと24時以降の深夜営業を考慮したロジックを自動テストで検証したうえでリアルタイム判定を行っています。
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <span>
                  <strong>迅速な修正対応：</strong>店舗の定休日変更や移転・閉店などのご指摘をいただいた場合は、公式案内を確認のうえ速やかにデータを更新します。なお、Instagramストーリー限定の当日急な貸切・臨時休業は自動取得できない場合があるため、ご来店前の公式SNS確認もあわせてご案内しています。
                </span>
              </li>
            </ul>
          </section>

          <section className="mt-7 space-y-3 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              ジムオーナー様・クライミングブランド様へ（PR・協賛掲載のご案内）
            </h2>
            <p>
              Tokyo Climb は、東京都内および近郊で実際に登りに行くアクティブなクライマーに向けたスケジュール・ガイド特化サイトです。新規オープン告知・コンペや大型ホールド替えのPR・クライミングギアの協賛掲載なども、ユーザー体験を損なわないPR表記付き形式にてご相談を承っております。
            </p>
          </section>

          <section className="mt-7 space-y-3 border-t border-slate-100 pt-6 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              掲載ジム追加・情報修正・お問い合わせ
            </h2>
            <p>
              新規ジムの追加リクエスト、営業時間や定休日の修正連絡、ホールド替え情報の提供、広告掲載のご相談などは、お問い合わせページまたは下記メール宛にご連絡ください。
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                <Mail className="h-3.5 w-3.5" />
                お問い合わせページへ
              </Link>
              <Link
                href="/privacy"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
              >
                プライバシーポリシーを見る
              </Link>
            </div>
          </section>
        </article>

        <SiteFooter maxWidthClass="max-w-3xl" />
      </main>
    </div>
  );
}
