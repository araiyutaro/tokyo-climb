'use client';

import { Suspense, useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { buildPagePath, isValidGaMeasurementId, trackPageView } from '@/lib/analytics';
import { EngagementTracker } from './EngagementTracker';

interface GoogleAnalyticsProps {
  measurementId: string | null;
}

function PageViewTracker({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams?.toString() ?? '';
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    trackPageView(measurementId, buildPagePath(pathname, search));
  }, [measurementId, pathname, search]);

  return null;
}

export function GoogleAnalytics({ measurementId }: GoogleAnalyticsProps) {
  if (!isValidGaMeasurementId(measurementId)) {
    return null;
  }

  const trimmedId = measurementId.trim();

  return (
    <>
      <Script
        id="google-analytics-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${trimmedId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${trimmedId}');`}
      </Script>
      <Suspense fallback={null}>
        <PageViewTracker measurementId={trimmedId} />
      </Suspense>
      <EngagementTracker />
    </>
  );
}
