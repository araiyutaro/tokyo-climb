'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';
import { computeReadProgress, readTrackedEvent } from '@/lib/engagement-tracking';

const READ_SELECTOR = '[data-track-read]';
const READ_THRESHOLD = 0.75;

/**
 * ページ側は属性を付けるだけで計測できるようにする共通の受け口。
 * - data-track-event を持つ要素のクリック
 * - data-track-read を持つ記事本文の 75% 到達（1 ページにつき 1 回）
 * - ホーム画面への追加（appinstalled）
 */
export function EngagementTracker() {
  const pathname = usePathname();

  useEffect(() => {
    let readSent = false;

    const onClick = (e: MouseEvent) => {
      const tracked = readTrackedEvent(e.target);
      if (!tracked) return;
      trackEvent(tracked.event, { ...tracked.params, page_path: pathname });
    };

    const onScroll = () => {
      if (readSent) return;
      const article = document.querySelector(READ_SELECTOR);
      if (!article) return;
      const progress = computeReadProgress(article.getBoundingClientRect(), window.innerHeight);
      if (progress < READ_THRESHOLD) return;
      readSent = true;
      const contentType = article.getAttribute('data-track-read')?.trim();
      trackEvent('article_read', {
        ...(contentType ? { content_type: contentType } : {}),
        page_path: pathname,
      });
    };

    const onInstalled = () => trackEvent('pwa_install', { page_path: pathname });

    document.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [pathname]);

  return null;
}
