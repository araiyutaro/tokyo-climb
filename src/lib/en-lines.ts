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
  tips: z.array(z.string().min(15)).min(3),
  keywords: z.array(z.string().min(2)).min(3),
  faqs: z
    .array(
      z.object({
        q: z.string().min(10),
        a: z.string().min(20),
      }),
    )
    .min(3),
});

export type EnRailLine = z.infer<typeof EnRailLineSchema>;

const RAW_EN_LINES: EnRailLine[] = [
  {
    slug: 'yamanote',
    name: 'JR Yamanote Line (Loop Line)',
    shortName: 'Yamanote Line',
    badge: 'JR Yamanote Loop',
    lineColorClass: 'bg-emerald-600 text-white',
    title: 'Best Bouldering Gyms on the JR Yamanote Line: Shibuya, Shinjuku, Ikebukuro & Akihabara',
    description:
      'Discover the top Tokyo bouldering gyms within walking distance of JR Yamanote Line stations—including B-PUMP Akihabara, NOBOROCK Shibuya/Shinjuku/Ikebukuro, Base Camp Shinjuku, and Rhino & Bird.',
    lead: 'Tokyo’s iconic green loop line connects almost every major sightseeing hub directly to world-class climbing. Whether you are staying in Shinjuku, Shibuya, Akihabara, Ikebukuro, or Shinagawa, you are never more than a 5-minute walk from a top bouldering gym.',
    keyStations: ['Shibuya', 'Shinjuku', 'Takadanobaba', 'Ikebukuro', 'Nishi-Nippori', 'Akihabara', 'Kanda', 'Shimbashi', 'Tamachi', 'Shinagawa'],
    tips: [
      'Most Yamanote-corridor gyms stay open until 22:30–23:00 on weekdays, making late-evening sessions after sightseeing effortless.',
      'Pairs easily with tourist hotspots: climb at B-PUMP Akihabara or Rhino & Bird (Nishi-Nippori) on east-side days, and NOBOROCK Shibuya or Base Camp Shinjuku on west-side days.',
      'Suica/PASMO IC cards cover the entire loop and are accepted at major gym reception counters too.',
    ],
    keywords: ['Yamanote Line bouldering', 'Shibuya Shinjuku climbing gym', 'Tokyo loop line bouldering'],
    faqs: [
      {
        q: 'Which JR Yamanote Line gym is the single best stop for visiting climbers?',
        a: 'B-PUMP TOKYO Akihabara (5 min walk from Akihabara Station) offers the most unforgettable multi-floor climbing experience, while Rhino & Bird (Nishi-Nippori) is the cult-favorite independent gym on the loop.',
      },
      {
        q: 'Can I climb late at night on the Yamanote Line after dinner?',
        a: 'Yes! B-PUMP Akihabara, Base Camp Shinjuku/Shimbashi, NOBOROCK Shibuya/Shinjuku/Ikebukuro, and ROCKY Shinagawa typically run until 23:00 on weekdays.',
      },
      {
        q: 'Which Yamanote gym is best for complete beginners renting shoes?',
        a: 'NOBOROCK Shibuya, NOBOROCK Ikebukuro, and D.Bouldering Tamachi are bright, welcoming, and well-stocked with rental shoes and chalk.',
      },
    ],
  },
  {
    slug: 'chuo',
    name: 'JR Chuo Line (Shinjuku – Ogikubo – Mitaka – Tachikawa)',
    shortName: 'Chuo Line',
    badge: 'JR Chuo Rapid',
    lineColorClass: 'bg-orange-600 text-white',
    title: 'JR Chuo Line Bouldering Guide: B-PUMP Ogikubo, Mitaka Gym, JAM SESSION & West Tokyo',
    description:
      'Ride the orange JR Chuo Line west from Shinjuku to Japan’s most famous bouldering pilgrimage—B-PUMP Ogikubo—plus boutique Mitaka gyms, Tachikawa lead walls, and Mitake outdoor bouldering.',
    lead: 'Ask any serious Tokyo climber which rail line has the deepest climbing culture, and the answer is almost always the JR Chuo Line. In just 10–35 minutes west of Shinjuku, you hit B-PUMP Ogikubo, two beloved Mitaka independents, and gateways to Mitake outdoor boulders.',
    keyStations: ['Tokyo', 'Kanda', 'Ochanomizu', 'Shinjuku', 'Ogikubo', 'Mitaka', 'Tachikawa', 'Hachioji', 'Akishima'],
    tips: [
      'B-PUMP Ogikubo sits just 1 minute from Ogikubo Station (10 minutes from Shinjuku on the Chuo Rapid)—check its weekly reset closures before riding out.',
      'Mitaka Station lets you double-session two iconic indie gyms (Mitaka Gym at North Exit, JAM SESSION at South Exit) within 3 minutes of each other.',
      'Continue west on the Chuo/Ome Line to reach Moripark Outdoor Village (lead & speed walls) or Mitake Valley outdoor granite boulders.',
    ],
    keywords: ['Chuo Line bouldering Tokyo', 'B-PUMP Ogikubo access', 'Mitaka climbing gyms'],
    faqs: [
      {
        q: 'How long does it take from Shinjuku to B-PUMP Ogikubo?',
        a: 'Only about 10 minutes on the JR Chuo Line Rapid (orange train) with zero transfers—B-PUMP Ogikubo is 1 minute on foot from the station.',
      },
      {
        q: 'Is B-PUMP Ogikubo too hard for V2–V3 climbers?',
        a: 'Ogikubo is famously stiff (expect grades to feel 1–2 V-grades harder than Western gyms), so V2–V3 climbers will have a great challenge on the lower circuits, or can pair it with Mitaka Gym or B-PUMP Akihabara for more volume.',
      },
      {
        q: 'Are there rope/lead climbing walls along the JR Chuo Line?',
        a: 'Yes! D.Bouldering +Lead Tachikawa and Moripark Outdoor Village in Akishima both offer full lead climbing walls accessible directly along the Chuo/Ome corridor.',
      },
    ],
  },
  {
    slug: 'sobu',
    name: 'JR Sobu / Chuo-Sobu Line (Akihabara – Ryogoku – Kinshicho – Chiba)',
    shortName: 'Sobu Line',
    badge: 'JR Sobu Line',
    lineColorClass: 'bg-amber-500 text-slate-950',
    title: 'JR Sobu Line Bouldering Gyms: Akihabara, Ryogoku, Kinshicho, Funabashi & Tsudanuma',
    description:
      'Explore Tokyo’s east-side climbing corridor along the yellow JR Sobu Line—from B-PUMP Akihabara to ROCKY Ryogoku, Base Camp Kinshicho, and huge suburban gyms in Chiba.',
    lead: 'Running east-west across central Tokyo into Chiba Prefecture, the JR Sobu Line links Akihabara, Ryogoku (Sumo district), and Kinshicho (near Tokyo Skytree)—putting three powerhouse gyms within just two stops of each other.',
    keyStations: ['Mitaka', 'Ogikubo', 'Shinjuku', 'Akihabara', 'Ryogoku', 'Kinshicho', 'Funabashi', 'Tsudanuma'],
    tips: [
      'Akihabara (B-PUMP), Ryogoku (ROCKY), and Kinshicho (Base Camp) sit 2–4 minutes apart by train—ideal if one gym is closed for hold changes.',
      'East-side gyms tend to have wider floor footprints and slightly calmer crowds than Shibuya or Shinjuku.',
      'If staying near Asakusa or Tokyo Skytree, Kinshicho and Ryogoku are super quick local hops.',
    ],
    keywords: ['Sobu Line climbing Tokyo', 'Kinshicho Ryogoku bouldering', 'Chiba climbing gyms'],
    faqs: [
      {
        q: 'Which gym near Tokyo Skytree or Ryogoku is best for visitors?',
        a: 'Base Camp Kinshicho (one stop from Skytree/Oshiage) and ROCKY Ryogoku (right near the Kokugikan Sumo Arena) are both spacious, high-quality stops.',
      },
      {
        q: 'Does the JR Sobu Line connect directly to Narita Airport?',
        a: 'The JR Sobu Rapid Line runs directly between Tokyo Station, Kinshicho, Funabashi, and Narita Airport—making east Tokyo gyms convenient on arrival or departure days.',
      },
      {
        q: 'Are Chiba gyms like ROCKY Funabashi worth the trip from central Tokyo?',
        a: 'If you have extra days in Tokyo and love huge walls with generous space, ROCKY Funabashi and D.Bouldering Tsudanuma offer massive modern layouts just 25–30 minutes east.',
      },
    ],
  },
  {
    slug: 'toyoko',
    name: 'Tokyu Toyoko & Fukutoshin Line (Ikebukuro – Shibuya – Yokohama)',
    shortName: 'Toyoko Line',
    badge: 'Tokyu Toyoko Line',
    lineColorClass: 'bg-rose-600 text-white',
    title: 'Tokyu Toyoko Line Bouldering Guide: Shibuya to Yokohama (B-PUMP Yokohama & D.Bouldering)',
    description:
      'Climb between Shibuya and Yokohama on the Tokyu Toyoko Line! Compare B-PUMP Yokohama (one of Japan’s biggest gyms), D.Bouldering Yokohama, Tsunashima, and NOBOROCK Shibuya.',
    lead: 'Connecting Ikebukuro and Shibuya straight down to Yokohama in 27 minutes, the Tokyu Toyoko Line gives travelers effortless access to Yokohama’s massive flagship gyms alongside central Shibuya favorites.',
    keyStations: ['Ikebukuro', 'Shibuya', 'Nakameguro', 'Jiyugaoka', 'Tsunashima', 'Yokohama'],
    tips: [
      'B-PUMP Yokohama is one of the largest bouldering gyms in eastern Japan—easily worth pairing with a Yokohama Chinatown or Minato Mirai day trip.',
      'D.Bouldering Yokohama sits inside a modern complex just 5 minutes from Yokohama Station West Exit, great for beginners and shopping combos.',
      'Tokyu Toyoko trains run through-service directly onto the Tokyo Metro Fukutoshin Line up to Shinjuku-sanchome and Ikebukuro.',
    ],
    keywords: ['Yokohama bouldering gym', 'B-PUMP Yokohama guide', 'Toyoko Line climbing'],
    faqs: [
      {
        q: 'How do I get to B-PUMP Yokohama from Shibuya?',
        a: 'Take the Tokyu Toyoko Line Limited Express from Shibuya to Yokohama Station (about 27 minutes), then walk ~10 minutes (or transfer 1 stop to Takashimacho/Tobe Station for a 5-minute walk).',
      },
      {
        q: 'Is B-PUMP Yokohama good for both beginners and strong climbers?',
        a: 'Yes! Because its wall area is enormous, B-PUMP Yokohama has huge beginner/slab circuits alongside brutal steep comp walls and kilter/training boards.',
      },
      {
        q: 'Which Toyoko Line gym is closest to a train station?',
        a: 'D.Bouldering Tsunashima is just a 2-minute walk from Tsunashima Station, and NOBOROCK Shibuya is ~5 minutes from Shibuya Station.',
      },
    ],
  },
  {
    slug: 'keio',
    name: 'Keio & Toei Shinjuku Line (Shinjuku – Akebonobashi – Chofu – Hachioji)',
    shortName: 'Keio Line',
    badge: 'Keio / Shinjuku Line',
    lineColorClass: 'bg-fuchsia-700 text-white',
    title: 'Keio & Toei Shinjuku Line Bouldering: Beta Climbing, ROCKY Shinjuku & West Rock',
    description:
      'Climb along the Keio and Toei Shinjuku Lines—featuring Beta Climbing Gym (20 seconds from Akebonobashi Station), ROCKY Shinjuku, and spacious West Rock Chofu & Fuchu.',
    lead: 'Stretching west from Shinjuku into leafy Chofu, Fuchu, and Hachioji (and east via the Toei Shinjuku Line through Akebonobashi), this corridor hides two of central Tokyo’s most beloved climbers’ gyms plus huge family-friendly West Tokyo venues.',
    keyStations: ['Akebonobashi', 'Shinjuku', 'Nishi-Chofu', 'Bubaigawara', 'Nakagawara', 'Keio-Hachioji'],
    tips: [
      'Beta Climbing Gym (Akebonobashi, 2 stops east of Shinjuku) is literally 20 seconds from Exit A1 and packs 3 technical floors of creative problems.',
      'ROCKY Shinjuku Akebonobashi sits right nearby—giving you two completely different gyms on the exact same subway stop.',
      'West Rock Chofu and Fuchu are bright, relaxed, and spacious—ideal if you want a break from tight central-Tokyo gyms.',
    ],
    keywords: ['Beta Climbing Gym Tokyo', 'ROCKY Shinjuku bouldering', 'Keio Line climbing gyms'],
    faqs: [
      {
        q: 'Which climbing gym in Tokyo is literally right outside a subway exit?',
        a: 'Beta Climbing Gym is about 20 seconds from Akebonobashi Station Exit A1 (Toei Shinjuku Line, 4 minutes from Shinjuku)—practically rainproof access.',
      },
      {
        q: 'Do West Rock Chofu and West Rock Fuchu share registration?',
        a: 'Yes, once you register at one West Rock branch, you can climb at the other branch by paying only the standard day pass.',
      },
      {
        q: 'Can I reach Mount Takao after climbing on the Keio Line?',
        a: 'Yes! The Keio Line runs directly to Takaosanguchi (Mt. Takao), so you can hike Mt. Takao in the morning and drop into West Rock or D.Bouldering Hachioji on the way back to Shinjuku.',
      },
    ],
  },
  {
    slug: 'denentoshi',
    name: 'Tokyu Den-en-toshi & Hanzomon Line (Shibuya – Mizonokuchi – Kinshicho)',
    shortName: 'Den-en-toshi Line',
    badge: 'Tokyu Den-en-toshi',
    lineColorClass: 'bg-teal-600 text-white',
    title: 'Tokyu Den-en-toshi & Hanzomon Line Bouldering: Shibuya, Mizonokuchi & Kinshicho',
    description:
      'Find bouldering gyms directly on the Tokyu Den-en-toshi and Tokyo Metro Hanzomon through-line: NOBOROCK Shibuya, NOBOROCK Mizonokuchi, Dogwood Takatsu, and Base Camp Kinshicho.',
    lead: 'Running through-service from Kanagawa’s Futako-Tamagawa & Mizonokuchi right through Shibuya, Omotesando, Otemachi, and Kinshicho, the Den-en-toshi / Hanzomon line links west-suburban local favorites directly to central Tokyo.',
    keyStations: ['Mizonokuchi', 'Takatsu', 'Futako-Tamagawa', 'Shibuya', 'Omotesando', 'Sumiyoshi', 'Kinshicho'],
    tips: [
      'NOBOROCK Mizonokuchi (3 min from Mizonokuchi Station) stays open until 23:00 on weekdays and shares chain membership with NOBOROCK Shibuya.',
      'Ride straight through Shibuya onto the Hanzomon Line to reach Base Camp Kinshicho (5 min from Sumiyoshi Station) without changing trains.',
      'Watch out for regular weekday closures (e.g., NOBOROCK Mizonokuchi closes Wednesdays) on the live gym status cards.',
    ],
    keywords: ['Den-en-toshi Line bouldering', 'Mizonokuchi climbing gym', 'Hanzomon Line bouldering'],
    faqs: [
      {
        q: 'Can I get from Shibuya to Base Camp Kinshicho with no train transfers?',
        a: 'Yes! Take the Tokyo Metro Hanzomon Line (eastbound continuation of the Den-en-toshi Line) straight from Shibuya to Sumiyoshi Station (~25 minutes) and walk 5 minutes to Base Camp Kinshicho.',
      },
      {
        q: 'Is NOBOROCK Mizonokuchi easy to visit for travelers staying in Shibuya?',
        a: 'Yes—it is about 15 minutes from Shibuya via Express train on the Den-en-toshi Line and is a great less-crowded alternative if NOBOROCK Shibuya is packed.',
      },
      {
        q: 'What is Dogwood Takatsu like?',
        a: 'Dogwood is a relaxed, spacious local gym located near Takatsu/Kuji—great for climbers who enjoy old-school friendly community vibes.',
      },
    ],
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

export function buildEnRailLineFaqJsonLd(line: EnRailLine) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: line.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}
