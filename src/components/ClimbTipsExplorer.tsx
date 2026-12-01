'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Search } from 'lucide-react';
import {
  CLIMB_TIP_CATEGORIES,
  CLIMB_TIP_CATEGORY_MAP,
  filterClimbTips,
  type ClimbTip,
  type ClimbTipCategory,
} from '@/lib/tips';

export function ClimbTipsExplorer({ initialTips }: { initialTips: ClimbTip[] }) {
  const [category, setCategory] = useState<ClimbTipCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (category === 'all' && !query.trim()) return initialTips;
    return filterClimbTips(category, query);
  }, [initialTips, category, query]);

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="キーワード検索（例：服装、グレード、シューズ、チョーク、ホールド替え）"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`rounded-full px-3.5 py-1.5 font-bold transition-colors ${
              category === 'all'
                ? 'bg-teal-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-teal-50 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            すべて（{initialTips.length}）
          </button>
          {CLIMB_TIP_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              className={`rounded-full px-3.5 py-1.5 font-bold transition-colors ${
                category === c.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-teal-50 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">
          該当するガイド記事が見つかりませんでした。
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((tip) => (
            <Link
              key={tip.slug}
              href={`/tips/${tip.slug}`}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300">
                    {CLIMB_TIP_CATEGORY_MAP[tip.category].label} · {tip.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Clock className="h-3 w-3" />
                    約{tip.readingMinutes}分
                  </span>
                </div>
                <h2 className="mt-2.5 text-base font-extrabold leading-snug text-slate-900 group-hover:text-teal-700 dark:text-white dark:group-hover:text-teal-400">
                  {tip.shortTitle}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {tip.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-teal-700 dark:text-teal-400">
                記事を読む
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
