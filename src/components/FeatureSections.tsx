import type { ClimbFeature } from '@/lib/features';

/** 特集の本文。節ごとに、確認した公式ページへのリンクを添える */
export function FeatureSections({ sections }: { sections: NonNullable<ClimbFeature['sections']> }) {
  return (
    <section className="space-y-5 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      {sections.map((section) => (
        <div key={section.heading} className="space-y-2">
          <h2 className="text-base font-extrabold text-slate-900 dark:text-white">{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {paragraph}
            </p>
          ))}
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            出典:{' '}
            {section.sources.map((source, i) => (
              <span key={source.url}>
                {i > 0 && '、'}
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-700">
                  {source.label}
                </a>
              </span>
            ))}
          </p>
        </div>
      ))}
    </section>
  );
}
