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
      'JR山手線（渋谷・新宿・高田馬場・池袋・西日暮里・秋葉原・神田・新橋・田町・品川）から徒歩圏内で通える東京の主要ボルダリングジムを一覧比較。仕事帰りの23時営業ジムも網羅。',
    lead:
      '都心のオフィス・ターミナル駅を環状に結ぶJR山手線沿線は、駅徒歩3〜5分の仕事帰り特化ジムとB-PUMP秋葉原・ライノ＆バードなど実力派ジムが共存する最強のクライミング路線です。',
    keyStations: ['渋谷', '新宿', '高田馬場', '池袋', '西日暮里', '秋葉原', '神田', '新橋', '田町', '品川'],
    points: [
      '渋谷・新宿・高田馬場・池袋すべてにNOBOROCKやBase Campなど駅チカ大型店舗が集中',
      '秋葉原のB-PUMP TOKYOや西日暮里のライノ＆バードなど全国から集まる名門ジムにも直結',
      '平日23:00まで営業のジムが多く、残業後でも1.5〜2時間のセッションが組みやすい',
    ],
    keywords: ['山手線 ボルダリング', '渋谷 新宿 池袋 クライミングジム', '仕事帰り ボルダリング 東京'],
    gymIds: [
      'noborock-shibuya',
      'noborock-shinjuku',
      'basecamp-shinjuku',
      'noborock-takadanobaba',
      'noborock-ikebukuro',
      'rhino-and-bird-nishinippori',
      'bpump-akiba',
      'boulcom-tokyo',
      'basecamp-shinbashi',
      'dbouldering-tamachi',
      'rocky-shinagawa',
    ],
    faqs: [
      {
        q: '山手線沿線で駅から一番近いボルダリングジムはどこですか？',
        a: '池袋のNOBOROCK池袋（徒歩3分）、新宿のBase Camp新宿（西武新宿徒歩3分・JR徒歩5分）、田町のDボルダリング田町（徒歩4分）などが特にアクセス抜群です。',
      },
      {
        q: '山手線沿線で平日夜22時以降も登れるジムはありますか？',
        a: 'B-PUMP秋葉原、NOBOROCK各店（渋谷・新宿・池袋）、Base Camp新宿・新橋、ROCKY品川などは平日23:00まで営業しており、仕事帰りでも十分登れます。',
      },
      {
        q: '初心者でも1人で行きやすい山手線のジムはどこですか？',
        a: 'NOBOROCK渋谷・池袋やDボルダリング田町は初回レクチャーが丁寧でレンタル用品も充実しているため、手ぶらデビューに最適です。',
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
      'JR中央線（神田・御茶ノ水・新宿・荻窪・三鷹・立川・八王子・昭島）沿線の人気ボルダリングジムを徹底比較。日本屈指の聖地B-PUMP荻窪から駅徒歩1分の三鷹ジムまで完全網羅。',
    lead:
      '中央線沿線は「日本ボルダリング界の聖地」B-PUMP荻窪をはじめ、三鷹の独立系2店舗、24時間会員対応のDボルダリング立川・八王子、アウトドアヴィレッジ昭島まで、最も層が厚いクライミング激戦区です。',
    keyStations: ['神田', '御茶ノ水', '新宿', '荻窪', '三鷹', '立川', '八王子', '昭島'],
    points: [
      '荻窪駅徒歩1分のB-PUMP荻窪はワールドカップ水準の課題と週次ホールド替えで全国屈指の人気',
      '三鷹駅は北口徒歩1分のミタカジム、南口徒歩3分のJAM SESSIONと個性派独立ジムをハシゴ可能',
      '立川・八王子エリアはDボルダリングの大型店舗や昭島のリード壁もあり多摩エリアの中核',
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
        q: '中央線で最も有名なボルダリングジムはどこですか？',
        a: '荻窪駅徒歩1分の「B-PUMP荻窪」は国内外のプロクライマーも訪れる日本屈指の名門ジムです。課題のクオリティとセット頻度で圧倒的な支持を集めています。',
      },
      {
        q: '三鷹駅周辺の2つのジムはどう違いますか？',
        a: '北口徒歩1分の「ミタカジム」は仕事帰りに寄りやすい駅チカ＆アットホームさが魅力、南口徒歩3分の「JAM SESSION三鷹」はルートセットの面白さと落ち着いた雰囲気でリピーターが多い名店です。',
      },
      {
        q: '多摩エリア（立川・八王子）でリードクライミングもできるジムはありますか？',
        a: '「Dボルダリング +Lead 立川」や青梅線直通の「モリパーク アウトドアヴィレッジ（昭島）」では本格的なリードクライミング壁も楽しめます。',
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
      'JR総武線（三鷹・荻窪・新宿・秋葉原・両国・錦糸町・船橋・津田沼）沿線で通えるボルダリングジムを比較。東京イーストから千葉エリアの大型店舗までリアルタイム営業状況を掲載。',
    lead:
      '東京を東西に貫くJR総武線沿線は、西の荻窪・新宿から秋葉原・両国・錦糸町を経て千葉の船橋・津田沼まで、広大な敷地を活かした大型ジムがズラリと並ぶクライマー御用達路線です。',
    keyStations: ['三鷹', '荻窪', '新宿', '御茶ノ水', '秋葉原', '両国', '錦糸町', '船橋', '津田沼'],
    points: [
      '秋葉原（B-PUMP）・両国（ROCKY）・錦糸町（Base Camp）と城東エリアに名門3大チェーンが隣接',
      '千葉方面ではROCKY船橋・Dボルダリング津田沼など広々としたフロアで思い切り登れるジムが充実',
      '東西直通のため、都内勤務の千葉在住クライマーが途中下車して通うのにも最適',
    ],
    keywords: ['総武線 ボルダリング', '錦糸町 両国 船橋 津田沼 クライミング', '千葉 東京 ボルダリング'],
    gymIds: [
      'bpump-akiba',
      'rocky-ryogoku',
      'basecamp-kinshicho',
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
        q: '総武線の城東エリア（秋葉原〜錦糸町）でおすすめのジムは？',
        a: '秋葉原のB-PUMP TOKYO、両国のROCKY両国、錦糸町のBase Camp錦糸町の3店舗はわずか2駅圏内にあり、ホールド替えの時期に合わせてローテーションするのがおすすめです。',
      },
      {
        q: '船橋・津田沼エリアで駅近のボルダリングジムはありますか？',
        a: '津田沼駅徒歩5分の「Dボルダリング津田沼」と、船橋・海神エリアの大型店「ROCKY船橋」が人気です。',
      },
      {
        q: '総武線沿線でホールド替え頻度が高いジムはどこですか？',
        a: 'B-PUMP秋葉原・B-PUMP荻窪やROCKY各店は定期的なエリア別ホールド替えを行っており、Tokyo Climbのホールド替え速報で最新日程を追えます。',
      },
    ],
  },
  {
    slug: 'toyoko',
    name: '東急東横線・副都心線 沿線',
    shortName: '東横線',
    badge: '東急 東横線',
    lineColorClass: 'bg-rose-600 text-white',
    title: '東急東横線・副都心線沿線のボルダリングジム一覧｜渋谷・綱島・横浜・池袋',
    description:
      '東急東横線・東京メトロ副都心線（池袋・渋谷・綱島・横浜）沿線のボルダリングジムを厳選比較。横浜の超大型B-PUMP横浜や駅徒歩2分のDボルダリング綱島など人気店舗を網羅。',
    lead:
      '渋谷と横浜を結ぶ東急東横線（副都心線直通）沿線は、渋谷・池袋の駅チカ店舗に加え、綱島駅徒歩2分の24時間系ジムや横浜エリア屈指の規模を誇るB-PUMP横浜・Dボルダリング横浜へ1本でアクセスできます。',
    keyStations: ['池袋', '渋谷', '綱島', '新綱島', '横浜'],
    points: [
      '横浜エリアはB-PUMP横浜とDボルダリング横浜の2大巨頭があり、週末の遠征先としても定番',
      '綱島駅徒歩2分のDボルダリング綱島は雨の日でも通いやすく、東横線中間のホームジムに最適',
      '副都心線直通で渋谷・池袋のNOBOROCKにも乗り換えなしでアクセス可能',
    ],
    keywords: ['東横線 ボルダリング', '渋谷 綱島 横浜 クライミングジム', 'B-PUMP 横浜'],
    gymIds: [
      'noborock-shibuya',
      'dbouldering-tsunashima',
      'dbouldering-yokohama',
      'bpump-yokohama',
      'noborock-ikebukuro',
    ],
    faqs: [
      {
        q: '東横線沿線で最も広いボルダリングジムはどこですか？',
        a: '横浜駅徒歩10分（戸部・高島町徒歩5分）の「B-PUMP横浜」は関東屈指の広大な壁面積と多彩な傾斜壁を備えています。',
      },
      {
        q: '横浜駅周辺で仕事帰りに寄りやすいジムは？',
        a: '横浜駅西口徒歩5分のハマボールイアス内にある「Dボルダリング横浜」が駅近で通いやすく、ショッピングモール内なので女性や初心者にも人気です。',
      },
      {
        q: '綱島・日吉周辺から通える東横線のジムはありますか？',
        a: '綱島駅徒歩2分（新綱島駅徒歩4分）の「Dボルダリング綱島」が抜群の立地です。',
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
      '京王線・都営新宿線（新宿・曙橋・西調布・中河原・八王子）沿線の人気ボルダリングジムを比較。駅徒歩20秒のベータクライミングジムやWEST ROCK調布・府中など名店勢揃い。',
    lead:
      '新宿から調布・府中・八王子へ伸びる京王線（都営新宿線直通）沿線は、曙橋の駅徒歩20秒ジム「ベータ」やROCKY新宿曙橋、そして多摩を代表する大型ジム「WEST ROCK調布・府中」を擁する実力派ルートです。',
    keyStations: ['曙橋', '新宿', '西調布', '分倍河原', '中河原', '京王八王子'],
    points: [
      '都営新宿線直通の曙橋駅には徒歩20秒の「ベータ」と広々空間の「ROCKY新宿曙橋」の2大名店が集中',
      '調布・府中エリアはWEST ROCK調布・府中が駐車場完備＆初心者から上級者まで高評価',
      '新宿・八王子の両ターミナルにもNOBOROCK・Base Camp・Dボルダリングが駅近で立地',
    ],
    keywords: ['京王線 ボルダリング', '調布 府中 曙橋 クライミングジム', 'WEST ROCK 調布 府中'],
    gymIds: [
      'beta-akebonobashi',
      'rocky-shinjuku',
      'noborock-shinjuku',
      'basecamp-shinjuku',
      'westrock-chofu',
      'westrock-fuchu',
      'dbouldering-hachioji',
    ],
    faqs: [
      {
        q: '京王線・都営新宿線で一番駅に近いジムはどこですか？',
        a: '曙橋駅A1出口から徒歩20秒の「ベータクライミングジム」と、八王子駅南口直結の「Dボルダリング八王子OPA」が圧倒的な駅チカです。',
      },
      {
        q: 'WEST ROCK調布と府中はどう使い分けるのがおすすめですか？',
        a: 'どちらも京王線沿線（西調布駅・中河原駅）から徒歩5分で、会員証も共通。ホールド替えのタイミングに合わせて調布・府中を行き来する京王線クライマーが多いです。',
      },
      {
        q: '京王線沿線で週末に子どもや初心者と一緒に行きやすいジムは？',
        a: 'WEST ROCK調布・府中やDボルダリング八王子は施設が綺麗で易しいグレードの課題も豊富なため、初心者やファミリーにも人気です。',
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
      '東急田園都市線・半蔵門線（渋谷・高津・二子新地・溝の口・住吉・錦糸町）沿線のボルダリングジムを一覧比較。駅徒歩3分のNOBOROCK溝ノ口や渋谷・錦糸町の名店を網羅。',
    lead:
      '渋谷を起点に二子玉川・溝の口方面と半蔵門線直通の住吉・錦糸町方面を結ぶ田園都市線沿線は、駅徒歩3分のNOBOROCK溝ノ口・渋谷から個性派のドッグウッド高津、Base Camp錦糸町までバランス良く通えます。',
    keyStations: ['溝の口', '高津', '二子新地', '渋谷', '住吉', '錦糸町'],
    points: [
      '溝の口駅徒歩3分のNOBOROCK溝ノ口は平日23:00まで営業し、田園都市線＆南武線ユーザーに大人気',
      '渋谷駅徒歩5分のNOBOROCK渋谷や半蔵門線直通のBase Camp錦糸町（住吉駅徒歩5分）も乗り換えなし',
      '高津・二子新地エリアには広大な敷地のドッグウッド（久地）もあり休日の遠征にも好適',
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
        q: '田園都市線の神奈川エリアで一番通いやすいジムはどこですか？',
        a: '溝の口駅・武蔵溝ノ口駅から徒歩3分の「NOBOROCK溝ノ口」が最も駅チカで、平日23時まで営業しているため仕事帰りにも便利です（水曜定休にご注意ください）。',
      },
      {
        q: '二子玉川・高津周辺で車でも行けるジムはありますか？',
        a: '高津・二子新地エリアの「ドッグウッド（久地ゴルフガーデン内）」は落ち着いた環境で登れる人気ジムです。',
      },
      {
        q: '田園都市線から乗り換えなしで都心の大型ジムに行けますか？',
        a: '渋谷駅（NOBOROCK渋谷）だけでなく、半蔵門線直通で住吉駅徒歩5分の「Base Camp錦糸町」へも1本でアクセスできます。',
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
