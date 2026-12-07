import { z } from 'zod';
import { EXTRA_CLIMB_TIPS } from './tips-extra';
import { EXTRA_CLIMB_TIPS_PART2 } from './tips-extra-2';

export const ClimbTipCategorySchema = z.enum(['beginner', 'gear', 'training']);
export type ClimbTipCategory = z.infer<typeof ClimbTipCategorySchema>;

export const CLIMB_TIP_CATEGORIES: ReadonlyArray<{
  id: ClimbTipCategory;
  label: string;
  description: string;
}> = [
  { id: 'beginner', label: '初心者入門', description: '服装・持ち物・初回費用・グレード・マナー' },
  { id: 'gear', label: 'シューズ・ギア', description: 'マイシューズ選び・チョーク・指皮ケア' },
  { id: 'training', label: '上達・ジム活用', description: 'ホールド替え巡回・練習メニューのコツ' },
] as const;

export const CLIMB_TIP_CATEGORY_MAP: Record<ClimbTipCategory, { label: string; description: string }> = {
  beginner: { label: '初心者入門', description: '服装・持ち物・初回費用・グレード・マナー' },
  gear: { label: 'シューズ・ギア', description: 'マイシューズ選び・チョーク・指皮ケア' },
  training: { label: '上達・ジム活用', description: 'ホールド替え巡回・練習メニューのコツ' },
};

export const ClimbTipSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(10),
  shortTitle: z.string().min(4),
  description: z.string().min(30),
  category: ClimbTipCategorySchema,
  tag: z.string().min(2),
  readingMinutes: z.number().int().min(1).max(15),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  keywords: z.array(z.string().min(1)).min(2),
  summaryPoints: z.array(z.string().min(1)).min(2),
  sections: z
    .array(
      z.object({
        id: z.string().min(1),
        heading: z.string().min(1),
        body: z.string().min(1),
        bullets: z.array(z.string().min(1)).optional(),
        tipBox: z.string().min(1).optional(),
      }),
    )
    .min(2),
  faqs: z
    .array(
      z.object({
        question: z.string().min(1),
        answer: z.string().min(1),
      }),
    )
    .min(2),
  relatedFeatureSlug: z.string().min(1),
  relatedTipSlugs: z.array(z.string().min(1)).min(2),
});

export type ClimbTip = z.infer<typeof ClimbTipSchema>;

const RAW_TIPS: ClimbTip[] = [
  {
    slug: 'bouldering-first-time-guide',
    title: 'ボルダリング初心者の持ち物・服装・初回料金相場＆1日の流れ完全ガイド',
    shortTitle: 'ボルダリング初心者の持ち物・服装・料金ガイド',
    description:
      '初めて東京のボルダリングジムへ行く方へ！動きやすい服装と靴下のルール、初回登録料＋利用料＋レンタルの相場（3,500〜4,500円）、受付から登るまでの流れを解説。',
    category: 'beginner',
    tag: '初回必須ガイド',
    readingMinutes: 4,
    updatedAt: '2026-12-01',
    keywords: ['ボルダリング 初心者 持ち物', 'ボルダリング 服装', 'ボルダリング 初回 料金 東京'],
    summaryPoints: [
      '持ち物は「動きやすい服・靴下・飲み物・タオル」だけ！シューズとチョークは現地レンタルOK',
      '東京の初回合計費用は「初回登録料（1,500円前後）＋利用料（2,000円前後）＋レンタル（500円前後）」＝約4,000円が相場',
      '予約不要で飛び込みOKのジムが大半。爪を短く切って行くと安全かつ登りやすい',
    ],
    sections: [
      {
        id: 'clothes',
        heading: 'おすすめの服装と持ち物（NG服装に注意）',
        body: 'ボルダリングは大きく足を上げたり壁に膝を擦ったりするため、伸縮性が高くチョーク（白い粉）が付いても気にならない服がベストです。',
        bullets: [
          'トップス：動きやすいTシャツや速乾ウェア',
          'ボトムス：ストレッチパンツ・ジョガーパンツ・ジャージ（ジーパンやスカートはNG）',
          '靴下：レンタルシューズ着用時に必須（薄手〜普通厚がフィットしやすい）',
          '事前準備：手足の爪を短く切り、指輪・腕時計・ネックレスは外しておく',
        ],
      },
      {
        id: 'cost-and-flow',
        heading: '初回費用の相場と当日の流れ',
        body: '受付で「初めてです」と伝えれば、どのジムでも10〜15分ほどのルール説明と簡単な登り方レクチャーをしてくれます。2回目以降は登録料が不要になり、1回2,000円前後で楽しめます。',
        tipBox: '初回は腕力だけで登ろうとすると30〜60分で前腕がパンパンになります。休憩を挟みながら1.5〜2時間くらい楽しむのがちょうど良いペースです。',
      },
    ],
    faqs: [
      {
        question: '1人で行っても浮きませんか？',
        answer: '東京のボルダリングジムは「おひとり様」が6〜7割以上を占める非常にソロ率が高いスポーツです。自分のペースで黙々と登れるので一人参加でもまったく問題ありません。',
      },
      {
        question: '運動神経や懸垂ができないと登れませんか？',
        answer: '懸垂が1回もできなくてもまったく大丈夫です！入門課題（8級〜6級）はハシゴを登る感覚で足を使って登れるように設計されています。',
      },
    ],
    relatedFeatureSlug: 'noborock',
    relatedTipSlugs: ['bouldering-grades-explained', 'climbing-gym-etiquette'],
  },
  {
    slug: 'bouldering-grades-explained',
    title: 'ボルダリングのグレード（8級〜1級・初段）目安＆初心者が5級を登る3つのコツ',
    shortTitle: 'ボルダリングのグレード目安＆5級攻略のコツ',
    description:
      'ジムのテープ色で分かれる8級〜初段の難易度目安を一覧解説！力任せを卒業して、初心者が最初の壁「5級〜4級」をスムーズに完登するための足遣いと重心のコツを紹介。',
    category: 'beginner',
    tag: 'ステップアップ',
    readingMinutes: 4,
    updatedAt: '2026-12-01',
    keywords: ['ボルダリング グレード 目安', 'ボルダリング 5級 コツ', 'ボルダリング 上達'],
    summaryPoints: [
      '初回の目標は8級〜6級！週1ペースで2〜3か月通うと多くの人が5級〜4級に到達する',
      '腕で引っ張らず「肘を伸ばしてぶら下がり、足の力（つま先）で立ち上がる」だけで疲労が激減',
      '壁から腰を離さない（おへそを壁に近づける）＆足先を見て静かにホールドへ置くのが上達の最短ルート',
    ],
    sections: [
      {
        id: 'grade-table',
        heading: '一般的な日本のジムグレード目安',
        body: 'ジムによって若干の辛口・甘口はありますが、東京の主要ジムでは概ね以下の感覚です。',
        bullets: [
          '8級〜7級（体験・入門）：初回で誰でも楽しめるハシゴ感覚の課題',
          '6級（初級）：ホールドの向きを意識し始めるステップ。初回〜数回目で完登可能',
          '5級〜4級（中級入口）：足限定（決まった足ホールドのみ使用）になり、ムーブの面白さが一気に開花',
          '3級〜1級（中上級）：体幹・指力・ダイナミックな動きが必要になる本格ゾーン',
          '初段以上（上級）：数年の継続トレーニングで到達するエキスパート領域',
        ],
      },
      {
        id: 'three-tips',
        heading: '初心者が一気に上手くなる3つの基本テクニック',
        body: '筋力よりも「体の使い方」を変えるだけで、同じ日のうちに1〜2グレード上の課題が登れるようになります。',
        bullets: [
          '1. 腕を曲げっぱなしにしない（手は伸ばして骨格で支える）',
          '2. 足の「親指の付け根（インサイドエッジ）」で点のように乗る',
          '3. 登る前に下から手順を想像する（オブザベーション）',
        ],
      },
    ],
    faqs: [
      {
        question: 'ジムによって同じ5級でも難しさが違うのはなぜですか？',
        answer: 'グレードに全国統一基準はなく、B-PUMP荻窪などの競技志向ジムはやや辛口（難しめ）、初心者歓迎の店舗は登りやすい設定など個性があります。複数ジムを回ると偏りなく強くなれます。',
      },
      {
        question: 'どのくらいの頻度で通うと上達しますか？',
        answer: '指や筋肉の回復（超回復）を考えると、最初は「週1〜2回（中2〜3日空ける）」がケガを防ぎつつ最も効率よく伸びる理想ペースです。',
      },
    ],
    relatedFeatureSlug: 'near-station',
    relatedTipSlugs: ['bouldering-first-time-guide', 'first-climbing-shoes-guide'],
  },
  {
    slug: 'climbing-gym-etiquette',
    title: 'クライミングジムの安全ルール＆マナー完全版（落下範囲・順番・チョーク）',
    shortTitle: 'クライミングジムの安全ルール＆マナー',
    description:
      '初心者が知っておきたいボルダリングジムの鉄則マナーを厳選！登っている人の下に入らない落下予測、スタート前の譲り合い、マット上での休憩NGなど安全に楽しむコツ。',
    category: 'beginner',
    tag: '安全・マナー',
    readingMinutes: 3,
    updatedAt: '2026-12-01',
    keywords: ['ボルダリング マナー', 'クライミングジム ルール', 'ボルダリング 危険 落下'],
    summaryPoints: [
      '最重要ルールは「登っている人の真下・軌道（落下予想エリア）には絶対に入らない」こと',
      '隣の課題とルートが交差しそうなときは、先に登っている人が降りるまで待ってからスタートする',
      'マットの上は落下エリアなので、座り込んでの休憩や荷物・スマホ・飲み物の放置はNG',
    ],
    sections: [
      {
        id: 'safety-first',
        heading: 'ケガを防ぐ3大安全ルール',
        body: 'ボルダリングはロープを使わず高さ3〜4mからマットへ飛び降りるスポーツのため、周囲の確認が何より大切です。',
        bullets: [
          '他の人が登っている壁の下を横切らない（必ずマットの外側を通る）',
          '降りるときは可能な限り下のホールドを使ってクライムダウンし、足元を確認してから両足で着地',
          '同じ壁で他の人と進路が交差する場合は、先に登り始めた人が優先',
        ],
      },
      {
        id: 'courtesy',
        heading: '気持ちよく登るためのスマートなマナー',
        body: '混雑する平日夜でも譲り合いを心がけると、自然と常連さんとも良い空気でセッションできます。',
        bullets: [
          '同じ課題を何度も連続トライせず、1〜2回落ちたら一度マット外へ下がって次の人に譲る',
          'チョークバッグをマット上に置きっぱなしにしない（蹴って粉が舞う原因になります）',
          '他人の課題の攻略法（ムーブ）を頼まれる前にネタバレしない',
        ],
      },
    ],
    faqs: [
      {
        question: '他の人が登っている姿を動画撮影してもいいですか？',
        answer: '自分自身のトライを三脚等で撮影するのはOKのジムが多いですが、他の方が大きく映り込まないよう配慮し、SNS投稿時はプライバシーに注意しましょう。',
      },
      {
        question: 'ホールドが白く滑るのですが、ブラシを使ってもいいですか？',
        answer: 'はい、ジムに備え付けのホールドブラシでチョークや皮脂を落とす（ブラッシング）のはむしろ推奨される良いマナーです。',
      },
    ],
    relatedFeatureSlug: 'independent',
    relatedTipSlugs: ['bouldering-first-time-guide', 'hold-change-strategy'],
  },
  {
    slug: 'hold-change-strategy',
    title: 'ホールド替え（セット替え）前後の楽しみ方！東京ジム巡回ルーティン術',
    shortTitle: 'ホールド替えの楽しみ方＆東京ジム巡回術',
    description:
      'ボルダリングジムの「ホールド替え（ルートセット）」とは？セット直後の新品フリクションを狙う楽しみ方、宿題回収のタイミング、東京70店舗の効率的な巡回術を解説。',
    category: 'training',
    tag: 'ジム活用術',
    readingMinutes: 3,
    updatedAt: '2026-12-01',
    keywords: ['ボルダリング ホールド替え', 'ルートセット 東京', 'ボルダリング ジム 巡回'],
    summaryPoints: [
      'ホールド替え＝壁のホールドをすべて外して高圧洗浄し、セッターが新しい課題を作り直す一大イベント',
      '「セット前日までの宿題回収」と「セット翌日〜1週間の新品フリクション（最高にフリクションが良い状態）」が2大ピーク！',
      'Tokyo Climbのホールド替え速報を使えば、毎週どこかの「替え立てジム」をピンポイントで狙える',
    ],
    sections: [
      {
        id: 'before-after',
        heading: 'セット前とセット後、それぞれの醍醐味',
        body: '東京の主要ジムは1〜2か月ごとに壁ごと（または全面）のホールド替えを行います。',
        bullets: [
          'セット前（ラスト1週間）：あと少しで登れなかった「宿題課題」を落とし切る燃える期間！',
          'セット直後（翌営業日〜1週間）：洗いたてホールドの新品フリクション＆誰も答えを知らないオンサイト（一撃）勝負が最高に楽しい',
        ],
      },
      {
        id: 'routine',
        heading: '東京のホームジム＋遠征ジムの上手な組み合わせ',
        body: 'ホームジム（通いやすい駅近店）がホールド替え休業の日に、近隣の別チェーンへ遠征する「2〜3拠点ローテーション」を作ると、休業日に無駄足にならず上達スピードも加速します。',
      },
    ],
    faqs: [
      {
        question: 'ホールド替えの日は完全に登れないのですか？',
        answer: '全面セットの場合は終日休業ですが、1面ずつの部分セットの場合は「対象壁のみ立入禁止・他の壁は通常営業」というジムも多数あります。本サイトのホールド替え速報で詳細を確認できます。',
      },
      {
        question: 'セット直後は混雑しますか？',
        answer: '人気店の全面セット明けの初日夜や最初の週末は非常に賑わいます。落ち着いて新作を触りたいならセット明け2〜3日後の平日昼・夜遅めが狙い目です。',
      },
    ],
    relatedFeatureSlug: 'bpump',
    relatedTipSlugs: ['bouldering-grades-explained', 'climbing-gym-etiquette'],
  },
  {
    slug: 'first-climbing-shoes-guide',
    title: '初めてのマイシューズ選び完全ガイド｜卒業タイミング・サイズ感・予算相場',
    shortTitle: '初めてのクライミングシューズ選びガイド',
    description:
      'レンタルシューズからマイシューズへ買い替えるベストタイミング、フラットソールとダウントゥの違い、失敗しない試し履きサイズ感の選び方、予算相場（1.2〜1.8万円）を解説。',
    category: 'gear',
    tag: 'ギア選び',
    readingMinutes: 4,
    updatedAt: '2026-12-01',
    keywords: ['クライミングシューズ 初心者 選び方', 'ボルダリング マイシューズ サイズ', 'ボルダリング シューズ 相場'],
    summaryPoints: [
      '買い替えの目安は「通算3〜5回通って楽しいと感じた時」または「5級に挑戦し始めた時」',
      '最初の1足は靴底が平らで履き心地が優しい「フラットソール＋ベルクロ（マジックテープ）式」が鉄板',
      'サイズは普段靴より無理に攻めすぎず、「つま先が少し曲がって隙間なくフィットし、痛すぎない」くらいがベスト',
    ],
    sections: [
      {
        id: 'why-my-shoes',
        heading: 'マイシューズに変えるだけで劇的に登れる理由',
        body: 'レンタルシューズは耐久性重視の硬いラバーでつま先が丸くなっていますが、マイシューズはグリップ力の高い専用ラバーと鋭いエッジにより、小さな足ホールドに嘘のように立ち込めるようになります。レンタル代（毎回400円前後）も浮きます。',
      },
      {
        id: 'how-to-choose',
        heading: '失敗しない最初の1足の選び方',
        body: 'ネット通販だけでサイズを当て切るのは難しいため、最初の1足は必ず大型ジム併設ショップやクライミング専門店で試し履きして購入するのがおすすめです。',
        bullets: [
          '予算目安：エントリーモデル 12,000円〜18,000円前後',
          '形状：クセのない「フラットソール」（ダウントゥの上級モデルは2足目以降でOK）',
          '留め具：脱ぎ履きが楽な「ベルクロ（面ファスナー）」タイプが圧倒的に快適',
        ],
      },
    ],
    faqs: [
      {
        question: 'マイシューズは素足で履きますか？靴下を履きますか？',
        answer: 'どちらでもOKです！最近は薄手のクライミング専用ソックスを履く人が非常に多く、臭い予防や靴擦れ防止にもなるため初心者には靴下着用がおすすめです。',
      },
      {
        question: '1足どれくらいの期間もちますか？',
        answer: '週1〜2回のペースなら約半年〜1年ほど持ちます。つま先のラバーに穴が空く前に「リソール（ソール張り替え修理）」に出すと長く愛用できます。',
      },
    ],
    relatedFeatureSlug: 'rocky',
    relatedTipSlugs: ['chalk-and-skincare-tips', 'bouldering-grades-explained'],
  },
  {
    slug: 'chalk-and-skincare-tips',
    title: '液体チョーク vs 粉チョークの違い＆指皮ケア・テーピングの基本',
    shortTitle: 'チョークの選び方＆指皮ケア・テーピング術',
    description:
      '手汗によるスリップを防ぐ液体チョークと粉チョークの使い分け、ジムごとの粉チョーク規制、指皮がヒリヒリしたときの保湿ケアとテーピングの巻き方をわかりやすく解説。',
    category: 'gear',
    tag: 'チョーク＆ケア',
    readingMinutes: 3,
    updatedAt: '2026-12-01',
    keywords: ['ボルダリング 液体チョーク 粉チョーク', 'クライミング 指皮 ケア', 'ボルダリング テーピング'],
    summaryPoints: [
      '手汗をしっかり止める下地に「液体チョーク」、登る直前の仕上げに「粉チョーク（またはチョークボール）」の併用が最強',
      '都心の一部ジムでは飛散防止のため「粉チョーク禁止（液体・チョークボールのみOK）」のルールがあるため事前確認が必要',
      '登り終わった直後に手を洗ってハンドクリームで保湿すると、指皮の回復スピードが段違いに早くなる',
    ],
    sections: [
      {
        id: 'liquid-vs-powder',
        heading: '液体チョークと粉チョーク、最初どっちを買うべき？',
        body: '初めてマイチョークを持つなら、カバンが汚れずどのジムでも使える「液体チョーク（1,000〜1,800円前後）」が1本あると非常に便利です。本格的に通い始めたら置き型チョークバッグ＋チョークボールを追加すると快適です。',
      },
      {
        id: 'skincare',
        heading: 'マメ・皮剥けを防ぐアフターケア',
        body: 'チョークの主成分（炭酸マグネシウム）は手の油分を強く奪うため、登った後にそのまま放置するとひび割れや皮剥けの原因になります。',
        bullets: [
          '退館前に石鹸でチョークを綺麗に洗い流し、クライミング用バームやハンドクリームで保湿',
          '指の関節が少し痛む・皮が薄くなったら、無理せず非伸縮テーピング（幅12mm〜19mm）で保護して終了する',
        ],
      },
    ],
    faqs: [
      {
        question: '初心者は最初からマイチョークを買う必要がありますか？',
        answer: '初回〜数回はジムのレンタルチョーク（100〜300円）で十分です。月2回以上通うようになったらマイ液体チョークを買うとすぐ元が取れます。',
      },
      {
        question: 'チョークで服が白くなったら洗濯で落ちますか？',
        answer: 'はい、通常の洗濯で綺麗に落ちます。ただし黒っぽいウェアは着用中に白く目立ちやすいため、気になる方はグレー系や速乾素材がおすすめです。',
      },
    ],
    relatedFeatureSlug: 'basecamp-dbouldering',
    relatedTipSlugs: ['first-climbing-shoes-guide', 'bouldering-first-time-guide'],
  },
];

const VALIDATED_TIPS: readonly ClimbTip[] = [
  ...RAW_TIPS,
  ...EXTRA_CLIMB_TIPS,
  ...EXTRA_CLIMB_TIPS_PART2,
].map((t) => ClimbTipSchema.parse(t));
const TIP_BY_SLUG = new Map(VALIDATED_TIPS.map((t) => [t.slug, t]));

export function getAllClimbTips(): ClimbTip[] {
  return [...VALIDATED_TIPS];
}

export function getClimbTipBySlug(slug: string): ClimbTip | undefined {
  return TIP_BY_SLUG.get(slug);
}

export function filterClimbTips(category: ClimbTipCategory | 'all', query: string): ClimbTip[] {
  const q = query.trim().toLowerCase();
  return VALIDATED_TIPS.filter((tip) => {
    if (category !== 'all' && tip.category !== category) return false;
    if (!q) return true;
    const hay = `${tip.title} ${tip.shortTitle} ${tip.description} ${tip.keywords.join(' ')}`.toLowerCase();
    return hay.includes(q);
  });
}

export function getRelatedClimbTips(tip: ClimbTip): ClimbTip[] {
  return tip.relatedTipSlugs
    .map((slug) => TIP_BY_SLUG.get(slug))
    .filter((item): item is ClimbTip => item !== undefined && item.slug !== tip.slug);
}

export function buildClimbTipArticleJsonLd(tip: ClimbTip, siteUrl: string) {
  const base = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: tip.title,
    description: tip.description,
    datePublished: tip.updatedAt,
    dateModified: tip.updatedAt,
    mainEntityOfPage: `${base}/tips/${tip.slug}`,
    author: { '@type': 'Organization', name: 'Tokyo Climb', url: base },
    publisher: { '@type': 'Organization', name: 'Tokyo Climb', url: base },
  };
}

export function buildClimbTipFaqJsonLd(tip: ClimbTip) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tip.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
