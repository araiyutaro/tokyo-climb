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
  /** 公式サイトで確認した、店舗の選び方や料金の使い分け */
  sections: z
    .array(
      z.object({
        heading: z.string().min(4),
        paragraphs: z.array(z.string().min(20)).min(1),
        sources: z.array(z.object({ label: z.string().min(2), url: z.string().url() })).min(1),
      }),
    )
    .optional(),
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

const NOBOROCK_PRICE_URL = 'https://noborock-climbing.com/%e6%96%99%e9%87%91%e3%83%97%e3%83%a9%e3%83%b3/';
const NOBOROCK_KIDS_URL =
  'https://noborock-climbing.com/%e3%81%8a%e5%ad%90%e6%a7%98%e3%81%ae%e3%81%94%e5%88%a9%e7%94%a8%e3%81%ab%e9%96%a2%e3%81%97%e3%81%a6/';
const NOBOROCK_FIRST_URL = 'https://noborock-climbing.com/%e5%88%9d%e3%82%81%e3%81%a6%e3%81%ae%e6%96%b9%e3%81%b8/';

const RAW_CLIMB_FEATURES: readonly ClimbFeature[] = [
  {
    slug: 'near-station',
    badge: '最寄駅から徒歩5分以内',
    groupLabel: '駅から徒歩5分以内',
    title: '駅チカ（徒歩5分以内）の東京ボルダリングジム一覧｜仕事帰り・雨の日に',
    shortTitle: '駅チカ（徒歩5分以内）ジム一覧',
    description:
      '最寄駅から徒歩1〜5分と案内されている東京・首都圏のボルダリングジムの一覧です。1日料金・月額料金・平日の閉店時刻・初回パックの有無を比べられます。',
    lead: 'Tokyo Climb 掲載の全82店舗のうち、最寄駅の案内に「徒歩1〜5分」とある店舗を抽出しました。徒歩分数は各ジム公式サイトの表記をもとにしており、使う出口や改札によって変わります。',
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
    badge: 'PUMP系列（全5店舗）',
    groupLabel: 'B-PUMP・PUMP系列',
    title: 'B-PUMP（ビーパンプ）・PUMPの全5店舗一覧｜営業時間・料金・子どもの利用時間を比較',
    shortTitle: 'B-PUMP（ビーパンプ）店舗一覧',
    description:
      '荻窪・秋葉原・横浜のB-PUMPと、PUMP2 川崎・PUMP1 川口の全5店舗の営業時間・料金・登録料を表で比べられます。小・中学生が登れる時間、2店目の登録料、全店で使える会員の料金もまとめました。',
    lead: 'PUMP系列の店舗は、公式サイトの店舗案内（2026年12月26日確認）で5店舗です。ボルダリングのみのB-PUMPの3店（荻窪・秋葉原・横浜）と、ロープ壁もあるPUMP2 川崎・PUMP1 川口に分かれます。料金・登録料・子ども連れの条件は、各店の公式サイトの記載をもとにまとめています。',
    keywords: ['B-PUMP 店舗一覧', 'B-PUMP 料金', 'B-PUMP 荻窪 秋葉原', 'ビーパンプ ホールド替え'],
    points: [
      'ロープで登れるのはPUMP2 川崎（リード・トップロープ）とPUMP1 川口（リード）です。B-PUMPの3店はボルダリングのみです。',
      '中学生以下は保護者・引率者の付き添いが必要です。B-PUMPの3店は、小学生が登れる時間が平日18:30まで、土日祝15:00までです。',
      'ホールド替えは壁やエリアごとに行われることがあります。本サイトでは、終日休業になる全面替えと、一部のエリアだけ閉まる日を分けて表示しています。',
    ],
    sections: [
      {
        heading: '店舗の選び方：ロープで登るなら川崎か川口',
        paragraphs: [
          'ボルダリングは5店舗すべてでできます。ロープクライミングができるのは、PUMP2 川崎とPUMP1 川口の2店舗です。',
          '駅からの時間は、荻窪店が荻窪駅から徒歩30秒、秋葉原店が秋葉原駅・御茶ノ水駅から徒歩5分、横浜店が横浜駅から徒歩10分、川崎店が中野島駅から徒歩10分です。川口店は赤羽駅からバスを使います。秋葉原店の広さは600坪と案内されています。',
          '川崎店と川口店は月曜が定休です。月曜が祝日のときは営業し、川崎店は翌日の火曜が休みになります。川口店では、毎週金曜（祝祭日を除く）は、大学生と高校生以下が1,100円になる「学生DAY」です。',
        ],
        sources: [
          { label: 'PUMP「はじめての方へ」', url: 'https://pump-climbing.com/beginner' },
          { label: 'PUMP1 川口', url: 'https://pump-climbing.com/gym/pump1/' },
          { label: 'PUMP2 川崎', url: 'https://pump-climbing.com/gym/pump2/' },
          { label: 'B-PUMP TOKYO 秋葉原', url: 'https://pump-climbing.com/gym/akiba/' },
        ],
      },
      {
        heading: '子どもと行くなら、店舗と時間に注意',
        paragraphs: [
          '小学生未満の子どもは、PUMP1 川口・PUMP2 川崎では保護者同伴で利用できます。B-PUMPの3店（秋葉原・荻窪・横浜）では登れず、休憩スペースに入れるだけです。',
          'B-PUMPの3店では、小学生は保護者同伴で平日が開店から18:30まで、土日祝が開店から15:00までです。中学生は保護者同伴で21:30まで、高校生も21:30までです。平日の夕方以降や週末の午後に小学生と行くと、登れる時間がほとんど残らないことがあります。',
        ],
        sources: [{ label: 'PUMP「お子様のご利用について」', url: 'https://pump-climbing.com/kids' }],
      },
      {
        heading: '複数の店舗に通うときの料金',
        paragraphs: [
          '2店目からの初回登録料は、2,200円ではなく1,100円です。回数券は22,000円で24,200円分使え、5店舗のどこでも使えます（購入から1年間、本人のみ）。初めて行く店舗では、回数券のほかに登録料がかかります。',
          '毎月払いの会員は、1店舗だけ使える月会員が一般14,960円、5店舗で使えるゴールド会員が17,160円で、差は2,200円です。学生と高校生以下は、それぞれ11,000円と12,430円です。荻窪店だけは2025年2月に料金が変わり、1店舗だけの月会員は一般15,950円、学生11,220円です。金額はすべて税込です。',
        ],
        sources: [
          { label: 'PUMP「お得な長期会員制度」', url: 'https://pump-climbing.com/charge' },
          { label: 'B-PUMP 荻窪', url: 'https://pump-climbing.com/gym/bpump/' },
          { label: 'B-PUMP 荻窪「重要なお知らせ」（2025年2月からの料金表）', url: 'https://pump-climbing.com/gym/bpump/%e9%87%8d%e8%a6%81%e3%81%aa%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'PUMP系列の別の店舗で登録していれば、登録料はかかりませんか？',
        a: 'かかりますが、半額になります。5店舗とも、初回登録料は2,200円、ほかのPUMP系列店で登録済みの人は1,100円です（税込）。',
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
    badge: '全8店舗が駅から徒歩5分以内',
    groupLabel: 'NOBOROCK',
    title: 'NOBOROCK（ノボロック）全8店舗一覧｜営業時間・料金・子どもの利用時間を比較',
    shortTitle: 'NOBOROCK（ノボロック）全8店舗',
    description:
      '渋谷・新宿・池袋・高田馬場・浅草・町田・溝の口・大宮のNOBOROCK（ノボロック）全8店舗の営業時間・最寄駅・料金を表で比べられます。全店で使える月額パスと、小・中学生が登れる時間もまとめました。',
    lead: 'NOBOROCK（ノボロック）は、首都圏に8店舗あるボルダリングジムのチェーンです（2026年12月26日に公式サイトで確認）。8店舗とも、公式サイトの案内で最寄駅から徒歩5分以内にあります。',
    keywords: ['NOBOROCK 店舗', 'ノボロック 渋谷 池袋 高田馬場', 'ノボロック ホールド替え'],
    points: [
      '8店舗とも最寄駅から徒歩1〜5分です。駅と出口は各店の詳細ページに載せています。',
      '未就学児は原則利用不可、小・中学生は保護者同伴（保護者1人につき子ども2人まで）と公式サイトに書かれています。',
      'ホールド替えの予定は公式サイトのカレンダーから自動で集め、各店の詳細ページとトップページに反映しています。',
    ],
    sections: [
      {
        heading: '料金は8店舗で共通。店舗は場所と閉店時刻で選ぶ',
        paragraphs: [
          '公式サイトの料金プランは8店舗共通で、1日利用料は平日が男性1,890円・女性1,490円・学生1,390円、土日祝日が男性2,190円・女性1,690円・学生1,590円です。学生は平日18:30まで890円で利用でき、18:30を過ぎると1日利用料との差額がかかります。学生料金には、有効期限の入った学生証が毎回必要です。',
          '違いが出るのは閉店時刻です。平日は高田馬場だけが22:45で、ほかの7店舗は23:00まで。土曜と日曜は渋谷が22:00まで、溝ノ口は土曜20:00・日曜19:00までで、ほかは21:00までです。溝ノ口は水曜が定休です。',
        ],
        sources: [
          { label: 'NOBOROCK「料金プラン」', url: NOBOROCK_PRICE_URL },
          { label: 'NOBOROCK 店舗案内', url: 'https://noborock-climbing.com/program/' },
        ],
      },
      {
        heading: '月額の「のぼスク」は8店舗で使える',
        paragraphs: [
          '「のぼスク」は8店舗で使えるカード払いの月額パスで、男性6,980円、女性・学生4,980円です。平日の1日利用料で計算すると、男性・女性・学生とも月4回で元が取れます。',
          '入会時の登録料は8,000円ですが、3か月続けることに同意すると無料になります。休会の制度は無く、退会は登録した店舗で本人が手続きします。',
        ],
        sources: [{ label: 'NOBOROCK「料金プラン」', url: NOBOROCK_PRICE_URL }],
      },
      {
        heading: '小・中学生と高校生が登れる時間',
        paragraphs: [
          '小・中学生は保護者の同伴が必要で、保護者1人につき2人までです。登れるのは、8店舗とも平日が10:00〜19:00、土日祝日が10:00〜13:00です。土日祝日は、保護者が一緒でも13時以降は利用できません。高校生は21時以降は利用できません。18歳以下の人は、保護者が署名した誓約書も必要です。',
          '時間や同伴の制限の一部は、店舗ごとの「制限解除試験」に合格すると外れます。試験があるのは大宮・町田・溝ノ口・高田馬場・浅草の5店舗で、池袋・新宿・渋谷では行っていません。合格した店舗だけで有効です。',
        ],
        sources: [
          { label: 'NOBOROCK「料金プラン」', url: NOBOROCK_PRICE_URL },
          { label: 'NOBOROCK「お子様のご利用に関して」', url: NOBOROCK_KIDS_URL },
          { label: 'NOBOROCK 店舗案内', url: 'https://noborock-climbing.com/program/' },
        ],
      },
      {
        heading: '初めて行くときの流れ',
        paragraphs: [
          '予約は要りません。店舗のQRコードをスマートフォンで読み取って会員登録し、チケットを買ってから、スタッフのルール説明を受けます。会員登録は来店前にも済ませられます。身分証と、シューズを借りる場合は靴下を持っていきましょう。混雑しているときは待つことがあります。',
        ],
        sources: [{ label: 'NOBOROCK「初めての方へ」', url: NOBOROCK_FIRST_URL }],
      },
    ],
    faqs: [
      {
        q: '子どもと一緒に利用できますか？',
        a: '公式サイトでは、未就学児は原則利用不可、小・中学生は保護者同伴（保護者1人につき子ども2人まで）としています。土日祝日は、保護者が一緒でも13時以降は利用できません。',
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
    badge: '独立系32店舗',
    groupLabel: '独立系',
    title: '東京・首都圏の独立系ボルダリングジム32店舗一覧｜営業時間・料金・ロープ壁を比較',
    shortTitle: '東京・首都圏の独立系ジム32店舗',
    description:
      '大手チェーンに属さない東京・首都圏のボルダリングジム32店舗について、営業時間・最寄駅・料金・ホールド替え情報を一覧で比べられます。',
    lead: 'Tokyo Climb で「独立系」に分類している、チェーン展開していないジムを32店舗まとめました。ボルダリング専門の店舗から、リード壁やオートビレイを備えた店舗まで、設備も料金も店舗ごとに違います。',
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
        a: '公式サイトを確認した80店のうち78店でレンタルシューズの料金を確認できました。料金を確認できていない店舗もあるため、各店の詳細ページで確かめてください。',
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
