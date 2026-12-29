import type { Metadata } from 'next';
import { loadDataset } from '@/lib/data';
import { EnTokyoClimbApp } from '@/components/EnTokyoClimbApp';
import { buildEnVisitorGuide } from '@/lib/en-visitor-guide';
import { loadGymFacts } from '@/lib/gym-facts';

const GYM_COUNT = loadDataset().gyms.length;

export const metadata: Metadata = {
  title: `Tokyo Bouldering Gym Guide (${GYM_COUNT} Gyms Live Hours & Resets) | Tokyo Climb`,
  description:
    `Live JST opening hours and hold-change reset dates for ${GYM_COUNT} bouldering & climbing gyms in Tokyo and nearby (B-PUMP Ogikubo, Akihabara, NOBOROCK Shibuya, Urban Base Camp Shinjuku and more), with fees from each gym's official site and an approximate Kyu-to-V grade chart.`,
  alternates: {
    canonical: '/en',
    languages: {
      ja: '/',
      en: '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: `Tokyo Bouldering Gym Guide (${GYM_COUNT} Gyms Live Hours) | Tokyo Climb`,
    description:
      `Live opening hours, reset closure dates, visitor tips and an approximate Kyu-to-V grade chart for ${GYM_COUNT} Tokyo & Greater Tokyo bouldering gyms.`,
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
        visitorGuide={buildEnVisitorGuide(loadGymFacts())}
      />
      <div className="bg-slate-50 px-4 pb-12 dark:bg-slate-950 sm:px-6">
      </div>
    </>
  );
}
