import { z } from 'zod';
import type { Gym } from './schema';

export const ClimbFeatureSlugSchema = z.enum([
  'near-station',
  'bpump',
  'noborock',
  'rocky',
  'basecamp-dbouldering',
  'independent',
]);
export type ClimbFeatureSlug = z.infer<typeof ClimbFeatureSlugSchema>;

export const ClimbFeatureSchema = z.object({
  slug: ClimbFeatureSlugSchema,
  badge: z.string().min(2),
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
    title: '駅チカ（徒歩5分以内）の東京ボルダリングジム一覧｜仕事帰り・雨の日におすすめ',
    shortTitle: '駅チカ（徒歩5分以内）ジム一覧',
    description:
      '最寄駅から徒歩1〜5分以内でアクセス抜群の東京都内・首都圏ボルダリングジムを厳選一覧化。仕事帰りの平日夜や雨の日でも通いやすい駅近店舗を比較できます。',
    lead: 'クライミングシューズやチョークバッグを持ち歩く仕事帰りや雨の日は、駅からの近さが継続の決め手になります。Tokyo Climb掲載の全66店舗から徒歩5分以内の駅チカジムを抽出しました。',
    keywords: ['東京 ボルダリング 駅近', '仕事帰り ボルダリング 東京', 'クライミングジム 徒歩5分以内'],
    points: [
      '荻窪・秋葉原・渋谷・新宿・池袋・高田馬場など主要ターミナル駅すぐの店舗が充実しています。',
      '多くの都心駅近ジムは平日22:30〜23:00まで営業しており、残業後でも1〜2時間しっかり登れます。',
      '出発前に本サイトのトップ画面で「本日のホールド替え・臨時休業」を確認してから向かうのがおすすめです。',
    ],
    faqs: [
      {
        q: '仕事帰りに手ぶらでボルダリングに行けますか？',
        a: 'はい、ほぼすべての駅近ジムでクライミングシューズ（300〜500円前後）とチョーク（100〜300円前後）をレンタルできます。動きやすいTシャツ・ストレッチパンツと靴下だけあればすぐ登れます。',
      },
      {
        q: '平日夜の混雑ピークは何時頃ですか？',
        a: '都心の駅近ジムは平日19:00〜21:00が最も賑わいます。21:00以降や平日昼間はゆったり課題に打ち込みやすい穴場時間帯です。',
      },
      {
        q: '更衣室やシャワールームはありますか？',
        a: '更衣室とロッカーは全店舗に完備されています。シャワールームの有無は店舗ごとに異なるため、汗拭きシートや着替えがあると安心です。',
      },
    ],
  },
  {
    slug: 'bpump',
    badge: '国内最高峰のセット品質',
    title: 'B-PUMP（ビーパンプ）全店舗一覧・営業時間・ホールド替えスケジュールまとめ',
    shortTitle: 'B-PUMP（ビーパンプ）店舗一覧',
    description:
      '世界的に有名なB-PUMP荻窪・秋葉原（Pump Tokyo）をはじめ、PUMP系列の全店舗の営業時間・最寄り駅・ホールド替え情報をまとめて確認できます。',
    lead: '国内外のトップクライマーが集う聖地「B-PUMP荻窪」や都心最大級の「B-PUMP TOKYO 秋葉原」など、圧倒的な課題クオリティと定期的なホールド替えで不動の人気を誇るPUMP系列をまとめました。',
    keywords: ['B-PUMP 店舗一覧', 'B-PUMP 荻窪 秋葉原', 'ビーパンプ ホールド替え'],
    points: [
      '荻窪・秋葉原をはじめ、初級者向けの道場・体験セッションから高難度コンペ壁まで幅広く揃っています。',
      '壁ごとの部分ホールド替えや月例セットが高頻度で行われるため、行く前にホールド替え速報をチェックすると新鮮な課題を狙えます。',
      'PUMP系列の会員カードは他店舗でも共通利用できるため、平日秋葉原・週末荻窪のような使い分けも人気です。',
    ],
    faqs: [
      {
        q: '初心者でもB-PUMPに行って大丈夫ですか？',
        a: 'はい、初めての方でも安心のビギナー向け壁や初回インストラクションが用意されています。特に秋葉原店・荻窪店は8級〜6級の入門課題も豊富です。',
      },
      {
        q: 'B-PUMPのホールド替えの日は完全に休業ですか？',
        a: '全面ホールド替えで終日休業になる日と、一部エリア（例：1Fのみ）が閉鎖されて他の壁は登れる日の両パターンがあります。各店舗のホールド替え予定をご確認ください。',
      },
      {
        q: '会員登録は店舗ごとに必要ですか？',
        a: 'PUMP系列共通の会員登録システムのため、一度登録すれば系列各店をスムーズに利用できます。',
      },
    ],
  },
  {
    slug: 'noborock',
    badge: '都内最多クラス・初心者歓迎',
    title: 'NOBOROCK（ノボロック）全8店舗一覧・営業時間・アクセス比較',
    shortTitle: 'NOBOROCK（ノボロック）全8店舗',
    description:
      '渋谷・池袋・高田馬場・浅草・大宮・町田など首都圏に展開するNOBOROCK（ノボロック）全8店舗の営業時間・最寄り駅・ホールド替え情報を一覧比較。',
    lead: '明るく入りやすい雰囲気と「初心者でも楽しく登れる」わかりやすい課題設定で人気のNOBOROCK（ノボロック）。共通会員で首都圏8店舗を巡れる利便性の高さが最大の魅力です。',
    keywords: ['NOBOROCK 店舗', 'ノボロック 渋谷 池袋 高田馬場', 'ノボロック ホールド替え'],
    points: [
      '渋谷・池袋・高田馬場・浅草など抜群の駅近ロケーションが多く、初回体験や友人との利用に最適です。',
      'マンスリー課題（月替わり課題）やウィークリー課題が充実しており、毎回新しいモチベーションで通えます。',
      '全店共通会員のため、ホールド替え直後の店舗を選んで巡回するクライマーにも大人気です。',
    ],
    faqs: [
      {
        q: 'NOBOROCKは本当に初めてでも大丈夫ですか？',
        a: 'はい、初回向けの丁寧なルール説明とレンタルパックが整っており、女性や一人参加の初心者比率も非常に高いチェーンです。',
      },
      {
        q: '1つの店舗で会員登録すると他のNOBOROCKも使えますか？',
        a: 'はい、NOBOROCK全店舗で共通の会員アカウント・回数券等を利用できるため、気分や予定に合わせて店舗を選べます。',
      },
      {
        q: '靴下を忘れた場合でもレンタルシューズは借りられますか？',
        a: '衛生上、レンタルシューズ利用時は靴下の着用が必須です（忘れた場合は店舗で安価に購入できます）。',
      },
    ],
  },
  {
    slug: 'rocky',
    badge: '広大な壁面積＆快適空間',
    title: 'ロッキー（ROCKY）クライミングジム店舗一覧・営業時間＆アクセス比較',
    shortTitle: 'ロッキー（ROCKY）店舗一覧',
    description:
      '品川・新宿曙橋・両国・船橋・印西の広々としたフロアと豊富な傾斜壁で人気のロッキー（ROCKY）のうち、Tokyo Climb 掲載5店舗の営業時間・最寄り駅・ホールド替え情報を比較。',
    lead: '開放感のある広いフロアと、スラブから強傾斜・ルーフまで多彩な壁形状が魅力の「ロッキー（ROCKY）」。初心者から上級者まで1日中たっぷり登り込める大型ジムが揃っています。',
    keywords: ['ロッキー ボルダリング 店舗', '品川ロッキー 新宿曙橋ロッキー', 'ROCKY クライミング'],
    points: [
      '品川ロッキーや新宿曙橋ロッキーなど、都心にありながら圧倒的な壁面積と休憩スペースの広さを誇ります。',
      'グレード帯が細かく刻まれており、ステップアップを実感しやすいのが特徴です。',
      '大規模なセット替えやイベントコンペも定期開催されるため、最新スケジュール確認が欠かせません。',
    ],
    faqs: [
      {
        q: 'ロッキーは初心者でも楽しめますか？',
        a: 'はい、広大なフロアに易しいグレードの課題も大量に用意されているため、混み合っても順番待ちが少なく自分のペースで練習できます。',
      },
      {
        q: '品川ロッキーの最寄り駅はどこですか？',
        a: 'りんかい線・東京モノレール「天王洲アイル駅」から徒歩12分です。JR「品川駅」からはバスも利用できます。詳細な徒歩ルートは店舗詳細ページのGoogleマップリンクから確認できます。',
      },
      {
        q: '系列店舗は共通会員ですか？',
        a: 'はい、ロッキー各店で共通の会員システムが採用されています。',
      },
    ],
  },
  {
    slug: 'basecamp-dbouldering',
    badge: 'リード併設・最新大型店舗',
    title: 'Base Camp・D.Bouldering 店舗一覧＆特徴比較（掲載18店舗）',
    shortTitle: 'Base Camp・D.Bouldering一覧',
    description:
      '平山ユージ氏プロデュースの「Base Camp」系列と、おしゃれで快適な大型ジム「D.Bouldering」系列のうち、Tokyo Climb 掲載18店舗の営業時間・最寄り駅・スケジュールを一覧比較。',
    lead: 'リードクライミング壁も備える本格派の「Base Camp」と、明るく清潔感あふれる空間で初心者・ファミリーにも大人気の「D.Bouldering」から、Tokyo Climb に掲載している計18店舗をまとめました。',
    keywords: ['Base Camp ボルダリング', 'D.Bouldering 店舗', '東京 リードクライミング ジム'],
    points: [
      'Base Camp 入間・東京（江戸川橋）などはリード壁や本格的なトレーニングボード（ムーンボード等）も充実しています。',
      'D.Bouldering（八王子・綱島・津田沼・本厚木・船橋など）はキッズエリアや清潔な更衣室があり家族連れやビギナーにも評判です。',
      '都心から郊外まで幅広くカバーしており、休日の遠征クライミングにも最適です。',
    ],
    faqs: [
      {
        q: 'Base CampとD.Boulderingは同じ系列ですか？',
        a: '別運営のチェーンですが、どちらも清潔感と壁のバリエーション・課題の質で首都圏トップクラスの人気を誇る主要ブランドです。',
      },
      {
        q: '子どもと一緒にボルダリングできる店舗はありますか？',
        a: 'D.Bouldering各店などキッズ向けエリア・キッズ利用枠を設けている店舗があります。年齢制限や保護者同伴ルールは各店舗公式ページをご確認ください。',
      },
      {
        q: 'リードクライミングもできますか？',
        a: 'Base Camp 入間など一部大型店舗ではトップロープ・リードクライミング設備も併設されています。',
      },
    ],
  },
  {
    slug: 'independent',
    badge: '個性派・玄人好みの名店',
    title: '東京・首都圏の独立系ボルダリングジム厳選20店舗｜独自の課題とアットホームな魅力',
    shortTitle: '東京・首都圏の独立系おすすめジム20選',
    description:
      '大手チェーンにはない個性的なホールド・こだわりの課題設定・温かいコミュニティが魅力の東京・首都圏の独立系ボルダリングジム20店舗を一覧比較。',
    lead: 'オーナーや専属セッターの哲学が色濃く反映された「独立系ボルダリングジム」。チェーン店とはひと味違うムーブや常連さんとの距離の近さなど、クライミングの奥深さを味わえる名店をまとめました。',
    keywords: ['東京 独立系 ボルダリング', '東京 おすすめ クライミングジム 穴場', 'ボルダリング ジム 個性的'],
    points: [
      '外岩（自然の岩場）を想定した繊細な足遣い・保持力系の課題から、現代的なコーディネーション系まで店舗ごとの個性が際立ちます。',
      '大型チェーンより落ち着いた雰囲気で、スタッフから直接ムーブのアドバイスをもらいやすい店舗が多いのも魅力です。',
      '曜日によって営業時間が異なる店舗もあるため、本サイトの営業ステータス確認を活用してください。',
    ],
    faqs: [
      {
        q: '独立系ジムは常連さんばかりで入りにくくないですか？',
        a: 'どの店舗も新規ビジターや初心者を歓迎しており、スタッフとの距離が近い分むしろ丁寧に教えてもらえることも多いです。',
      },
      {
        q: '独立系ジムでもレンタルシューズはありますか？',
        a: 'はい、ほぼすべての独立系ジムでレンタルシューズ・レンタルチョークが用意されています。',
      },
      {
        q: 'ホールド替えの情報はどこで確認できますか？',
        a: '独立系ジムはInstagram等で最新情報を発信していることも多いため、本サイトの店舗詳細にある公式SNSリンクと自動収集スケジュールを併用すると確実です。',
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

export function filterGymsByFeature(feature: ClimbFeature, gyms: readonly Gym[]): Gym[] {
  switch (feature.slug) {
    case 'near-station':
      return gyms.filter((g) => /徒歩[1-5]分/.test(g.nearestStation ?? ''));
    case 'bpump':
      return gyms.filter((g) => g.chain === 'B-PUMP');
    case 'noborock':
      return gyms.filter((g) => g.chain === 'NOBOROCK');
    case 'rocky':
      return gyms.filter((g) => g.chain === 'ROCKY');
    case 'basecamp-dbouldering':
      return gyms.filter((g) => g.chain === 'Base Camp' || g.chain === 'D.Bouldering');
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
