import { z } from 'zod';
import type { Gym } from './schema';

export const ClimbFeatureSlugSchema = z.enum([
  'near-station',
  'bpump',
  'noborock',
  'rocky',
  'basecamp-dbouldering',
  'dbouldering',
  'independent',
]);
export type ClimbFeatureSlug = z.infer<typeof ClimbFeatureSlugSchema>;

export const ClimbFeatureSchema = z.object({
  slug: ClimbFeatureSlugSchema,
  badge: z.string().min(2),
  /** 比較セクションの見出しに使う名前（「〇〇のジムを比べる」） */
  groupLabel: z.string().min(2),
  title: z.string().min(8),
  shortTitle: z.string().min(4),
  description: z.string().min(20),
  lead: z.string().min(20),
  keywords: z.array(z.string().min(1)).min(3),
  points: z.array(z.string().min(8)).min(3),
  faqs: z
    .array(
      z.object({
        q: z.string().min(5),
        a: z.string().min(10),
      }),
    )
    .min(3),
});

export type ClimbFeature = z.infer<typeof ClimbFeatureSchema>;

const RAW_CLIMB_FEATURES: readonly ClimbFeature[] = [
  {
    slug: 'near-station',
    badge: '最寄駅から徒歩5分以内',
    groupLabel: '駅から徒歩5分以内',
    title: '駅チカ（徒歩5分以内）の東京ボルダリングジム一覧｜仕事帰り・雨の日に',
    shortTitle: '駅チカ（徒歩5分以内）ジム一覧',
    description:
      '最寄駅から徒歩1〜5分と案内されている東京・首都圏のボルダリングジムの一覧です。1日料金・月額料金・平日の閉店時刻・初回パックの有無を比べられます。',
    lead: 'Tokyo Climb 掲載の全70店舗のうち、最寄駅の案内に「徒歩1〜5分」とある店舗を抽出しました。徒歩分数は各ジム公式サイトの表記をもとにしており、使う出口や改札によって変わります。',
    keywords: ['東京 ボルダリング 駅近', '仕事帰り ボルダリング 東京', 'クライミングジム 徒歩5分以内'],
    points: [
      '判定は最寄駅欄の「徒歩N分」の表記によります。複数の駅を案内している店舗は、どれか1つが5分以内なら含めています。',
      '平日の閉店時刻は店舗ごとに違います。仕事帰りに寄るなら、下の比較で23時以降まで営業している店舗を先に確かめてください。',
      '出発前にトップページで、その日のホールド替え・臨時休業が入っていないかを確認できます。',
    ],
    faqs: [
      {
        q: '仕事帰りに手ぶらで行けますか？',
        a: 'レンタルシューズの料金を公式サイトで確認できた店舗では、シューズを借りられます。チョークのレンタルは有無も料金も店舗ごとに違います。料金は各ジムの詳細ページに載せています。',
      },
      {
        q: '徒歩分数はどの出口からの時間ですか？',
        a: '各ジム公式サイトの案内に合わせています。「南改札」「西口C2出口」のように出口まで書かれている店舗は、詳細ページの最寄駅欄にそのまま載せています。',
      },
      {
        q: '更衣室やシャワーはありますか？',
        a: '有無は店舗ごとに違い、掲載データで確認できていない店舗もあります。シャワーを使いたい場合は、各ジムの公式サイトで事前に確かめてください。',
      },
    ],
  },
  {
    slug: 'bpump',
    badge: 'PUMP系列（掲載5店舗）',
    groupLabel: 'B-PUMP・PUMP系列',
    title: 'B-PUMP（ビーパンプ）・PUMP系列の掲載5店舗一覧｜営業時間・料金・ホールド替え',
    shortTitle: 'B-PUMP（ビーパンプ）店舗一覧',
    description:
      '荻窪・秋葉原・横浜のB-PUMPと、PUMP2 川崎・PUMP1 川口の計5店舗について、営業時間・最寄駅・料金・ホールド替えの予定をまとめて確認できます。',
    lead: 'Tokyo Climb に掲載しているPUMP系列は、ボルダリングのみのB-PUMPの3店（荻窪・秋葉原・横浜）と、ロープ壁もあるPUMP2 川崎・PUMP1 川口の5店舗です。料金・登録料・子ども連れの条件は、各店の公式サイトの記載をもとにまとめています。',
    keywords: ['B-PUMP 店舗一覧', 'B-PUMP 荻窪 秋葉原', 'ビーパンプ ホールド替え'],
    points: [
      'ロープで登れるのはPUMP2 川崎（リード・トップロープ）とPUMP1 川口（リード）です。B-PUMPの3店はボルダリングのみです。',
      '中学生以下（15歳以下）は保護者・引率者の付き添いが必要、と各店の公式サイトに書かれています。',
      'ホールド替えは壁やエリアごとに行われることがあります。本サイトでは、終日休業になる全面替えと、一部のエリアだけ閉まる日を分けて表示しています。',
    ],
    faqs: [
      {
        q: 'PUMP系列の別の店舗で登録していれば、登録料はかかりませんか？',
        a: '店舗によって扱いが違います。たとえばB-PUMP荻窪の公式サイトでは、他のPUMP系列店で登録済みの方の登録料を1,100円としています。初めて行く店舗の公式サイトで確認してください。',
      },
      {
        q: 'ホールド替えの日は完全に休業ですか？',
        a: '全面替えで終日休業になる日と、一部のエリアだけ閉まる日があります。各店の詳細ページで、公式サイトから集めた予定を確認できます。',
      },
      {
        q: 'シューズを持っていなくても登れますか？',
        a: '掲載している5店舗とも、レンタルシューズの料金が公式サイトに載っています。料金は各店の詳細ページで確認できます。',
      },
    ],
  },
  {
    slug: 'noborock',
    badge: '掲載8店舗すべて駅から徒歩5分以内',
    groupLabel: 'NOBOROCK',
    title: 'NOBOROCK（ノボロック）掲載8店舗一覧・営業時間・アクセス比較',
    shortTitle: 'NOBOROCK（ノボロック）掲載8店舗',
    description:
      '渋谷・新宿・池袋・高田馬場・浅草・町田・溝の口・大宮のNOBOROCK（ノボロック）掲載8店舗について、営業時間・最寄駅・料金・ホールド替え情報を一覧で比べられます。',
    lead: 'NOBOROCK（ノボロック）は、Tokyo Climb に8店舗を掲載しているボルダリングジムのチェーンです。8店舗とも、公式サイトの案内で最寄駅から徒歩5分以内にあります。',
    keywords: ['NOBOROCK 店舗', 'ノボロック 渋谷 池袋 高田馬場', 'ノボロック ホールド替え'],
    points: [
      '8店舗とも最寄駅から徒歩1〜5分です。駅と出口は各店の詳細ページに載せています。',
      '未就学児は原則利用不可、小・中学生は保護者同伴（保護者1人につき子ども2人まで）と公式サイトに書かれています。',
      'ホールド替えの予定は公式サイトのカレンダーから自動で集め、各店の詳細ページとトップページに反映しています。',
    ],
    faqs: [
      {
        q: '子どもと一緒に利用できますか？',
        a: '公式サイトでは、未就学児は原則利用不可、小・中学生は保護者同伴（保護者1人につき子ども2人まで）としています。',
      },
      {
        q: 'ホールド替えの日はどこで確認できますか？',
        a: '本サイトがNOBOROCKの公式カレンダーを定期的に確認し、各店の詳細ページに載せています。カレンダーに載らない臨時の変更もあるため、当日は公式SNSもあわせて確認してください。',
      },
      {
        q: 'レンタルシューズはありますか？',
        a: '掲載している8店舗とも、レンタルシューズの料金が公式サイトに載っています。料金は各店の詳細ページで確認できます。',
      },
    ],
  },
  {
    slug: 'rocky',
    badge: '掲載5店舗（東京3・千葉2）',
    groupLabel: 'ROCKY',
    title: 'ロッキー（ROCKY）クライミングジム店舗一覧・営業時間＆アクセス比較',
    shortTitle: 'ロッキー（ROCKY）店舗一覧',
    description:
      '品川・新宿曙橋・両国・船橋・印西のロッキー（ROCKY）のうち、Tokyo Climb 掲載5店舗の営業時間・最寄駅・料金・子ども連れの条件を比べられます。',
    lead: 'Tokyo Climb では、ロッキー（ROCKY）のうち東京都の3店（品川・新宿曙橋・両国）と千葉県の2店（船橋・印西）を掲載しています。料金と子どもの利用条件は、都内と千葉県の店で違います。',
    keywords: ['ロッキー ボルダリング 店舗', '品川ロッキー 新宿曙橋ロッキー', 'ROCKY クライミング'],
    points: [
      '子どもが利用できる年齢は、品川・新宿曙橋・両国が小学生以上、それ以外の2店が4歳以上と公式サイトに書かれています。',
      '大人の1日料金は、都内の3店と千葉県の2店で異なります。金額は下の比較と各店の詳細ページで確認できます。',
      '品川店の最寄駅は天王洲アイル駅（徒歩12分）で、品川駅からはバスも使えます。',
      '初回のジム登録料（1,100円）は全店舗共通と、公式の料金ページに書かれています。',
    ],
    faqs: [
      {
        q: '子どもは何歳から利用できますか？',
        a: '公式サイトでは、品川・新宿曙橋・両国の3店は小学生以上、船橋・印西の2店は4歳以上としています。',
      },
      {
        q: '品川ロッキーの最寄り駅はどこですか？',
        a: 'りんかい線・東京モノレール「天王洲アイル駅」から徒歩12分です。JR「品川駅」からはバスも利用できます。詳細な徒歩ルートは店舗詳細ページのGoogleマップリンクから確認できます。',
      },
      {
        q: '月額のプランや登録料はどうなっていますか？',
        a: 'ROCKYの料金ページでは、品川店・新宿曙橋店などに「その店舗のみ」「全店舗」「月4回全店舗」の月額メンバーシップが載っています。初回のジム登録料（1,100円）は全店舗共通と書かれています。金額と対象店舗は料金ページで確認してください。',
      },
    ],
  },
  {
    // URL は公開済みのため変えない（以前は D.Bouldering も載せていた）
    slug: 'basecamp-dbouldering',
    badge: '掲載6店舗・ロープ壁のある店舗あり',
    groupLabel: 'Base Camp',
    title: 'Base Camp（ベースキャンプ）店舗一覧＆特徴比較（掲載6店舗）',
    shortTitle: 'Base Camp 店舗一覧',
    description:
      '新宿・新橋・江戸川橋・錦糸町・東村山・入間のBase Camp（ベースキャンプ）6店舗の営業時間・最寄駅・料金・ロープ壁の有無を一覧で比べられます。',
    lead: 'Tokyo Climb に掲載している「Base Camp」の6店舗をまとめました。ボルダリングだけの店舗と、ロープで登れる壁のある店舗があります。',
    keywords: ['Base Camp ボルダリング', 'ベースキャンプ 店舗', '東京 リードクライミング ジム'],
    points: [
      'リードとトップロープがあるのは、Base Camp Tokyo 江戸川橋と錦糸町です。Climb Park Base Camp 入間にはトップロープがあります。',
      '6店舗とも、初回登録料は1,100円、一般の土日祝の終日料金は2,420円です（新宿・新橋は一般男性の料金）。平日の終日料金は店舗によって2,090円か2,420円です。',
      '中学生以下の利用には、20歳以上の保護者・引率者の同伴が必要と公式サイトに書かれています。',
      'Urban Base Camp 新橋は、ビルの建て替えのため2027年7月25日に閉店予定と案内されています。',
    ],
    faqs: [
      {
        q: 'リードクライミングができる店舗はどこですか？',
        a: 'Base Camp Tokyo 江戸川橋と錦糸町です。初めてロープで登る場合は、各店の講習の案内を確認してください。',
      },
      {
        q: '子どもと一緒に利用できますか？',
        a: '6店舗とも利用できます。中学生以下は、20歳以上の保護者・引率者の同伴が必要です。',
      },
      {
        q: 'D.Bouldering の店舗も比べられますか？',
        a: 'D.Bouldering は別のチェーンなので、「D.Bouldering 店舗一覧」の特集にまとめています。',
      },
    ],
  },
  {
    slug: 'dbouldering',
    badge: '掲載16店舗・リード壁のある店舗あり',
    groupLabel: 'D.Bouldering',
    title: 'Dボルダリング（D.Bouldering）店舗一覧｜東京・神奈川・埼玉・千葉の16店舗を比較',
    shortTitle: 'D.Bouldering 店舗一覧',
    description:
      'Dボルダリング・Dボルダリングプラスのうち、東京・神奈川・埼玉・千葉の16店舗を一覧で比較。営業時間・最寄駅・定休日・1日料金・リード壁の有無・子どもの利用条件をまとめています。',
    lead: 'Tokyo Climb に掲載している「Dボルダリング」「Dボルダリングプラス」の16店舗をまとめました。料金・定休日・子どもが利用できる年齢は店舗ごとに違います。',
    keywords: ['dボルダリング 店舗一覧', 'dボルダリングプラス', 'D.Bouldering 店舗'],
    points: [
      '一般の土日祝の1日料金は、店舗によって1,980〜2,420円です（男女で料金が分かれている店舗は男性の料金）。',
      'リード壁とオートビレイがあるのは、立川・春日部・海浜幕張の3店舗です。',
      '定休日があるのは、津田沼（月曜）・足立保木間（月曜）・八千代（火曜・木曜）です。',
      '新小岩・蘇我・八千代は、月パス会員が24時間利用できると公式サイトに書かれています。都度利用の受付時間は別に決まっています。',
    ],
    faqs: [
      {
        q: '子どもは何歳から利用できますか？',
        a: '店舗ごとに違います。公式サイトでは、海浜幕張・津田沼・船橋などが2才から、田町が3才から、新小岩・八千代などが4才から、蘇我が5才からとしています。付き添いなどの条件は各店の詳細ページで確認してください。',
      },
      {
        q: '別の店舗を初めて使うとき、登録料はもう一度かかりますか？',
        a: '海浜幕張・蘇我・八千代の料金表には、ほかの店舗で登録済みの人がその店を初めて使うときの「他店舗登録料」990円が載っています（通常の会員登録料は1,650円）。ほかの店舗は、各店の公式の料金ページで確認してください。',
      },
      {
        q: 'リードクライミングができる店舗はどこですか？',
        a: '立川・春日部・海浜幕張です。3店舗ともオートビレイもあります。',
      },
      {
        q: 'ここに載っていない店舗はありますか？',
        a: 'あります。Tokyo Climb は東京・神奈川・埼玉・千葉のジムだけを載せているため、名古屋市の浅間町店や長野の諏訪店など、ほかの地域の店舗は含めていません。',
      },
    ],
  },
  {
    slug: 'independent',
    badge: '独立系20店舗',
    groupLabel: '独立系',
    title: '東京・首都圏の独立系ボルダリングジム20店舗一覧｜営業時間・料金・ロープ壁を比較',
    shortTitle: '東京・首都圏の独立系ジム20店舗',
    description:
      '大手チェーンに属さない東京・首都圏のボルダリングジム20店舗について、営業時間・最寄駅・料金・ホールド替え情報を一覧で比べられます。',
    lead: 'Tokyo Climb で「独立系」に分類している、チェーン展開していないジムを20店舗まとめました。ボルダリング専門の店舗から、リード壁やオートビレイを備えた店舗まで、設備も料金も店舗ごとに違います。',
    keywords: ['東京 独立系 ボルダリング', '東京 クライミングジム チェーン以外', 'ボルダリング ジム 個性的'],
    points: [
      '各ジムの特徴は、公式サイトの記載をもとにした紹介文として一覧に載せています。',
      '曜日によって営業時間が違う店舗や、定休日がある店舗があります。下の比較で定休日のある店舗を確認できます。',
      'ホールド替えやイベントの告知をSNSだけで出す店舗もあるため、本サイトの予定とあわせて公式SNSも確認してください。',
    ],
    faqs: [
      {
        q: 'ロープで登れる独立系ジムはありますか？',
        a: 'あります。リード壁やオートビレイがある店舗は、下の比較の「ロープの壁」の欄と各店の詳細ページで確認できます。',
      },
      {
        q: '独立系ジムでもレンタルシューズはありますか？',
        a: '公式サイトを確認した68店のうち66店でレンタルシューズの料金を確認できました。料金を確認できていない店舗もあるため、各店の詳細ページで確かめてください。',
      },
      {
        q: 'ホールド替えの情報はどこで確認できますか？',
        a: '本サイトの店舗詳細ページに、公式サイトから集めた予定と公式SNSへのリンクを載せています。SNSだけで告知する店舗もあるため、両方をあわせて確認してください。',
      },
    ],
  },
] as const;

export const CLIMB_FEATURES: readonly ClimbFeature[] = RAW_CLIMB_FEATURES.map((f) =>
  ClimbFeatureSchema.parse(f),
);

const FEATURE_BY_SLUG = new Map(CLIMB_FEATURES.map((f) => [f.slug, f]));

export function getClimbFeatureBySlug(slug: string): ClimbFeature | undefined {
  return FEATURE_BY_SLUG.get(slug as ClimbFeatureSlug);
}

/** 「駅 徒歩N分」の区間が1つでも5分以内なら真。バス下車後の徒歩分数は数えない。 */
function isWithinFiveMinutesOnFoot(nearestStation: string): boolean {
  return nearestStation
    .split('/')
    .some((segment) => !segment.includes('バス') && /徒歩[1-5]分/.test(segment));
}

export function filterGymsByFeature(feature: ClimbFeature, gyms: readonly Gym[]): Gym[] {
  switch (feature.slug) {
    case 'near-station':
      return gyms.filter((g) => isWithinFiveMinutesOnFoot(g.nearestStation ?? ''));
    case 'bpump':
      return gyms.filter((g) => g.chain === 'B-PUMP');
    case 'noborock':
      return gyms.filter((g) => g.chain === 'NOBOROCK');
    case 'rocky':
      return gyms.filter((g) => g.chain === 'ROCKY');
    case 'basecamp-dbouldering':
      return gyms.filter((g) => g.chain === 'Base Camp');
    case 'dbouldering':
      return gyms.filter((g) => g.chain === 'D.Bouldering');
    case 'independent':
      return gyms.filter((g) => g.chain === '独立系');
  }
}

export function buildClimbFeatureFaqJsonLd(feature: ClimbFeature) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: feature.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  };
}
