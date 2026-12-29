import type { AreaId, DayKey, Gym } from './schema';
import type { LiveGymStatus } from './schedule';

export interface EnGymProfile {
  enName: string;
  enStation: string;
  enPrefecture: 'Tokyo' | 'Kanagawa' | 'Saitama' | 'Chiba';
  enHighlight: string;
  touristPick?: boolean;
}

export const EN_AREA_LABELS: Record<AreaId, string> = {
  'shinjuku-shibuya': 'Shinjuku & Shibuya',
  'ikebukuro-north': 'Ikebukuro & North Tokyo',
  'akiba-east': 'Akihabara & East Tokyo',
  'minato-shinagawa': 'Minato & Shinagawa',
  'chuo-west': 'Chuo Line & West Tokyo',
  tama: 'Tama / Tachikawa / Hachioji',
  'kanagawa-saitama': 'Yokohama / Saitama / Chiba',
};

export const EN_DAY_LABELS: Record<DayKey, string> = {
  mon: 'Mon',
  tue: 'Tue',
  wed: 'Wed',
  thu: 'Thu',
  fri: 'Fri',
  sat: 'Sat',
  sun: 'Sun',
  holiday: 'Public Holidays',
};

export const EN_PREFECTURE_MAP: Record<Gym['prefecture'], EnGymProfile['enPrefecture']> = {
  東京都: 'Tokyo',
  神奈川県: 'Kanagawa',
  埼玉県: 'Saitama',
  千葉県: 'Chiba',
};

export const EN_GYM_PROFILES: Record<string, EnGymProfile> = {
  'bpump-ogikubo': {
    enName: 'B-PUMP Ogikubo',
    enStation: "1 min walk from Ogikubo Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Gym founded in 2003 specifically for bouldering, with PJCC (Pump Junior Climbing Club) classes for juniors.",
    touristPick: true,
  },
  'bpump-akiba': {
    enName: 'B-PUMP TOKYO Akihabara',
    enStation: "5 min walk from Akihabara Sta. / Ochanomizu Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "The official site bills it as Japan's largest-scale bouldering gym at 600 tsubo. Beginner bouldering guidance is held on Wednesday evenings and weekend and holiday afternoons.",
    touristPick: true,
  },
  'pump2-kawasaki': {
    enName: 'PUMP2 Kawasaki',
    enStation: "10 min walk from Nakanoshima Sta.",
    enPrefecture: 'Kanagawa',
    enHighlight: "Offers both bouldering and rope climbing, and the official site describes the route area as world-level. Paid contract parking is next to the gym and nearby, and a lead-focused school is held.",
  },
  'rocky-shinjuku': {
    enName: 'ROCKY Shinjuku Akebonobashi',
    enStation: "5 min walk from Akebonobashi Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering gym with plenty of problems for beginners and kids. There is no dedicated parking lot, so drivers use nearby paid parking.",
    touristPick: true,
  },
  'rocky-shinagawa': {
    enName: 'ROCKY Shinagawa',
    enStation: "12 min walk from Tennozu Isle Sta. / bus from Shinagawa Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Has a free dedicated parking lot for 6 cars in front of the shop. A loop bus from Shinagawa Station takes 5 minutes, and school enrollment is accepted at this Shinagawa branch.",
  },
  'rocky-ryogoku': {
    enName: 'ROCKY Ryogoku',
    enStation: "9 min walk from Kuramae Sta. / 10 min from Ryogoku Sta. (Toei Oedo Line) / 15 min from JR Ryogoku Sta. East Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering gym served by Toei Oedo Line Kuramae Station and the east exit of JR Ryogoku Station. There is no dedicated parking lot, so drivers use nearby paid parking.",
  },
  'noborock-shibuya': {
    enName: 'NOBOROCK Shibuya',
    enStation: "5 min walk from Shibuya Sta. South Ticket Gate",
    enPrefecture: 'Tokyo',
    enHighlight: "Large bouldering gym of about 170 tsubo with separate beginner and intermediate-to-advanced walls. The intermediate-to-advanced wall ranges from 80° to 150° and has 130 or more problems.",
    touristPick: true,
  },
  'noborock-shinjuku': {
    enName: 'NOBOROCK Shinjuku',
    enStation: "4 min walk from Seibu-Shinjuku Sta. / 6 min from JR Shinjuku Sta. West Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "NOBOROCK branch on the 1st floor of the Shinjuku Asahi Building in Nishi-Shinjuku. Free lessons for first-timers need no reservation, and there is no regular closing day.",
    touristPick: true,
  },
  'noborock-ikebukuro': {
    enName: 'NOBOROCK Ikebukuro',
    enStation: "3 min walk from Ikebukuro Sta. West Exit C2",
    enPrefecture: 'Tokyo',
    enHighlight: "NOBOROCK branch in the basement of the MK Building. Its walls range from 80° to 125°, and there are walls and courses for beginners.",
    touristPick: true,
  },
  'noborock-takadanobaba': {
    enName: 'NOBOROCK Takadanobaba',
    enStation: "4 min walk from Takadanobaba Sta. Waseda Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering gym of over 100 tsubo with a separate beginner area; the main area is 4.3 m high. Holds change in the first week of every month, and there are a foot-washing area and a shop.",
  },
  'noborock-machida': {
    enName: 'NOBOROCK Machida',
    enStation: "1 min walk from Odakyu Machida Sta. / 5 min from JR Machida Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "NOBOROCK branch on the 3rd floor of the Machida Amics Building, reached from the Odakyu Line east exit or the JR Yokohama Line north exit. Free lessons for first-timers need no reservation.",
  },
  'noborock-mizonokuchi': {
    enName: 'NOBOROCK Mizonokuchi',
    enStation: "3 min walk from Mizonokuchi Sta. / Musashi-Mizonokuchi Sta.",
    enPrefecture: 'Kanagawa',
    enHighlight: "Walls at least 4 m high at various angles, with a shower and jacuzzi. It is inside Central Sports Mizonokuchi, and beginners can take a free lesson.",
  },
  'dbouldering-tachikawa': {
    enName: 'D.Bouldering +Lead Tachikawa',
    enStation: "4 min walk from Tachikawa Sta. / 2 min from Tachikawa-Minami Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "About 290 tsubo with bouldering, lead, training and kids areas. The bouldering walls are 5 m high, the lead area reaches 130°, and there is a Kilter Board, which is rare in Japan.",
  },
  'dbouldering-hachioji': {
    enName: 'D.Bouldering Hachioji OPA',
    enStation: "Directly connected to Hachioji Sta. South Exit (Hachioji OPA 6F)",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering walls 3.8 m high across 99 tsubo, with slopes up to 145° and more than 100 problems. There is a 130° MoonBoard, and a training area with campus rungs and fingerboards.",
  },
  'dbouldering-tamachi': {
    enName: 'D.Bouldering Tamachi',
    enStation: "Directly connected to Mita Sta. / 2 min walk from Tamachi Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering walls 3.8 m high across 99 tsubo, with slopes up to 145° and more than 100 problems. It also has a 140° Kilter Board, one of only a few in Japan.",
  },
  'dbouldering-yokohama': {
    enName: 'D.Bouldering Yokohama',
    enStation: "5 min walk from Yokohama Sta.",
    enPrefecture: 'Kanagawa',
    enHighlight: "150 tsubo with slab, vertical, gentle-slope and roof walls, plus the first Kilter Board in the Yokohama area. There is also a coworking space and a training and stretching room.",
  },
  'westrock-chofu': {
    enName: 'WEST ROCK Chofu',
    enStation: "5 min walk from Nishi-Chofu Sta. North Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "Has a bouldering wall for beginners and runs a kids school. Rental shoes start from about 17 cm, and the gym is open every day of the year.",
  },
  'westrock-fuchu': {
    enName: 'WEST ROCK Fuchu',
    enStation: "5 min walk from Nakagawara Sta. / 10 min from Bubaigawara Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering on floors 1 and 2 and a slackline area on floor 3; the official site describes it as one of the largest in the Tama area. There is a MoonBoard, and a Monthly Wall where problems change every month.",
  },
  'basecamp-shinjuku': {
    enName: 'Urban Base Camp Shinjuku',
    enStation: "3 min walk from Seibu-Shinjuku Sta. / 5 min from JR Shinjuku Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Basement gym owned by Yuji Hirayama, who has a World Cup overall title. It has a stretching space, a reception and shop, rental shoes and vending machines.",
    touristPick: true,
  },
  'basecamp-higashimurayama': {
    enName: 'Boulder Park Base Camp Higashimurayama',
    enStation: "4 min walk from Higashimurayama Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "The official site calls it a bouldering-only facility. Its walls include Hidden oasis, Kusa wall, Sea of dreams and Slab 92, and the station is served by three Seibu lines.",
  },
  'basecamp-edogawabashi': {
    enName: 'Base Camp Tokyo Edogawabashi',
    enStation: "6 min walk from Edogawabashi Sta. Exit 4",
    enPrefecture: 'Tokyo',
    enHighlight: "Offers bouldering, lead climbing and top-rope. The route climbing area is in the basement, the boulders are split between floors 1 and 2, and a route climbing school is held.",
  },
  'basecamp-shinbashi': {
    enName: 'Urban Base Camp Shinbashi',
    enStation: "5 min walk from Uchisaiwaicho Sta. / Onarimon Sta. / 8 min from Shinbashi Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering-only facility with rental shoes, a hand-washing area, and a reception and shop. The official site announces that it will close on July 25, 2027.",
    touristPick: true,
  },
  'basecamp-kinshicho': {
    enName: 'Base Camp Tokyo Kinshicho',
    enStation: "5 min walk from Sumiyoshi Sta. / 6-7 min from Kinshicho Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Offers bouldering plus lead and top-rope climbing, and the official site calls it the largest-scale facility in Tokyo. There is a lead area, a \"mabushi\" boulder wall, and a climbing gear shop.",
  },
  'quail-nerima': {
    enName: 'Quail Climbing Gym Nerima',
    enStation: "6 min walk from Heiwadai Sta. (Tokyo Metro Yurakucho / Fukutoshin Lines)",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering gym in Hayamiya, Nerima. A kids school for elementary students runs every Tuesday and Thursday, and gym chalk is free. Shoes can be rented.",
  },
  'girigiri-nishitokyo': {
    enName: 'Climbing Gym GIRI.GIRI Nishitokyo',
    enStation: "15 min walk from Tanashi Sta. (Seibu Shinjuku Line)",
    enPrefecture: 'Tokyo',
    enHighlight: "Has both bouldering walls and lead walls, with 4 auto-belay machines on the rope wall. Walls include a \"six-step wall\", and staff hold lessons regularly.",
  },
  'nextgen-niiza': {
    enName: 'Next Gen Bouldering (Niiza)',
    enStation: "5 min by bus from Niiza Sta. (JR Musashino Line), then 5 min walk",
    enPrefecture: 'Saitama',
    enHighlight: "Produced by Miho Nonaka. It has an island wall you can circle 360 degrees, a competition wall set like a real contest, and a training and stretching area.",
  },
  'fish-and-bird-toyocho': {
    enName: 'Fish & Bird Toyocho',
    enStation: "10 min walk from Toyocho Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "The 2nd floor has an advanced wall whose steep angle the official site calls rare in Tokyo. The 1st floor has a wall for beginners, and the courtyard has a kids wall.",
    touristPick: true,
  },
  'rhino-and-bird-nishinippori': {
    enName: 'Rhino & Bird Nishinippori',
    enStation: "4 min walk from Nishi-Nippori Sta. / 4 min from Nippori Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Gym beside the Yamanote Line tracks between Nishi-Nippori and Nippori stations. Weekday mornings from 7:00 to 14:00 are reserved for pass holders as \"Asa RaB\" (morning RaB).",
    touristPick: true,
  },
  'underground-jujo': {
    enName: 'UNDERGROUND Climbing Gym Jujo',
    enStation: "3 min walk from Higashi-Jujo Sta. / 10 min from Jujo Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering gym with 7 walls at different angles, from slab to roof. It has a giant campus board area and a stretching and training space, and hosts large bouldering competitions several times a year.",
  },
  'beta-akebonobashi': {
    enName: 'Beta Climbing Gym Akebonobashi',
    enStation: "20 sec walk from Akebonobashi Sta. Exit A1",
    enPrefecture: 'Tokyo',
    enHighlight: "Open 24 hours, every day of the year, though first-time visitors must come during staffed hours. Floor 1 has 95°, 100°, 90° and 80° walls, floor 2 has 110°, 120°, 160° and 140°, and floor 3 has a lead wall and a mantle wall.",
  },
  'rocklands-kasai': {
    enName: 'ROCKLANDS Kasai',
    enStation: "5 min walk from Kasai Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Has both a rope route climbing area and a bouldering area, with auto-belay equipment. The official site calls it one of the largest in Tokyo's 23 wards, and there is a kids area.",
  },
  'bpump-yokohama': {
    enName: 'B-PUMP Yokohama',
    enStation: "5 min walk from Tobe Sta. / Takashimacho Sta. / 10 min from Yokohama Sta.",
    enPrefecture: 'Kanagawa',
    enHighlight: "Bouldering gym whose official site says it pursues getting better at climbing. The CENTER area on the 2nd floor is a large roof area.",
    touristPick: true,
  },
  'pump1-kawaguchi': {
    enName: 'PUMP1 Kawaguchi',
    enStation: "10 min by bus from Akabane Sta., then 3 min walk",
    enPrefecture: 'Saitama',
    enHighlight: "Established in 1993, described as the gym where PUMP opened the door to its history. It offers bouldering and rope climbing, and holds an intermediate dojo every Wednesday.",
  },
  'basecamp-iruma': {
    enName: 'Climb Park Base Camp Iruma',
    enStation: "13 min walk from Musashi-Fujisawa Sta.",
    enPrefecture: 'Saitama',
    enHighlight: "Bouldering walls are 4.2 m high and route climbing walls are 9.2 m. The changing rooms have showers, and a campus board is available for training.",
  },
  'noborock-asakusa': {
    enName: 'NOBOROCK Asakusa',
    enStation: "4 min walk from Asakusa Sta. / 5 min from Honjo-Azumabashi Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "NOBOROCK branch at Patria Azumabashi, Room 102, in Azumabashi 1-chome, Sumida Ward. Free lessons for first-timers are available without a reservation.",
    touristPick: true,
  },
  'noborock-omiya': {
    enName: 'NOBOROCK Omiya',
    enStation: "3 min walk from Omiya Sta. East Exit",
    enPrefecture: 'Saitama',
    enHighlight: "On basement floor 1 of the Visionary III building near the east exit, with walls from 80° to 130°, a waiting space and a stretching area. Staff with long climbing experience are always on the floor to answer questions.",
  },
  'rocky-funabashi': {
    enName: 'ROCKY Funabashi',
    enStation: "10 min walk from Funabashi Sta. / Kaijin Sta.",
    enPrefecture: 'Chiba',
    enHighlight: "ROCKY branch in Funabashi that runs a kids school. It can be reached on foot from Funabashi Station or from Kaijin Station on the Keisei Main Line.",
  },
  'rocky-inzai': {
    enName: 'ROCKY Inzai (BIGHOP)',
    enStation: "3 min walk from Inzai-Makinohara Sta.",
    enPrefecture: 'Chiba',
    enHighlight: "On the 2nd floor of the BIGHOP mall building, and at 320 tsubo the largest of the six ROCKY gyms. Drivers can use the dedicated BIG HOP parking lot.",
  },
  'dbouldering-tsunashima': {
    enName: 'D.Bouldering Tsunashima',
    enStation: "2 min walk from Tsunashima Sta.",
    enPrefecture: 'Kanagawa',
    enHighlight: "The main area has 18 walls, including a MoonBoard, flowing-line walls and roof walls, with about 200 problems. There are showers in the locker room and 4 kids walls.",
  },
  'dbouldering-tsudanuma': {
    enName: 'D.Bouldering Tsudanuma',
    enStation: "5 min walk from Tsudanuma Sta. / 6 min from Shin-Tsudanuma Sta.",
    enPrefecture: 'Chiba',
    enHighlight: "About 87 tsubo, with walls from gentle to steep angles, 100 or more problems and training boards. The shop sells shoes and chalk, and shoes can be ordered or tried on.",
  },
  'project-yokohama': {
    enName: 'PROJECT Climbing Gym Yokohama',
    enStation: "7 min walk from Kamoi Sta.",
    enPrefecture: 'Kanagawa',
    enHighlight: "Bouldering-only gym opened in December 2009, with 160 tsubo of wall area from vertical to roof. The 2nd floor has an L-shaped kids wall and a project board, and there is free parking for 17 cars.",
  },
  'mitaka-gym': {
    enName: 'Mitaka Gym',
    enStation: "1 min walk from Mitaka Sta. North Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering gym with staff close at hand and a homey atmosphere, according to the official site. Some hours are unstaffed and require advance registration, and first-timers get a free lesson.",
  },
  'jam-session-mitaka': {
    enName: 'JAM SESSION Mitaka',
    enStation: "3 min walk from Mitaka Sta. South Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "Bouldering gym with many crack routes, from wide hands to finger size, and four-layer mats that are rare in bouldering gyms. Indoor crack lessons and outdoor rock lessons are offered.",
  },
  'boulcom-tokyo': {
    enName: 'BOULCOM Tokyo (Kanda / Otemachi)',
    enStation: "5 min walk from Otemachi Sta. / Kanda Sta. / Ogawamachi Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Located on the 2nd basement floor of the Toshimaya Building, with a ceiling height of 5.5 meters. It has the group's first wall that can be topped out.",
    touristPick: true,
  },
  'boulcom-kawasaki': {
    enName: 'BOULCOM Kawasaki',
    enStation: "5 min walk from Kawasaki Sta. (near LAZONA Kawasaki)",
    enPrefecture: 'Kanagawa',
    enHighlight: "Walls vary up to 140°, from gentle slopes to steep overhangs, and the official site says it is among the largest in the Kawasaki area. It is open every day of the year.",
  },
  'dogwood-takatsu': {
    enName: 'Dogwood Climbing Gym Takatsu',
    enStation: "13 min walk from Takatsu Sta. / 15 min from Futako-Shinchi Sta.",
    enPrefecture: 'Kanagawa',
    enHighlight: "Climbing gym inside Kuji Golf Garden in Kawasaki, which has a parking lot. Rental shoes come in sizes from 15 to 32 cm, and beginner lessons are offered.",
  },
  'moripark-sports-wall': {
    enName: 'MORIPARK Sports Wall & Studio (Akishima)',
    enStation: "5 min walk from Akishima Sta. North Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "Climbing gym near Akishima Station in Akishima, Tokyo.",
  },
  'everfree-higashinakano': {
    enName: 'Everfree Climbing Gym Yotsuya',
    enStation: "4 min walk from Yotsuya Sta. Akasaka Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "Walls come at different angles: the A wall is 90°, the B wall 83° and the F wall 120°, and the E wall is a bulge. A supermarket, convenience store and drugstore are right next door.",
  },
  'camelopardalis-nishitachikawa': {
    enName: 'Camelopardalis Climbing Gym Nishi-Tachikawa',
    enStation: "5 min walk from Nishi-Tachikawa Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Six walls, from slab and vertical to 120°, 105°, 110° and 140°, each 3.8 m high. Staff are always in the climbing area to answer questions about how to climb.",
  },
  'boulders-adachi': {
    enName: 'D.Bouldering Plus Adachi-Hokima (formerly BOULDERS)',
    enStation: "15 min walk from Rokucho Sta.",
    enPrefecture: 'Tokyo',
    enHighlight: "Has a kids-only area usable from age 3 and a 4-car parking lot at the gym. Monthly-pass members can use it 24 hours a day, including regular closing days.",
  },
  'dbouldering-honatsugi': {
    enName: 'D.Bouldering Hon-Atsugi',
    enStation: "3 min walk from Hon-Atsugi Sta.",
    enPrefecture: 'Kanagawa',
    enHighlight: "About 212 tsubo, which the official site calls among the largest in Kanagawa, with a 140° Kilter Board, the first in Japan. A slide for preschoolers can be used from age 2.",
  },
  'dbouldering-funabashi': {
    enName: 'D.Bouldering Plus Funabashi',
    enStation: "1 min walk from Shin-Funabashi Sta. (Tobu Urban Park Line)",
    enPrefecture: 'Chiba',
    enHighlight: "On the 2nd floor of AEON Mall Funabashi, covering about 120 tsubo, with walls up to 140° and 100 or more problems. Mall parking is free for up to 4 hours regardless of purchase.",
  },
  'rockcraft-kawagoe': {
    enName: 'Rock Craft Kawagoe',
    enStation: "6 min walk from Kawagoe Sta. / 8 min from Hon-Kawagoe Sta.",
    enPrefecture: 'Saitama',
    enHighlight: "Over 400 m² (130 tsubo) of floor, with mainly overhanging boulder walls and a 7 m lead wall. There is a dedicated parking lot for 10 cars.",
  },
  'stonemagic-sagamihara': {
    enName: 'Climbing Park Stone Magic Sagamihara',
    enStation: "15 min walk from Fuchinobe Sta. South Exit",
    enPrefecture: 'Kanagawa',
    enHighlight: "The official site describes its 250 tsubo and 8 m height as among the largest in the region. It has bouldering, top-rope, lead, alpine, dry tooling and auto-belay, plus a kids area from age 4.",
  },
  'qroche-matsudo': {
    enName: 'Climbing Park Quartier Roche Matsudo',
    enStation: "15 min walk from Shin-Matsudo Sta. / 12 min from Mabashi Sta.",
    enPrefecture: 'Chiba',
    enHighlight: "13 bouldering walls of different angles and shapes, up to 4.4 m high, with mats 40 cm thick, thicker than usual. There are also two permanent slacklines.",
  },
  'runout-nishikokubunji': {
    enName: 'Climbing Gym RUNOUT Nishi-Kokubunji',
    enStation: "3 min walk from Nishi-Kokubunji Sta. North Exit",
    enPrefecture: 'Tokyo',
    enHighlight: "Combined gym for bouldering, rope climbing, crack climbing and dry tooling. The rope area is up to about 10 m with 6 auto-belay devices, and the bouldering rooms are on floors 1 and 2.",
  },
  'maboo-musashimurayama': {
    enName: 'MABOO Climbing Gym Musashimurayama',
    enStation: "10 min by bus or car from Musashi-Sunagawa Sta. / parking available",
    enPrefecture: 'Tokyo',
    enHighlight: "Climbing gym near Musashi-Sunagawa Station in Musashimurayama, Tokyo.",
  },
  'energy-kashiwa': {
    enName: 'Energy Climbing Gym Kashiwa',
    enStation: "4 min walk from Kashiwa Sta. West Exit",
    enPrefecture: 'Chiba',
    enHighlight: "Bouldering gym with two walls that get all-new problems every month and three walls (100°, 110° and 120°) where problems stay up for 4 to 5 months. Closed on the second Friday of the month for setting.",
  },
  'energy-urawa': {
    enName: 'Energy Climbing Gym Urawa',
    enStation: "6 min walk from Naka-Urawa Sta. / 8 min from Musashi-Urawa Sta.",
    enPrefecture: 'Saitama',
    enHighlight: "Has a 10 m wall and is described as the largest all-round climbing facility in Saitama City. There are 10 rope walls (4 auto-belay machines), an alpine multi-pitch wall and 3 bouldering areas.",
  },
  'spider-azabujuban': {
    enName: 'Climbing Gym SPIDER Azabu-Juban',
    enStation: "5 min walk from Azabu-Juban Sta. Exit 1",
    enPrefecture: 'Tokyo',
    enHighlight: "New York-style interior that can also be booked for birthday parties and events. Children can climb from age 5, and roughly three in ten customers are foreign nationals.",
  },
  'dbouldering-nishihachioji': {
    enName: 'D.Bouldering Plus Nishi-Hachioji',
    enStation: "5 min walk from Nishi-Hachioji Sta. (JR Chuo Line)",
    enPrefecture: 'Tokyo',
    enHighlight: "Has a line-set area where the problem concept changes in short cycles, with limited-time themes such as \"Coordination Festival\" and \"Kachi-darake\" (all crimps). Free parking for 5 cars.",
  },
  'zero-saitama': {
    enName: 'Climbing Gym ZERO Saitama',
    enStation: "10 min walk from Shiku Sta. on the New Shuttle (parking available)",
    enPrefecture: 'Saitama',
    enHighlight: "Second location of Climbing Gym ZERO, with plenty of training equipment and a top-rope wall for rope practice. Beginners get a free first lecture on facility use, safety and basic rules.",
  },
  'bum-yokohama': {
    enName: 'Climbing Bum Yokohama',
    enStation: "3 min walk from Center-Kita Sta. (Yokohama Municipal Subway Blue Line)",
    enPrefecture: 'Kanagawa',
    enHighlight: "Walls are spread across the atrium of Northport Mall and a bouldering room. It has 3 auto-belay machines, a lead wall, a dedicated mabushi wall and an electronic MoonBoard, and a kids school.",
  },
  'nose-machida': {
    enName: 'Climbing Gym NOSE Machida',
    enStation: "3 min walk from Suzukakedai Sta. (Tokyu Den-en-toshi Line)",
    enPrefecture: 'Tokyo',
    enHighlight: "On the 2nd floor of CK Suzukakedai in Machida. Top-rope and lead lessons are offered, belay devices and harnesses can be rented, and a climbing school is held.",
  },
  'dbouldering-kasukabe': {
    enName: 'D.Bouldering Plus Lead Kasukabe',
    enStation: "12 min walk from Kita-Kasukabe Sta. (Tobu Skytree Line)",
    enPrefecture: 'Saitama',
    enHighlight: "Walls are 4.2 m high over 293 tsubo, which the official site describes as among the largest in Kasukabe. They include a rare hexagonal-column wall and a competition wall, plus a 140° Kilter Board.",
  },
  'dbouldering-kawasaki': {
    enName: 'D.Bouldering Kawasaki',
    enStation: "Directly connected to JR Kawasaki Sta. via the Azalea underground mall (Exits 30/31) / 1 min walk from Keikyu Kawasaki Sta. Central Exit",
    enPrefecture: 'Kanagawa',
    enHighlight: "On the 7th floor of Kawasaki DICE, covering 160 tsubo, with slab, vertical, gently overhanging and roof walls. There is a kids area from age 4 and an attached shop selling climbing gear.",
  },
  'dbouldering-shinkoiwa': {
    enName: 'D.Bouldering Plus Shin-Koiwa',
    enStation: "12 min walk from Shin-Koiwa Sta. South Exit (JR Sobu Line)",
    enPrefecture: 'Tokyo',
    enHighlight: "Has a kids-only area usable from age 4. Monthly-pass members can climb 24 hours a day year-round, and the problems were fully reset in November 2026. There is no dedicated parking lot.",
  },
  'dbouldering-kaihinmakuhari': {
    enName: 'D.Bouldering Plus Lead Kaihin-Makuhari',
    enStation: "2 min walk from Kaihin-Makuhari Sta. South Exit",
    enPrefecture: 'Chiba',
    enHighlight: "Has a 12.5 m lead wall with auto belays as well as a bouldering area of about 120 tsubo with 100 or more problems. It is on the 3rd floor of Plena Makuhari and open year-round.",
  },
  'dbouldering-soga': {
    enName: 'D.Bouldering Plus Soga',
    enStation: "6 min walk from Soga Sta. West Exit",
    enPrefecture: 'Chiba',
    enHighlight: "Has a Kilter Board and walls from gentle to steep angles and roofs. Monthly-pass members can climb 24 hours a day. It is in the Bayfront Soga shopping complex.",
  },
  'dbouldering-yachiyo': {
    enName: 'D.Bouldering Plus Yachiyo',
    enStation: "9 min walk from Yachiyo-Chuo Sta. (Toyo Rapid Line)",
    enPrefecture: 'Chiba',
    enHighlight: "Has a MoonBoard 2024 and walls from a kids/beginner wall to steep angles and roofs. Closed on Tuesdays and Thursdays; monthly-pass members can climb 24 hours a day. 10 free parking spaces.",
  },
  'beborn-koshigaya': {
    enName: 'Be born Climbing Gym',
    enStation: '3 min walk from Minami-Koshigaya Sta. / 3 min from Shin-Koshigaya Sta.',
    enPrefecture: 'Saitama',
    enHighlight: 'A bouldering gym on two floors with 4 m walls from 85 to 155 degrees and a separate kids area. Cash only.',
  },
  'rockcube-minamikoshigaya': {
    enName: 'ROCK CUBE',
    enStation: '3 min walk from Shin-Koshigaya Sta. / 3 min from Minami-Koshigaya Sta.',
    enPrefecture: 'Saitama',
    enHighlight: 'A bouldering gym on the 4th floor of a building in Koshigaya, with a 30-minute trial course that needs a booking. Closed on Mondays.',
  },
  'maru-kawaguchi': {
    enName: 'Climbing Gym MARU',
    enStation: '10 min walk from Tozuka-Angyo Sta. / 17 min from Higashi-Kawaguchi Sta.',
    enPrefecture: 'Saitama',
    enHighlight: 'A bouldering gym in Kawaguchi with walls from 82 to 130 degrees, a separate kids area and 8 free parking spaces. First-time visitors who need the rules explained must book.',
  },
  'monolithe-kawagoe': {
    enName: 'Monolithe Bouldering Gym Kawagoe',
    enStation: 'Tobu Bus from Kawagoe Sta. or Hon-Kawagoe Sta. to the Jokokuji stop',
    enPrefecture: 'Saitama',
    enHighlight: 'A bouldering gym with a main wall, 120 and 130-degree training walls, a MoonBoard and a mini wall for children from age 2. Closed on Mondays.',
  },
  'krimp-tsurumi': {
    enName: 'Climbing Gym Krimp',
    enStation: '1 min walk from Keikyu Tsurumi Sta. / 3 min from Tsurumi Sta.',
    enPrefecture: 'Kanagawa',
    enHighlight: 'A bouldering-only gym in Tsurumi, Yokohama, with walls about 4 m high. The day fee is the same on weekdays and weekends. No parking.',
  },
  'pocket-musashinakahara': {
    enName: 'Climbing Gym POCKET',
    enStation: '10 min walk from Musashi-Nakahara Sta. / 15 min from Musashi-Kosugi Sta.',
    enPrefecture: 'Kanagawa',
    enHighlight: 'A bouldering gym in Kawasaki with 4.5 m walls, from slab to 120 degrees. Shoe and chalk rental is free on the first visit. Closed on Mondays.',
  },
  'bigrock-hiyoshi': {
    enName: 'BIGROCK Hiyoshi',
    enStation: '17 min walk from Hiyoshi Sta. / 3 min from Nichidai Ground-mae bus stop',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Bouldering plus 14 kinds of top-rope and lead walls, with an auto belay and a crack climbing area. Rope climbing requires rope skills or a booked lesson. Closed on Fridays.',
  },
  'the-factory-tokiwadai': {
    enName: 'the FACTORY Tokiwadai',
    enStation: '10 min walk from Tokiwadai Sta. North Exit (Tobu Tojo Line) / 12 min from Naka-Itabashi Sta. / 15 min from Itabashi-Honcho Sta. Exit A4',
    enPrefecture: 'Tokyo',
    enHighlight: 'A bouldering-only gym in Itabashi with six walls from about 85 to 155 degrees and around 100 problems. Rental shoes and chalk are free. There is no parking lot.',
  },
  'js-ikebukuro': {
    enName: 'J&S Ikebukuro',
    enStation: '10 min walk from Ikebukuro Sta. / 10 min from Mejiro Sta. and Zoshigaya Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'A bouldering-only gym open since 2003 that focuses on one-on-one lessons. It has slab, vertical, 110-degree, 120-degree, three-step overhang and 3D walls. Closed on Mondays.',
  },
  'piglet-togoshi': {
    enName: 'PIGLET Climbing Gym',
    enStation: '3 min walk from Togoshi Sta. / 3 min from Togoshi-ginza Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'A bouldering gym in Shinagawa with walls from 85 to 130 degrees. First-time visitors get a lecture of about 30 minutes, and children can climb from age 5. No car or bicycle parking.',
  },
  'headrock-kikukawa': {
    enName: 'HEADROCK Climbing Gym',
    enStation: '2 min walk from Kikukawa Sta. Exit A1 / 7 min from Morishita Sta. Exit A4 / 14 min from Kiyosumi-Shirakawa Sta. Exit A1',
    enPrefecture: 'Tokyo',
    enHighlight: 'A bouldering gym with a MoonBoard and seven weekly problems renewed every Tuesday. Open until 23:30 Tuesday to Friday; closed on Mondays.',
  },
  'madrock-hachioji': {
    enName: 'Madrock Climbing Gym Hachioji',
    enStation: '16 min walk from Keio-Horinouchi Sta. / 20 min from Minami-Osawa Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'A bouldering gym with a climbing gear shop on the 2nd floor and a themed concept wall that changes by period. Five parking spaces in front of the gym.',
  },
};

export function getEnGymProfile(gym: Gym): EnGymProfile {
  return (
    EN_GYM_PROFILES[gym.id] ?? {
      enName: gym.id.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      enStation: gym.nearestStation,
      enPrefecture: EN_PREFECTURE_MAP[gym.prefecture],
      enHighlight: 'Tokyo area bouldering gym with live JST opening hours and hold-change tracking.',
    }
  );
}

export function getEnStatusMeta(status: LiveGymStatus): {
  label: string;
  badgeClass: string;
  dotClass: string;
} {
  switch (status) {
    case 'open':
      return {
        label: 'Open Now',
        badgeClass: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
        dotClass: 'bg-emerald-500',
      };
    case 'closing_soon':
      return {
        label: 'Closing Soon',
        badgeClass: 'bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
        dotClass: 'bg-amber-500',
      };
    case 'opening_soon':
      return {
        label: 'Opens Later',
        badgeClass: 'bg-sky-50 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300',
        dotClass: 'bg-sky-500',
      };
    case 'hold_change_closed':
      return {
        label: 'Closed (Full Reset)',
        badgeClass: 'bg-rose-50 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
        dotClass: 'bg-rose-500',
      };
    case 'temp_closed':
      return {
        label: 'Temp. Closed',
        badgeClass: 'bg-rose-50 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300',
        dotClass: 'bg-rose-500',
      };
    case 'regular_closed':
      return {
        label: 'Closed Today',
        badgeClass: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
        dotClass: 'bg-slate-400',
      };
    case 'scheduled_open':
      return {
        label: 'Scheduled Open',
        badgeClass: 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300',
        dotClass: 'bg-emerald-500',
      };
    case 'unconfirmed':
      return {
        label: 'Holiday hours unconfirmed',
        badgeClass: 'bg-amber-50 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300',
        dotClass: 'bg-amber-400',
      };
    case 'closed_now':
    default:
      return {
        label: 'Closed Now',
        badgeClass: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
        dotClass: 'bg-slate-400',
      };
  }
}

export const EN_GRADE_CHART_NOTE =
  'There is no official conversion between the Japanese Kyu/Dan grades and the V or Font scales. This table is a rough guide only: each gym sets its own grades, so on your first visit start a grade or two below your usual level.';

export const EN_GRADE_CHART: Array<{ jp: string; vGrade: string; font: string; note: string }> = [
  { jp: '8級 – 7級 (8–7 Kyu)', vGrade: 'VB – V0', font: '3 – 4', note: 'First-timers / Warm-up' },
  { jp: '6級 (6 Kyu)', vGrade: 'V0 – V1', font: '4+ – 5', note: 'Beginner' },
  { jp: '5級 (5 Kyu)', vGrade: 'V1 – V2', font: '5+', note: 'Upper Beginner' },
  { jp: '4級 (4 Kyu)', vGrade: 'V2 – V3', font: '6A – 6A+', note: 'Intermediate' },
  { jp: '3級 (3 Kyu)', vGrade: 'V3 – V4', font: '6B – 6B+', note: 'Solid Intermediate' },
  { jp: '2級 (2 Kyu)', vGrade: 'V4 – V5', font: '6C – 6C+', note: 'Advanced' },
  { jp: '1級 (1 Kyu)', vGrade: 'V5 – V6', font: '7A', note: 'Strong Advanced' },
  { jp: '初段 (Shodan)', vGrade: 'V7', font: '7A+', note: 'Expert (Japanese Dan scale begins)' },
  { jp: '二段+ (Nidan+)', vGrade: 'V8 – V10+', font: '7B – 7C+', note: 'Elite / Pro-level' },
];

export function buildEnGymJsonLd(gym: Gym, siteUrl: string) {
  const profile = getEnGymProfile(gym);
  const base = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: profile.enName,
    alternateName: gym.name,
    description: profile.enHighlight,
    url: `${base}/en/gyms/${gym.id}`,
    sameAs: [gym.links.website, gym.links.instagram, gym.links.x].filter(Boolean),
    address: {
      '@type': 'PostalAddress',
      streetAddress: gym.address,
      addressRegion: profile.enPrefecture,
      addressCountry: 'JP',
    },
    ...(gym.coordinates
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: gym.coordinates.lat,
            longitude: gym.coordinates.lng,
          },
        }
      : {}),
  };
}
