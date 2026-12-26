import Link from 'next/link';
import { GYM_LESSON_KIND_LABELS, type GymLesson } from '@/lib/gym-lessons';

interface Props {
  gymName: string;
  lessons: readonly GymLesson[];
}

const LINK = 'font-bold text-teal-700 underline underline-offset-2 dark:text-teal-400';

/** 大人が受けられる講習・スクールの対象、料金、日時。 */
export function GymLessonsSection({ gymName, lessons }: Props) {
  const sources = [...new Set(lessons.flatMap((l) => l.sources))];
  return (
    <section
      id="gym-lessons"
      className="mt-5 rounded-2xl border border-slate-200 p-4 text-xs leading-relaxed dark:border-slate-800 sm:text-sm"
    >
      <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">{gymName}の講習・スクール</h2>
      <ul className="mt-2 space-y-3">
        {lessons.map((l) => (
          <li key={l.name} className="text-slate-600 [overflow-wrap:anywhere] dark:text-slate-300">
            <p className="font-bold text-slate-800 dark:text-slate-100">
              {l.name}（{GYM_LESSON_KIND_LABELS[l.kind]}）
            </p>
            <p>対象：{l.target}</p>
            <p>料金：{l.fee}</p>
            <p>
              日時など：{l.when}
              {l.note && `。${l.note}`}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-3">
        <Link href="/tips/climbing-lessons-for-adults-tokyo" className={LINK}>
          ほかのジムの大人向けの講習と比べる
        </Link>
      </p>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        2026年12月27日に公式ページで確認。内容や料金は変わることがあります。出典：
        {sources.map((url, i) => (
          <span key={url}>
            {i > 0 && '・'}
            <a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>
              公式の案内{sources.length > 1 ? i + 1 : ''}
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}
