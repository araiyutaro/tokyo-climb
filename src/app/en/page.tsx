import type { Metadata } from 'next';
import { loadDataset } from '@/lib/data';
import { EnTokyoClimbApp } from '@/components/EnTokyoClimbApp';
import { SiteFooter } from '@/components/SiteFooter';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Tokyo Bouldering Gym Guide (70 Gyms Live Hours & Resets) | Tokyo Climb',
  description:
    'Find the best bouldering & climbing gyms in Tokyo (B-PUMP Ogikubo, Akihabara, NOBOROCK Shibuya, Base Camp Shinjuku & 51 more). Live JST opening hours, hold-change reset alerts, rental guide & Kyu-to-V grade chart.',
  alternates: {
    canonical: '/en',
    languages: {
      ja: '/',
      en: '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: 'Tokyo Bouldering Gym Guide (70 Gyms Live Hours) | Tokyo Climb',
    description:
      'Live opening hours, reset closure alerts, etiquette & Kyu-to-V grade conversion for 70 Tokyo & Greater Tokyo bouldering gyms.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function EnglishHomePage() {
  const dataset = loadDataset();
  return (
    <>
      <EnTokyoClimbApp
        gyms={dataset.gyms}
        events={dataset.events}
        initialNowIso={new Date().toISOString()}
      />
      <div className="bg-slate-50 px-4 pb-12 dark:bg-slate-950 sm:px-6">
        <SiteFooter locale="en" maxWidthClass="max-w-6xl" />
      </div>
    </>
  );
}
