import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HelpCircle,
  Lightbulb,
  MapPin,
  Mountain,
} from 'lucide-react';
import { loadDataset } from '@/lib/data';
import {
  buildEnGuideArticleJsonLd,
  buildEnGuideFaqJsonLd,
  getAllEnGuides,
  getEnGuideBySlug,
} from '@/lib/en-guides';
import { EN_AREA_LABELS, getEnGymProfile } from '@/lib/i18n-en';
import { buildBreadcrumbJsonLd } from '@/lib/seo';
import { getSiteUrl } from '@/lib/site';
import { AdSlot } from '@/components/AdSlot';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 3600;

export function generateStaticParams() {
  return getAllEnGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getEnGuideBySlug(slug);
  if (!guide) return { title: 'Guide Not Found | Tokyo Climb EN' };
  return {
    title: `${guide.title} | Tokyo Climb EN`,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: `/en/guides/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: 'article',
      locale: 'en_US',
    },
  };
}

export default async function EnglishGuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getEnGuideBySlug(slug);
  if (!guide) notFound();

  const { gyms } = loadDataset();
  const gymMap = new Map(gyms.map((g) => [g.id, g]));
  const featuredGyms = guide.featuredGymIds
    .map((id) => gymMap.get(id))
    .filter((g): g is NonNullable<typeof g> => Boolean(g));
  const otherGuides = getAllEnGuides().filter((g) => g.slug !== guide.slug);

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(siteUrl, [
    { name: 'Tokyo Bouldering Guide (EN)', path: '/en' },
    { name: 'Visitor Guides', path: '/en/guides' },
    { name: guide.shortTitle, path: `/en/guides/${guide.slug}` },
  ]);
  const articleJsonLd = buildEnGuideArticleJsonLd(guide, siteUrl);
  const faqJsonLd = buildEnGuideFaqJsonLd(guide);

  return (
    <div className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/en/guides" className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 dark:text-slate-300">
            <ArrowLeft className="h-4 w-4" />
            All English Guides
          </Link>
          <Link href="/en" className="inline-flex items-center gap-1.5 text-sm font-extrabold">
            <Mountain className="h-4 w-4 text-amber-600" />
            Tokyo Climb EN
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-6 px-4 pt-6 sm:px-6">
        <article className="space-y-6 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
              <span className="rounded-full bg-amber-50 px-3 py-1 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
                {guide.badge}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                {guide.readingMinutes} min read · Updated {guide.updatedAt}
              </span>
            </div>
            <h1 className="text-2xl font-black leading-tight text-slate-900 dark:text-white sm:text-3xl">
              {guide.title}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {guide.description}
            </p>
          </div>

          <div className="rounded-2xl bg-amber-50/70 p-4 dark:bg-amber-950/30">
            <p className="text-xs font-black uppercase tracking-wider text-amber-900 dark:text-amber-300">
              Key Takeaways
            </p>
            <ul className="mt-2 space-y-1.5 text-xs font-semibold leading-relaxed text-slate-800 dark:text-slate-200">
              {guide.keyTakeaways.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {guide.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">{sec.heading}</h2>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{sec.body}</p>
              {sec.bullets && (
                <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {sec.tip && (
                <div className="flex items-start gap-2.5 rounded-2xl bg-emerald-50/70 p-4 text-xs leading-relaxed text-emerald-950 dark:bg-emerald-950/35 dark:text-emerald-200">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <p>
                    <strong>Insider Tip:</strong> {sec.tip}
                  </p>
                </div>
              )}
            </section>
          ))}
        </article>

        {/* Featured Gyms */}
        <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="text-base font-black text-slate-900 dark:text-white">
            Featured Tokyo Gyms Mentioned in This Guide
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {featuredGyms.map((g) => {
              const profile = getEnGymProfile(g);
              return (
                <Link
                  key={g.id}
                  href={`/en/gyms/${g.id}`}
                  className="group rounded-2xl border border-slate-200/80 p-3.5 hover:border-amber-400 dark:border-slate-800"
                >
                  <span className="text-[10px] font-extrabold text-amber-700 dark:text-amber-400">
                    {EN_AREA_LABELS[g.area]}
                  </span>
                  <h3 className="mt-0.5 text-sm font-extrabold text-slate-900 group-hover:text-amber-700 dark:text-white">
                    {profile.enName}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {profile.enStation}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        <AdSlot variant="detail" />

        {/* FAQ */}
        <section className="space-y-3 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <h2 className="flex items-center gap-2 text-base font-black text-slate-900 dark:text-white">
            <HelpCircle className="h-5 w-5 text-amber-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-2.5">
            {guide.faqs.map((faq) => (
              <div key={faq.q} className="rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed dark:bg-slate-800/60">
                <h3 className="font-extrabold text-slate-900 dark:text-white">Q. {faq.q}</h3>
                <p className="mt-1.5 text-slate-600 dark:text-slate-300">A. {faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Guides */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-black text-slate-900 dark:text-white">More Tokyo Climbing Guides</h2>
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {otherGuides.slice(0, 4).map((rel) => (
              <Link
                key={rel.slug}
                href={`/en/guides/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs hover:border-amber-400 hover:bg-white dark:border-slate-800 dark:bg-slate-800/40"
              >
                <div>
                  <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400">{rel.badge}</span>
                  <p className="mt-0.5 font-extrabold text-slate-900 dark:text-white">{rel.shortTitle}</p>
                </div>
                <span className="mt-2 inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400">
                  Read guide <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <SiteFooter locale="en" maxWidthClass="max-w-4xl" />
      </main>
    </div>
  );
}
