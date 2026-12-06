import { z } from 'zod';
import { EXTRA_EN_GUIDES } from './en-guides-extra';

export const EnGuideSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(15),
  shortTitle: z.string().min(8),
  description: z.string().min(40),
  badge: z.string().min(2),
  readingMinutes: z.number().int().min(2).max(15),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  keywords: z.array(z.string().min(1)).min(3),
  keyTakeaways: z.array(z.string().min(1)).min(3),
  sections: z
    .array(
      z.object({
        id: z.string().min(1),
        heading: z.string().min(1),
        body: z.string().min(40),
        bullets: z.array(z.string().min(1)).optional(),
        tip: z.string().min(1).optional(),
      }),
    )
    .min(3),
  faqs: z
    .array(
      z.object({
        q: z.string().min(1),
        a: z.string().min(1),
      }),
    )
    .min(2),
  featuredGymIds: z.array(z.string().min(1)).min(2),
});

export type EnGuide = z.infer<typeof EnGuideSchema>;

const RAW_EN_GUIDES: EnGuide[] = [
  {
    slug: 'complete-guide-bouldering-tokyo',
    title: 'Complete Guide to Bouldering in Tokyo (2026): Costs, Registration, Gear & Best Gyms',
    shortTitle: 'Complete Guide to Bouldering in Tokyo (2026)',
    description:
      'Everything international climbers need to know before bouldering in Tokyo: drop-in costs, first-time registration fees, passport/ID rules, shoe rentals, payment methods, and top must-visit gyms.',
    badge: 'Essential Guide',
    readingMinutes: 6,
    updatedAt: '2026-12-04',
    keywords: ['bouldering in Tokyo', 'Tokyo climbing gyms tourist guide', 'Japan bouldering cost'],
    keyTakeaways: [
      'Budget ¥3,500–¥4,500 (~$23–$30 USD) for your very first visit to a Tokyo gym (registration + day pass + rental).',
      'No reservation is required at almost any Tokyo bouldering gym—just walk in with a photo ID and thin socks.',
      'Always check hold-change ("reset") closures before commuting, as gyms routinely shut down 1–2 days for full sets.',
    ],
    sections: [
      {
        id: 'why-tokyo',
        heading: 'Why Tokyo Is One of the Best Bouldering Cities on Earth',
        body: 'Tokyo boasts one of the densest concentrations of high-quality indoor bouldering gyms anywhere in the world. Because Japan has produced multiple Olympic medalists and World Cup champions, even modest neighborhood gyms feature extraordinarily technical, movement-rich route setting that emphasizes footwork, body tension, and precision over pure campus strength.',
        bullets: [
          'Over 55 major bouldering gyms sit directly along JR Yamanote, Chuo, Sobu, Keio, and Tokyu rail lines.',
          'Many gyms stay open until 22:30–23:00 on weekdays, making evening sessions after sightseeing effortless.',
          'Independent gems like Rhino & Bird and Fish & Bird sit right beside legendary flagships like B-PUMP Ogikubo.',
        ],
      },
      {
        id: 'costs-and-registration',
        heading: 'Registration Fees, Day Passes & Payment Methods',
        body: 'Unlike many Western gyms where a day pass is all you pay, almost every Japanese climbing gym charges a one-time membership registration fee (登録料) on your first visit. Expect ¥1,100–¥2,200 for registration plus ¥2,000–¥2,700 for an all-day pass. Multi-store chains like NOBOROCK, ROCKY, and Base Camp share registration across branches—so visiting a second branch of the same chain only costs the day pass.',
        bullets: [
          'Bring your passport or a photo ID—some gyms verify identity during waiver signup.',
          'Major chains (B-PUMP, NOBOROCK, D.Bouldering, Base Camp) accept credit cards and Suica/PASMO IC cards.',
          'Smaller independent gyms sometimes accept cash or PayPay only—carry ¥5,000 in cash just in case.',
        ],
        tip: 'Fill out online pre-registration waivers on the gym website before arriving if available; it saves 10 minutes at the front desk.',
      },
      {
        id: 'best-gyms-overview',
        heading: 'Which Tokyo Gyms Should You Prioritize?',
        body: 'If you only have time for 2 or 3 sessions during your Japan trip, pair one world-famous flagship with one convenient central gym. B-PUMP Ogikubo is a pilgrimage for intermediate-to-advanced climbers (V4+), B-PUMP TOKYO Akihabara offers an unforgettable 4-story layout with a rooftop wall, and NOBOROCK Shibuya or Base Camp Shinjuku are unbeatable for central convenience.',
      },
    ],
    faqs: [
      {
        q: 'Do I need to speak Japanese to climb at Tokyo gyms?',
        a: 'Not at all. Major central gyms (B-PUMP Ogikubo, B-PUMP Akihabara, NOBOROCK Shibuya/Shinjuku/Asakusa, Base Camp Shinjuku) welcome foreign climbers daily and provide English waivers or clear visual rule sheets.',
      },
      {
        q: 'Are Tokyo climbing gyms crowded?',
        a: 'Weekday evenings (18:30–21:30) and rainy weekend afternoons are peak hours. For quiet walls, visit weekday afternoons (13:00–17:00) or right at opening time on Saturdays and Sundays.',
      },
    ],
    featuredGymIds: ['bpump-ogikubo', 'bpump-akiba', 'noborock-shibuya', 'basecamp-shinjuku'],
  },
  {
    slug: 'bpump-ogikubo-vs-akihabara',
    title: 'B-PUMP Ogikubo vs B-PUMP TOKYO Akihabara: Which Iconic Tokyo Gym Should You Climb?',
    shortTitle: 'B-PUMP Ogikubo vs Akihabara Comparison',
    description:
      'Comparing Japan’s two most famous bouldering gyms—B-PUMP Ogikubo and B-PUMP TOKYO Akihabara—on wall style, grade stiffness, crowd vibe, access, and which fits your climbing level.',
    badge: 'Gym Showdown',
    readingMinutes: 5,
    updatedAt: '2026-12-04',
    keywords: ['B-PUMP Ogikubo review', 'B-PUMP Akihabara vs Ogikubo', 'best bouldering gym Tokyo'],
    keyTakeaways: [
      'Choose B-PUMP Ogikubo for pure World Cup–style comp setting, brutal crimps, and the strongest climber atmosphere in Japan.',
      'Choose B-PUMP TOKYO Akihabara for a 4-floor architectural playground, rooftop outdoor bouldering, and easier sightseeing access.',
      'Your B-PUMP membership card works across both locations (and B-PUMP Yokohama), so you only pay registration once!',
    ],
    sections: [
      {
        id: 'ogikubo-profile',
        heading: 'B-PUMP Ogikubo: The Comp-Style Mecca (1 min from Ogikubo Sta.)',
        body: 'Just 10 minutes west of Shinjuku on the JR Chuo Rapid Line, B-PUMP Ogikubo is widely considered the hardest commercial bouldering gym in the world. Head setters regularly set for IFSC World Cups, meaning coordination dynos, dual-tex volumes, and razor-thin slabs appear even in mid-tier grades.',
        bullets: [
          'Grade vibe: Notoriously stiff—many V6 outdoor climbers get humbled on 3 Kyu / 2 Kyu problems here.',
          'Atmosphere: Focused, high-psyche training floor where Japanese national team climbers frequently train.',
          'Access: Literally 1 minute from Ogikubo Station North Exit (3F of Ogikubo Toa Kaikan).',
        ],
      },
      {
        id: 'akihabara-profile',
        heading: 'B-PUMP TOKYO Akihabara: 4 Floors + Rooftop Wall (5 min from Akihabara)',
        body: 'Located between Akihabara and Ochanomizu stations, B-PUMP TOKYO spans four vertical floors of climbing—from beginner-friendly vertical panels on 1F to steep caves on 2F/3F and a unique open-air rooftop boulder wall on 4F. It is slightly more forgiving in the entry grades and far easier to pair with Tokyo sightseeing.',
        bullets: [
          'Grade vibe: Still genuine Japanese grading, but offers a wider spread of enjoyable V0–V4 circuits for mixed-ability groups.',
          'Unique highlight: Climbing outdoors on the 4F rooftop surrounded by central Tokyo skyline.',
          'Bonus: Huge pro shop on-site selling Japanese climbing shoes, chalk bags, and exclusive B-PUMP tees.',
        ],
      },
      {
        id: 'verdict',
        heading: 'Our Verdict: Why Not Climb Both?',
        body: 'Because B-PUMP registration transfers seamlessly between Ogikubo, Akihabara, and Yokohama, visiting both is surprisingly cost-effective. If you only have one session: pick Akihabara if you climb VB–V4 or travel with friends of mixed levels, and pick Ogikubo if you climb V5+ and want to experience Japan’s sharpest competition-style route setting.',
        tip: 'Check Tokyo Climb’s live hold-change schedule before heading to either branch—both gyms reset sections almost every week!',
      },
    ],
    faqs: [
      {
        q: 'Do I have to pay registration twice if I visit both Ogikubo and Akihabara?',
        a: 'No! Once you register at any B-PUMP location (Ogikubo, Akihabara, or Yokohama), you receive a shared membership card and only pay the day pass at other B-PUMP gyms.',
      },
      {
        q: 'Can beginners enjoy B-PUMP Ogikubo?',
        a: 'Yes, there is a dedicated beginner circuit (8 Kyu–6 Kyu), though complete first-timers generally find Akihabara or NOBOROCK Shibuya less intimidating.',
      },
    ],
    featuredGymIds: ['bpump-ogikubo', 'bpump-akiba', 'bpump-yokohama'],
  },
  {
    slug: 'japanese-climbing-grades-explained',
    title: 'Japanese Bouldering Grades (Kyu / Dan) Explained: V-Grade Chart & How Stiff Tokyo Gyms Are',
    shortTitle: 'Japanese Kyu / Dan Grades ↔ V-Grade Guide',
    description:
      'Confused by 6級, 3級, or 初段 tape tags in Tokyo climbing gyms? Learn how the Japanese Kyu/Dan grading system converts to V-scale & Fontainebleau grades, plus tape-color conventions.',
    badge: 'Grades & Rules',
    readingMinutes: 5,
    updatedAt: '2026-12-04',
    keywords: ['Japanese climbing grades', 'Kyu Dan to V grade', 'bouldering grade chart Japan'],
    keyTakeaways: [
      'Japanese gyms count DOWN from 8 Kyu (easiest) to 1 Kyu, then count UP through Dan grades: Shodan (初段), Nidan (二段), Sandan (三段).',
      'As a rough anchor: 5 Kyu ≈ V1–V2, 3 Kyu ≈ V3–V4, 1 Kyu ≈ V5–V6, Shodan (初段) ≈ V7.',
      'In Japan, problems are marked with colored TAPE next to holds (not monochromatic hold colors), and you must match both hands controlled on the S (Start) and G (Goal) holds.',
    ],
    sections: [
      {
        id: 'kyu-dan-scale',
        heading: 'How the Kyu (級) and Dan (段) Scale Works',
        body: 'Borrowed from traditional Japanese martial arts, bouldering grades start at 8 Kyu (8級) or 7 Kyu (7級) for brand-new climbers and progress down to 1 Kyu (1級). Once you break past 1 Kyu, you enter the Dan tiers: Shodan (初段, roughly V7), Nidan (二段, V8–V9), and Sandan (三段, V10+).',
        bullets: [
          '8–6 Kyu (VB–V1): Juggy ladders and introductory balance slabs.',
          '5–4 Kyu (V1–V3): Real footholds, flagging, heel hooks, and body positioning begin.',
          '3–2 Kyu (V3–V5): The heart of Tokyo bouldering—creative technical beta and steep overhangs.',
          '1 Kyu – Shodan+ (V6–V8+): Hard crimps, dynamic coordination, and serious finger strength.',
        ],
      },
      {
        id: 'tape-system',
        heading: 'Reading Japanese Start (S), Goal (G) & Foot-Follow Rules',
        body: 'Many Tokyo gyms use the classic Japanese "tape circuit" system rather than monochrome holds. Every hold on a problem has a matching tape tag beside it (e.g., red circle #12). Look for the "S" (Start) tape—some gyms require matching both hands on S, while others use separate hand/foot tapes—and finish by holding the "G" (Goal / Top) hold cleanly with both hands for 2 seconds.',
        tip: 'Look out for "足自由" (ashi-jiyu = open feet, use any foothold on the wall) vs "足限定" (ashi-gentei = marked footholds only, typically starting around 4 Kyu or 3 Kyu).',
      },
      {
        id: 'sandbag-reality',
        heading: 'Why Do Tokyo Gyms Feel 1–2 V-Grades Harder?',
        body: 'Visitors from North America, Europe, or Australia are often surprised when a 4 Kyu (theoretically V2–V3) feels like a home-gym V4. Japanese setters prioritize subtle foot swaps, hip-in technique, and low-margin slabs over big jug hauls. Drop your ego for the first 30 minutes, warm up on 6–5 Kyu, and you will rapidly dial into the brilliant Japanese movement style.',
      },
    ],
    faqs: [
      {
        q: 'What does "足自由" mean on a Japanese boulder card?',
        a: '足自由 (ashi-jiyu) means "open feet"—you may step on any foothold on the wall regardless of color, while using only the taped holds for your hands.',
      },
      {
        q: 'Which Tokyo gyms are most welcoming on grades for V1–V3 climbers?',
        a: 'NOBOROCK (Shibuya, Ikebukuro, Asakusa) and D.Bouldering (Tamachi, Yokohama) feature generous, fun beginner-to-intermediate circuits with clear visual grading.',
      },
    ],
    featuredGymIds: ['bpump-ogikubo', 'noborock-shibuya', 'rhino-and-bird-nishinippori'],
  },
  {
    slug: 'tokyo-gym-etiquette-and-rental',
    title: 'Tokyo Climbing Gym Etiquette, Restroom Slippers & Rental Gear Checklist for Foreign Visitors',
    shortTitle: 'Tokyo Gym Etiquette & Rental Checklist',
    description:
      'Avoid awkward mistakes in Japanese climbing gyms! Learn the essential unwritten rules—entry shoes, restroom slippers, liquid vs loose chalk, spotting mats, and shoe rental sizing.',
    badge: 'Visitor Etiquette',
    readingMinutes: 4,
    updatedAt: '2026-12-04',
    keywords: ['Japanese climbing gym etiquette', 'Tokyo bouldering rental shoes', 'chalk rules Japan gyms'],
    keyTakeaways: [
      'Never walk into a Japanese gym restroom barefoot or in climbing shoes—always slip into the toilet sandals provided at the door.',
      'Street shoes come off at the entrance genkan; carry thin socks if you plan to rent climbing shoes.',
      'Keep bags, water bottles, and phones completely off the landing mats (use the shelves or lockers).',
    ],
    sections: [
      {
        id: 'shoes-and-restrooms',
        heading: 'The #1 Rule in Japan: Street Shoes, Climbing Shoes & Restroom Slippers',
        body: 'Cleanliness is taken very seriously at Japanese climbing facilities. Take off your street shoes right at the entrance rack, put on your climbing shoes only at the mat edge, and ALWAYS switch into the dedicated restroom slippers (or your indoor sandals) before entering the toilet area. Walking onto climbing mats after entering a bathroom in climbing shoes is considered a major faux pas.',
      },
      {
        id: 'rental-gear',
        heading: 'Shoe & Chalk Rental Costs and Sizing Tips',
        body: 'Traveling light without your harness or shoes? Almost every gym in Tokyo rents climbing shoes (¥300–¥500) and chalk bags (¥100–¥300). Japanese rental shoes are labeled in centimeters (cm)—for reference, EU 42 / US Men 9 is roughly 27.0 cm, and EU 38 / US Women 7.5 is roughly 24.0 cm.',
        bullets: [
          'Large feet alert: Sizes above 29.0 cm (US 11 / EU 45) can be scarce at small neighborhood gyms—bring your own shoes if you wear US 11+!',
          'Socks are mandatory for rental shoes (gyms sell disposable socks for ¥100–¥200 if you forget).',
          'Chalk rules: Liquid chalk is welcome everywhere; a few compact gyms forbid loose powder chalk to control dust.',
        ],
      },
      {
        id: 'mat-etiquette',
        heading: 'Mat Safety, Brushing & Filming Videos',
        body: 'Because Tokyo gyms maximize vertical space on compact urban footprints, landing mats can be narrower than in huge US warehouses. Always check upward before walking beneath a steep wall, brush excessive chalk off holds after projecting, and keep tripod filming discreet so you do not capture other climbers without consent.',
      },
    ],
    faqs: [
      {
        q: 'Can I bring my own loose chalk to Tokyo climbing gyms?',
        a: 'Most major gyms (B-PUMP, Base Camp, ROCKY, Rhino & Bird) allow loose chalk in a chalk bag/bucket, though a few smaller gyms recommend liquid chalk or chalk balls. Check signs near the front desk.',
      },
      {
        q: 'Do Tokyo climbing gyms have showers and lockers?',
        a: 'Almost all gyms provide free open shelves or ¥100 coin lockers and changing rooms. Full showers are rare in compact central gyms, so pack a small towel and deodorant.',
      },
    ],
    featuredGymIds: ['noborock-shibuya', 'noborock-asakusa', 'boulcom-tokyo'],
  },
  {
    slug: 'best-gyms-shinjuku-shibuya',
    title: 'Best Bouldering Gyms Near Shinjuku & Shibuya (2026): Walking Distance & Late-Night Access',
    shortTitle: 'Best Gyms Near Shinjuku & Shibuya',
    description:
      'Staying in Shinjuku or Shibuya? Discover the top 5 bouldering gyms within 5 minutes of Shinjuku and Shibuya stations, including Base Camp Tokyo, NOBOROCK, ROCKY, and late-night weekday options.',
    badge: 'Area Guide',
    readingMinutes: 5,
    updatedAt: '2026-12-04',
    keywords: ['bouldering Shibuya', 'climbing gym Shinjuku', 'late night bouldering Tokyo'],
    keyTakeaways: [
      'Base Camp Tokyo (Shinjuku) and NOBOROCK Shinjuku sit 1 minute apart in West Shinjuku—both open until 23:00 on weekdays!',
      'NOBOROCK Shibuya is a 5-minute walk from Shibuya Crossing and ideal for first-timers or quick evening sessions.',
      'Two stops from Shinjuku on the Toei Shinjuku Line, Akebonobashi offers two hidden gems: Beta (20 sec from exit!) and ROCKY Shinjuku.',
    ],
    sections: [
      {
        id: 'shinjuku-hub',
        heading: 'West Shinjuku: Base Camp Tokyo vs NOBOROCK Shinjuku',
        body: 'If your hotel is in Shinjuku, you have two fantastic gyms practically next door to each other near Seibu-Shinjuku Station. Base Camp Tokyo (founded by Japanese climbing icon Yuji Hirayama) leans slightly steeper and stronger with dedicated training boards, while NOBOROCK Shinjuku offers an approachable, brightly lit circuit ideal for relaxed sessions.',
      },
      {
        id: 'shibuya-hub',
        heading: 'Shibuya: NOBOROCK Shibuya (5 min from Shibuya Crossing)',
        body: 'Tucked in the Sakuragaoka neighborhood just south of Shibuya Station, NOBOROCK Shibuya is one of the easiest gyms in Japan to drop into between dinner and sightseeing. Rental gear is clean and well-stocked, and weekday hours run until 23:00.',
      },
      {
        id: 'akebonobashi-bonus',
        heading: 'Insider Bonus (2 Stops from Shinjuku): Beta & ROCKY Akebonobashi',
        body: 'Want an authentic local Tokyo climbing vibe away from tourist crowds? Ride the Toei Shinjuku Line 4 minutes to Akebonobashi Station. Beta Climbing Gym sits literally 20 seconds from Exit A1 across multiple cozy floors, while ROCKY Shinjuku Akebonobashi (5 min walk) offers spacious modern overhangs.',
      },
    ],
    faqs: [
      {
        q: 'Which Shinjuku/Shibuya gym is open the latest?',
        a: 'Base Camp Tokyo (Shinjuku), NOBOROCK Shinjuku, NOBOROCK Shibuya, and ROCKY Shinjuku Akebonobashi all stay open until 23:00 on weekdays (typically 21:00–22:00 on weekends).',
      },
      {
        q: 'How far is B-PUMP Ogikubo from Shinjuku?',
        a: 'Only 10 minutes direct on the JR Chuo Rapid Line from Shinjuku Station—making Ogikubo an effortless evening session if you stay in Shinjuku.',
      },
    ],
    featuredGymIds: ['basecamp-shinjuku', 'noborock-shibuya', 'noborock-shinjuku', 'beta-akebonobashi', 'rocky-shinjuku'],
  },
  {
    slug: 'one-week-tokyo-bouldering-itinerary',
    title: 'The Ultimate 1-Week Tokyo Bouldering Trip Itinerary (4 Iconic Gyms + Rest Day Ideas)',
    shortTitle: '1-Week Tokyo Bouldering Trip Itinerary',
    description:
      'Maximize your climbing trip to Japan without destroying your skin! A balanced 7-day Tokyo bouldering itinerary pairing B-PUMP Ogikubo, Akihabara, Rhino & Bird, and Yokohama with Tokyo sightseeing.',
    badge: 'Trip Itinerary',
    readingMinutes: 5,
    updatedAt: '2026-12-04',
    keywords: ['Tokyo bouldering itinerary', 'Japan climbing trip plan', 'Tokyo climbing gyms route'],
    keyTakeaways: [
      'Schedule 3–4 focused climbing sessions across 7 days with rest days in between—Japanese holds are famously textured and skin-hungry!',
      'Pair each gym with its surrounding neighborhood (Akihabara electronics, Ogikubo ramen, Asakusa Senso-ji, Yokohama waterfront).',
      'Always check Tokyo Climb live reset status the night before so you hit fresh sets instead of closure days.',
    ],
    sections: [
      {
        id: 'day1-2',
        heading: 'Day 1–2: Shake Off Jet Lag at NOBOROCK Shibuya or Asakusa',
        body: 'Start with a fun, moderate 90-minute warm-up session rather than blowing out your fingertips on Day 1. Pair NOBOROCK Asakusa with a morning visit to Senso-ji Temple, or hit NOBOROCK Shibuya after exploring Meiji Shrine and Harajuku. Dial in Japanese Kyu grades and warm up your skin.',
      },
      {
        id: 'day3-4',
        heading: 'Day 3: The Mecca Session — B-PUMP Ogikubo + Classic Tokyo Ramen',
        body: 'After a rest day on Day 2, take the JR Chuo Line to Ogikubo for a full afternoon at B-PUMP Ogikubo. Expect world-class coordination boulders and electric energy. Afterward, reward yourself at Ogikubo’s legendary shoyu ramen shops right around the station.',
      },
      {
        id: 'day5-6',
        heading: 'Day 5: Boutique Craftsmanship — Rhino & Bird or Fish & Bird',
        body: 'Experience Tokyo’s revered independent climbing culture at Rhino & Bird (4 min from Nishi-Nippori on the Yamanote Line) or its sister gym Fish & Bird (Toyocho). Both are famous for refined Japanese aesthetics, curated music, and ultra-thoughtful technical setting.',
      },
      {
        id: 'day7',
        heading: 'Day 7 Finale: B-PUMP TOKYO Akihabara (Rooftop Wall + Souvenir Shopping)',
        body: 'Close out your trip at the 4-story B-PUMP TOKYO Akihabara—using the same B-PUMP card you got in Ogikubo! Climb the rooftop boulder wall, pick up exclusive Tokyo climbing apparel at the pro shop, and grab dinner in Akihabara or Kanda.',
      },
    ],
    faqs: [
      {
        q: 'Should I pack my own climbing shoes for a 1-week Japan trip?',
        a: 'If you climb V3+ or plan 3+ sessions, definitely pack your own shoes—they take very little suitcase space and make a huge difference on technical Japanese footholds.',
      },
      {
        q: 'What if I want to try outdoor bouldering near Tokyo?',
        a: 'Mitake Valley (御岳) on the JR Ome Line is ~90 minutes west of Shinjuku by train, offers world-class riverside limestone boulders, and has crash pad rentals near Mitake Station.',
      },
    ],
    featuredGymIds: ['noborock-asakusa', 'bpump-ogikubo', 'rhino-and-bird-nishinippori', 'bpump-akiba', 'fish-and-bird-toyocho'],
  },
];

const VALIDATED_EN_GUIDES = [...RAW_EN_GUIDES, ...EXTRA_EN_GUIDES].map((g) =>
  EnGuideSchema.parse(g),
);
const EN_GUIDE_BY_SLUG = new Map(VALIDATED_EN_GUIDES.map((g) => [g.slug, g]));

export function getAllEnGuides(): EnGuide[] {
  return [...VALIDATED_EN_GUIDES];
}

export function getEnGuideBySlug(slug: string): EnGuide | undefined {
  return EN_GUIDE_BY_SLUG.get(slug);
}

export function buildEnGuideArticleJsonLd(guide: EnGuide, siteUrl: string) {
  const base = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    inLanguage: 'en',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.updatedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: `${base}/en/guides/${guide.slug}`,
    author: { '@type': 'Organization', name: 'Tokyo Climb', url: `${base}/en` },
    publisher: { '@type': 'Organization', name: 'Tokyo Climb', url: `${base}/en` },
  };
}

export function buildEnGuideFaqJsonLd(guide: EnGuide) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
