import type { EnGuide } from './en-guides';

/*
 * Gym facts come from data/gym-facts.json, data/gym-profiles.json and data/gyms.json (checked 2026-12-18).
 * Mitake access is from the Ome City Tourism Association, the tax-free rules from the Japan Tourism Agency,
 * and the shop details from each shop's official site.
 */
export const EXTRA_EN_GUIDES: EnGuide[] = [
  {
    slug: 'best-bouldering-gyms-for-beginners-tokyo',
    title: 'Beginner-Friendly Bouldering Gyms in Tokyo for First-Time Visitors (2026)',
    shortTitle: 'Tokyo Bouldering Gyms for Beginners',
    description:
      'Never bouldered before, or climbing easy grades while visiting Japan? Tokyo gyms with beginner walls, first-visit instruction and rental gear, with their hours, access and tax-included prices from official sites (checked 2026-12-18).',
    badge: 'Beginner Friendly',
    readingMinutes: 5,
    updatedAt: '2026-12-18',
    keywords: ['beginner bouldering Tokyo', 'first time climbing gym Tokyo', 'easy bouldering gyms Japan'],
    keyTakeaways: [
      'Look for gyms that publish beginner support: NOBOROCK Shibuya has a separate beginner wall, B-PUMP TOKYO Akihabara runs beginner guidance on Wednesday evenings and weekend and holiday daytimes, and WESTROCK Chofu has beginner walls.',
      'Rental shoes cost ¥300 at NOBOROCK Shibuya, ¥330 at B-PUMP TOKYO Akihabara and WESTROCK Chofu, and ¥440 at D.Bouldering Tamachi (tax-included, 2026-12-18). Wear comfortable clothes and bring thin socks.',
      'Several gyms sell a first-visit package, including BETA Climbing Gym (first-time pack), Fish and Bird (first-time pack) and D.Bouldering Tamachi (trial 1-day pack). Check the gym’s site for the current price.',
    ],
    sections: [
      {
        id: 'top-beginner-picks',
        heading: 'Four Tokyo Gyms With Published Beginner Support',
        body: 'For a first session, choose a gym with an easier wall and first-visit instruction. The details below come from each gym’s official site (checked 2026-12-18), and prices are tax-included.',
        bullets: [
          'NOBOROCK Shibuya (5 min from the south gate of Shibuya Station): a beginner wall separate from the intermediate/advanced wall; open 10:00–23:00 on weekdays and 10:00–22:00 on weekends and holidays, no reservation needed. Full day ¥1,890 (men) / ¥1,490 (women) on weekdays.',
          'D.Bouldering Tamachi (directly connected to Mita Station, 2 min from Tamachi Station): a 3.8 m wall with more than 100 problems; open 07:00–23:00 on weekdays and 11:00–21:00 on weekends and holidays. Registration ¥1,650, adult full day ¥2,300; first-timers register and sign a waiver at reception.',
          'B-PUMP TOKYO Akihabara (5 min from Akihabara or Ochanomizu Station): first-time instruction at all times, plus beginner guidance on Wednesday evenings and weekend and holiday daytimes. Registration ¥2,200, adult full day ¥2,420; shoes are free on your first visit.',
          'WESTROCK Chofu (5 min from the north exit of Nishi-Chofu Station on the Keio Line): beginner bouldering walls and open every day; 13:00–23:00 on weekdays. Registration ¥1,320, adult full day ¥1,870 on weekdays. Payment is cash only.',
        ],
      },
      {
        id: 'what-to-wear',
        heading: 'What to Bring and How to Dress for Your First Session',
        body: 'You do not need any special gear to try bouldering. Wear clothes you can move freely in, remove rings and watches, and keep fingernails short. Several gyms list what to bring: B-PUMP asks for comfortable clothes and socks, and Mitaka Gym suggests comfortable clothes, a towel, a drink with a lid and socks.',
        bullets: [
          'A T-shirt and stretchy trousers or shorts.',
          'Thin socks: NOBOROCK and BETA say socks are required with rental shoes.',
          'A towel and a drink with a lid. At B-PUMP, Base Camp and Mitaka Gym, under-18s need a form signed by a guardian.',
        ],
        tip: 'First-visit packages bundle several items. BETA’s first-time pack, for example, includes a 20-minute instruction, 4 hours of climbing and shoe and chalk rental, and Rhino and Bird’s first visit combines a beginner lesson with a full day.',
      },
      {
        id: 'safety-basics',
        heading: 'Three Safety Rules Every First-Timer Should Know',
        body: 'Bouldering walls have no ropes. The main wall at NOBOROCK Takadanobaba is 4.3 m high and the bouldering wall at D.Bouldering Tamachi is 3.8 m, so falls are real. Always check below you before stepping off, climb down on easy holds instead of jumping from the top, and never walk or sit under someone who is climbing.',
      },
    ],
    faqs: [
      {
        q: 'Do Tokyo gyms have rental climbing shoes in large sizes?',
        a: 'D.Bouldering Tamachi lists rental shoes from 16 to 31 cm. We have not found published size ranges for the other gyms in this guide, so if you have large feet, ask the gym before you go or bring your own shoes.',
      },
      {
        q: 'Can I go alone as a complete beginner?',
        a: 'Yes. Bouldering needs no partner, and B-PUMP TOKYO Akihabara’s first-time instruction covers the rules and how to climb, and Base Camp’s first visit is guided by an instructor. NOBOROCK Shinjuku, Asakusa and Ikebukuro offer free lessons for first-timers with no reservation needed.',
      },
      {
        q: 'Can children climb too?',
        a: 'Rules differ. D.Bouldering Tamachi accepts children from age 3. WESTROCK Chofu accepts children from age 5 with a guardian. NOBOROCK does not, in principle, admit preschool children, and B-PUMP requires a guardian for children aged 15 and under.',
      },
    ],
    featuredGymIds: ['noborock-shibuya', 'dbouldering-tamachi', 'bpump-akiba', 'westrock-chofu'],
  },
  {
    slug: 'bouldering-gyms-near-tokyo-station-and-ginza',
    title: 'Bouldering Gyms Near Tokyo Station, Otemachi, Shimbashi & Akihabara: Access, Hours & Prices',
    shortTitle: 'Bouldering Gyms Near Tokyo Station & Ginza',
    description:
      'Staying near Tokyo Station, Otemachi, Ginza or Shimbashi? Walking times, early-morning and late-night hours, and tax-included prices for BOULCOM Tokyo, Urban Base Camp Shinbashi, D.Bouldering Tamachi, B-PUMP TOKYO Akihabara and Fish and Bird.',
    badge: 'Central East Guide',
    readingMinutes: 5,
    updatedAt: '2026-12-18',
    keywords: ['bouldering near Tokyo Station', 'climbing gym Ginza', 'bouldering Akihabara Shimbashi'],
    keyTakeaways: [
      'BOULCOM Tokyo is 5 minutes from Otemachi, Kanda and Ogawamachi stations and opens at 07:00 on weekdays.',
      'Urban Base Camp Shinbashi is 5 minutes from Uchisaiwaicho and Onarimon stations and 8 minutes from Shimbashi Station, and is open until 23:00 on weekdays. Its official site says it will close on 25 July 2027.',
      'D.Bouldering Tamachi (directly connected to Mita Station) is open 07:00–23:00 on weekdays; B-PUMP TOKYO Akihabara is 5 minutes from Akihabara and Ochanomizu stations.',
    ],
    sections: [
      {
        id: 'closest-gyms',
        heading: 'Gyms Around the Central Business District',
        body: 'These gyms are a short walk from stations around Otemachi, Shimbashi, Tamachi and Akihabara. Hours are regular hours (JST) and prices are tax-included as listed on each gym’s official site on 2026-12-18.',
        bullets: [
          'BOULCOM Tokyo (5 min from Otemachi Exit C2, Kanda west exit, Ogawamachi and Awajicho): 2nd basement floor with a 5.5 m ceiling and a wall you can top out on. Open 07:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays.',
          'Urban Base Camp Shinbashi (5 min from Uchisaiwaicho and Onarimon, 8 min from Shimbashi): a bouldering-only facility, open 10:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays. Registration ¥1,100, men’s full day ¥2,090 on weekdays. Closing on 25 July 2027, according to the official site.',
          'D.Bouldering Tamachi (directly connected to Mita Station, 2 min from Tamachi Station by deck): on the 3rd floor of Tamachi Tower, with a wall up to 145° and a Kilter Board. Open 07:00–23:00 on weekdays and 11:00–21:00 on weekends and holidays.',
          'B-PUMP TOKYO Akihabara (5 min from Akihabara and Ochanomizu): a bouldering gym and shop, open 12:00–23:00 on weekdays. Registration ¥2,200, adult full day ¥2,420.',
        ],
      },
      {
        id: 'early-and-late',
        heading: 'Before Work or Before a Train: Early and Time-Band Prices',
        body: 'Two gyms here open at 07:00 on weekdays, which helps if you want to climb before a meeting or a long train ride. BOULCOM Tokyo asks you to create an account and book online before your visit, and charges by time band.',
        bullets: [
          'BOULCOM Tokyo (adult, prepaid, weekdays): ¥1,870 for 7:00–12:00, ¥1,760 for 12:00–17:00 and ¥1,980 for 17:00–23:00; ¥2,200 for 12:00–17:00 on weekends and holidays. First visits have a separate first-visit fee; shoe rental ¥440.',
          'D.Bouldering Tamachi (adult): ¥1,480 for 1 hour, for weekday mornings (7:00–11:00) or for evenings (21:00–23:00); ¥2,300 for a full day. Registration ¥1,650.',
        ],
        tip: 'We have not confirmed luggage storage at any of these gyms. If you are carrying a suitcase, store it before you go or ask the gym in advance.',
      },
      {
        id: 'further-east',
        heading: 'A Little Further East: Fish and Bird (Toyocho)',
        body: 'Fish and Bird is 10 minutes on foot from Toyocho Station on the Tozai Line. Its official site describes the 2F advanced wall as a steep angle that is rare in Tokyo, and there is a beginner wall on 1F and a kids’ wall in the courtyard. It is open 14:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays; there is a first-time pack, and an adult full day is ¥2,420.',
      },
    ],
    faqs: [
      {
        q: 'Which gym is nearest to Shimbashi?',
        a: 'Urban Base Camp Shinbashi is 8 minutes from Shimbashi Station and 5 minutes from Uchisaiwaicho and Onarimon stations. Its official site says it will close on 25 July 2027.',
      },
      {
        q: 'Are any of these gyms open past 22:00?',
        a: 'Yes. BOULCOM Tokyo, Urban Base Camp Shinbashi, D.Bouldering Tamachi, B-PUMP TOKYO Akihabara and Fish and Bird all close at 23:00 on weekdays. On weekends and holidays all five close at 21:00. Check today’s hours on each gym page before heading out.',
      },
    ],
    featuredGymIds: ['bpump-akiba', 'basecamp-shinbashi', 'boulcom-tokyo', 'dbouldering-tamachi', 'fish-and-bird-toyocho'],
  },
  {
    slug: 'mitake-outdoor-bouldering-day-trip-tokyo',
    title: 'Outdoor Bouldering Day Trip from Tokyo: Mitake Gorge by Train, Gear & Crag Etiquette',
    shortTitle: 'Mitake Outdoor Bouldering Day Trip from Tokyo',
    description:
      'Want to boulder outdoors near Tokyo without a car? Train access to Mitake Gorge in Ome from the Ome City Tourism Association, what to add to your gym kit, crag etiquette, weather calls and Chuo Line gyms for a rainy-day backup.',
    badge: 'Outdoor Day Trip',
    readingMinutes: 6,
    updatedAt: '2026-12-18',
    keywords: ['Mitake bouldering Tokyo', 'outdoor bouldering Japan train', 'Mitake crash pad'],
    keyTakeaways: [
      'The Ome City Tourism Association gives about 1 hour from Shinjuku to Ome Station (Chuo Line rapid bound for Ome, or change at Tachikawa), then about 20 minutes on the JR Ome Line towards Okutama to Mitake Station.',
      'Outdoors there are no gym mats or coloured tape: bring a crash pad (or arrange one before you go), a brush, and a topo or an experienced partner.',
      'Do not climb on wet rock, stay away from the river when the water is high, and in winter start packing up before it gets dark.',
    ],
    sections: [
      {
        id: 'getting-there',
        heading: 'How to Reach Mitake Gorge from Central Tokyo by Train',
        body: 'The nearest station to the Mitake Gorge (御岳渓谷) area is Mitake Station (御嶽駅) on the JR Ome Line. According to the Ome City Tourism Association’s access page, Shinjuku to Ome Station takes about 1 hour on a Chuo Line rapid train bound for Ome, or with a change at Tachikawa, and Ome to Mitake Station takes about 20 minutes on an Ome Line train bound for Okutama.',
        bullets: [
          'Transfers and train frequency change by time of day, so check a route planner before you set off.',
          'From the station you walk along the riverbank and walkways to the boulders. Pack so that you can carry a pad on your back with both hands free.',
          'Parts of the riverside walkway are sometimes closed for repairs; the tourism association posts notices such as a partial closure of the Mitake Gorge walkway, so check its site before you go.',
        ],
      },
      {
        id: 'gear',
        heading: 'What to Add to Your Gym Kit',
        body: 'Outdoors you supply your own landing and your own way of finding the problems. On top of your usual shoes and chalk, prepare the following.',
        bullets: [
          'Crash pad: a portable bouldering mat. If you do not own one, find a place that rents them before you set off and check the price and whether you need to book. We have not verified any rental shop, so we do not list prices.',
          'Brush: to clean holds and remove your own chalk marks.',
          'A cloth or small mat to wipe your shoes, so sand and water from the riverbank do not make them slippery.',
          'Rubbish bags, tape, nail clippers, warm layers and drinks: you cannot count on buying them near the boulders.',
          'A way to identify problems: there is no tape outdoors, so go with an experienced climber or bring a topo (guidebook).',
        ],
      },
      {
        id: 'etiquette',
        heading: 'Etiquette That Keeps the Area Open',
        body: 'Mitake Gorge is used by hikers, people visiting the river and local residents as well as climbers. Help keep it open to climbing by following these rules.',
        bullets: [
          'Do not block walkways or paths with pads or bags.',
          'Brush off tick marks and chalk from the holds when you finish.',
          'Take all rubbish and tape scraps home, and keep noise down.',
          'Follow any local rules or notices posted at the boulders.',
        ],
      },
      {
        id: 'weather-and-backup',
        heading: 'Rain, High Water and a Chuo Line Backup Plan',
        body: 'Whether you can climb depends on the weather and the river on the day; if in doubt, do not climb. Do not climb right after rain while the rock is wet, keep away from the riverbank when the water is high or it has rained upstream, and remember that winter days are short. If the weather turns, gyms near stations on the JR Chuo Line make an easy backup.',
        bullets: [
          'B-PUMP Ogikubo: 1 min from Ogikubo Station; 13:00–23:00 on weekdays, 10:00–21:00 on weekends and holidays.',
          'Mitaka Gym: 1 min from the north exit of Mitaka Station; 13:00–1:00 a.m. on weekdays and 10:00–1:00 a.m. on weekends and holidays. Some hours are unstaffed, and entry then requires prior registration.',
          'D.Bouldering +Lead Tachikawa: 4 min from Tachikawa Station; 15:00–22:00 on weekdays and 10:00–19:00 on weekends and holidays. First-timers should come during staffed hours.',
          'D.Bouldering Hachioji OPA: directly connected to the south exit of Hachioji Station; 10:00–22:00 on weekdays and 11:30–21:00 on weekends and holidays. Showers are available.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I climb at Mitake in winter?',
        a: 'Outdoor rock is usually easier to climb on dry, low-humidity days, but winter days are short and cold. Bring warm layers, plan to be back at the station before dark, and check the weather and river conditions before you go, whatever the season.',
      },
      {
        q: 'Do I need a crash pad?',
        a: 'Yes. A pad protects you when you fall, so arrange one before you go: bring your own, find a rental place in advance, or go with someone who has pads.',
      },
      {
        q: 'What if rain ruins my Mitake day trip?',
        a: 'Switch to a gym near a Chuo Line station, such as D.Bouldering Hachioji OPA (directly connected to Hachioji Station), D.Bouldering +Lead Tachikawa (4 min from Tachikawa), Mitaka Gym (1 min from Mitaka) or B-PUMP Ogikubo (1 min from Ogikubo).',
      },
    ],
    featuredGymIds: ['bpump-ogikubo', 'dbouldering-tachikawa', 'mitaka-gym', 'dbouldering-hachioji'],
  },
  {
    slug: 'buying-climbing-shoes-chalk-tokyo-gear-shops',
    title: 'Where to Buy Climbing Shoes & Gear in Tokyo: Specialist Shops, Fitting Tips & Tax-Free Rules',
    shortTitle: 'Where to Buy Climbing Shoes & Gear in Tokyo',
    description:
      'Buying climbing shoes in Tokyo? Official details for Calafate Mejiro, the B-PUMP TOKYO Akihabara shop and Kamoshika Sports in Takadanobaba, gyms where you can try shoes on, New Year closures, and the tax-free refund rules for visitors from November 2026.',
    badge: 'Gear & Shopping',
    readingMinutes: 6,
    updatedAt: '2026-12-26',
    keywords: ['buy climbing shoes Tokyo', 'Tokyo climbing gear shop', 'Calafate Tokyo climbing'],
    keyTakeaways: [
      'Calafate Mejiro (5 min from JR Mejiro Station) says it always stocks more than 90 climbing shoe models.',
      'From purchases made on 1 November 2026, eligible visitors pay the tax-inclusive price at tax-free shops and get the consumption tax refunded after customs confirmation when leaving Japan, within 90 days of purchase (Japan Tourism Agency).',
      'Try shoes on with both feet, standing up, and check the toe and heel fit before you buy.',
    ],
    sections: [
      {
        id: 'top-shops',
        heading: 'Climbing Gear Shops in Tokyo (Official Information)',
        body: 'Locations and hours below are from each shop’s official site, checked on 2026-12-26. Shops close temporarily or change hours, so check the official site or social media before you go. Whether a shop is a tax-free shop is not something we have verified, so ask in store.',
        bullets: [
          'Calafate Mejiro (5 min from Mejiro Station on the JR Yamanote Line): a specialist climbing shop founded in October 1989 that says it always stocks more than 90 climbing shoe models. Open 11:00–20:00 on weekdays, 10:00–19:00 on Saturdays and 10:00–18:00 on Sundays and holidays; closed every Tuesday. It also carries shoes of 30 cm and larger, though not in every model. No parking.',
          'B-PUMP TOKYO Akihabara (5 min from Akihabara and Ochanomizu stations): listed on the official site as a bouldering gym and shop. Gym hours are 12:00–23:00 on weekdays, 11:00–21:00 on Saturdays and holidays and 10:00–21:00 on Sundays.',
          'Kamoshika Sports Yama-no-Mise main store (Takadanobaba): a mountaineering shop founded in 1964 that renewed its main store in 2022 and highlights its climbing gear selection. NOBOROCK Takadanobaba is 4 minutes from the Waseda exit of Takadanobaba Station, if you want to climb the same day.',
          'Ishii Sports Yodobashi Shinjuku West (2 min from JR Shinjuku Station) and Ishii Sports Yodobashi Yokohama (about 3 min from the west exit of Yokohama Station): large outdoor shops that list climbing among their departments. Both open 9:30–22:00.',
        ],
      },
      {
        id: 'gym-shops',
        heading: 'Gyms Where You Can Try Shoes On',
        body: 'These gyms outside central Tokyo say on their official sites that you can try on climbing shoes in their shops. Stock changes, so ask before you travel for a specific model.',
        bullets: [
          'Climb Park Base Camp Iruma (Saitama, 13 min walk from Musashi-Fujisawa Station): staff measure your feet, check your foot shape and suggest shoes. Models that are out of stock can be ordered.',
          'D.Bouldering Plus Tsudanuma, Funabashi and Kaihin-Makuhari (Chiba): shoes can be tried on or ordered in.',
        ],
      },
      {
        id: 'new-year',
        heading: 'New Year Closures (2026–2027)',
        body: 'Checked on 2026-12-26. We could not find New Year dates for Calafate or Ishii Sports, so check with the shop before you go.',
        bullets: [
          'Kamoshika Sports main store: closes at 17:00 on 30 December and is closed from 31 December to 3 January.',
        ],
      },
      {
        id: 'fitting',
        heading: 'How to Try On Climbing Shoes',
        body: 'The same size number fits differently between brands and models, so try shoes on in store before you buy. A painfully small first pair makes climbing itself hard, so wear them the way you would at the gym and stand up in both shoes.',
        bullets: [
          'Toes should touch the front lightly, either slightly curled or flat. Avoid shoes too tight to walk in.',
          'Check for a gap behind the heel and whether the shoe would come off during a heel hook.',
          'If the shop has a small test foothold, stand on your toes and compare how well your weight sits on the ball of your big toe.',
          'Japanese shoe sizes are given in centimetres alongside other size systems; know your foot length in cm.',
        ],
        tip: 'Along with shoes, a chalk bag, a small brush, a shoe bag and skin-care cream make sessions more comfortable. Some of these can be borrowed at gyms, so you can buy them later.',
      },
      {
        id: 'tax-free-sizing',
        heading: 'Tax-Free Shopping Checklist (Refund System from 1 November 2026)',
        body: 'According to the Japan Tourism Agency, from purchases made on 1 November 2026 Japan’s tax-free system for visitors switched to a refund system. Eligible visitors pay the tax-inclusive price at tax-free shops, and the consumption tax is refunded after customs confirmation that the goods are leaving Japan. To qualify, present your passport at a tax-free kiosk at the airport or seaport when you leave, within 90 days of purchase. Goods must total at least 5,000 yen (excluding tax) at the same shop on the same day. Special sealed packaging for consumables has been abolished, but consumables used up in Japan are not refunded.',
        bullets: [
          'Carry all your tax-free items when you do the customs check: the kiosk procedure cannot be done after you have checked in your baggage.',
          'Ask the shop about refund details; the Japan Tourism Agency refers visitors to tax-free shops for how the refund is paid.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I climb right after buying shoes at B-PUMP Akihabara?',
        a: 'B-PUMP TOKYO Akihabara is both a bouldering gym and a shop, so you can buy and climb on the same visit. If you plan to claim a tax-free refund, remember that tax-free items must be taken out of Japan and get customs confirmation within 90 days of purchase, so check at the register whether the shop handles tax-free sales and how using the item in Japan affects eligibility.',
      },
      {
        q: 'Do Tokyo climbing shops carry large shoe sizes?',
        a: 'Stock varies by shop and changes often. Calafate Mejiro says it carries shoes of 30 cm and larger, though not in every model, so contact the shop before you visit if you need a particular one.',
      },
    ],
    featuredGymIds: ['bpump-akiba', 'noborock-takadanobaba'],
  },
  {
    slug: 'tokyo-bouldering-3-day-itinerary',
    title: 'Tokyo Bouldering 3-Day & 5-Day Itinerary (2026): Gym Combos, Hours, Prices & Transit',
    shortTitle: 'Tokyo 3-Day & 5-Day Bouldering Itinerary',
    description:
      'Day-by-day 3-day and 5-day Tokyo bouldering plans combining B-PUMP Ogikubo, B-PUMP TOKYO Akihabara, NOBOROCK Shibuya, Fish and Bird, Mitake outdoor bouldering and B-PUMP Yokohama, with each gym’s hours, access and tax-included prices.',
    badge: 'Trip Itinerary',
    readingMinutes: 6,
    updatedAt: '2026-12-18',
    keywords: [
      'tokyo bouldering itinerary',
      'climbing trip tokyo 3 days',
      'b-pump ogikubo akihabara trip plan',
      'bouldering vacation japan',
    ],
    keyTakeaways: [
      'PUMP’s price page says the first-visit registration fee (¥2,200) is charged at each B-PUMP store you use for the first time, so budget for it at every branch you visit.',
      'Alternate hard sessions with easier sessions or rest days to protect your fingertips.',
      'If you add Mitake outdoor bouldering on Day 4, keep a rainy-day gym as a backup.',
    ],
    sections: [
      {
        id: 'day-1-2-3-core',
        heading: 'The 3-Day Tokyo Bouldering Itinerary',
        body: 'Three days lets you try several gyms without overdoing it on day one. Each gym below is a short walk from its station. Hours are regular hours (JST), and prices are tax-included as listed on each gym’s official site on 2026-12-18.',
        bullets: [
          'Day 1 — B-PUMP Ogikubo (1 min from Ogikubo Station): open 13:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays. Registration ¥2,200, adult full day ¥2,530. Start a grade or two below your usual warm-up level.',
          'Day 2 — B-PUMP TOKYO Akihabara (5 min from Akihabara or Ochanomizu Station): open 12:00–23:00 on weekdays, 11:00–21:00 on Saturdays and holidays and 10:00–21:00 on Sundays. Adult full day ¥2,420, plus the ¥2,200 registration at this store. There is a shop on site.',
          'Day 3 — Choose by location: NOBOROCK Shibuya (5 min from Shibuya Station; full day ¥1,890 for men / ¥1,490 for women on weekdays) or ROCKY Shinjuku Akebonobashi (5 min from Akebonobashi; ¥2,100 on weekdays, registration ¥1,100), or head east to Fish and Bird (10 min from Toyocho; ¥2,420) or Rhino and Bird (4 min from Nishi-Nippori; ¥1,980). Fish and Bird and Rhino and Bird open at 14:00 on weekdays.',
        ],
        tip: 'Check each gym page on Tokyo Climb the night before for announced hold-change closures, which can close part or all of a gym.',
      },
      {
        id: 'day-4-5-extension',
        heading: 'Extending to 5 Days: Mitake Outdoors and a Gym Outside Central Tokyo',
        body: 'With five days, you can add one outdoor day at Mitake Gorge and one gym further out.',
        bullets: [
          'Day 4 — Mitake Gorge: the Ome City Tourism Association gives about 1 hour from Shinjuku to Ome Station and about 20 minutes on the Ome Line towards Okutama to Mitake Station. Arrange a crash pad before you go. If it rains, switch to D.Bouldering +Lead Tachikawa (4 min from Tachikawa Station) or WESTROCK Chofu (5 min from Nishi-Chofu Station on the Keio Line).',
          'Day 5 — B-PUMP Yokohama (5 min from Tobe or Takashimacho Station, 10 min from Yokohama Station): open 13:00–23:00 on weekdays; adult full day ¥2,420; its 2F CENTER is a large roof area. If you also want rope climbing, PUMP1 Kawaguchi (bus 10 min from Akabane Station, then 3 min on foot) and PUMP2 Kawasaki (10 min from Nakanoshima Station) offer both bouldering and rope climbing. Both are closed on Mondays and do not rent lead ropes.',
        ],
      },
      {
        id: 'skin-budget-logistics',
        heading: 'Skin Care, Budget and Logistics',
        body: 'Fresh sets on textured holds can wear through fingertips quickly, so pack nail clippers, tape and skin salve as well as thin socks. For budgeting, adult full-day passes at the gyms in this plan range from ¥1,890 (NOBOROCK Shibuya, men’s weekday rate) to ¥2,530 (B-PUMP Ogikubo), and registration fees from ¥1,100 (ROCKY) to ¥2,200 (each B-PUMP store), tax-included as of 2026-12-18. Rental shoes cost ¥220 at B-PUMP Ogikubo and Yokohama, ¥300 at NOBOROCK and ¥330 at B-PUMP TOKYO Akihabara and Fish and Bird.',
      },
    ],
    faqs: [
      {
        q: 'Can I climb at two Tokyo gyms on the same day?',
        a: 'You can. Budget for a separate registration fee at each gym you visit for the first time; the PUMP group’s price page says this applies to each PUMP/B-PUMP store as well. Check both gyms’ hold-change dates before you go.',
      },
      {
        q: 'Which Tokyo neighborhood is a good base for a climbing trip?',
        a: 'Shinjuku works well because several gyms are within walking distance: Urban Base Camp Shinjuku is 3 minutes from Seibu-Shinjuku Station and NOBOROCK Shinjuku is 4 minutes from Seibu-Shinjuku, and both are open until 23:00 on weekdays. The Mitake route also starts from Shinjuku on the Chuo Line.',
      },
      {
        q: 'Should I bring my own climbing shoes or rent in Tokyo?',
        a: 'For several sessions in a row, your own shoes are worth bringing because you know how they fit. Renting costs ¥220–¥330 at the gyms in this plan (tax-included, 2026-12-18), and B-PUMP TOKYO Akihabara rents shoes for free on your first visit.',
      },
    ],
    featuredGymIds: ['bpump-ogikubo', 'bpump-akiba', 'noborock-shibuya', 'fish-and-bird-toyocho', 'bpump-yokohama'],
  },
  {
    slug: 'tokyo-top-10-bouldering-gyms-comparison',
    title: '10 Tokyo Bouldering Gyms Compared (2026): Prices, Registration, Rentals & Opening Hours',
    shortTitle: '10 Tokyo Gyms Compared (Prices & Hours)',
    description:
      'Side-by-side facts for 10 bouldering gyms in and around Tokyo: B-PUMP Ogikubo, Akihabara and Yokohama, NOBOROCK Shibuya and Ikebukuro, ROCKY Shinjuku Akebonobashi and Shinagawa, Urban Base Camp Shinjuku, Fish and Bird and Rhino and Bird, from official sites (checked 2026-12-18).',
    badge: 'Gym Comparison',
    readingMinutes: 6,
    updatedAt: '2026-12-18',
    keywords: [
      'tokyo bouldering gym comparison prices',
      'tokyo climbing gym opening hours',
      'top 10 tokyo climbing gyms',
      'tokyo bouldering registration fee',
    ],
    keyTakeaways: [
      'All 10 gyms in this comparison close at 23:00 on weekdays. On weekends and holidays, NOBOROCK Shibuya and Urban Base Camp Shinjuku close at 22:00 and the others at 21:00.',
      'Adult full-day prices range from ¥1,890 (NOBOROCK, men’s weekday rate) to ¥2,530 (B-PUMP Ogikubo); registration is ¥1,100 at ROCKY and Base Camp and ¥2,200 at B-PUMP (tax-included, 2026-12-18).',
      'Weekday opening times differ: 10:00 at NOBOROCK, ROCKY and Base Camp, 12:00 at B-PUMP TOKYO Akihabara, 13:00 at B-PUMP Ogikubo and Yokohama, and 14:00 at Fish and Bird and Rhino and Bird.',
    ],
    sections: [
      {
        id: 'bpump-group',
        heading: 'B-PUMP Ogikubo, Akihabara and Yokohama',
        body: 'The three B-PUMP gyms share a price structure, but PUMP’s price page says the first-visit registration fee (¥2,200) is charged at each store you use for the first time. Under-18s visiting for the first time need a consent form signed by a guardian.',
        bullets: [
          'B-PUMP Ogikubo (1 min from Ogikubo Station): opened in 2003 as a bouldering gym. 13:00–23:00 on weekdays, 10:00–21:00 on weekends and holidays. Adult full day ¥2,530; shoes ¥220, chalk ¥110.',
          'B-PUMP TOKYO Akihabara (5 min from Akihabara and Ochanomizu): described on the official site as a 600-tsubo “mega bouldering gym”, with a shop. 12:00–23:00 on weekdays. Adult full day ¥2,420; shoes ¥330; no rental chalk.',
          'B-PUMP Yokohama (5 min from Tobe and Takashimacho, 10 min from Yokohama Station): a large roof area on 2F. 13:00–23:00 on weekdays, 11:00–21:00 on Saturdays and holidays, 10:00–21:00 on Sundays. Adult full day ¥2,420; shoes ¥220, chalk ¥110.',
        ],
      },
      {
        id: 'central-chains',
        heading: 'NOBOROCK, ROCKY and Urban Base Camp',
        body: 'These gyms open at 10:00 every day and close at 23:00 on weekdays. Prices are tax-included as of 2026-12-18.',
        bullets: [
          'NOBOROCK Shibuya (5 min from Shibuya Station) and NOBOROCK Ikebukuro (3 min from Exit C2 of Ikebukuro Station): full day ¥1,890 (men) / ¥1,490 (women) on weekdays and ¥2,190 / ¥1,690 on weekends and holidays; shoes ¥300, chalk ¥100. Shibuya has a separate beginner wall and an 80°–150° wall; Ikebukuro’s walls are 80°–125°.',
          'ROCKY Shinjuku Akebonobashi (5 min from Akebonobashi Exit A2) and ROCKY Shinagawa (5 min by loop bus from Shinagawa Station, 12 min on foot from Tennozu Isle): registration ¥1,100; adult day ¥2,100 on weekdays and ¥2,310 on weekends and holidays; shoes ¥300, chalk ¥200. Shinagawa has 6 free parking spaces; both admit children from primary-school age.',
          'Urban Base Camp Shinjuku (3 min from Seibu-Shinjuku, 5 min from JR Shinjuku): registration ¥1,100; men’s full day ¥2,090 on weekdays and ¥2,420 on weekends and holidays; women and students ¥1,650 / ¥1,870; shoes ¥330, chalk ¥110. Owned by climber Yuji Hirayama.',
        ],
      },
      {
        id: 'fish-and-rhino',
        heading: 'Fish and Bird and Rhino and Bird, Plus Chalk Rules',
        body: 'Fish and Bird (Toyocho) and Rhino and Bird (Nishi-Nippori) belong to the same group and both open 14:00–23:00 on weekdays and 10:00–21:00 on weekends and holidays.',
        bullets: [
          'Fish and Bird (10 min from Toyocho Station): the official site describes the 2F advanced wall as a steep angle that is rare in Tokyo; there is a beginner wall on 1F. There is a first-time pack; adult full day ¥2,420; shoes ¥330, chalk ¥110.',
          'Rhino and Bird (4 min from Nishi-Nippori and Nippori): beside the Yamanote Line tracks. First visit is a lesson plus a full day; regular full day ¥1,980. Pass members can also climb from 07:00 on weekdays (“Asa RaB”).',
          'Chalk rules vary: B-PUMP TOKYO Akihabara has no rental chalk and asks that powder chalk be used in a chalk bag. Check the signs at reception before opening loose chalk.',
        ],
        tip: 'Use Tokyo Climb’s /en dashboard before you set off to check whether a gym is open now or closed for an announced hold change.',
      },
    ],
    faqs: [
      {
        q: 'Which gym should I visit if I only have time for one?',
        a: 'Choose by schedule and location. For a weekday morning, NOBOROCK, ROCKY and Base Camp open at 10:00. For a first session with scheduled beginner guidance, B-PUMP TOKYO Akihabara runs it on Wednesday evenings and weekend and holiday daytimes. For the lowest published full-day price here, NOBOROCK charges ¥1,890 for men and ¥1,490 for women on weekdays.',
      },
      {
        q: 'Are these gyms open late at night?',
        a: 'All 10 close at 23:00 on weekdays. On weekends and holidays, NOBOROCK Shibuya and Urban Base Camp Shinjuku close at 22:00 and the other eight at 21:00.',
      },
      {
        q: 'Can I share a registration fee across a chain’s gyms?',
        a: 'Do not count on it. PUMP’s price page says the first-visit registration fee is charged at each store you use for the first time. We have not confirmed the rules for NOBOROCK, ROCKY or Base Camp, so ask at reception.',
      },
    ],
    featuredGymIds: [
      'bpump-ogikubo',
      'bpump-akiba',
      'bpump-yokohama',
      'noborock-shibuya',
      'noborock-ikebukuro',
      'rocky-shinjuku',
      'rocky-shinagawa',
      'basecamp-shinjuku',
      'fish-and-bird-toyocho',
      'rhino-and-bird-nishinippori',
    ],
  },
];
