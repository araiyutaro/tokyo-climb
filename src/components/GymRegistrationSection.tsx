import Link from 'next/link';
import type { GymRegistration } from '@/lib/gym-registration';

interface Props {
  gymName: string;
  registration: GymRegistration;
}

const LINK = 'font-bold text-teal-700 underline underline-offset-2 dark:text-teal-400';

/** 初めて行くときの登録と、未成年が利用するときの条件。 */
export function GymRegistrationSection({ gymName, registration }: Props) {
  const rows = [
    ['登録の方法', registration.register],
    ['未成年の同意書・署名', registration.consent],
    ['年齢・保護者の同伴', registration.age],
    ['初回の説明・講習', registration.lesson],
  ].filter(([, value]) => value);
  const [year, month, day] = registration.checkedAt.split('-').map(Number);
  return (
    <section
      id="gym-registration"
      className="mt-5 rounded-2xl border border-slate-200 p-4 text-xs leading-relaxed dark:border-slate-800 sm:text-sm"
    >
      <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
        {gymName}に初めて行くときの登録と未成年の条件
      </h2>
      <dl className="mt-2 space-y-2 text-slate-600 [overflow-wrap:anywhere] dark:text-slate-300">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="font-bold text-slate-800 dark:text-slate-100">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3">
        <Link href="/tips/bouldering-gym-registration-minor-consent" className={LINK}>
          ほかのジムの登録と同意書の条件を見る
        </Link>
      </p>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {year}年{month}月{day}日に公式ページで確認。条件は変わることがあります。出典：
        {registration.sources.map((url, i) => (
          <span key={url}>
            {i > 0 && '・'}
            <a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>
              公式の案内{registration.sources.length > 1 ? i + 1 : ''}
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}
