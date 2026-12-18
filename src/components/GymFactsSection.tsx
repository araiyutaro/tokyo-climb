import { buildGymFactRows, buildGymFactsSourceLabel, type FactsLocale } from '@/lib/gym-facts';
import type { GymFacts } from '@/lib/schema';

const TEXT = {
  ja: {
    heading: (name: string) => `${name}の料金と設備`,
    source: (n: number) => `公式の案内${n > 1 ? ` ${n}` : ''}`,
    disclaimer: '料金は改定されることがあります。来店前に公式サイトでご確認ください。',
    open: '（',
    close: '）。',
  },
  en: {
    heading: (name: string) => `${name}: prices & facilities`,
    source: (n: number) => `Official page${n > 1 ? ` ${n}` : ''}`,
    disclaimer: 'Prices may change. Please confirm on the official site before you visit.',
    open: ' (',
    close: '). ',
  },
} as const;

interface Props {
  gymName: string;
  facts: GymFacts | null;
  locale: FactsLocale;
}

/** 公式サイトで確認できた料金・設備だけを表にする。記録が無いジムでは何も出さない。 */
export function GymFactsSection({ gymName, facts, locale }: Props) {
  if (!facts) return null;
  const rows = buildGymFactRows(facts, locale);
  if (rows.length === 0) return null;
  const t = TEXT[locale];

  return (
    <section className="mt-5">
      <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">{t.heading(gymName)}</h2>
      <dl className="mt-2 divide-y divide-slate-100 rounded-2xl border border-slate-200 text-xs dark:divide-slate-800 dark:border-slate-800 sm:text-sm">
        {rows.map((row) => (
          <div key={`${row.label}:${row.value}`} className="flex items-baseline justify-between gap-3 px-3 py-2">
            <dt className="min-w-0 text-slate-600 [overflow-wrap:anywhere] dark:text-slate-300">{row.label}</dt>
            <dd className="max-w-[60%] text-right font-bold text-slate-900 [overflow-wrap:anywhere] dark:text-white">{row.value}</dd>
          </div>
        ))}
      </dl>
      {locale === 'ja' && facts.notes && (
        <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{facts.notes}</p>
      )}
      <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        {buildGymFactsSourceLabel(facts, locale)}
        {t.open}
        {facts.sourceUrls.map((url, i) => (
          <span key={url}>
            {i > 0 && ' / '}
            <a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              {t.source(facts.sourceUrls.length > 1 ? i + 1 : 1)}
            </a>
          </span>
        ))}
        {t.close}
        {t.disclaimer}
      </p>
    </section>
  );
}
