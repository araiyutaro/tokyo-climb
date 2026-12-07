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
    enStation: '1 min walk from Ogikubo Sta. (JR Chuo / Marunouchi Line)',
    enPrefecture: 'Tokyo',
    enHighlight: "Japan's most famous bouldering gym — World Cup–caliber route setting, comp-style volumes, and frequent resets.",
    touristPick: true,
  },
  'bpump-akiba': {
    enName: 'B-PUMP TOKYO Akihabara',
    enStation: '5 min walk from Akihabara / Ochanomizu Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Iconic 4-story bouldering landmark near Akihabara with an outdoor rooftop wall and huge variety of terrain.',
    touristPick: true,
  },
  'pump2-kawasaki': {
    enName: 'PUMP2 Kawasaki',
    enStation: '8 min walk from Nakanoshima Sta. (JR Nambu Line)',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Massive lead climbing and bouldering complex with tall rope walls and serious training boards.',
  },
  'rocky-shinjuku': {
    enName: 'ROCKY Shinjuku Akebonobashi',
    enStation: '5 min walk from Akebonobashi Sta. (Toei Shinjuku Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Spacious basement gym just two stops from Shinjuku with creative modern slabs and overhangs.',
    touristPick: true,
  },
  'rocky-shinagawa': {
    enName: 'ROCKY Shinagawa',
    enStation: '12 min walk from Tennozu Isle Sta. / Bus from Shinagawa Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Huge warehouse-style gym near Shinagawa bay area with soaring ceilings and comp-ready walls.',
  },
  'rocky-ryogoku': {
    enName: 'ROCKY Ryogoku',
    enStation: '9 min walk from Kuramae Sta. / 10 min from Ryogoku Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Bright east-Tokyo gym near sumo district and Asakusa with friendly staff and fun circuits.',
  },
  'noborock-shibuya': {
    enName: 'NOBOROCK Shibuya',
    enStation: '5 min walk from Shibuya Sta. South Exit',
    enPrefecture: 'Tokyo',
    enHighlight: 'Steps from Shibuya Crossing — super clean, beginner-friendly, full shoe & chalk rental available.',
    touristPick: true,
  },
  'noborock-shinjuku': {
    enName: 'NOBOROCK Shinjuku',
    enStation: '4 min walk from Seibu-Shinjuku Sta. / 6 min from JR Shinjuku West',
    enPrefecture: 'Tokyo',
    enHighlight: 'Convenient central Shinjuku gym open late on weekdays with well-balanced grades for travelers.',
    touristPick: true,
  },
  'noborock-ikebukuro': {
    enName: 'NOBOROCK Ikebukuro',
    enStation: '3 min walk from Ikebukuro Sta. West Exit C2',
    enPrefecture: 'Tokyo',
    enHighlight: 'Right outside Ikebukuro station with modern holds, clear color-coded grades, and rental gear.',
    touristPick: true,
  },
  'noborock-takadanobaba': {
    enName: 'NOBOROCK Takadanobaba',
    enStation: '4 min walk from Takadanobaba Sta. (JR Yamanote Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Lively student-district gym on the Yamanote Line with approachable circuits and late weekday hours.',
  },
  'noborock-machida': {
    enName: 'NOBOROCK Machida',
    enStation: '1 min walk from Odakyu Machida Sta. / 5 min from JR Machida',
    enPrefecture: 'Tokyo',
    enHighlight: 'Ultra-close to Machida station with spacious mats and regularly refreshed boulder sets.',
  },
  'noborock-mizonokuchi': {
    enName: 'NOBOROCK Mizonokuchi',
    enStation: '3 min walk from Mizonokuchi Sta. (Den-en-toshi Line)',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Popular commuter gym 15 min from Shibuya on the Den-en-toshi Line (closed Wednesdays).',
  },
  'dbouldering-tachikawa': {
    enName: 'D.Bouldering +Lead Tachikawa',
    enStation: '5 min walk from Tachikawa Sta. North Exit',
    enPrefecture: 'Tokyo',
    enHighlight: 'Large west-Tokyo facility offering both bouldering and indoor lead climbing walls.',
  },
  'dbouldering-hachioji': {
    enName: 'D.Bouldering Hachioji OPA',
    enStation: 'Direct access from Hachioji Sta. South Exit (OPA 5F)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Connected directly to Hachioji station inside OPA mall — ideal on rainy days.',
  },
  'dbouldering-tamachi': {
    enName: 'D.Bouldering Tamachi',
    enStation: '4 min walk from Tamachi Sta. Shibaura Exit',
    enPrefecture: 'Tokyo',
    enHighlight: 'Sleek Minato-ku gym near Tokyo Tower and Shinagawa with crisp setting and rental gear.',
  },
  'dbouldering-yokohama': {
    enName: 'D.Bouldering Yokohama',
    enStation: '5 min walk from Yokohama Sta. West Exit',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Modern climbing gym inside Hamabowl EAS shopping complex near Yokohama station.',
  },
  'westrock-chofu': {
    enName: 'WEST ROCK Chofu',
    enStation: '5 min walk from Nishi-Chofu Sta. (Keio Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Well-loved Keio Line gym featuring wide walls, kids-friendly zones, and strong local community.',
  },
  'westrock-fuchu': {
    enName: 'WEST ROCK Fuchu',
    enStation: '5 min walk from Nakagawara Sta. (Keio Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Sister gym to WEST ROCK Chofu with huge floorspace and tall dynamic walls.',
  },
  'basecamp-shinjuku': {
    enName: 'Base Camp Tokyo (Shinjuku)',
    enStation: '3 min walk from Seibu-Shinjuku Sta. / 5 min from JR Shinjuku',
    enPrefecture: 'Tokyo',
    enHighlight: 'Flagship central gym founded by Japanese climbing legend Yuji Hirayama — steep walls & Kilter/training area.',
    touristPick: true,
  },
  'basecamp-higashimurayama': {
    enName: 'Base Camp Higashimurayama',
    enStation: '4 min walk from Higashimurayama Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Quiet suburban Base Camp branch with quality setting and relaxed weekend sessions.',
  },
  'basecamp-edogawabashi': {
    enName: 'Base Camp Edogawabashi',
    enStation: '6 min walk from Edogawabashi Sta. Exit 4',
    enPrefecture: 'Tokyo',
    enHighlight: 'Bunkyo-ku neighborhood Base Camp gym favored by strong local climbers for technical problems.',
  },
  'basecamp-shinbashi': {
    enName: 'Base Camp Shinbashi',
    enStation: '5 min walk from Uchisaiwaicho / 8 min from Shinbashi Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Central business-district gym minutes from Ginza & Tokyo Station, open until 23:00 on weekdays.',
    touristPick: true,
  },
  'basecamp-kinshicho': {
    enName: 'Base Camp Kinshicho',
    enStation: '5 min walk from Sumiyoshi Sta. / 6 min from Kinshicho Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'East-Tokyo gym near Tokyo Skytree with generous wall angles and full beginner-to-pro spread.',
  },
  'quail-nerima': {
    enName: 'Quail Climbing Gym Nerima',
    enStation: 'Near Hikarigaoka / Nerima-Takanodai Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Friendly northwest Tokyo neighborhood gym with creative independent route setting.',
  },
  'girigiri-nishitokyo': {
    enName: 'Bouldering Gym Girigiri Nishitokyo',
    enStation: 'Near Tanashi / Hana-Koganei Sta. (Seibu Shinjuku Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Classic independent Japanese bouldering gym famous for old-school power and technique.',
  },
  'nextgen-niiza': {
    enName: 'NEXTGEN Climbing Gym Niiza',
    enStation: 'Near Niiza / Shiki Sta.',
    enPrefecture: 'Saitama',
    enHighlight: 'Modern Saitama gym with roomy walls and competition-inspired bouldering circuits.',
  },
  'fish-and-bird-toyocho': {
    enName: 'Fish & Bird Toyocho',
    enStation: '10 min walk from Toyocho Sta. (Tozai Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Cult-favorite independent Tokyo gym praised by hardcore climbers for world-class holds and aesthetics.',
    touristPick: true,
  },
  'rhino-and-bird-nishinippori': {
    enName: 'Rhino & Bird Nishinippori',
    enStation: '4 min walk from Nishi-Nippori / Nippori Sta. (JR Yamanote)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Sister gym to Fish & Bird right on the Yamanote Line — stylish interior and top-tier Japanese setting.',
    touristPick: true,
  },
  'underground-jujo': {
    enName: 'UNDERGROUND Climbing Gym Jujo',
    enStation: '3 min walk from Higashi-Jujo Sta. / 10 min from Jujo Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Dedicated training-focused gym in northern Tokyo loved for MoonBoard and crisp technical boulders.',
  },
  'beta-akebonobashi': {
    enName: 'Beta Climbing Gym Akebonobashi',
    enStation: '20 sec walk from Akebonobashi Sta. Exit A1',
    enPrefecture: 'Tokyo',
    enHighlight: 'Multi-floor independent gym literally 20 seconds from the subway exit, packed with fun problems.',
  },
  'rocklands-kasai': {
    enName: 'ROCKLANDS Kasai',
    enStation: '5 min walk from Kasai Sta. (Tozai Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Full-scale lead climbing and bouldering gym in Edogawa-ku with tall rope walls.',
  },
  'bpump-yokohama': {
    enName: 'B-PUMP Yokohama',
    enStation: '5 min walk from Tobe / Takashimacho Sta. / 10 min from Yokohama',
    enPrefecture: 'Kanagawa',
    enHighlight: 'One of the largest bouldering gyms in Greater Tokyo with massive wall surfaces and endless grades.',
    touristPick: true,
  },
  'pump1-kawaguchi': {
    enName: 'PUMP1 Kawaguchi',
    enStation: '12 min walk from Kawaguchi-Motogo Sta. / Bus from Akabane',
    enPrefecture: 'Saitama',
    enHighlight: 'Historic PUMP flagship gym offering extensive lead climbing walls and classic bouldering caves.',
  },
  'basecamp-iruma': {
    enName: 'Base Camp Iruma',
    enStation: '15 min walk from Musashi-Fujisawa Sta.',
    enPrefecture: 'Saitama',
    enHighlight: 'Yuji Hirayama’s original mega-gym with massive Olympic-style lead walls and boulders.',
  },
  'noborock-asakusa': {
    enName: 'NOBOROCK Asakusa',
    enStation: '4 min walk from Asakusa Sta. / 5 min from Honjo-Azumabashi',
    enPrefecture: 'Tokyo',
    enHighlight: 'Right beside Senso-ji Temple & Tokyo Skytree — perfect sightseeing-day climbing stop.',
    touristPick: true,
  },
  'noborock-omiya': {
    enName: 'NOBOROCK Omiya',
    enStation: '4 min walk from Omiya Sta. East Exit',
    enPrefecture: 'Saitama',
    enHighlight: 'Accessible Saitama hub right next to Omiya Shinkansen station.',
  },
  'rocky-funabashi': {
    enName: 'ROCKY Funabashi',
    enStation: '10 min walk from Funabashi / Kaijin Sta.',
    enPrefecture: 'Chiba',
    enHighlight: 'Vast Chiba climbing hall offering sprawling boulder terrain and airy layouts.',
  },
  'rocky-inzai': {
    enName: 'ROCKY Inzai (BIGHOP)',
    enStation: '3 min walk from Inzai-Makinohara Sta. (Near Narita Airport)',
    enPrefecture: 'Chiba',
    enHighlight: 'Huge mall-based bouldering arena along the Narita Sky Access line.',
  },
  'dbouldering-tsunashima': {
    enName: 'D.Bouldering Tsunashima',
    enStation: '2 min walk from Tsunashima Sta. (Tokyu Toyoko Line)',
    enPrefecture: 'Kanagawa',
    enHighlight: '2 minutes from Tsunashima station along the Shibuya–Yokohama Toyoko Line.',
  },
  'dbouldering-tsudanuma': {
    enName: 'D.Bouldering Tsudanuma',
    enStation: '5 min walk from Tsudanuma Sta. (JR Sobu Line)',
    enPrefecture: 'Chiba',
    enHighlight: 'Clean, accessible Chiba bouldering gym with well-graded circuits for all skill levels.',
  },
  'project-yokohama': {
    enName: 'PROJECT Climbing Gym Yokohama',
    enStation: '7 min walk from Kamoi Sta. (JR Yokohama Line)',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Highly respected climber-run gym in Yokohama known for steep walls and hard boulders.',
  },
  'mitaka-gym': {
    enName: 'Mitaka Gym',
    enStation: '1 min walk from Mitaka Sta. North Exit (JR Chuo Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Cozy independent gym 1 minute from Mitaka station (near Ghibli Museum).',
  },
  'jam-session-mitaka': {
    enName: 'JAM SESSION Mitaka',
    enStation: '3 min walk from Mitaka Sta. South Exit',
    enPrefecture: 'Tokyo',
    enHighlight: 'Acclaimed boutique gym near Ghibli Museum praised for thoughtful, movement-rich setting.',
  },
  'boulcom-tokyo': {
    enName: 'BOULCOM Tokyo (Kanda / Otemachi)',
    enStation: '5 min walk from Kanda / Otemachi / Ogawamachi Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Near Tokyo Station with affordable drop-in passes and morning/late-night convenience.',
    touristPick: true,
  },
  'boulcom-kawasaki': {
    enName: 'BOULCOM Kawasaki',
    enStation: '5 min walk from Kawasaki Sta. (Near Lazona Kawasaki)',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Budget-friendly Kawasaki gym right between Tokyo and Yokohama.',
  },
  'dogwood-takatsu': {
    enName: 'Dogwood Climbing Gym Takatsu',
    enStation: '13 min walk from Takatsu Sta. / 15 min from Futako-Shinchi',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Relaxed local gym along the Tama River with generous spacing and friendly regulars.',
  },
  'moripark-sports-wall': {
    enName: 'Play Outdoor Village (MoriPark Akishima)',
    enStation: '5 min walk from Akishima Sta. North Exit',
    enPrefecture: 'Tokyo',
    enHighlight: 'Famous outdoor competition-size speed & lead climbing tower plus indoor bouldering.',
  },
  'everfree-higashinakano': {
    enName: 'Everfree Climbing Gym Yotsuya',
    enStation: '4 min walk from Yotsuya Sta. (JR Chuo / Sobu / Marunouchi / Namboku Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Welcoming independent bouldering gym in Yotsuya (Shinjuku-ku), open until 11 PM on weekdays.',
  },
  'camelopardalis-nishitachikawa': {
    enName: 'Camelopardalis Climbing Gym Nishi-Tachikawa',
    enStation: '10 min walk from Nishi-Tachikawa Sta. (JR Ome Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Acclaimed western-Tokyo gym near Showa Kinen Park with creative technical boulders and 9 AM weekend openings.',
  },
  'boulders-adachi': {
    enName: 'BOULDERS Climbing Gym Adachi',
    enStation: '8 min bus / 18 min walk from Takenotsuka Sta.',
    enPrefecture: 'Tokyo',
    enHighlight: 'Spacious warehouse-style bouldering gym in northern Tokyo with varied wall angles and free parking.',
  },
  'dbouldering-honatsugi': {
    enName: 'D.Bouldering Hon-Atsugi',
    enStation: '5 min walk from Hon-Atsugi Sta. East Exit (Odakyu Line, Amyu Atsugi 2F)',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Bright Kanagawa bouldering hall inside Amyu Atsugi 2F with beginner and family-friendly circuits.',
  },
  'dbouldering-funabashi': {
    enName: 'D.Bouldering Plus Funabashi',
    enStation: '1 min walk from Shin-Funabashi Sta. (Tobu Urban Park Line, AEON Mall Funabashi 2F)',
    enPrefecture: 'Chiba',
    enHighlight: 'Modern bouldering gym inside AEON Mall Funabashi 2F right next to Shin-Funabashi Station with parking and family-friendly walls.',
  },
  'rockcraft-kawagoe': {
    enName: 'Rock Craft Kawagoe',
    enStation: '6 min walk from Kawagoe Sta. / 8 min from Hon-Kawagoe Sta.',
    enPrefecture: 'Saitama',
    enHighlight: 'Long-standing Saitama landmark combining full-height lead walls and classic bouldering near historic Little Edo.',
  },
  'stonemagic-sagamihara': {
    enName: 'Climbing Park Stone Magic Sagamihara',
    enStation: '12 min walk from Fuchinobe Sta. (JR Yokohama Line)',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Large-scale Kanagawa lead and bouldering facility with towering rope walls and ample training terrain.',
  },
  'qroche-matsudo': {
    enName: 'Climbing Park Quartier Roche Matsudo',
    enStation: '12 min walk from Mabashi Sta. / 14 min from Shin-Matsudo Sta.',
    enPrefecture: 'Chiba',
    enHighlight: 'Late-night Chiba lead and bouldering park open until 11 PM Tue-Sat (closed non-holiday Mondays) with sprawling walls and parking.',
  },
  'runout-nishikokubunji': {
    enName: 'Climbing Gym RUNOUT Nishi-Kokubunji',
    enStation: '3 min walk from Nishi-Kokubunji Sta. (JR Chuo / Musashino Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Station-close Tama independent bouldering gym with friendly local atmosphere and parking.',
  },
  'maboo-musashimurayama': {
    enName: 'MABOO Climbing Gym Musashimurayama',
    enStation: '10 min by bus/car from Musashi-Sunagawa Sta. (parking available)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Iconic home of Tokyo Powder chalk open until midnight with competition-grade full-line sets.',
  },
  'energy-kashiwa': {
    enName: 'Energy Climbing Gym Kashiwa',
    enStation: '4 min walk from Kashiwa Sta. West Exit (JR Joban / Tobu Line)',
    enPrefecture: 'Chiba',
    enHighlight: 'Veteran Chiba bouldering gym steps from Kashiwa Station offering classic technical sets until 11 PM.',
  },
  'energy-urawa': {
    enName: 'Energy Climbing Gym Urawa',
    enStation: '6 min walk from Naka-Urawa Sta. / 8 min from Musashi-Urawa Sta.',
    enPrefecture: 'Saitama',
    enHighlight: 'Saitama lead and bouldering mainstay featuring tall rope walls, boulder floors, and 17 free parking spots.',
  },
  'greenarrow-shinkoiwa': {
    enName: 'Green Arrow Climbing Park Shin-Koiwa',
    enStation: '10 min walk from Shin-Koiwa Sta. (JR Sobu Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Spacious warehouse-style East Tokyo bouldering park open daily with varied wall angles and beginner circuits.',
  },
  'spider-azabujuban': {
    enName: 'Climbing Gym SPIDER Azabu-Juban',
    enStation: '5 min walk from Azabu-Juban Sta. Exit 1 (Namboku / Oedo Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Central Minato-ku boutique bouldering gym near Roppongi with early 6 AM Saturday sessions and technical walls.',
  },
  'js-ebisu': {
    enName: 'J&S Bouldering Gym Ebisu',
    enStation: '3 min walk from Ebisu Sta. East Exit (JR Yamanote / Hibiya Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Convenient central Tokyo bouldering gym steps from Ebisu Station, open late until 11:30 PM on weekdays.',
  },
  'dbouldering-nishihachioji': {
    enName: 'D.Bouldering Plus Nishi-Hachioji',
    enStation: '3 min walk from Nishi-Hachioji Sta. South Exit (JR Chuo Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Western Tokyo D.Bouldering hall right off JR Chuo Line with bright beginner circuits and daily 10 AM-11 PM access.',
  },
  'zero-saitama': {
    enName: 'Climbing Gym ZERO Saitama',
    enStation: '10 min walk from Shiku Sta. (New Shuttle) / Free parking available',
    enPrefecture: 'Saitama',
    enHighlight: 'Large Saitama bouldering mainstay open until 11 PM Tue-Fri (closed non-holiday Mondays) with creative wall angles.',
  },
  'greenarrow-myoden': {
    enName: 'Green Arrow Bouldering Park Ichikawa Myoden',
    enStation: '2 min walk from Myoden Sta. (Tokyo Metro Tozai Line)',
    enPrefecture: 'Chiba',
    enHighlight: 'Station-front Chiba bouldering park directly on the Tozai Line, open year-round with friendly circuits.',
  },
  'apex-yotsuya': {
    enName: 'APEX Climbing Gym Yotsuya-Sanchome',
    enStation: '1 min walk from Yotsuya-Sanchome Sta. (Tokyo Metro Marunouchi Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Two-floor central Shinjuku bouldering gym 1 minute from the subway, open until 10 PM even on weekends.',
  },
  'bum-yokohama': {
    enName: 'Climbing Bum Yokohama',
    enStation: '3 min walk from Center-Kita Sta. Exit 2 (Northport Mall B1F)',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Bright Yokohama Kohoku New Town bouldering gym inside Northport Mall with 11 PM weekday hours and parking.',
  },
  'nose-machida': {
    enName: 'Climbing Gym NOSE Machida',
    enStation: '3 min walk from Suzukakedai Sta. (Tokyu Den-en-toshi Line)',
    enPrefecture: 'Tokyo',
    enHighlight: 'Western Tokyo lead and bouldering gym steps from Suzukakedai Station, open until 11 PM Tue-Fri (closed non-holiday Mondays).',
  },
  'dbouldering-kasukabe': {
    enName: 'D.Bouldering Plus Lead Kasukabe',
    enStation: '12 min walk from Kita-Kasukabe Sta. (Tobu Skytree Line / 35 free parking spots)',
    enPrefecture: 'Saitama',
    enHighlight: 'Large Saitama lead and bouldering hall with 35 free parking spaces and 24-hour member boulder access.',
  },
  'dbouldering-kawasaki': {
    enName: 'D.Bouldering Kawasaki',
    enStation: '1 min walk from JR Kawasaki / Keikyu Kawasaki Sta. (Kawasaki DICE 7F)',
    enPrefecture: 'Kanagawa',
    enHighlight: 'Station-connected Kawasaki DICE 7F bouldering hall open 10 AM-11 PM on weekdays with beginner-friendly sets.',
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
    case 'closed_now':
    default:
      return {
        label: 'Closed Now',
        badgeClass: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
        dotClass: 'bg-slate-400',
      };
  }
}

export const EN_GRADE_CHART: Array<{ jp: string; vGrade: string; font: string; note: string }> = [
  { jp: '8級 – 7級 (8–7 Kyu)', vGrade: 'VB – V0', font: '3 – 4', note: 'First-timers / Warm-up' },
  { jp: '6級 (6 Kyu)', vGrade: 'V0 – V1', font: '4+ – 5', note: 'Beginner' },
  { jp: '5級 (5 Kyu)', vGrade: 'V1 – V2', font: '5+', note: 'Upper Beginner' },
  { jp: '4級 (4 Kyu)', vGrade: 'V2 – V3', font: '6A – 6A+', note: 'Intermediate (Tokyo gyms feel stiff!)' },
  { jp: '3級 (3 Kyu)', vGrade: 'V3 – V4', font: '6B – 6B+', note: 'Solid Intermediate' },
  { jp: '2級 (2 Kyu)', vGrade: 'V4 – V5', font: '6C – 6C+', note: 'Advanced' },
  { jp: '1級 (1 Kyu)', vGrade: 'V5 – V6', font: '7A', note: 'Strong Advanced' },
  { jp: '初段 (Shodan)', vGrade: 'V7', font: '7A+', note: 'Expert (Japanese Dan scale begins)' },
  { jp: '二段+ (Nidan+)', vGrade: 'V8 – V10+', font: '7B – 7C+', note: 'Elite / Pro-level' },
];

export const EN_VISITOR_GUIDE: Array<{ title: string; body: string }> = [
  {
    title: 'Registration & Drop-In Fees',
    body: 'Most Tokyo gyms charge a one-time registration fee (¥1,000–¥2,200) plus a day pass (¥2,000–¥2,700). Bring a photo ID or passport, and note that smaller independent gyms may prefer cash or IC cards (Suica/PASMO).',
  },
  {
    title: 'Shoe & Chalk Rental',
    body: 'Climbing shoes (¥300–¥500) and chalk (¥100–¥300) are available at almost every gym. Bring your own thin socks if renting shoes! Liquid chalk is universally allowed; some indoor gyms restrict loose powder chalk.',
  },
  {
    title: 'Japanese Gym Etiquette',
    body: 'Remove street shoes at the entrance. Always wear indoor slippers or shoes when using the restroom (never walk into restrooms in climbing shoes or barefoot). Keep bags off the mats, brush tick marks, and watch out for climbers above you.',
  },
  {
    title: 'Watch Out for Reset Closures ("Hold Changes")',
    body: 'Japanese gyms frequently close for 1–2 days for full wall resets (ホールド替え). Check our live status and hold-change schedule before heading out so you never arrive at a closed gym!',
  },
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
