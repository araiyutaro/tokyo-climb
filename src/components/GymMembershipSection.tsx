import Link from 'next/link';
import { GYM_MEMBERSHIPS, buildMembershipRows } from '@/lib/gym-memberships';

interface Props {
  gymId: string;
  gymName: string;
}

const LINK = 'font-bold text-teal-700 underline underline-offset-2 dark:text-teal-400';

/** 回数券、月パス、休会・退会、再入場、駐輪場・駐車場の案内。確認できていないジムでは何も出さない。 */
export function GymMembershipSection({ gymId, gymName }: Props) {
  const item = GYM_MEMBERSHIPS[gymId];
  const rows = buildMembershipRows(gymId);
  if (!item || rows.length === 0) return null;
  const [year, month, day] = item.checkedAt.split('-').map(Number);
  return (
    <section
      id="gym-memberships"
      className="mt-5 rounded-2xl border border-slate-200 p-4 text-xs leading-relaxed dark:border-slate-800 sm:text-sm"
    >
      <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
        {gymName}の{rows.map((r) => r.heading).join('・')}
      </h2>
      <dl className="mt-2 space-y-2 text-slate-600 [overflow-wrap:anywhere] dark:text-slate-300">
        {rows.map(({ label, text }) => (
          <div key={label}>
            <dt className="font-bold text-slate-800 dark:text-slate-100">{label}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3">
        <Link href="/tips/bouldering-gym-membership-ticket-rules" className={LINK}>
          ほかのジムの回数券・月パスの決まりを見る
        </Link>
      </p>
      <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
        {year}年{month}月{day}日に公式ページで確認。条件は変わることがあります。出典：
        {item.sources.map((url, i) => (
          <span key={url}>
            {i > 0 && '・'}
            <a href={url} target="_blank" rel="noopener noreferrer" className={LINK}>
              公式の案内{item.sources.length > 1 ? i + 1 : ''}
            </a>
          </span>
        ))}
      </p>
    </section>
  );
}
