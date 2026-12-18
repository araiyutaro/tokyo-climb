import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  MapPin,
  Mountain,
  TrainFront,
} from 'lucide-react';
import { loadDataset } from '@/lib/data';
import {
  RAIL_LINES,
  buildRailLineFaqJsonLd,
  filterGymsByRailLine,
  getRailLineBySlug,
} from '@/lib/lines';
import { buildBreadcrumbJsonLd, getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';
import { buildLanguageAlternates } from '@/lib/hreflang';
import { GymGroupInsightsSection } from '@/components/GymGroupInsightsSection';
import { getGymGroupInsights, summarizeProfileLead } from '@/lib/gym-group-insights';
import { loadGymProfiles } from '@/lib/gym-profiles';

export function generateStaticParams() {
  return RAIL_LINES.map((l) => ({ line: l.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ line: string }>;
}): Promise<Metadata> {
  const { line: slug } = await params;
  const line = getRailLineBySlug(slug);
  if (!line) return { title: '路線が見つかりません | Tokyo Climb' };
  return {
    title: `${line.title} | Tokyo Climb`,
    description: line.description,
    keywords: line.keywords,
    alternates: {
      canonical: `/lines/${line.slug}`,
      languages: buildLanguageAlternates(`/lines/${line.slug}`, `/en/lines/${line.slug}`),
    },
  };
}

export default async function RailLineDetailPage({
  params,
}: {
  params: Promise<{ line: string }>;
}) {
  const { line: slug } = await params;
  const line = getRailLineBySlug(slug);
  if (!line) notFound();

  const { gyms } = loadDataset();
  const matched = filterGymsByRailLine(line, gyms);
  const otherLines = RAIL_LINES.filter((l) => l.slug !== line.slug);
  const insights = getGymGroupInsights(matched);
  const profileLeads = new Map(loadGymProfiles().map((p) => [p.gymId, summarizeProfileLead(p.summary)]));

  const siteUrl = getSiteUrl();
  const breadcrumb = buildBreadcrumbJsonLd(siteUrl, [
    { name: 'ホーム', path: '/' },
    { name: '路線別ジム特集', path: '/lines' },
    { name: line.name, path: `/lines/${line.slug}` },
  ]);
  const faqJsonLd = buildRailLineFaqJsonLd(line);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/lines" className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 dark:text-slate-300">
            <ArrowLeft className="h-4 w-4" />
            路線一覧へ
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-extrabold">
            <Mountain className="h-4 w-4 text-teal-600" />
            Tokyo Climb
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 pt-6 sm:px-6">
        <article className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${line.lineColorClass}`}>
              <TrainFront className="h-3.5 w-3.5" />
              {line.badge}
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              沿線 {matched.length}店舗
            </span>
          </div>

          <h1 className="text-2xl font-black leading-tight text-slate-900 dark:text-white sm:text-3xl">
            {line.title}
          </h1>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {line.lead}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="font-extrabold text-slate-500 dark:text-slate-400">主要駅:</span>
            {line.keyStations.map((st) => (
              <span
                key={st}
                className="rounded-lg bg-slate-100 px-2.5 py-0.5 font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {st}駅
              </span>
            ))}
          </div>

          <ul className="space-y-1.5 rounded-2xl bg-amber-50/70 p-4 text-xs font-bold text-slate-800 dark:bg-amber-950/25 dark:text-slate-200">
            {line.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </article>

        <GymGroupInsightsSection label={`${line.shortName}沿線`} insights={insights} />

        <section className="space-y-3">
          <h2 className="text-base font-black text-slate-900 dark:text-white">
            {line.name}のボルダリングジム（{matched.length}店舗）
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {matched.map((g) => {
              const weekdayHours = g.regularHours.wed ?? g.regularHours.tue ?? g.regularHours.mon;
              const satHours = g.regularHours.sat;
              return (
                <Link
                  key={g.id}
                  href={`/gyms/${g.id}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold">
                      <span className="rounded bg-amber-50 px-2 py-0.5 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                        {g.chain ?? '独立系'}
                      </span>
                      <span className="text-slate-500">{g.prefecture}</span>
                    </div>
                    <h3 className="mt-2 text-base font-extrabold text-slate-900 group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-400">
                      {g.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      {g.nearestStation}
                    </p>
                    {profileLeads.get(g.id) && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {profileLeads.get(g.id)}
                      </p>
                    )}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] font-bold text-slate-500 dark:border-slate-800">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-teal-600" />
                      平日 {weekdayHours ? `${weekdayHours.open}–${weekdayHours.close}` : '要確認'}
                      {satHours ? ` / 土 ${satHours.open}–${satHours.close}` : ''}
                    </span>
                    <span className="text-amber-700 dark:text-amber-400">詳細・営業状況 →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <AdSlot variant="detail" />

        <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-white">
            <HelpCircle className="h-5 w-5 text-amber-600" />
            {line.shortName}沿線のよくある質問
          </h2>
          <div className="space-y-2.5">
            {line.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed dark:bg-slate-800/60"
              >
                <h3 className="font-extrabold text-slate-900 dark:text-white">Q. {faq.q}</h3>
                <p className="mt-1.5 text-slate-600 dark:text-slate-300">A. {faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-black text-slate-900 dark:text-white">
            他の路線からボルダリングジムを探す
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {otherLines.map((rel) => (
              <Link
                key={rel.slug}
                href={`/lines/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs hover:border-amber-400 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div>
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${rel.lineColorClass}`}>
                    {rel.badge}
                  </span>
                  <p className="mt-1.5 font-extrabold text-slate-900 dark:text-white">
                    {rel.name}（{rel.gymIds.length}店舗）
                  </p>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400">
                  沿線ジムを見る <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
