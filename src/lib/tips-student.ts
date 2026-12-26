import type { ClimbTip } from './tips';

const SOURCE = {
  pump: { label: 'PUMP・B-PUMP「料金」', url: 'https://pump-climbing.com/charge/' },
  pump1: { label: 'PUMP1 川口店', url: 'https://pump-climbing.com/gym/pump1/' },
  noborock: {
    label: 'NOBOROCK「料金プラン」',
    url: 'https://noborock-climbing.com/%e6%96%99%e9%87%91%e3%83%97%e3%83%a9%e3%83%b3/',
  },
  dbTachikawa: { label: 'Dボルダリング +Lead 立川', url: 'https://www.d-b-c.jp/top/tachikawa/' },
  dbYachiyo: { label: 'Dボルダリングプラス 八千代「料金」', url: 'https://www.d-b-c.jp/top/yachiyo/price/' },
  baseCamp: { label: 'Urban Base Camp 新宿「料金」', url: 'https://b-camp.jp/shinjuku/charge/' },
  headrock: { label: 'HEADROCK CLIMBING GYM「PRICE LIST」', url: 'https://headrock-climbing.com/price-list' },
  rockcraft: { label: 'ロッククラフト川越「ご利用案内・料金」', url: 'https://rockcraft.jp/service/' },
  energy: { label: 'エナジークライミングジム 浦和店', url: 'https://energy-climbing.co.jp/urawa/' },
  girigiri: { label: 'GIRI.GIRI「利用料金・時間」', url: 'https://climbing-girigiri.com/gym-info/fee-hours/' },
  boulcom: { label: 'BOULCOM 東京', url: 'https://boulcom.jp/tokyo/' },
  spider: { label: 'クライミングジム SPIDER', url: 'https://climbing-spider.com/menu/' },
  maru: { label: 'クライミングジム MARU', url: 'https://climbing-maru.com/' },
} as const;

export const STUDENT_TIPS: ClimbTip[] = [
  {
    slug: 'bouldering-student-price-tokyo',
    title: 'ボルダリングの学生料金を比較｜東京・首都圏のジムの学割と学生証の要否',
    shortTitle: 'ボルダリングの学生料金と学割',
    description:
      '東京・首都圏のボルダリングジムの学生料金を、公式サイトで確認した金額の安い順に一覧にしました。大学院生や専門学校生は対象か、30歳未満などの年齢の上限、学生証を毎回出すか、学生の月パスの料金もまとめています。',
    category: 'beginner',
    tag: '料金・学割',
    readingMinutes: 5,
    updatedAt: '2026-12-27',
    keywords: ['ボルダリング 学割', 'ボルダリング 学生 料金', 'ボルダリング 学生 東京', 'ボルダリング 大学生', 'ボルダリング 学生証'],
    summaryPoints: [
      '学生と一般の1日料金を両方確認できた69店舗では、どこも学生のほうが安い。中央値は学生1,650円、一般2,150円',
      '平日の1日料金がいちばん安いのは、大学・専門学生1,300円のジム（高校生も同じ料金）',
      '「学生」の範囲はジムごとに違う。大学院生や専門学校生を含むと書くジムもあれば、30歳未満などの年齢の上限があるジムもある',
      '学生証は、毎回見せるジム、年度ごとに一度のジム、初回だけのジムがある。持っていないと一般料金になることがある',
    ],
    sections: [
      {
        id: 'who',
        heading: '「学生」に入る人はジムごとに違う',
        body: '同じ「学生料金」でも、中学生から使えるジムと、大学生・専門学校生だけのジムがあります。高校生以下に別の料金を決めているジムでは、学生料金より安いことがあります。年齢の上限があるジムもあるので、社会人になってから大学や大学院に通っている人は先に確かめてください。',
        bullets: [
          'Dボルダリング +Lead 立川：中学生・高校生・専門学生・大学生・大学院生が対象',
          'Urban Base Camp 新宿：高校生・大学生（専門）が対象',
          'HEADROCK 菊川：「学生A」が大学生・大学院生・専門学生、「学生B」が高校生以下で、1日利用は学生Aが1,870円、学生Bが1,650円',
          'ロッククラフト川越：大学生・大学院生・専門学校生で、30歳未満の人。学生証と年齢を確認する',
          'エナジークライミングジム 浦和：学生料金は30歳未満まで',
          'GIRI.GIRI（西東京市）：学生証を持っている人は29歳まで',
          'Dボルダリングプラス 八千代：学生かどうかではなく、22歳以下の人が「U22」の料金になる。身分証を見せる',
        ],
        tipBox: '「女性・学生」のように、女性と学生が同じ料金のジムもあります。その場合、女性の学生が学生証を見せても、女性の料金からさらに安くはなりません。',
        sources: [SOURCE.dbTachikawa, SOURCE.baseCamp, SOURCE.headrock, SOURCE.rockcraft, SOURCE.energy, SOURCE.girigiri, SOURCE.dbYachiyo],
      },
      {
        id: 'student-id',
        heading: '学生証は毎回見せるジムと、初回だけのジムがある',
        body: '学生証の扱いは公式サイトに書かれています。通い慣れたジムでも、持っていく前提でいるほうが安心です。',
        bullets: [
          'NOBOROCK（全店共通の料金）：有効期限の付いた学生証を毎回見せる',
          'エナジークライミングジム 浦和：毎回見せる',
          'BOULCOM 東京：年度ごとに一度見せる',
          'クライミングジム SPIDER（麻布十番）：初回に持っていく。見せられないと一般料金になることがある',
          'クライミングジム MARU（川口）：初回の登録のときに持っていく',
        ],
        tipBox: '18歳未満の人が初めて行くときは、学生証とは別に、保護者が署名した書類が必要なジムがあります。必要な書類は、各ジムのページから公式サイトで確認してください。',
        sources: [SOURCE.noborock, SOURCE.energy, SOURCE.boulcom, SOURCE.spider, SOURCE.maru],
      },
      {
        id: 'limited',
        heading: '時間や曜日が合えば、さらに安い料金がある',
        body: '平日の昼間や決まった曜日だけ、学生の料金を下げているジムがあります。授業の空き時間に行ける人は、こちらのほうが安く済みます。',
        bullets: [
          'NOBOROCK：学生限定で、平日18:30まで890円。18:30を過ぎて登る場合は、1日利用料との差額を払う',
          'PUMP1 川口：大学生と高校生以下は、毎週金曜（祝祭日を除く）の「学生DAY」が1,100円',
        ],
        sources: [SOURCE.noborock, SOURCE.pump1],
      },
      {
        id: 'month',
        heading: '通うなら学生の月パスも比べる',
        body: '月パスにも学生料金があるジムの例です。1日料金で何回分になるかを計算すると、自分の通う回数で得かどうかが分かります。たとえばエナジー浦和は、9,500円を平日の学生料金1,650円で割ると、月6回で月パスのほうが安くなります。',
        bullets: [
          'NOBOROCK「のぼスク」（全店で使えるカード払いのパス）：女性・学生4,980円、男性6,980円。別に登録料8,000円がかかるが、3か月続けることに同意すると無料',
          'PUMP・B-PUMP「月会員」（1店舗だけ）：学生と高校生以下11,000円、一般14,960円。荻窪店は学生11,220円、一般15,950円',
          'エナジークライミングジム 浦和のフリーパス（その店だけ・1か月目）：大学生9,500円、一般14,000円',
          'クライミングジム MARU（川口）の月パス：大学・専門学生10,000円、一般13,500円',
          'GIRI.GIRI（西東京市）の月間パス：高校・大学生8,000円、一般12,000円',
        ],
        sources: [SOURCE.noborock, SOURCE.pump, SOURCE.energy, SOURCE.maru, SOURCE.girigiri],
      },
    ],
    faqs: [
      {
        question: '大学院生や専門学校生も、ボルダリングジムの学生料金を使えますか？',
        answer: 'ジムによります。Dボルダリング +Lead 立川、HEADROCK 菊川、ロッククラフト川越は、大学院生と専門学校生も対象だと公式サイトに書いています。ロッククラフト川越は30歳未満という条件もあります。',
      },
      {
        question: '学生証を忘れたらどうなりますか？',
        answer: '一般料金になることがあります。NOBOROCK は有効期限の付いた学生証を毎回見せるよう案内し、SPIDER（麻布十番）は見せられない場合に一般料金にすることがあるとしています。',
      },
      {
        question: '高校生は学生料金になりますか？',
        answer: '学生料金に高校生を含むジムと、高校生以下に別の料金を決めているジムがあります。HEADROCK 菊川やロッククラフト川越では、高校生は大学生より安い料金です。高校生は夜に登れる時間が決まっているジムもあるので、あわせて確認してください。',
      },
    ],
    relatedFeatureSlug: 'noborock',
    relatedTipSlugs: ['bouldering-gym-membership-ticket-rules', 'bouldering-gym-private-rental-group-discount', 'bouldering-gym-registration-minor-consent', 'bouldering-pass-and-budget-guide', 'bouldering-first-time-guide', 'solo-bouldering-tips-and-gym-picks'],
  },
];
