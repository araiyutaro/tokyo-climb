import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mountain, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy | Tokyo Climb',
  description:
    'How Tokyo Climb handles personal data: cookies and advertising (Google AdSense), location (GPS), browser local storage, analytics and disclaimers.',
  alternates: {
    canonical: '/en/privacy',
    languages: { ja: '/privacy', en: '/en/privacy', 'x-default': '/privacy' },
  },
};

const LINK_CLASS = 'font-semibold text-indigo-700 underline dark:text-indigo-400';
const HEADING_CLASS = 'text-base font-extrabold text-slate-900 dark:text-white';

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      {children}
    </a>
  );
}

export default function EnPrivacyPolicyPage() {
  return (
    <div lang="en" className="min-h-screen bg-slate-50 pb-16 dark:bg-slate-950">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/92 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3 sm:px-6">
          <Link
            href="/en"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <Link href="/en" className="inline-flex items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-white">
            <Mountain className="h-4 w-4 text-teal-600" />
            Tokyo Climb
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 pt-6 sm:px-6">
        <article className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            Tokyo Climb
          </div>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            Last updated: December 13, 2026 ·{' '}
            <Link href="/privacy" className="underline">
              日本語版
            </Link>
          </p>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <section>
              <h2 className={HEADING_CLASS}>1. Overview</h2>
              <p className="mt-2">
                Tokyo Climb (&quot;this site&quot;) provides opening hours, hold-change (route reset) schedules and
                climbing guides for bouldering gyms in Tokyo and the surrounding area. We respect your privacy
                and aim to protect your personal information. The Japanese version of this policy is the
                authoritative text.
              </p>
            </section>

            <section>
              <h2 className={HEADING_CLASS}>2. Data stored on your device and location (GPS)</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Favorite gyms, climbing logs and theme settings:</strong> these are stored only in your
                  browser (local storage) and are never sent to our servers.
                </li>
                <li>
                  <strong>Location (GPS):</strong> used only when you explicitly allow it, to sort gyms by distance
                  and to show your position on the map. The calculation happens in your browser and your location
                  is never sent to our servers.
                </li>
              </ul>
            </section>

            <section>
              <h2 className={HEADING_CLASS}>3. Advertising (Google AdSense and others)</h2>
              <p className="mt-2">
                To cover running costs, this site may use third-party advertising services such as Google AdSense.
              </p>
              <p className="mt-2">
                Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this
                website or other websites. Google&apos;s use of advertising cookies enables it and its partners to
                serve ads to you based on your visit to this site and/or other sites on the Internet.
              </p>
              <p className="mt-2">
                You may opt out of personalized advertising by visiting{' '}
                <ExternalLink href="https://adssettings.google.com/">Google Ads Settings</ExternalLink>. You can
                also opt out of a third-party vendor&apos;s use of cookies for personalized advertising at{' '}
                <ExternalLink href="https://www.aboutads.info/choices/">aboutads.info</ExternalLink>. For details,
                see{' '}
                <ExternalLink href="https://policies.google.com/technologies/ads?hl=en">
                  Google Privacy &amp; Terms
                </ExternalLink>
                .
              </p>
            </section>

            <section>
              <h2 className={HEADING_CLASS}>4. Affiliate programs</h2>
              <p className="mt-2">
                This site may use affiliate programs when introducing climbing gear and related products. Content
                that includes promotion or advertising is labeled &quot;PR&quot; or &quot;Ad&quot;.
              </p>
            </section>

            <section>
              <h2 className={HEADING_CLASS}>5. Analytics (Google Analytics 4)</h2>
              <p className="mt-2">
                We use Google Analytics (GA4) to understand how the site is used and to improve it. Google
                Analytics uses cookies to collect traffic data. The data is collected anonymously and does not
                identify you personally. You can refuse collection by disabling cookies in your browser or by
                installing the{' '}
                <ExternalLink href="https://tools.google.com/dlpage/gaoptout?hl=en">
                  Google Analytics Opt-out Browser Add-on
                </ExternalLink>
                .
              </p>
            </section>

            <section>
              <h2 className={HEADING_CLASS}>6. Disclaimer</h2>
              <p className="mt-2">
                Opening hours, closed days, hold-change dates and event schedules on this site are based on each
                gym&apos;s official website, calendar and social media, and we try to keep them accurate. They may
                still differ from the latest situation because of sudden closures or schedule changes. Please
                check each gym&apos;s official announcements before you visit. We accept no liability for any loss
                arising from the use of information on this site.
              </p>
            </section>

            <section>
              <h2 className={HEADING_CLASS}>7. Contact</h2>
              <p className="mt-2">
                For questions about this policy, requests to correct or remove listed information, or advertising
                inquiries, email{' '}
                <a href="mailto:info@tokyo-climb.jp" className={LINK_CLASS}>
                  info@tokyo-climb.jp
                </a>{' '}
                or use the{' '}
                <Link href="/contact" className={LINK_CLASS}>
                  contact page
                </Link>{' '}
                (Japanese).
              </p>
            </section>
          </div>
        </article>
      </main>
    </div>
  );
}
