import Link from 'next/link';
import { Mountain } from 'lucide-react';

interface SiteFooterProps {
  locale?: 'ja' | 'en';
  maxWidthClass?: string;
}

export function SiteFooter({ locale = 'ja', maxWidthClass = 'max-w-5xl' }: SiteFooterProps) {
  if (locale === 'en') {
    return (
      <footer data-site-footer className="border-t border-slate-200/80 px-4 pb-10 pt-6 text-xs sm:px-6 text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <div className={`mx-auto flex ${maxWidthClass} flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`}>
          <div className="space-y-1">
            <Link
              href="/en"
              className="inline-flex items-center gap-1.5 font-extrabold text-slate-800 hover:underline dark:text-slate-200"
            >
              <Mountain className="h-3.5 w-3.5 text-amber-600" />
              Tokyo Climb (EN) — Live Tokyo Bouldering Guide
            </Link>
            <p className="text-[11px] text-slate-400 dark:text-slate-500">
              Independent climbing gym schedule & visitor guide curated from official gym announcements.
            </p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-semibold">
            <Link href="/en/guides" className="hover:text-slate-900 hover:underline dark:hover:text-white">
              Visitor Guides
            </Link>
            <Link href="/en/areas" className="hover:text-slate-900 hover:underline dark:hover:text-white">
              Areas
            </Link>
            <Link href="/about" className="hover:text-slate-900 hover:underline dark:hover:text-white">
              About
            </Link>
            <Link href="/privacy" className="hover:text-slate-900 hover:underline dark:hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-slate-900 hover:underline dark:hover:text-white">
              Contact
            </Link>
          </nav>
        </div>
      </footer>
    );
  }

  return (
    <footer data-site-footer className="border-t border-slate-200/80 px-4 pb-10 pt-6 text-xs sm:px-6 text-slate-500 dark:border-slate-800 dark:text-slate-400">
      <div className={`mx-auto flex ${maxWidthClass} flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`}>
        <div className="space-y-1">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-extrabold text-slate-800 hover:underline dark:text-slate-200"
          >
            <Mountain className="h-3.5 w-3.5 text-teal-600" />
            Tokyo Climb — 東京・首都圏ボルダリングジム営業＆ホールド替えまとめ
          </Link>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            各ジム公式情報をもとに独自検証・更新しているクライマー向け総合ガイドです。
          </p>
        </div>
        <nav aria-label="フッターナビゲーション" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-semibold">
          <Link href="/hold-changes" className="hover:text-slate-900 hover:underline dark:hover:text-white">
            ホールド替え速報
          </Link>
          <Link href="/tips" className="hover:text-slate-900 hover:underline dark:hover:text-white">
            初心者・上達ガイド
          </Link>
          <Link href="/about" className="hover:text-slate-900 hover:underline dark:hover:text-white">
            運営者・編集方針
          </Link>
          <Link href="/privacy" className="hover:text-slate-900 hover:underline dark:hover:text-white">
            プライバシーポリシー
          </Link>
          <Link href="/contact" className="hover:text-slate-900 hover:underline dark:hover:text-white">
            お問い合わせ
          </Link>
        </nav>
      </div>
    </footer>
  );
}
