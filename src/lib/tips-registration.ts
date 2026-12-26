import type { ClimbTip } from './tips';

const SOURCE = {
  pumpOgikubo: { label: 'B-PUMP 荻窪「お子様のご利用」', url: 'https://pump-climbing.com/gym/bpump/kids/' },
  noborockShibuya: { label: 'NOBOROCK 渋谷店', url: 'https://noborock-climbing.com/program/shibuya/' },
  baseCamp: { label: 'Base Camp 新宿「ビジター」', url: 'https://b-camp.jp/shinjuku/visitor/' },
  dbouldering: { label: 'Dボルダリング「誓約書」', url: 'https://www.d-b-c.jp/seiyaku-dl/' },
  dboulderingBeginner: { label: 'Dボルダリング +Lead 立川「初めての方へ」', url: 'https://www.d-b-c.jp/top/tachikawa/beginner/' },
  everfree: { label: 'EVERFREE「保護者の同意」', url: 'https://everfree-climbing.com/consent/' },
  rocky: { label: 'ロッキー「キッズ」', url: 'https://www.rockyclimbing.com/kids/' },
  maru: { label: 'クライミングジム MARU', url: 'https://climbing-maru.com/' },
  rockcraft: { label: 'ロッククラフト川越', url: 'https://rockcraft.jp/service/' },
  mitaka: { label: '三鷹ジム「お子様のご利用」', url: 'http://mitakagym.com/kidsriyou/2018/07/10/' },
  underground: { label: 'UNDERGROUND「料金・登録」', url: 'https://underground-climb.com/price/' },
  boulcom: { label: 'BOULCOM 東京店', url: 'https://boulcom.jp/tokyo/' },
  nextgen: { label: 'NEXT GEN「料金」', url: 'https://www.nextgen-bouldering.com/price' },
  rocklands: { label: 'ROCKLANDS「子どもは何歳から」', url: 'https://www.rocklands.tokyo/post/climbing-kids-age' },
  spider: { label: 'スパイダー「初めての方へ」', url: 'https://climbing-spider.com/kuraimingu-shoshinsha/' },
  monolithe: {
    label: 'モノリス「事前会員登録」',
    url: 'https://www.boulderinggym.jp/%E4%BA%8B%E5%89%8D%E4%BC%9A%E5%93%A1%E7%99%BB%E9%8C%B2',
  },
  runout: { label: 'RUNOUT「よくある質問」', url: 'https://runout.info/question/' },
} as const;

/** 初回の登録と未成年の同意書の記事。ジムごとの一覧は gym-registration.ts から作る。 */
export const REGISTRATION_TIPS: ClimbTip[] = [
  {
    slug: 'bouldering-gym-registration-minor-consent',
    title: 'ボルダリングジムの初回登録と未成年の同意書｜子どもだけで行けるのは何年生から？東京・首都圏80店',
    shortTitle: '初回登録と未成年の同意書・子どもだけの利用',
    description:
      'ボルダリングジムに初めて行くときの登録の流れと、18歳未満に必要な保護者の署名・同意書をまとめました。中学生や高校生が友達だけで行けるか、東京・首都圏80店の条件を公式サイトで確認して一覧にしています。',
    category: 'beginner',
    tag: '登録・同意書',
    readingMinutes: 7,
    updatedAt: '2026-12-27',
    keywords: ['ボルダリング 同意書 未成年', 'ボルダリング 中学生だけ', 'ボルダリング 高校生 保護者 同意', 'ボルダリング 何歳から', 'ボルダリング 初回登録'],
    summaryPoints: [
      '未成年の登録に保護者の署名・同意が要ることを、80店のうち62店の公式サイトで確認できた。用紙をダウンロードできるジムなら、記入して持っていける',
      '保護者なしで行けるのは、80店のうち41店が中学生から、29店が高校生から。小学校の途中の学年から行けるジムも2店ある',
      '中学生だけで行けるジムでも、初回は保護者の来店が必要なことがある。夜は、学年ごとに利用できる時間が決まっているジムがある',
      '事前にWebやアプリで登録しておくと、受付が早く済むジムがある',
    ],
    sections: [
      {
        id: 'flow',
        heading: '初めての日の登録は、4つの手順で進む',
        body: '初めて行くジムでは、登る前に会員登録をします。同じ会社のジムでも、店舗ごとに手続きが要ることがあります。細かい順番は違いますが、することは次の4つです。',
        bullets: [
          '名前や連絡先を登録する：受付で用紙に書くジム、店内のQRコードをスマートフォンで読むジム、来店前にWebやアプリで済ませられるジムがある',
          '誓約書や利用規約を読んで、署名か同意をする：けがの危険や禁止事項が書かれているので、読んでから進む',
          '登録料と利用料を払う：金額は、各ジムのページの料金欄で確認できる',
          'ルールの説明を受ける：課題の見方や、危険を避けるための決まりを聞いてから登り始める',
        ],
        tipBox:
          'NOBOROCK は会員登録で身分証の提示が必要です。Base Camp 新宿は、事前にWebで登録しても14日を過ぎると登録し直しになります。早く登録しすぎないようにしましょう。',
        sources: [SOURCE.noborockShibuya, SOURCE.baseCamp],
      },
      {
        id: 'consent',
        heading: '未成年の同意は「署名した紙を持参」だけではない',
        body: '18歳未満の人には、本人の登録とは別に保護者の同意が要るジムがあります。同意の取り方はジムで違い、その場で電話をかけても認められないことがあります。家を出る前に、どの方法かを確かめてください。',
        bullets: [
          '署名した用紙を持参する：B-PUMP・PUMP の5店とDボルダリングは、公式サイトに用紙がある。NOBOROCK は印刷した誓約書に署名をもらって持参し、電話での確認は認めていない',
          '保護者と一緒に来店する：MARU（川口）は18歳未満の初回は保護者と来店する。ロッククラフト川越は、高校生でも初回は保護者か引率者と来店する。三鷹ジムも、18歳未満は初回の登録に保護者が一緒に行く',
          'メールで同意する：EVERFREE（四谷）は、会員登録のときに保護者へ同意用のリンクが届く。リンクの期限は30分なので、保護者がすぐ操作できるときに登録する',
          '登録したことで同意したとみなす：ロッキーは、18歳未満が会員登録をすると、保護者も誓約事項に同意したものとして扱う。RUNOUT（西国分寺）も、本人が誓約書に記入した時点で保護者の了承があるものとして扱う',
        ],
        tipBox:
          '署名が要らないジムに行くときも、誓約書の内容は保護者と一緒に読んでおきましょう。登録した時点で、保護者も同意したことになるためです。',
        sources: [SOURCE.pumpOgikubo, SOURCE.dbouldering, SOURCE.noborockShibuya, SOURCE.maru, SOURCE.rockcraft, SOURCE.mitaka, SOURCE.everfree, SOURCE.rocky, SOURCE.runout],
      },
      {
        id: 'age-line',
        heading: '同意書が要る年齢は「18歳未満」とは限らない',
        body: '同意書が必要な年齢は、ジムの決まりによって違います。18歳の高校3年生や、18歳・19歳の人は特に気をつけてください。',
        bullets: [
          'モノリス（川越）：20歳未満の登録に、保護者の同意書が必要',
          'NOBOROCK：高校生を含む18歳以下が対象',
          'NEXT GEN（新座）：18歳未満に加えて、高校に在学中の人も承諾書が必要',
        ],
        sources: [SOURCE.monolithe, SOURCE.noborockShibuya, SOURCE.nextgen],
      },
      {
        id: 'alone',
        heading: '友達だけで行くなら、学年・初回・時間の3つを見る',
        body: '中学生だけ、高校生だけで行けるかは、同伴が要る学年だけでは決まりません。初回の条件と、利用できる時間もあわせて確かめてください。',
        bullets: [
          '学年：Dボルダリングは、中学生と高校生は保護者の同伴がいらない。NEXT GEN は中学生も同伴が必要だが、ジムの「1人利用の資格」を取ると付き添いなしで利用できる',
          '初回：ROCKLANDS（葛西）は、中学生は初回だけ保護者の同伴が必要',
          '時間：ROCKLANDS は、中学生が保護者なしで利用できるのは19時まで。BOULCOM は、保護者の同伴がなければ中学生は20時、高校生は22時まで',
          '18歳未満は同伴が必要なジムもある：スパイダー（麻布十番）は、高校生でも18歳未満なら保護者と一緒に行く',
        ],
        sources: [SOURCE.dboulderingBeginner, SOURCE.nextgen, SOURCE.rocklands, SOURCE.boulcom, SOURCE.spider],
      },
      {
        id: 'guardian',
        heading: '付き添いは「親なら誰でもよい」とは限らない',
        body: '祖父母やきょうだい、友達の親が連れて行くときは、付き添える人の条件も見ておきましょう。付き添いの人数が足りずに入れない、ということを防げます。',
        bullets: [
          'Dボルダリングは、小学生以下に付き添う保護者を実の親に限っている',
          'Base Camp 新宿は、20歳以上の保護者か引率者が付き添う。当日の付き添いが親でないときは、親が署名した誓約書を持参する',
          'NOBOROCK は、高校生を除く18歳以上が付き添い、保護者1人につき子ども2人まで',
          'UNDERGROUND（十条）は、付き添う保護者も利用したことのある人に限る。初めてなら、子どもと一緒に講習を受ける',
        ],
        sources: [SOURCE.dbouldering, SOURCE.baseCamp, SOURCE.noborockShibuya, SOURCE.underground],
      },
    ],
    faqs: [
      {
        question: '同意書を忘れたら、その場で電話をして登れますか？',
        answer:
          'ジムによって違います。NOBOROCK は電話での確認を認めていません。B-PUMP 荻窪は、18歳未満の初回に保護者が署名した利用確認書がないと利用できないと案内しています。忘れたときは、行く前にジムへ相談してください。',
      },
      {
        question: '中学生だけでボルダリングジムに行けますか？',
        answer:
          '行けるジムがあります。このサイトで公式の案内を確認した80店のうち、41店は中学生から保護者なしで利用できます。ただし、初回は保護者の来店や署名が必要なことがあります。利用できる時間が大人より短いジムもあります。',
      },
      {
        question: '18歳になった高校生も、保護者の同意が必要ですか？',
        answer:
          'ジムの決まりによります。「18歳未満」が対象のジムのほかに、NOBOROCK のように高校生を含む18歳以下を対象にするジムや、NEXT GEN のように高校に在学中なら承諾書が必要なジムがあります。',
      },
      {
        question: '一度登録すれば、同じチェーンのほかの店でも使えますか？',
        answer:
          '登録の扱いはチェーンで違います。登録料が全店共通のところと、店舗ごとにかかるところがあります。未成年は、店舗ごとに誓約書が必要かも、行く店舗に確かめてください。',
      },
    ],
    relatedFeatureSlug: 'near-station',
    relatedTipSlugs: ['bouldering-gym-membership-ticket-rules', 'bouldering-injury-accident-insurance', 'bouldering-gym-private-rental-group-discount', 'bouldering-first-time-guide', 'kids-and-family-bouldering-tokyo', 'bouldering-student-price-tokyo', 'solo-bouldering-tips-and-gym-picks'],
  },
];
