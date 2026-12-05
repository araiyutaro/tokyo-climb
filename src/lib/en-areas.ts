import { z } from 'zod';
import { AreaIdSchema, type AreaId } from './schema';

export const EnAreaGuideSchema = z.object({
  id: AreaIdSchema,
  nameEn: z.string().min(4),
  shortNameEn: z.string().min(3),
  tagline: z.string().min(10),
  title: z.string().min(15),
  description: z.string().min(30),
  lead: z.string().min(40),
  stationHubs: z.string().min(5),
  vibeBadge: z.string().min(3),
  highlights: z.array(z.string().min(15)).min(3),
  faqs: z
    .array(
      z.object({
        q: z.string().min(10),
        a: z.string().min(20),
      }),
    )
    .min(3),
});

export type EnAreaGuide = z.infer<typeof EnAreaGuideSchema>;

const RAW_EN_AREA_GUIDES: readonly EnAreaGuide[] = [
  {
    id: 'shinjuku-shibuya',
    nameEn: 'Shinjuku & Shibuya',
    shortNameEn: 'Shinjuku / Shibuya',
    tagline: 'Ultra-convenient central Tokyo gyms right next to major hotels & transit hubs',
    title: 'Best Bouldering Gyms in Shinjuku & Shibuya (2026) — Live Hours & Visitor Guide',
    description:
      'Find the best bouldering gyms in Shinjuku, Shibuya, Harajuku, and Yoyogi. Compare live JST opening hours, hold-change closures, late-night access, and rental gear for travelers staying in central Tokyo.',
    lead: 'Staying near Shinjuku or Shibuya? This central corridor gives visiting climbers effortless walk-in access to modern urban bouldering gyms—including beginner-friendly NOBOROCK Shibuya, Rocky Shinjuku, and late-night training spots just minutes from Yamanote Line stations.',
    stationHubs: 'Shibuya, Shinjuku, Harajuku, Takadanobaba, Yoyogi',
    vibeBadge: 'Best for Hotel Access & Late Sessions',
    highlights: [
      'Most gyms in Shinjuku and Shibuya stay open until 22:00–23:00 on weekdays, making them ideal after sightseeing or dinner.',
      'Full shoe and chalk bag rentals are standard; bring clean thin socks if you are renting climbing shoes.',
      'Expect peak crowds on weekday evenings (19:00–21:00). Morning or early afternoon sessions offer virtually empty walls.',
    ],
    faqs: [
      {
        q: 'Do I need a reservation to boulder in Shinjuku or Shibuya?',
        a: 'No reservation is needed for regular drop-in climbing. Simply walk in, fill out a first-time registration form (many accept QR/web pre-registration), pay the registration + day pass fee, and climb.',
      },
      {
        q: 'Which gym near Shibuya or Shinjuku is easiest for international visitors?',
        a: 'NOBOROCK Shibuya and Rocky Shinjuku are well-accustomed to English-speaking tourists, offer straightforward shoe/chalk rentals, and are easy walks from major train exits.',
      },
      {
        q: 'How much does a drop-in bouldering session cost in central Tokyo?',
        a: 'First-time visitors typically pay a one-time registration fee (¥1,100–¥2,200) plus a day pass (¥2,000–¥2,500) and optional shoe rental (¥300–¥500). Most central gyms accept credit cards or Suica/PASMO.',
      },
    ],
  },
  {
    id: 'ikebukuro-north',
    nameEn: 'Ikebukuro, Toshima & North Tokyo',
    shortNameEn: 'Ikebukuro / North',
    tagline: 'Huge comp-style walls, NOBOROCK Ikebukuro, and local training gyms in northern Tokyo',
    title: 'Bouldering Gyms in Ikebukuro & North Tokyo — Live Hours, Resets & Access',
    description:
      'Explore bouldering gyms around Ikebukuro, Otsuka, Sugamo, Akabane, and Nerima. Check real-time opening hours, fresh hold-change dates, and transit tips along the Yamanote & Tobu lines.',
    lead: 'Ikebukuro and northern Tokyo combine big-station convenience with spacious local climbing gyms that feel slightly less tourist-packed than Shibuya. From stylish modern sets in Ikebukuro to strong training-board communities in Toshima and Nerima, it is a rewarding hub for all levels.',
    stationHubs: 'Ikebukuro, Otsuka, Sugamo, Akabane, Nerima',
    vibeBadge: 'Spacious Walls & Local Community',
    highlights: [
      'Ikebukuro connects the JR Yamanote, Saikyo, Shonan-Shinjuku, Marunouchi, and Seibu lines—making gym-hopping north or west super fast.',
      'Several gyms in this area feature MoonBoard, Kilter Board, or high-density training walls beloved by strong Tokyo locals.',
      'Check our live hold-change badge before heading out so you never arrive on a full-wall reset closure day.',
    ],
    faqs: [
      {
        q: 'Are Ikebukuro bouldering gyms good for beginners?',
        a: 'Yes! Gyms like NOBOROCK Ikebukuro have clearly marked beginner circuits (8-kyu to 5-kyu / VB–V1) with generous jug holds and friendly staff who explain Japanese color-tape grading.',
      },
      {
        q: 'Can I reach B-PUMP Ogikubo or Akihabara easily from Ikebukuro?',
        a: 'Yes—Ikebukuro is about 20–25 minutes from both Akihabara (Yamanote Line) and Ogikubo (via Shinjuku on the JR Chuo Line).',
      },
      {
        q: 'Are 24-hour gyms available in North Tokyo?',
        a: 'Some Tokyo gyms offer 24-hour entry exclusively to registered monthly members; short-term travelers should always visit during staffed hours shown on each gym card.',
      },
    ],
  },
  {
    id: 'akiba-east',
    nameEn: 'Akihabara, Ochanomizu & East Tokyo',
    shortNameEn: 'Akihabara / East',
    tagline: 'Iconic Tokyo bouldering turf: B-PUMP Tokyo Akihabara, Kinshicho & east-side favorites',
    title: 'Akihabara & East Tokyo Bouldering Gyms — B-PUMP Tokyo, Kinshicho & Live Hours',
    description:
      'Complete visitor guide to bouldering in Akihabara, Ochanomizu, Kinshicho, Asakusa, and Koto Ward—featuring world-renowned B-PUMP Tokyo (Akihabara) with live opening hours and reset schedules.',
    lead: 'East Tokyo is home to one of the most famous bouldering gyms on the planet: B-PUMP Tokyo in Akihabara (four multi-story floors of world-class Japanese routesetting, including a rooftop wall). Combine it with Kinshicho, Sumida, and Asakusa gyms for an unforgettable east-side climbing trip.',
    stationHubs: 'Akihabara, Ochanomizu, Kinshicho, Asakusa, Kiba',
    vibeBadge: 'Bucket-List Hub (B-PUMP Tokyo)',
    highlights: [
      'B-PUMP Tokyo (Akihabara / Suehirocho) spans 4 floors of legendary setter craft—plan at least 3 hours and save skin for the 3F competition-style walls.',
      'East Tokyo gyms pair easily with Asakusa temples, Tokyo Skytree, and Akihabara shopping on the same day.',
      'Loose chalk rules vary by gym (some prefer chalk balls or liquid chalk)—check the front desk guidelines upon entry.',
    ],
    faqs: [
      {
        q: 'How far is B-PUMP Tokyo from Akihabara Station?',
        a: 'B-PUMP Tokyo is roughly a 6-minute walk from JR Akihabara Station (Electric Town Exit) and even closer to Suehirocho Station on the Tokyo Metro Ginza Line.',
      },
      {
        q: 'Is B-PUMP Tokyo too hard for V2–V4 climbers?',
        a: 'Not at all! While the upper grades are famously sandbagged compared to North American gyms, the 1st and 2nd floors feature tons of creative, fun 8-kyu to 4-kyu (VB–V2) boulders suitable for all visitors.',
      },
      {
        q: 'What are the least crowded hours at Akihabara gyms?',
        a: 'Weekday openings (12:00–16:00) are noticeably quieter than weekday evenings (18:30–21:30) and rainy weekend afternoons.',
      },
    ],
  },
  {
    id: 'minato-shinagawa',
    nameEn: 'Minato, Shinagawa & Tokyo Bay',
    shortNameEn: 'Minato / Shinagawa',
    tagline: 'Clean, modern gyms near Shinagawa Shinkansen, Tamachi, Roppongi & Haneda Airport',
    title: 'Minato, Shinagawa & Bay Area Bouldering Gyms — Live Hours & Airport Access',
    description:
      'Discover bouldering gyms in Minato Ward, Shinagawa, Osaki, Gotanda, and Ota Ward. Ideal for business travelers, Shinkansen transfers, and climbers flying into Haneda Airport.',
    lead: 'Flying into Haneda Airport or riding the Tokaido Shinkansen through Shinagawa? Minato and Shinagawa offer sleek, well-ventilated climbing gyms with effortless access from business hotels, Oimachi, Gotanda, and the Yamanote southern loop.',
    stationHubs: 'Shinagawa, Tamachi, Gotanda, Osaki, Oimachi, Kamata',
    vibeBadge: 'Shinkansen & Haneda Convenient',
    highlights: [
      'Quick 15–25 minute train rides from Haneda Airport (Keikyu Line / Tokyo Monorail) make this area great for arrival-day or departure-day sessions.',
      'Many gyms in Minato/Shinagawa feature clean showers, foot-washing stations, and spacious changing rooms suited for business travelers.',
      'Rocky Shinagawa and nearby South Tokyo gyms offer massive floor space and generous overhang angles.',
    ],
    faqs: [
      {
        q: 'Can I store my suitcase while climbing in Shinagawa or Minato?',
        a: 'Small carry-ons can often fit near the front desk if you ask politely, but for large suitcases we strongly recommend using coin lockers at Shinagawa or Gotanda Station before walking to the gym.',
      },
      {
        q: 'Are gyms in Shinagawa open on Japanese national holidays?',
        a: 'Yes, most Tokyo bouldering gyms operate on holiday/weekend hours (typically opening earlier at 10:00 and closing around 20:00–21:00). Check the live JST status badge above.',
      },
      {
        q: 'Do Minato and Shinagawa gyms accept credit cards?',
        a: 'Most major gyms in this area accept Visa/Mastercard and IC transit cards (Suica/PASMO), though carrying ¥5,000 in cash is still wise as backup at smaller local gyms.',
      },
    ],
  },
  {
    id: 'chuo-west',
    nameEn: 'Ogikubo, Kichijoji & West Chuo Line',
    shortNameEn: 'Ogikubo / Chuo West',
    tagline: 'World mecca of bouldering: B-PUMP Ogikubo, Kichijoji & West Tokyo classic gyms',
    title: 'Ogikubo & West Chuo Line Bouldering Gyms — B-PUMP Ogikubo & Kichijoji Guide',
    description:
      'Climb at the legendary B-PUMP Ogikubo and top West Tokyo bouldering gyms along the JR Chuo Line (Nakano, Koenji, Ogikubo, Kichijoji). Live JST hours, reset alerts, and local tips.',
    lead: 'Ask any pro climber worldwide where to boulder in Japan and "B-PUMP Ogikubo" is almost always #1. Stretching west from Nakano through Koenji, Ogikubo, and Kichijoji along the JR Chuo Line, this corridor delivers Tokyo’s highest concentration of elite Japanese routesetting and vibrant indie food streets.',
    stationHubs: 'Ogikubo, Kichijoji, Nakano, Koenji, Mitaka',
    vibeBadge: 'World-Famous Mecca (B-PUMP Ogikubo)',
    highlights: [
      'B-PUMP Ogikubo sits just 2 minutes from Ogikubo Station (JR Chuo Rapid & Marunouchi Line)—expect IFSC World Cup-caliber movement and notoriously stiff grades.',
      'Ogikubo, Koenji, and Kichijoji are famous for incredible post-session ramen, yakitori, and craft coffee within 5 minutes of the gyms.',
      'Because B-PUMP Ogikubo rotates walls frequently, always check our live Hold-Change Tracker before traveling west.',
    ],
    faqs: [
      {
        q: 'How hard are the grades at B-PUMP Ogikubo?',
        a: 'B-PUMP Ogikubo is famously stiff—even experienced V6–V7 climbers from abroad often find 3-kyu and 2-kyu problems genuinely challenging! Embrace the technical style and start 2 grades below your usual warm-up.',
      },
      {
        q: 'How do I get to Ogikubo from Shinjuku?',
        a: 'Take the orange JR Chuo Line Rapid from Shinjuku Station directly to Ogikubo Station—it takes only 10–12 minutes and runs every few minutes.',
      },
      {
        q: 'Can I buy Japanese climbing shoes or chalk in this area?',
        a: 'Yes! B-PUMP Ogikubo has an outstanding pro shop stocked with La Sportiva, Scarpa, Unparallel, Tokyo Powder chalk, and exclusive B-PUMP apparel.',
      },
    ],
  },
  {
    id: 'tama',
    nameEn: 'Tama, Chofu, Tachikawa & Hachioji',
    shortNameEn: 'Tama / West Suburbs',
    tagline: 'Spacious western Tokyo gyms & gateway to Mitake Valley outdoor bouldering',
    title: 'Tama, Chofu, Tachikawa & Hachioji Bouldering Gyms — West Tokyo & Mitake Gateway',
    description:
      'Explore roomy bouldering gyms across Chofu, Fuchu, Tachikawa, Machida, and Hachioji in western Tokyo. Live hours, rainy-day backup spots near Mitake, and Chuo/Keio Line access.',
    lead: 'Western Tokyo’s Tama region offers sprawling floor plans, high ceilings, and friendly neighborhood vibes—plus it serves as the perfect rainy-day indoor backup if you are heading out to Mitake Valley for outdoor granite bouldering.',
    stationHubs: 'Chofu, Fuchu, Tachikawa, Machida, Hachioji',
    vibeBadge: 'Spacious & Mitake Rainy-Day Backup',
    highlights: [
      'Tachikawa is the direct JR Ome Line transfer hub for Mitake outdoor bouldering—if rain cancels your crag day, several great Tama gyms are minutes away.',
      'Gyms in Tama and Hachioji generally feature wider landing pads and calmer weekday crowds than central 23-ward gyms.',
      'Check weekday vs. weekend closing times carefully, as suburban gyms sometimes close slightly earlier on Sundays.',
    ],
    faqs: [
      {
        q: 'What is the best indoor backup if it rains at Mitake outdoor bouldering?',
        a: 'Take the JR Ome Line back to Tachikawa or continue east on the Chuo Line to Ogikubo—you have multiple spacious gyms in Tama and West Tokyo within 30–50 minutes.',
      },
      {
        q: 'Are crash pads available to rent near Mitake?',
        a: 'Yes, local shops near Mitake Station (such as Maunga Mitake) rent outdoor bouldering crash pads by reservation; see our Mitake Outdoor Bouldering Visitor Guide under /en/guides.',
      },
      {
        q: 'Do Tama gyms welcome first-time international visitors?',
        a: 'Yes! Even where English signage is lighter than in Shibuya, staff are welcoming and Google Translate makes registration quick and smooth.',
      },
    ],
  },
  {
    id: 'kanagawa-saitama',
    nameEn: 'Yokohama, Kawasaki, Saitama & Chiba',
    shortNameEn: 'Yokohama / Suburbs',
    tagline: 'Mega-scale gyms around Greater Tokyo: B-PUMP Yokohama, PUMP1 Kawaguchi & Bay gyms',
    title: 'Yokohama, Kawasaki, Saitama & Chiba Bouldering Gyms — Mega Gyms & Live Hours',
    description:
      'Discover massive bouldering & lead climbing gyms in Yokohama, Kawasaki, Kawaguchi (Saitama), and Chiba—including B-PUMP Yokohama and PUMP1 Kawaguchi with live JST hours.',
    lead: 'Just 20–40 minutes outside central Tokyo lie Japan’s largest multi-discipline climbing complexes. From B-PUMP Yokohama and PUMP1 Kawaguchi (lead + bouldering mega-gym) to sprawling suburban gyms in Kawasaki and Chiba, this ring offers unmatched wall area per yen.',
    stationHubs: 'Yokohama, Kawasaki, Kawaguchi, Omiya, Funabashi',
    vibeBadge: 'Mega-Scale & Lead Climbing',
    highlights: [
      'PUMP1 Kawaguchi (Saitama) and PUMP2 Kawasaki are legendary mega-gyms offering towering lead/top-rope walls alongside huge bouldering caves.',
      'B-PUMP Yokohama is an easy side trip paired with Yokohama Chinatown, Minato Mirai, or Kamakura day trips.',
      'Suburban day passes are often slightly cheaper than central Tokyo while offering far bigger walls and less crowding.',
    ],
    faqs: [
      {
        q: 'Where can I do lead climbing near Tokyo?',
        a: 'PUMP1 Kawaguchi (Saitama) and PUMP2 Kawasaki (Kanagawa) are two of Greater Tokyo’s premier lead and top-rope facilities. Note that lead certification/belay checks are required.',
      },
      {
        q: 'Is B-PUMP Yokohama worth visiting from central Tokyo?',
        a: 'Definitely—it is only ~25–30 minutes from Shibuya on the Tokyu Toyoko Line, has massive space with classic PUMP setting, and pairs well with a Yokohama evening.',
      },
      {
        q: 'Does a B-PUMP registration work across Akihabara, Ogikubo, and Yokohama?',
        a: 'Yes! Once you pay the initial PUMP/B-PUMP group registration fee at any branch (Akihabara, Ogikubo, Yokohama, PUMP1, PUMP2), your membership card works across all PUMP branches with no second registration fee.',
      },
    ],
  },
] as const;

export const EN_AREA_GUIDES: readonly EnAreaGuide[] = RAW_EN_AREA_GUIDES.map((g) =>
  EnAreaGuideSchema.parse(g),
);

const EN_AREA_BY_ID = new Map(EN_AREA_GUIDES.map((g) => [g.id, g]));

export function getEnAreaById(id: string): EnAreaGuide | undefined {
  return EN_AREA_BY_ID.get(id as AreaId);
}

export function buildEnAreaFaqJsonLd(guide: EnAreaGuide) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
