import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock, Mail, Mountain, ShieldCheck } from 'lucide-react';
import { SiteFooter } from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'お問い合わせ・情報修正リクエスト | Tokyo Climb',
  description:
    'Tokyo Climb への掲載ジム追加リクエスト、営業時間・定休日・ホールド替え情報の修正連絡、広告・協賛や取材のお問い合わせ窓口をご案内します。',
  alternates: { canonical: '/contact' },
};

const INQUIRY_CATEGORIES = [
  {
    title: '営業時間・定休日・移転情報の修正連絡',
    detail:
      '「定休日の曜日が変わった」「祝日の営業ルールが変わった」「住所・最寄り駅表記を直してほしい」など、現地で気づいた最新情報をお知らせください。一次情報（公式サイト等）を確認のうえ速やかに反映します。',
  },
  {
    title: '新規ボルダリングジムの掲載リクエスト',
    detail:
      '東京・神奈川・埼玉・千葉エリアで未掲載のボルダリング／リードクライミングジムがございましたら、店舗名と公式サイトURLをお知らせください。',
  },
  {
    title: 'ホールド替え・コンペ・イベント情報の提供',
    detail:
      'ジムオーナー様・スタッフ様からの全面セット替え日程、大規模リニューアル、コンペ開催などの情報提供も歓迎しています。',
  },
  {
    title: '広告掲載・協賛・その他のお問い合わせ',
    detail:
      'クライミングブランド様・ジム運営者様からのPR相談、サイト不具合のご報告、プライバシーポリシーに関するお問い合わせはこちらの窓口で承ります。',
  },
];

export default function ContactPage() {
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
        <article className="space-y-6 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div>
            <p className="text-xs font-bold text-teal-700 dark:text-teal-400">Contact</p>
            <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              お問い合わせ・掲載情報の修正リクエスト
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              Tokyo Climb は、クライマーの皆様が「せっかく行ったのにホールド替え休業だった」「営業時間が変わっていた」という失敗を防げるよう、正確性と鮮度を重視して運営しています。情報の修正連絡やご要望は、下記の専用メールアドレスまでお気軽にお寄せください。
            </p>
          </div>

          <section className="rounded-2xl border border-teal-200/80 bg-teal-50/70 p-5 dark:border-teal-900/60 dark:bg-teal-950/30">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
              <Mail className="h-4.5 w-4.5 text-teal-700 dark:text-teal-400" />
              専用お問い合わせ窓口
            </h2>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              メールアドレス：
              <code className="ml-1 rounded bg-white px-2 py-0.5 font-mono text-sm font-bold text-slate-900 ring-1 ring-slate-200 dark:bg-slate-900 dark:text-white dark:ring-slate-700">
                info@tokyo-climb.jp
              </code>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href="mailto:info@tokyo-climb.jp?subject=%5BTokyo%20Climb%5D%20%E3%81%8A%E5%95%8F%E3%81%84%E5%90%88%E3%82%8F%E3%81%9B%E3%83%BB%E6%83%85%E5%A0%B1%E4%BF%AE%E6%AD%A3%E3%83%AA%E3%82%AF%E3%82%A8%E3%82%B9%E3%83%88"
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900"
              >
                <Mail className="h-3.5 w-3.5" />
                メールソフトで作成する
              </a>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <Clock className="h-3.5 w-3.5 text-teal-600" />
                返信目安：通常 2〜3 営業日以内
              </span>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              受け付けているお問い合わせ内容
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {INQUIRY_CATEGORIES.map((cat) => (
                <div
                  key={cat.title}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                >
                  <h3 className="flex items-start gap-1.5 text-xs font-extrabold text-slate-900 dark:text-white sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                    <span>{cat.title}</span>
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {cat.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2.5 border-t border-slate-100 pt-5 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:text-slate-300 sm:text-sm">
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              情報修正をご連絡いただく際のお願い
            </h2>
            <p>
              迅速に一次確認を行うため、可能であれば以下の項目をメール本文にお書き添えいただけますと幸いです。
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>対象のジム名（またはページURL）</li>
              <li>修正内容（例：水曜定休→年中無休に変更、閉店時間の変更、移転先住所など）</li>
              <li>確認元の公式ページURLやSNS告知（ある場合）</li>
            </ul>
          </section>

          <section className="flex items-start gap-2.5 rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            <p>
              お問い合わせ時にいただいたメールアドレスおよびご連絡内容は、ご返信および掲載情報の確認・修正対応のみに使用し、第三者への提供や営業目的での利用は一切行いません。詳細は
              <Link href="/privacy" className="ml-1 font-bold text-indigo-700 underline dark:text-indigo-400">
                プライバシーポリシー
              </Link>
              をご確認ください。
            </p>
          </section>
        </article>

        <SiteFooter maxWidthClass="max-w-3xl" />
      </main>
    </div>
  );
}
