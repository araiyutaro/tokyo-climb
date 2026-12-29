import { z } from 'zod';
import type { RailLineSlug } from './lines';

export const EnRailLineSchema = z.object({
  slug: z.enum(['yamanote', 'chuo', 'sobu', 'toyoko', 'keio', 'denentoshi']),
  name: z.string().min(5),
  shortName: z.string().min(3),
  badge: z.string().min(3),
  lineColorClass: z.string().min(3),
  title: z.string().min(15),
  description: z.string().min(40),
  lead: z.string().min(50),
  keyStations: z.array(z.string().min(2)).min(3),
  keywords: z.array(z.string().min(2)).min(3),
});

export type EnRailLine = z.infer<typeof EnRailLineSchema>;

const RAW_EN_LINES: EnRailLine[] = [
  {
    slug: 'yamanote',
    name: 'JR Yamanote Line (Loop Line)',
    shortName: 'Yamanote Line',
    badge: 'JR Yamanote Loop',
    lineColorClass: 'bg-emerald-600 text-white',
    title: 'Bouldering Gyms near JR Yamanote Line Stations — Live Hours & Fees',
    description:
      'Bouldering gyms near JR Yamanote Line stations, from Shibuya, Shinjuku, Takadanobaba and Ikebukuro to Nishi-Nippori, Akihabara, Kanda, Shinbashi, Tamachi and Shinagawa, with live JST hours and official fees.',
    lead: 'This page lists the gyms we track near JR Yamanote Line stations. Walking times come from each gym’s access information; some are closer to a neighboring subway station, and ROCKY Shinagawa is reached from Tennozu Isle Station or by bus from Shinagawa.',
    keyStations: ['Shibuya', 'Shinjuku', 'Takadanobaba', 'Ikebukuro', 'Nishi-Nippori', 'Akihabara', 'Kanda', 'Shinbashi', 'Tamachi', 'Shinagawa'],
    keywords: ['Yamanote Line bouldering', 'Shibuya Shinjuku climbing gym', 'Tokyo loop line bouldering'],
  },
  {
    slug: 'chuo',
    name: 'JR Chuo Line (Shinjuku – Ogikubo – Mitaka – Tachikawa)',
    shortName: 'Chuo Line',
    badge: 'JR Chuo Rapid',
    lineColorClass: 'bg-orange-600 text-white',
    title: 'Bouldering Gyms along the JR Chuo Line — Ogikubo, Mitaka, Tachikawa & Hachioji',
    description:
      'Bouldering gyms near JR Chuo Line stations: Akihabara/Ochanomizu, Kanda, Shinjuku, Ogikubo, Mitaka, Tachikawa, Hachioji and Akishima, with live JST hours and official fees.',
    lead: 'This page lists the gyms we track near JR Chuo Line stations, from Akihabara and Shinjuku in central Tokyo west to Ogikubo, Mitaka, Tachikawa, Hachioji and Akishima (Ome Line).',
    keyStations: ['Akihabara', 'Shinjuku', 'Ogikubo', 'Mitaka', 'Tachikawa', 'Hachioji', 'Akishima'],
    keywords: ['Chuo Line bouldering Tokyo', 'B-PUMP Ogikubo access', 'Mitaka climbing gyms'],
  },
  {
    slug: 'sobu',
    name: 'JR Sobu / Chuo-Sobu Line (Akihabara – Ryogoku – Kinshicho – Chiba)',
    shortName: 'Sobu Line',
    badge: 'JR Sobu Line',
    lineColorClass: 'bg-amber-500 text-slate-950',
    title: 'Bouldering Gyms along the JR Sobu Line — Akihabara, Ryogoku, Kinshicho & Funabashi',
    description:
      'Bouldering gyms near JR Chuo-Sobu Line stations: Mitaka, Ogikubo, Shinjuku, Akihabara, Ryogoku, Kinshicho, Funabashi and Tsudanuma, with live JST hours and official fees.',
    lead: 'This page lists the gyms we track near JR Chuo-Sobu Line stations, from Mitaka and Ogikubo through Shinjuku and Akihabara to Ryogoku and Kinshicho, and east into Chiba at Funabashi and Tsudanuma.',
    keyStations: ['Mitaka', 'Ogikubo', 'Shinjuku', 'Akihabara', 'Ryogoku', 'Kinshicho', 'Funabashi', 'Tsudanuma'],
    keywords: ['Sobu Line climbing Tokyo', 'Kinshicho Ryogoku bouldering', 'Chiba climbing gyms'],
  },
  {
    slug: 'toyoko',
    name: 'Tokyu Toyoko & Fukutoshin Line (Ikebukuro – Shibuya – Yokohama)',
    shortName: 'Toyoko Line',
    badge: 'Tokyu Toyoko Line',
    lineColorClass: 'bg-rose-600 text-white',
    title: 'Bouldering Gyms along the Tokyu Toyoko & Fukutoshin Lines — Shibuya to Yokohama',
    description:
      'Bouldering gyms near Tokyu Toyoko and Tokyo Metro Fukutoshin Line stations: Ikebukuro, Shibuya, Tsunashima and Yokohama, with live JST hours and official fees.',
    lead: 'This page lists the gyms we track near Tokyu Toyoko Line and Fukutoshin Line stations: Ikebukuro, Shibuya, Tsunashima, and two gyms in Yokohama (near Yokohama Station and near Takashimacho/Tobe stations).',
    keyStations: ['Ikebukuro', 'Shibuya', 'Tsunashima', 'Yokohama', 'Takashimacho'],
    keywords: ['Yokohama bouldering gym', 'B-PUMP Yokohama guide', 'Toyoko Line climbing'],
  },
  {
    slug: 'keio',
    name: 'Keio & Toei Shinjuku Line (Shinjuku – Akebonobashi – Chofu – Hachioji)',
    shortName: 'Keio Line',
    badge: 'Keio / Shinjuku Line',
    lineColorClass: 'bg-fuchsia-700 text-white',
    title: 'Bouldering Gyms along the Keio & Toei Shinjuku Lines — Akebonobashi, Chofu, Fuchu & Hachioji',
    description:
      'Bouldering gyms near Keio Line and Toei Shinjuku Line stations: Akebonobashi, Shinjuku, Nishi-Chofu, Nakagawara and Hachioji, with live JST hours and official fees.',
    lead: 'This page lists the gyms we track near Keio Line and Toei Shinjuku Line stations: two gyms at Akebonobashi, two near Shinjuku, WEST ROCK at Nishi-Chofu and Nakagawara, and D.Bouldering at Hachioji Station.',
    keyStations: ['Akebonobashi', 'Shinjuku', 'Nishi-Chofu', 'Nakagawara', 'Hachioji'],
    keywords: ['Beta Climbing Gym Tokyo', 'ROCKY Shinjuku bouldering', 'Keio Line climbing gyms'],
  },
  {
    slug: 'denentoshi',
    name: 'Tokyu Den-en-toshi & Hanzomon Line (Shibuya – Mizonokuchi – Kinshicho)',
    shortName: 'Den-en-toshi Line',
    badge: 'Tokyu Den-en-toshi',
    lineColorClass: 'bg-teal-600 text-white',
    title: 'Bouldering Gyms along the Tokyu Den-en-toshi & Hanzomon Lines — Shibuya, Mizonokuchi & Kinshicho',
    description:
      'Bouldering gyms near Tokyu Den-en-toshi Line and Tokyo Metro Hanzomon Line stations: Shibuya, Mizonokuchi, Takatsu and Sumiyoshi/Kinshicho, with live JST hours and official fees.',
    lead: 'This page lists the gyms we track near Tokyu Den-en-toshi Line and Hanzomon Line stations: Shibuya, Mizonokuchi and Takatsu in Kawasaki, and Base Camp Tokyo Kinshicho near Sumiyoshi Station.',
    keyStations: ['Shibuya', 'Takatsu', 'Mizonokuchi', 'Sumiyoshi', 'Kinshicho'],
    keywords: ['Den-en-toshi Line bouldering', 'Mizonokuchi climbing gym', 'Hanzomon Line bouldering'],
  },
];

export const EN_RAIL_LINES: readonly EnRailLine[] = RAW_EN_LINES.map((l) =>
  EnRailLineSchema.parse(l),
);

const EN_LINE_BY_SLUG = new Map<RailLineSlug, EnRailLine>(
  EN_RAIL_LINES.map((l) => [l.slug, l]),
);

export function getEnRailLineBySlug(slug: string): EnRailLine | undefined {
  return EN_LINE_BY_SLUG.get(slug as RailLineSlug);
}

export function buildEnRailLineFaqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}
