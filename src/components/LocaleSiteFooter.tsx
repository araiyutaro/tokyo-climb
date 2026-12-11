'use client';

import { usePathname } from 'next/navigation';
import { SiteFooter } from '@/components/SiteFooter';

function isEnglishPath(pathname: string | null): boolean {
  return pathname === '/en' || Boolean(pathname?.startsWith('/en/'));
}

/** ルートレイアウトから全ページに出す共通フッター。/en 配下では英語表記に切り替える。 */
export function LocaleSiteFooter() {
  const pathname = usePathname();
  return <SiteFooter locale={isEnglishPath(pathname) ? 'en' : 'ja'} />;
}
