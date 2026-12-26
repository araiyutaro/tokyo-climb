import { z } from 'zod';
import type { Gym } from './schema';

export const RailLineFaqSchema = z.object({
  q: z.string().min(1),
  a: z.string().min(1),
});

export const RailLineSchema = z.object({
  slug: z.enum(['yamanote', 'chuo', 'sobu', 'toyoko', 'keio', 'denentoshi']),
  name: z.string().min(1),
  shortName: z.string().min(1),
  badge: z.string().min(1),
  lineColorClass: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  lead: z.string().min(1),
  keyStations: z.array(z.string().min(1)).min(3),
  points: z.array(z.string().min(1)).min(3),
  keywords: z.array(z.string().min(1)).min(3),
  gymIds: z.array(z.string().min(1)).min(4),
  faqs: z.array(RailLineFaqSchema).min(3),
});

export type RailLine = z.infer<typeof RailLineSchema>;
export type RailLineSlug = RailLine['slug'];

export const RAIL_LINES: RailLine[] = [
  {
    slug: 'yamanote',
    name: 'JR山手線 沿線',
    shortName: '山手線',
    badge: 'JR 山手線',
    lineColorClass: 'bg-emerald-600 text-white',
    title: 'JR山手線沿線のボルダリングジム一覧｜渋谷・新宿・池袋・秋葉原・田町',
    description:
      'JR山手線の渋谷・新宿・高田馬場・池袋・西日暮里・秋葉原・神田・新橋・田町・品川周辺のボルダリングジムを一覧で比較。最寄り駅からの距離と営業時間、公式サイトで確認した料金をまとめています。',
    lead:
      '山手線の駅の周辺にあるボルダリングジムをまとめました。渋谷・新宿・高田馬場・池袋にはNOBOROCKやUrban Base Campがあり、東側には秋葉原のB-PUMP TOKYO、西日暮里のRhino and Bird、田町のDボルダリングがあります。',
    keyStations: ['渋谷', '新宿', '高田馬場', '池袋', '西日暮里', '秋葉原', '神田', '新橋', '田町', '品川'],
    points: [
      'NOBOROCK 池袋（池袋駅 西口C2出口から徒歩3分）、Dボルダリング 田町（田町駅 三田口から徒歩2分）など、駅から5分以内のジムが多い',
      'BOULCOM 東京とDボルダリング 田町は平日7:00から営業しており、出勤前にも登れる',
      'ROCKY 品川は天王洲アイル駅から徒歩12分、または品川駅からバス。駅から離れているので、行き方を確認してから出かける',
    ],
    keywords: ['山手線 ボルダリング', '渋谷 新宿 池袋 クライミングジム', '仕事帰り ボルダリング 東京'],
    gymIds: [
      'noborock-shibuya',
      'noborock-shinjuku',
      'basecamp-shinjuku',
      'noborock-takadanobaba',
      'noborock-ikebukuro',
      'js-ikebukuro',
      'rhino-and-bird-nishinippori',
      'bpump-akiba',
      'boulcom-tokyo',
      'basecamp-shinbashi',
      'dbouldering-tamachi',
      'rocky-shinagawa',
    ],
    faqs: [
      {
        q: '山手線沿線で、駅から近いボルダリングジムはどこですか？',
        a: 'Dボルダリング 田町（三田駅直結、田町駅 三田口から徒歩2分）、NOBOROCK 池袋（池袋駅 西口C2出口から徒歩3分）、Urban Base Camp 新宿（西武新宿駅から徒歩3分）などがあります。',
      },
      {
        q: '山手線沿線で、平日の夜22時以降も登れるジムはありますか？',
        a: 'NOBOROCK 渋谷・新宿・池袋、Urban Base Camp 新宿・新橋、B-PUMP TOKYO 秋葉原、Rhino and Bird 西日暮里、BOULCOM 東京、Dボルダリング 田町、ROCKY 品川は、平日23:00まで営業しています。祝日や年末年始は営業時間が変わることがあるので、各ジムのページで確認してください。',
      },
      {
        q: '初心者が1人で行きやすいジムはありますか？',
        a: 'Dボルダリング 田町は、初めての人向けの「お試し1日パック」を公式サイトで案内しています。初めての日の手順（受付での登録か、来店前のオンライン登録か）はジムによって違うので、各ジムのページの「初めて行く前に」と公式サイトで確認してください。',
      },
    ],
  },
  {
    slug: 'chuo',
    name: 'JR中央線 沿線',
    shortName: '中央線',
    badge: 'JR 中央線',
    lineColorClass: 'bg-orange-600 text-white',
    title: 'JR中央線沿線のボルダリングジム一覧｜荻窪・三鷹・立川・八王子・新宿',
    description:
      'JR中央線の神田・御茶ノ水・新宿・荻窪・三鷹・立川・八王子・昭島周辺のボルダリングジムを一覧で比較。最寄り駅からの距離と営業時間、公式サイトで確認した料金をまとめています。',
    lead:
      '中央線の駅の周辺にあるボルダリングジムをまとめました。荻窪のB-PUMP 荻窪、三鷹の三鷹ジムとジャムセッション 三鷹、立川・八王子のDボルダリング、昭島のMORIPARK Sports Wall & Studioなどがあります。',
    keyStations: ['神田', '御茶ノ水', '新宿', '荻窪', '三鷹', '立川', '八王子', '昭島'],
    points: [
      'B-PUMP 荻窪は荻窪駅から徒歩1分、三鷹ジムは三鷹駅北口から徒歩1分と、駅のすぐ近くにある',
      '三鷹駅には、北口に三鷹ジム（平日13:00〜翌1:00）、南口にジャムセッション 三鷹（平日14:00〜23:00）がある',
      'Dボルダリング +Lead 立川には、ボルダリングに加えてリード・トップロープ・オートビレイの壁がある（公式サイトで確認）',
    ],
    keywords: ['中央線 ボルダリング', '荻窪 三鷹 立川 クライミングジム', 'B-PUMP 荻窪'],
    gymIds: [
      'bpump-ogikubo',
      'mitaka-gym',
      'jam-session-mitaka',
      'noborock-shinjuku',
      'basecamp-shinjuku',
      'bpump-akiba',
      'boulcom-tokyo',
      'dbouldering-tachikawa',
      'dbouldering-hachioji',
      'moripark-sports-wall',
    ],
    faqs: [
      {
        q: '中央線沿線で、駅から近いジムはどこですか？',
        a: 'B-PUMP 荻窪（荻窪駅から徒歩1分）、三鷹ジム（三鷹駅北口から徒歩1分）、Dボルダリング 八王子OPA（八王子駅南口直結）などがあります。',
      },
      {
        q: '三鷹駅の2つのジムはどう違いますか？',
        a: '三鷹ジムは北口から徒歩1分で、平日は13:00〜翌1:00の営業です。ジャムセッション 三鷹は南口から徒歩3分で、平日は14:00〜23:00の営業です。料金や設備は、それぞれのジムのページで公式サイトの情報を確認できます。',
      },
      {
        q: '中央線沿線で、リードクライミングができるジムはありますか？',
        a: '公式サイトで確認できた範囲では、Dボルダリング +Lead 立川（立川駅から徒歩4分）にリード・トップロープ・オートビレイの壁があります。ロープの壁を使う条件は公式サイトで確認してください。',
      },
    ],
  },
  {
    slug: 'sobu',
    name: 'JR総武線・中央総武線 沿線',
    shortName: '総武線',
    badge: 'JR 総武線',
    lineColorClass: 'bg-amber-500 text-slate-950',
    title: 'JR総武線沿線のボルダリングジム一覧｜秋葉原・両国・錦糸町・船橋・津田沼',
    description:
      'JR総武線の三鷹・荻窪・新宿・秋葉原・両国・錦糸町・船橋・津田沼周辺のボルダリングジムを一覧で比較。最寄り駅からの距離と営業時間、公式サイトで確認した料金をまとめています。',
    lead:
      '総武線の駅の周辺にあるボルダリングジムをまとめました。秋葉原のB-PUMP TOKYO、両国のROCKY、錦糸町のBase Camp Tokyo、千葉の船橋・津田沼のジムなどがあります。',
    keyStations: ['三鷹', '荻窪', '新宿', '御茶ノ水', '秋葉原', '両国', '錦糸町', '新小岩', '船橋', '津田沼'],
    points: [
      '秋葉原（B-PUMP TOKYO 秋葉原）・両国（ROCKY 両国）・錦糸町（Base Camp Tokyo 錦糸町）と、都心の東側に3つのチェーンのジムがある',
      'Base Camp Tokyo 錦糸町には、ボルダリングに加えてリードとトップロープの壁がある（公式サイトで確認）',
      '千葉方面には、ROCKY 船橋（船橋駅・海神駅から徒歩10分）と、Dボルダリングプラス 津田沼（津田沼駅から徒歩5分、月曜定休）がある',
    ],
    keywords: ['総武線 ボルダリング', '錦糸町 両国 船橋 津田沼 クライミング', '千葉 東京 ボルダリング'],
    gymIds: [
      'bpump-akiba',
      'rocky-ryogoku',
      'basecamp-kinshicho',
      'dbouldering-shinkoiwa',
      'rocky-funabashi',
      'dbouldering-tsudanuma',
      'noborock-shinjuku',
      'basecamp-shinjuku',
      'bpump-ogikubo',
      'mitaka-gym',
      'jam-session-mitaka',
    ],
    faqs: [
      {
        q: '総武線の秋葉原〜錦糸町のあたりには、どんなジムがありますか？',
        a: '秋葉原のB-PUMP TOKYO 秋葉原、両国のROCKY 両国（JR両国駅東口から徒歩15分、都営大江戸線の蔵前駅から徒歩9分）、錦糸町のBase Camp Tokyo 錦糸町（住吉駅から徒歩5分）があります。どれも平日は23:00まで営業しています。',
      },
      {
        q: '船橋・津田沼のあたりで、駅から近いジムはありますか？',
        a: 'Dボルダリングプラス 津田沼は津田沼駅から徒歩5分（月曜定休）、ROCKY 船橋は船橋駅・海神駅から徒歩10分です。',
      },
      {
        q: 'ホールド替えの日程はどこで確認できますか？',
        a: '各ジムのページと、このサイトの「ホールド替え速報」で確認できます。日程はジムの公式サイトやSNSの告知から集めています。',
      },
    ],
  },
  {
    slug: 'toyoko',
    name: '東急東横線・副都心線 沿線',
    shortName: '東横線',
    badge: '東急 東横線',
    lineColorClass: 'bg-rose-600 text-white',
    title: '東急東横線・副都心線沿線のボルダリングジム一覧｜渋谷・日吉・綱島・横浜・池袋',
    description:
      '東急東横線と副都心線の池袋・渋谷・日吉・綱島・横浜周辺のボルダリングジムを一覧で比較。最寄り駅からの距離と営業時間、公式サイトで確認した料金をまとめています。',
    lead:
      '東急東横線と、直通運転している副都心線の駅の周辺にあるボルダリングジムをまとめました。渋谷・池袋のNOBOROCK、綱島のDボルダリング、横浜のB-PUMPとDボルダリングのほか、日吉にはロープ壁もあるBIGROCKがあります。',
    keyStations: ['池袋', '渋谷', '日吉', '綱島', '横浜'],
    points: [
      'Dボルダリング 綱島は綱島駅から徒歩2分で、平日23:00まで営業',
      '横浜駅の近くには、Dボルダリング 横浜（横浜駅西口から徒歩5分）とB-PUMP 横浜（戸部駅・高島町駅から徒歩5分）がある',
      '副都心線との直通運転で、渋谷・池袋のNOBOROCKへも乗り換えなしで行ける',
    ],
    keywords: ['東横線 ボルダリング', '渋谷 綱島 横浜 クライミングジム', 'B-PUMP 横浜'],
    gymIds: [
      'noborock-shibuya',
      'bigrock-hiyoshi',
      'dbouldering-tsunashima',
      'dbouldering-yokohama',
      'bpump-yokohama',
      'noborock-ikebukuro',
    ],
    faqs: [
      {
        q: '東横線沿線で、遅い時間まで開いているジムはありますか？',
        a: 'Dボルダリング 横浜は6:00〜26:00の営業で、平日は23時以降と朝10時までが無人営業です（公式サイトで確認）。BIGROCK 日吉は平日22:30まで（金曜定休）、ほかの掲載ジムは平日23:00まで営業しています。',
      },
      {
        q: '横浜駅の周辺には、どんなジムがありますか？',
        a: '横浜駅西口から徒歩5分のDボルダリング 横浜と、戸部駅・高島町駅から徒歩5分（横浜駅から徒歩10分）のB-PUMP 横浜があります。',
      },
      {
        q: '綱島・日吉のあたりから通えるジムはありますか？',
        a: '綱島駅から徒歩2分のDボルダリング 綱島と、日吉駅から徒歩17分（バスもあります）のBIGROCK 日吉があります。BIGROCK 日吉には、ボルダリング壁のほかにトップロープとリードの壁があります。',
      },
    ],
  },
  {
    slug: 'keio',
    name: '京王線・都営新宿線 沿線',
    shortName: '京王線',
    badge: '京王線',
    lineColorClass: 'bg-fuchsia-700 text-white',
    title: '京王線・都営新宿線沿線のボルダリングジム一覧｜新宿・曙橋・調布・府中・八王子',
    description:
      '京王線と都営新宿線の新宿・曙橋・西調布・中河原・八王子周辺のボルダリングジムを一覧で比較。最寄り駅からの距離と営業時間、公式サイトで確認した料金をまとめています。',
    lead:
      '京王線と、直通運転している都営新宿線の駅の周辺にあるボルダリングジムをまとめました。曙橋のBETA Climbing GymとROCKY 新宿曙橋、調布・府中のWESTROCK、八王子のDボルダリングのほか、都営新宿線の菊川にHEADROCK、京王相模原線の京王堀之内にマッドロックがあります。',
    keyStations: ['菊川', '曙橋', '新宿', '西調布', '分倍河原', '中河原', '京王堀之内', '京王八王子'],
    points: [
      'BETA Climbing Gym 曙橋は曙橋駅A1出口から徒歩20秒で、年中無休の24時間営業（初めての人はスタッフ対応時間に来店）。リードとトップロープの壁もある',
      'WESTROCK 調布（西調布駅北口から徒歩5分）と府中（中河原駅から徒歩5分）は、どちらも駐車場がある（公式サイトで確認）',
      'Dボルダリング 八王子OPAはJR八王子駅の南口に直結（京王八王子駅とは別の駅）',
    ],
    keywords: ['京王線 ボルダリング', '調布 府中 曙橋 クライミングジム', 'WEST ROCK 調布 府中'],
    gymIds: [
      'beta-akebonobashi',
      'rocky-shinjuku',
      'noborock-shinjuku',
      'basecamp-shinjuku',
      'westrock-chofu',
      'westrock-fuchu',
      'headrock-kikukawa',
      'madrock-hachioji',
      'dbouldering-hachioji',
    ],
    faqs: [
      {
        q: '京王線・都営新宿線で、駅から近いジムはどこですか？',
        a: 'BETA Climbing Gym 曙橋（曙橋駅A1出口から徒歩20秒）と、Dボルダリング 八王子OPA（JR八王子駅南口直結）が駅から特に近いジムです。',
      },
      {
        q: 'WESTROCK 調布と府中は、どう違いますか？',
        a: '調布は西調布駅北口から徒歩5分、府中は中河原駅から徒歩5分です。どちらも平日13:00〜23:00の営業で、駐車場があります。会員の扱いや料金の条件は公式サイトで確認してください。',
      },
      {
        q: '子どもと一緒に行きやすいジムはありますか？',
        a: 'WESTROCK 調布・府中は、5歳以上の未就学児と小・中学生（保護者同伴）の平日料金を990円と公式サイトで案内しています。子どもの利用条件は、各ジムのページの「子どもの利用」で確認できます。',
      },
    ],
  },
  {
    slug: 'denentoshi',
    name: '東急田園都市線・半蔵門線 沿線',
    shortName: '田園都市線',
    badge: '東急 田園都市線',
    lineColorClass: 'bg-teal-600 text-white',
    title: '東急田園都市線・半蔵門線沿線のボルダリングジム一覧｜渋谷・高津・溝の口・錦糸町',
    description:
      '東急田園都市線と半蔵門線の渋谷・高津・二子新地・溝の口・住吉・錦糸町周辺のボルダリングジムを一覧で比較。最寄り駅からの距離と営業時間、公式サイトで確認した料金をまとめています。',
    lead:
      '東急田園都市線と、直通運転している半蔵門線の駅の周辺にあるボルダリングジムをまとめました。溝の口のNOBOROCK 溝ノ口、高津のDOGWOOD、渋谷のNOBOROCK 渋谷、住吉・錦糸町のBase Camp Tokyo 錦糸町があります。',
    keyStations: ['溝の口', '高津', '二子新地', '渋谷', '住吉', '錦糸町'],
    points: [
      'NOBOROCK 溝ノ口は溝の口駅・武蔵溝ノ口駅から徒歩3分で、平日（水曜定休）は23:00まで営業',
      'DOGWOOD Climbing Gym 高津は高津駅から徒歩13分・二子新地駅から徒歩15分で、久地ゴルフガーデン内に駐車場がある。金曜定休',
      '半蔵門線との直通運転で、住吉駅から徒歩5分のBase Camp Tokyo 錦糸町へも乗り換えなしで行ける',
    ],
    keywords: ['田園都市線 ボルダリング', '溝の口 渋谷 クライミングジム', 'NOBOROCK 溝ノ口'],
    gymIds: [
      'noborock-mizonokuchi',
      'dogwood-takatsu',
      'noborock-shibuya',
      'basecamp-kinshicho',
    ],
    faqs: [
      {
        q: '田園都市線の神奈川側で、駅から近いジムはどこですか？',
        a: '溝の口駅・武蔵溝ノ口駅から徒歩3分のNOBOROCK 溝ノ口です。平日は23:00まで営業していますが、水曜は定休日です。',
      },
      {
        q: '車で行けるジムはありますか？',
        a: 'DOGWOOD Climbing Gym 高津は、久地ゴルフガーデン内に駐車場があります（公式サイトで確認）。台数や料金は公式サイトで確認してください。',
      },
      {
        q: '田園都市線から乗り換えなしで都心のジムに行けますか？',
        a: '渋谷駅のNOBOROCK 渋谷のほか、半蔵門線の直通で、住吉駅から徒歩5分のBase Camp Tokyo 錦糸町へも乗り換えなしで行けます。',
      },
    ],
  },
];

export function getRailLineBySlug(slug: string): RailLine | undefined {
  return RAIL_LINES.find((l) => l.slug === slug);
}

export function filterGymsByRailLine(line: RailLine, gyms: Gym[]): Gym[] {
  const map = new Map(gyms.map((g) => [g.id, g]));
  return line.gymIds.map((id) => map.get(id)).filter((g): g is Gym => Boolean(g));
}

export function buildRailLineFaqJsonLd(line: RailLine) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: line.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
