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

/*
 * Gym facts come from data/gym-facts.json, data/gym-profiles.json and data/gyms.json (checked 2026-12-18),
 * plus the gyms' own official pages (PUMP price page, BETA first-time page, Base Camp visitor page).
 * Prices are tax-included as listed by each gym.
 */
const RAW_EN_GUIDES: EnGuide[] = [
  {
    slug: 'complete-guide-bouldering-tokyo',
    title: 'Complete Guide to Bouldering in Tokyo (2026): Costs, Registration, Rentals & Opening Hours',
    shortTitle: 'Complete Guide to Bouldering in Tokyo (2026)',
    description:
      'What international climbers should know before bouldering in Tokyo: first-visit registration fees, day-pass prices, rental fees, opening hours and first-visit rules at four central gyms, taken from each gym’s official site (checked 2026-12-18).',
    badge: 'Essential Guide',
    readingMinutes: 6,
    updatedAt: '2026-12-18',
    keywords: ['bouldering in Tokyo', 'Tokyo climbing gyms tourist guide', 'Japan bouldering cost'],
    keyTakeaways: [
      'Many Tokyo gyms charge a one-time registration fee on your first visit: ¥2,200 at B-PUMP Ogikubo and B-PUMP TOKYO Akihabara, and ¥1,100 at Urban Base Camp Shinjuku (tax-included, checked 2026-12-18).',
      'An adult full-day pass at the four gyms in this guide costs from ¥1,890 (NOBOROCK Shibuya, men’s weekday rate) to ¥2,530 (B-PUMP Ogikubo), tax-included as of 2026-12-18.',
      'All four gyms in this guide are open until 23:00 on weekdays. Check each gym page for hold-change closures before you travel.',
    ],
    sections: [
      {
        id: 'opening-hours',
        heading: 'Opening Hours: Fitting a Session Around Sightseeing',
        body: 'The four gyms in this guide open between 10:00 and 13:00 on weekdays and all close at 23:00, so an evening session after a day of sightseeing is easy to plan. Their weekend and holiday hours end earlier, at 21:00 or 22:00. These are the regular hours (JST) published by the four gyms in this guide; special closures are shown on each gym page.',
        bullets: [
          'B-PUMP Ogikubo: 13:00–23:00 on weekdays, 10:00–21:00 on Saturdays, Sundays and holidays.',
          'B-PUMP TOKYO Akihabara: 12:00–23:00 on weekdays, 11:00–21:00 on Saturdays and holidays, 10:00–21:00 on Sundays.',
          'NOBOROCK Shibuya: 10:00–23:00 on weekdays, 10:00–22:00 on weekends and holidays, with no regular closing day.',
          'Urban Base Camp Shinjuku: 10:00–23:00 on weekdays, 10:00–22:00 on weekends and holidays, with no regular closing day (occasional temporary closures).',
        ],
      },
      {
        id: 'costs-and-registration',
        heading: 'Registration Fees, Day Passes and Rentals',
        body: 'Of the 80 gyms whose fees we checked on their official sites, 66 list a one-time registration fee (登録料) for the first visit. The PUMP group’s price page says that at a store you use for the first time, the first-visit registration fee is charged separately, so budget for it at each B-PUMP gym you visit. All prices below are tax-included as listed on each gym’s official site between 2026-12-18 and 2026-12-26.',
        bullets: [
          'B-PUMP Ogikubo: registration ¥2,200; adult full day ¥2,530 (weekdays and weekends); weekday daytime until 18:30 or evening from 18:00 ¥2,310; shoe rental ¥220, chalk ¥110.',
          'B-PUMP TOKYO Akihabara: registration ¥2,200; adult full day ¥2,420; weekday daytime or evening ¥2,200; shoe rental ¥330. There is no rental chalk, and powder chalk must be used in a chalk bag.',
          'NOBOROCK Shibuya: full day ¥1,890 (men) / ¥1,490 (women) on weekdays and ¥2,190 / ¥1,690 on weekends and holidays; shoe rental ¥300, chalk ¥100.',
          'Urban Base Camp Shinjuku: registration ¥1,100; men’s full day ¥2,090 on weekdays and ¥2,420 on weekends and holidays; women and students ¥1,650 / ¥1,870; shoe rental ¥330, chalk ¥110.',
          'Payment methods differ by gym. WESTROCK Chofu, for example, says it accepts cash only, so check the gym’s site if you do not carry cash.',
        ],
        tip: 'Some gyms let you register before you arrive. Base Camp asks every visitor to register once and says registering online in advance makes check-in smoother; NOBOROCK has you register on your phone by scanning a QR code in the gym.',
      },
      {
        id: 'which-gym',
        heading: 'Choosing Between the Four Gyms in This Guide',
        body: 'Pick by location and by how much support you want on your first visit. All four offer first-visit instruction; the details below are from each gym’s official site.',
        bullets: [
          'B-PUMP Ogikubo (1 min from Ogikubo Station): opened in 2003 as a bouldering gym. First-time instruction needs no reservation and runs during opening hours, and first-timers can borrow the gear they need for free.',
          'B-PUMP TOKYO Akihabara (5 min from Akihabara or Ochanomizu Station): the official site calls it a 600-tsubo “mega bouldering gym”. It runs beginner guidance on Wednesday evenings and on weekend and holiday daytimes, and has a shop on site.',
          'NOBOROCK Shibuya (5 min from the south gate of Shibuya Station): about 170 tsubo, with a beginner wall separate from the intermediate/advanced wall, which ranges from 80° to 150° and has more than 130 problems.',
          'Urban Base Camp Shinjuku (3 min from Seibu-Shinjuku Station, 5 min from JR Shinjuku): owned by climber Yuji Hirayama, with a stretching area, reception shop and rental shoes. First-visit instruction is held at any time.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to book before climbing at a Tokyo gym?',
        a: 'Usually not at these four gyms. B-PUMP Ogikubo’s first-time instruction needs no reservation, B-PUMP TOKYO Akihabara holds its first-time instruction at all times, NOBOROCK says no reservation is needed, and Base Camp holds first-visit instruction at any time. Some gyms are different: BOULCOM Tokyo asks you to create an account and book online before you visit.',
      },
      {
        q: 'Do I need to speak Japanese?',
        a: 'Not necessarily, but most official information is in Japanese. The PUMP group site links to an English page, and BETA Climbing Gym’s site has an English version. None of the four gyms in this guide states on its site that instruction is given in English, so a translation app is useful at reception.',
      },
      {
        q: 'Are there age rules for children?',
        a: 'Yes, and they differ by gym. B-PUMP requires a guardian or chaperone for children aged 15 and under. NOBOROCK does not, in principle, admit preschool children, and primary and junior high school students must come with a guardian. Base Camp requires a guardian or chaperone aged 20 or over for junior high school students and younger.',
      },
    ],
    featuredGymIds: ['bpump-ogikubo', 'bpump-akiba', 'noborock-shibuya', 'basecamp-shinjuku'],
  },
  {
    slug: 'bpump-ogikubo-vs-akihabara',
    title: 'B-PUMP Ogikubo vs B-PUMP TOKYO Akihabara: Prices, Hours, Access & First-Visit Rules Compared',
    shortTitle: 'B-PUMP Ogikubo vs Akihabara Comparison',
    description:
      'A side-by-side comparison of two B-PUMP gyms in Tokyo, B-PUMP Ogikubo and B-PUMP TOKYO Akihabara: day-pass prices, registration, rentals, opening hours, access and beginner support, based on the official PUMP website (checked 2026-12-18).',
    badge: 'Gym Showdown',
    readingMinutes: 5,
    updatedAt: '2026-12-18',
    keywords: ['B-PUMP Ogikubo review', 'B-PUMP Akihabara vs Ogikubo', 'B-PUMP Tokyo price'],
    keyTakeaways: [
      'B-PUMP Ogikubo is 1 minute on foot from Ogikubo Station; B-PUMP TOKYO Akihabara is 5 minutes from Akihabara and Ochanomizu stations.',
      'Adult full-day pass: ¥2,530 at Ogikubo and ¥2,420 at Akihabara. Registration is ¥2,200 at both (tax-included, checked 2026-12-18).',
      'PUMP’s price page says the first-visit registration fee is charged at each store you use for the first time, so plan for it at both gyms.',
    ],
    sections: [
      {
        id: 'ogikubo-profile',
        heading: 'B-PUMP Ogikubo (1 min from Ogikubo Station)',
        body: 'B-PUMP Ogikubo is on the 3rd floor of the Ogikubo Toa Kaikan building, 1 minute from Ogikubo Station. The official site says it opened in 2003 as a gym built for bouldering. It is open 13:00–23:00 on weekdays and 10:00–21:00 on Saturdays, Sundays and holidays (JST).',
        bullets: [
          'Prices (tax-included, 2026-12-18): adult full day ¥2,530 on weekdays and weekends; weekday daytime (opening to 18:30) or evening (from 18:00) ¥2,310; students and high-school age and under ¥1,870.',
          'Rentals: shoes ¥220, chalk ¥110. On your first day, the gear you need can be borrowed for free, so bring comfortable clothes and socks.',
          'First-time instruction needs no reservation and runs at any time during opening hours. Junior classes (PJCC) are also held here.',
          'Children aged 15 and under need a guardian or chaperone, and under-18s visiting for the first time need a consent form signed by a guardian.',
        ],
      },
      {
        id: 'akihabara-profile',
        heading: 'B-PUMP TOKYO Akihabara (5 min from Akihabara and Ochanomizu)',
        body: 'B-PUMP TOKYO Akihabara is in Yushima, Bunkyo, 5 minutes on foot from Akihabara and Ochanomizu stations. The official site describes it as a 600-tsubo “mega bouldering gym” and lists it as a “bouldering gym & shop”. It is open 12:00–23:00 on weekdays, 11:00–21:00 on Saturdays and holidays, and 10:00–21:00 on Sundays (JST).',
        bullets: [
          'Prices (tax-included, 2026-12-18): adult full day ¥2,420; weekday daytime (opening to 18:30) or evening (from 18:00) ¥2,200; students and high-school age and under ¥1,870 for a full day.',
          'Rentals: shoes ¥330, free on your first visit. There is no rental chalk; if you use powder chalk, the gym asks you to use a chalk bag.',
          'Beginner bouldering guidance runs on Wednesday evenings and on weekend and holiday daytimes, and first-time instruction is held at all times.',
          'Conditioning sessions are available by reservation.',
        ],
      },
      {
        id: 'verdict',
        heading: 'Which One Fits Your Day?',
        body: 'The two gyms cost almost the same, so choose by schedule and location. Akihabara opens an hour earlier on weekdays (12:00 vs 13:00) and runs scheduled beginner guidance, which suits a first session or a mixed-ability group. Ogikubo is 1 minute from its station and has the same full-day price on weekdays and weekends. If you plan to visit both, remember that PUMP charges the first-visit registration fee at each store you use for the first time.',
        tip: 'Hold-change closures are announced by each gym. Check the gym page on Tokyo Climb, which lists announced closures, the night before so you do not arrive on a closure day.',
      },
    ],
    faqs: [
      {
        q: 'Do I have to pay registration twice if I visit both Ogikubo and Akihabara?',
        a: 'Plan for it. PUMP’s price page says that at a store you use for the first time, the first-visit registration fee (¥2,200 at both gyms) is charged separately.',
      },
      {
        q: 'Can complete beginners climb at these gyms?',
        a: 'Yes. Both run first-time instruction: at Ogikubo it needs no reservation and runs during opening hours, and at Akihabara it is held at all times, with extra beginner guidance on Wednesday evenings and weekend and holiday daytimes.',
      },
      {
        q: 'Is there a third B-PUMP gym nearby?',
        a: 'B-PUMP Yokohama is 5 minutes from Tobe and Takashimacho stations and 10 minutes from Yokohama Station. It is open 13:00–23:00 on weekdays and charges ¥2,420 for an adult full day; its 2nd-floor CENTER area is a large roof (overhang) area.',
      },
    ],
    featuredGymIds: ['bpump-ogikubo', 'bpump-akiba', 'bpump-yokohama'],
  },
  {
    slug: 'japanese-climbing-grades-explained',
    title: 'Japanese Bouldering Grades (Kyu / Dan) Explained: Approximate V-Grade Chart & Wall Angles',
    shortTitle: 'Japanese Kyu / Dan Grades ↔ V-Grade Guide',
    description:
      'Confused by 6級, 3級 or 初段 in Tokyo climbing gyms? How the Japanese Kyu/Dan system works, an approximate V-grade conversion, what wall angles mean, and the wall angles published by several Tokyo gyms.',
    badge: 'Grades & Rules',
    readingMinutes: 5,
    updatedAt: '2026-12-18',
    keywords: ['Japanese climbing grades', 'Kyu Dan to V grade', 'bouldering grade chart Japan'],
    keyTakeaways: [
      'Japanese gyms count down from around 8 Kyu (easiest) to 1 Kyu, then count up through the Dan grades: Shodan (初段), Nidan (二段) and so on.',
      'As a rough rule of thumb only: 6 Kyu ≈ V0–V1, 5–4 Kyu ≈ V1–V3, 3–1 Kyu ≈ V3–V6, Shodan and above ≈ V7+.',
      'There is no single national standard: each gym sets its own grades, so start a grade or two below your usual level on your first visit.',
    ],
    sections: [
      {
        id: 'kyu-dan-scale',
        heading: 'How the Kyu (級) and Dan (段) Scale Works',
        body: 'Japanese bouldering gyms grade problems with a scale borrowed from martial arts. Beginners start around 8 Kyu (8級) and work down to 1 Kyu (1級); after 1 Kyu come the Dan grades, Shodan (初段), Nidan (二段) and upward. The V-grade ranges below are an approximate guide, not an official conversion, and grades feel different from gym to gym.',
        bullets: [
          '8–7 Kyu (below V0): ladder-like problems on big, easy holds.',
          '6 Kyu (about V0–V1): you start to think about hold direction and balance.',
          '5–4 Kyu (about V1–V3): footwork and weight shifts start to matter; some gyms restrict footholds from this level.',
          '3–1 Kyu (about V3–V6): finger strength, core tension and precise footwork.',
          'Shodan and above (about V7+): advanced problems.',
        ],
      },
      {
        id: 'reading-problems',
        heading: 'Reading Start, Finish and Foothold Rules',
        body: 'Gyms mark problems either with tape next to each hold or by hold colour, and the start, finish and foothold rules are explained in each gym’s first-visit instruction. A common pattern is a start hold marked “S” or スタート and a finish hold marked “G” or ゴール, which you hold with both hands under control. Ask staff if a marking is unclear; the rules vary between gyms.',
        tip: 'Two terms worth knowing: 足自由 (ashi-jiyū, “feet free”: any foothold on the wall may be used) and 足限定 (ashi-gentei, “feet restricted”: only the marked footholds may be used).',
      },
      {
        id: 'wall-angles',
        heading: 'Wall Angles and What Tokyo Gyms Publish',
        body: 'Wall angle changes what a grade feels like. A vertical wall is 90°, a slab leans back at less than 90°, and an overhang is steeper than 90°. Several gyms publish their wall angles, which helps you pick a gym that suits your style.',
        bullets: [
          'NOBOROCK Shibuya: a separate beginner wall, plus an intermediate/advanced wall from 80° to 150° with more than 130 problems.',
          'NOBOROCK Ikebukuro: walls from 80° to 125°, with beginner walls and courses.',
          'BETA Climbing Gym Akebonobashi: 1F walls at 95°, 100°, 90° and 80°; 2F walls at 110°, 120°, 160° and 140°; a lead wall on 3F.',
          'D.Bouldering Tamachi: a 3.8 m high, 99-tsubo bouldering wall up to 145° with more than 100 problems, plus a Kilter Board set at 140°.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What does 足自由 mean on a Japanese gym problem?',
        a: '足自由 (ashi-jiyū) means “feet free”: you may stand on any foothold on the wall, while your hands use only the marked holds. Its opposite, 足限定 (ashi-gentei), means only the marked footholds may be used.',
      },
      {
        q: 'Which Tokyo gyms have a separate area for beginners?',
        a: 'According to their official sites, NOBOROCK Shibuya has a beginner wall separate from its intermediate/advanced wall, NOBOROCK Takadanobaba has a separate beginner area, and NOBOROCK Ikebukuro has beginner walls and courses.',
      },
      {
        q: 'Why does the same grade feel different at different gyms?',
        a: 'There is no national grading standard, and each gym’s setters grade their own problems. Wall angle and hold type also change how hard a problem feels, so expect some variation and warm up on easy grades first.',
      },
    ],
    featuredGymIds: ['noborock-shibuya', 'noborock-ikebukuro', 'beta-akebonobashi', 'dbouldering-tamachi'],
  },
  {
    slug: 'tokyo-gym-etiquette-and-rental',
    title: 'Tokyo Climbing Gym Etiquette & Rental Gear Checklist for Foreign Visitors',
    shortTitle: 'Tokyo Gym Etiquette & Rental Checklist',
    description:
      'Avoid awkward mistakes in Japanese climbing gyms: shoes and restroom manners, mat safety, chalk rules, plus rental shoe and chalk prices and shoe size ranges published by named Tokyo gyms (checked 2026-12-18).',
    badge: 'Visitor Etiquette',
    readingMinutes: 4,
    updatedAt: '2026-12-18',
    keywords: ['Japanese climbing gym etiquette', 'Tokyo bouldering rental shoes', 'chalk rules Japan gyms'],
    keyTakeaways: [
      'Bring thin socks: NOBOROCK and BETA Climbing Gym both say socks are required when you wear rental shoes.',
      'Rental shoes at the gyms in this guide cost from ¥220 (B-PUMP Ogikubo, Mitaka Gym) to ¥440 (BOULCOM Tokyo, D.Bouldering Tamachi), and rental chalk from ¥100 (NOBOROCK) to ¥200 (ROCKY), tax-included as of 2026-12-18.',
      'Keep bags, bottles and phones off the landing mats, and never walk under someone who is climbing.',
    ],
    sections: [
      {
        id: 'shoes-and-restrooms',
        heading: 'Street Shoes, Climbing Shoes and Restrooms',
        body: 'Follow the gym’s footwear rules from the moment you arrive. Some gyms ask you to take your shoes off at the entrance; at D.Bouldering Hachioji OPA, for example, you take off your shoes after checking in. Never wear climbing shoes into the restroom: take them off and use the slippers provided, if there are any, or your own shoes, so that nothing from the restroom ends up on the mats.',
      },
      {
        id: 'rental-gear',
        heading: 'Rental Shoe and Chalk Prices and Sizes',
        body: 'If you travel without gear, you can rent at the gyms below. Prices are tax-included as listed on each gym’s official site on 2026-12-18. Rental shoes in Japan are labelled in centimetres, so check your foot length in cm before you go.',
        bullets: [
          'B-PUMP Ogikubo: shoes ¥220, chalk ¥110 (first-day gear is free). B-PUMP TOKYO Akihabara: shoes ¥330 (free on your first visit); no rental chalk, and powder chalk must be used in a chalk bag.',
          'NOBOROCK (Shibuya, Asakusa and other branches): shoes ¥300, chalk ¥100; socks are required with rental shoes.',
          'ROCKY Shinjuku Akebonobashi: shoes ¥300, chalk ¥200. Mitaka Gym: shoes ¥220, chalk ¥110.',
          'BOULCOM Tokyo: shoes ¥440. D.Bouldering Tamachi: shoes ¥440, chalk ¥110, with rental shoes from 16 to 31 cm.',
          'WESTROCK Chofu has rental shoes from about 17 cm, which is useful for children.',
        ],
        tip: 'If you have large feet, the only size range we found published is D.Bouldering Tamachi’s 16–31 cm. For other gyms, ask in advance or bring your own shoes.',
      },
      {
        id: 'mat-etiquette',
        heading: 'Mat Safety, Brushing and Filming',
        body: 'The landing mats are the fall zone. Always look up before walking beneath a wall, keep clear of anyone who is climbing (on overhangs a falling climber can land well behind the wall), and keep bags, bottles and phones off the mats. Take turns on busy problems, brush excess chalk off holds after you have been working on a problem, and set up phones or tripods off the mats so that other climbers are not filmed without their consent.',
        bullets: [
          'Climb down using easy holds where possible instead of jumping from the top, and land on both feet with knees bent.',
          'If two problems cross, wait until the other climber has finished and stepped off the mat.',
          'Rest off the mats, not sitting on them.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I bring my own loose chalk to Tokyo climbing gyms?',
        a: 'Check each gym’s rules. B-PUMP TOKYO Akihabara, for example, asks climbers using powder chalk to use a chalk bag to keep dust down. If you are unsure, ask at reception or look for signs near the front desk.',
      },
      {
        q: 'Do Tokyo climbing gyms have showers and changing rooms?',
        a: 'Changing rooms are listed for many gyms in our data, including NOBOROCK Shibuya, Urban Base Camp Shinjuku, BOULCOM Tokyo, D.Bouldering Tamachi and Mitaka Gym. Showers are listed only at some gyms, such as D.Bouldering Hachioji OPA, D.Bouldering Yokohama and NOBOROCK Mizonokuchi, so pack a small towel if you are heading out afterwards.',
      },
    ],
    featuredGymIds: ['noborock-shibuya', 'noborock-asakusa', 'boulcom-tokyo', 'dbouldering-tamachi', 'bpump-akiba'],
  },
  {
    slug: 'best-gyms-shinjuku-shibuya',
    title: 'Bouldering Gyms Near Shinjuku & Shibuya (2026): Walking Times, Late Hours & Prices',
    shortTitle: 'Bouldering Gyms Near Shinjuku & Shibuya',
    description:
      'Staying in Shinjuku or Shibuya? Walking times, opening hours and tax-included prices for five nearby bouldering gyms: Urban Base Camp Shinjuku, NOBOROCK Shinjuku, NOBOROCK Shibuya, BETA Climbing Gym and ROCKY Shinjuku Akebonobashi.',
    badge: 'Area Guide',
    readingMinutes: 5,
    updatedAt: '2026-12-18',
    keywords: ['bouldering Shibuya', 'climbing gym Shinjuku', 'late night bouldering Tokyo'],
    keyTakeaways: [
      'Urban Base Camp Shinjuku (3 min from Seibu-Shinjuku Station) and NOBOROCK Shinjuku (4 min from Seibu-Shinjuku Station) are both in Nishi-Shinjuku 7-chome and open 10:00–23:00 on weekdays.',
      'NOBOROCK Shibuya is 5 minutes from the south gate of Shibuya Station and open 10:00–23:00 on weekdays and 10:00–22:00 on weekends and holidays.',
      'At Akebonobashi on the Toei Shinjuku Line, BETA Climbing Gym is 20 seconds from Exit A1 and open 24 hours, and ROCKY Shinjuku Akebonobashi is 5 minutes from Exit A2.',
    ],
    sections: [
      {
        id: 'shinjuku-hub',
        heading: 'Nishi-Shinjuku: Urban Base Camp Shinjuku and NOBOROCK Shinjuku',
        body: 'Both gyms are in Nishi-Shinjuku 7-chome, on the Seibu-Shinjuku Station side of JR Shinjuku. Urban Base Camp Shinjuku is in the basement of the Sanko Park Building, 3 minutes from Seibu-Shinjuku Station and 5 minutes from the JR station; NOBOROCK Shinjuku is on the 1st floor of the Shinjuku Asahi Building, 4 minutes from Seibu-Shinjuku and 6 minutes from the JR west exit. Prices are tax-included as of 2026-12-18.',
        bullets: [
          'Urban Base Camp Shinjuku: 10:00–23:00 on weekdays, 10:00–22:00 on weekends and holidays. Registration ¥1,100; men’s full day ¥2,090 (weekdays) / ¥2,420 (weekends and holidays); women and students ¥1,650 / ¥1,870; men’s weekday until 13:00 ¥1,650. Owned by climber Yuji Hirayama, with a stretching area.',
          'NOBOROCK Shinjuku: 10:00–23:00 on weekdays, 10:00–21:00 on weekends and holidays, no regular closing day. Full day ¥1,890 (men) / ¥1,490 (women) on weekdays and ¥2,190 / ¥1,690 on weekends and holidays. Free first-timer lessons need no reservation.',
        ],
      },
      {
        id: 'shibuya-hub',
        heading: 'Shibuya: NOBOROCK Shibuya (5 min from the South Gate)',
        body: 'NOBOROCK Shibuya is in the basement of a building in Sakuragaoka-cho, 5 minutes from the south gate of Shibuya Station. It covers about 170 tsubo, with a beginner wall separate from the intermediate/advanced wall, which ranges from 80° to 150° and has more than 130 problems. It is open 10:00–23:00 on weekdays and 10:00–22:00 on weekends and holidays, with no regular closing day and no reservation needed.',
        bullets: [
          'Same NOBOROCK prices as Shinjuku: full day ¥1,890 (men) / ¥1,490 (women) on weekdays, ¥2,190 / ¥1,690 on weekends and holidays.',
          'Rentals: shoes ¥300, chalk ¥100. Socks are required with rental shoes.',
          'On your first visit you register by scanning a QR code in the gym with your phone.',
        ],
      },
      {
        id: 'akebonobashi',
        heading: 'Akebonobashi (Toei Shinjuku Line): BETA and ROCKY',
        body: 'Akebonobashi Station on the Toei Shinjuku Line has two gyms within a few minutes’ walk. BETA Climbing Gym is 20 seconds from Exit A1 and open 24 hours, all year round; first-timers must come during staffed hours (10:00–21:00 on weekends and holidays, 14:00–21:00 on weekdays, with occasional closures). ROCKY Shinjuku Akebonobashi is 5 minutes from Exit A2 and open 10:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays.',
        bullets: [
          'BETA: registration ¥550; adult day ¥2,200; weekday daytime (10:00–18:00) or late (weekdays after 21:00, weekends and holidays after 19:00) ¥1,540. Its “first-time pack” (no reservation needed) includes a 20-minute instruction, 4 hours of climbing and shoe and chalk rental. Walls range from 80° on 1F to 160° on 2F, with a lead wall on 3F.',
          'ROCKY Shinjuku Akebonobashi: registration ¥1,100; adult day ¥2,100 on weekdays and ¥2,310 on weekends and holidays; shoes ¥300, chalk ¥200. It admits children from primary-school age and has no dedicated parking.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which Shinjuku/Shibuya gym is open the latest?',
        a: 'BETA Climbing Gym is open 24 hours, but first-timers must arrive during staffed hours. Urban Base Camp Shinjuku, NOBOROCK Shinjuku, NOBOROCK Shibuya and ROCKY Shinjuku Akebonobashi all close at 23:00 on weekdays. On weekends and holidays, Urban Base Camp Shinjuku and NOBOROCK Shibuya close at 22:00, and NOBOROCK Shinjuku and ROCKY at 21:00.',
      },
      {
        q: 'Which of these gyms is cheapest for a weekday session?',
        a: 'Among the published adult rates (tax-included, 2026-12-18), BETA’s weekday daytime and late-night rate is ¥1,540, NOBOROCK’s weekday full day is ¥1,890 for men and ¥1,490 for women, and Base Camp’s men’s weekday rate until 13:00 is ¥1,650. Add a registration fee where one applies (¥550 at BETA, ¥1,100 at Base Camp and ROCKY).',
      },
    ],
    featuredGymIds: ['basecamp-shinjuku', 'noborock-shibuya', 'noborock-shinjuku', 'beta-akebonobashi', 'rocky-shinjuku'],
  },
  {
    slug: 'one-week-tokyo-bouldering-itinerary',
    title: 'A 1-Week Tokyo Bouldering Trip Plan: 4 Gym Days, Rest Days & What Each Gym Costs',
    shortTitle: '1-Week Tokyo Bouldering Trip Itinerary',
    description:
      'A balanced 7-day Tokyo bouldering plan with rest days, pairing NOBOROCK Asakusa, B-PUMP Ogikubo, Rhino and Bird or Fish and Bird, and B-PUMP TOKYO Akihabara, with each gym’s hours, access and tax-included prices.',
    badge: 'Trip Itinerary',
    readingMinutes: 5,
    updatedAt: '2026-12-18',
    keywords: ['Tokyo bouldering itinerary', 'Japan climbing trip plan', 'Tokyo climbing gyms route'],
    keyTakeaways: [
      'Plan 3–4 climbing days across 7 days with rest days in between, so your skin and fingers can recover.',
      'Each gym in this plan is a short walk from its station: NOBOROCK Asakusa (4 min from Asakusa), B-PUMP Ogikubo (1 min from Ogikubo), Rhino and Bird (4 min from Nishi-Nippori or Nippori) and B-PUMP TOKYO Akihabara (5 min from Akihabara or Ochanomizu).',
      'Check each gym page the night before for announced hold-change closures.',
    ],
    sections: [
      {
        id: 'day1-2',
        heading: 'Day 1: An Easy Start at NOBOROCK Asakusa (Day 2: Rest)',
        body: 'Start with a moderate session instead of a hard one on day one. NOBOROCK Asakusa is 4 minutes from Asakusa Station and 5 minutes from Honjo-azumabashi Station, and is open 10:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays. First-timers get a free lesson with no reservation, and you register by scanning a QR code in the gym. A full day costs ¥1,890 (men) / ¥1,490 (women) on weekdays and ¥2,190 / ¥1,690 on weekends and holidays; shoes ¥300 and chalk ¥100 to rent (tax-included, 2026-12-18). Take day 2 off.',
      },
      {
        id: 'day3',
        heading: 'Day 3: B-PUMP Ogikubo',
        body: 'B-PUMP Ogikubo is 1 minute from Ogikubo Station and opened in 2003 as a bouldering gym. It is open 13:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays. Registration is ¥2,200 and an adult full day ¥2,530 (tax-included, 2026-12-18); shoe rental is ¥220 and chalk ¥110. Warm up on easy grades first, since grading varies between gyms. Day 4 is a rest day.',
      },
      {
        id: 'day5',
        heading: 'Day 5: Rhino and Bird or Fish and Bird',
        body: 'Both gyms are open 14:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays. Rhino and Bird sits beside the Yamanote Line tracks, 4 minutes from both Nishi-Nippori and Nippori stations. Fish and Bird is 10 minutes from Toyocho Station on the Tozai Line.',
        bullets: [
          'Rhino and Bird: first-timers take a beginner lesson on the rules and climbing tips. The first visit is a lesson plus a full day; a regular full day costs ¥1,980. There is no parking.',
          'Fish and Bird: the 2F advanced wall is what the official site calls a steep angle that is rare in Tokyo, and there is a beginner wall on 1F. There is a first-time pack; an adult full day is ¥2,420, with shoes ¥330 and chalk ¥110.',
        ],
      },
      {
        id: 'day7',
        heading: 'Day 7: B-PUMP TOKYO Akihabara',
        body: 'Finish at B-PUMP TOKYO Akihabara, 5 minutes from Akihabara and Ochanomizu stations, which the official site lists as a bouldering gym and shop. It is open 12:00–23:00 on weekdays, 11:00–21:00 on Saturdays and holidays, and 10:00–21:00 on Sundays. An adult full day is ¥2,420. PUMP’s price page says the registration fee is charged at each store you use for the first time, so expect to pay ¥2,200 again here even after Ogikubo.',
      },
    ],
    faqs: [
      {
        q: 'Should I pack my own climbing shoes for a 1-week Japan trip?',
        a: 'If you plan three or more sessions, your own shoes are worth packing. If you rent, shoes cost ¥220 at B-PUMP Ogikubo, ¥300 at NOBOROCK Asakusa and ¥330 at B-PUMP TOKYO Akihabara and Fish and Bird (tax-included, 2026-12-18). We have no rental price data for Rhino and Bird, so ask the gym.',
      },
      {
        q: 'What if I want to try outdoor bouldering near Tokyo?',
        a: 'Mitake Gorge in Ome is reachable by train. The Ome City Tourism Association gives about 1 hour from Shinjuku to Ome Station, then about 20 minutes on the JR Ome Line towards Okutama to Mitake Station. See our Mitake guide for gear and etiquette.',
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
