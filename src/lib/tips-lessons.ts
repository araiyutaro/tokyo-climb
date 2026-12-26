import type { ClimbTip } from './tips';

const SOURCE = {
  pump1: { label: 'PUMP1 川口「スクール」', url: 'https://pump-climbing.com/gym/pump1/school/' },
  pump2: { label: 'PUMP2 川崎「スクール」', url: 'https://pump-climbing.com/gym/pump2/school/' },
  baseCamp: { label: 'Base Camp Tokyo 江戸川橋「講習」', url: 'https://b-camp.jp/edogawabashi/lecture/' },
  runout: { label: 'RUNOUT 西国分寺「ボルダリング強化プログラム」', url: 'https://runout.info/boulderschool/' },
  qroche: { label: 'カルチェロッシュ「ウィークリーセッション」', url: 'https://q-roche.com/about/' },
  zero: { label: 'クライミングジム ゼロ さいたま', url: 'http://climbing-zero.com/gym/saitama/' },
  girigiri: { label: 'GIRI.GIRI「定期講習会」', url: 'https://climbing-girigiri.com/gym-info/training/' },
  bigrock: { label: 'ビッグロック 日吉店「スクール」', url: 'https://big-rock.jp/school' },
  energyKashiwa: { label: 'エナジークライミングジム 柏「初めての方へ」', url: 'https://nrg-climbing.jp/kashiwa/beginners/' },
  energy: { label: 'エナジークライミングジム「講習」', url: 'https://www.energy-climbing.co.jp/lesson/' },
  project: { label: 'クライミングジム プロジェクト「初回体験コース」', url: 'https://project-climbing.com/page-111/page-130/' },
  madrock: {
    label: 'マッドロック「初心者体験会」',
    url: 'https://www.bouldering-climbinggym-madrock.com/%E5%88%9D%E5%BF%83%E8%80%85%E4%BD%93%E9%A8%93%E4%BC%9A',
  },
  js: { label: 'J&S 池袋「スターターセット」', url: 'https://js-climbing.com/ikebukuro/starterset/' },
  beta: { label: 'BETA Climbing Gym「初めてパック＋“プラス”」', url: 'https://beta-climbing.com/lesson/hajimeteplus' },
  monolithe: {
    label: 'モノリス「50代60代からのボルダリングレッスン」',
    url: 'https://www.boulderinggym.jp/50%E4%BB%A360%E4%BB%A3%E3%81%8B%E3%82%89%E3%81%AE%E3%83%9C%E3%83%AB%E3%83%80%E3%83%AA%E3%83%B3%E3%82%B0%E3%83%AC%E3%83%83%E3%82%B9%E3%83%B3',
  },
  honatsugi: { label: 'Dボルダリング 本厚木「シニアスクール」', url: 'https://www.d-b-c.jp/senior_honatsugi/' },
  camelopardalis: { label: 'カメロパルダリス「初心者講習」', url: 'https://camelopardalis-tokyo.com/welcome/syosinnsya-kousyuu.html' },
  pocket: { label: 'クライミングジム POCKET「初めての方へ」', url: 'https://pocket-climbing.com/beginner/' },
} as const;

/** 大人向けの講習の記事。ジムごとの一覧は gym-lessons.ts から作る。 */
export const LESSON_TIPS: ClimbTip[] = [
  {
    slug: 'climbing-lessons-for-adults-tokyo',
    title: '大人のボルダリング教室・講習を比較｜東京・首都圏の無料講習・個人レッスン・ビレイ講習',
    shortTitle: '大人のボルダリング教室・講習の比較',
    description:
      '東京・首都圏のクライミングジムで大人が受けられる講習を、公式サイトの案内で比べます。講習料が無料の初心者講習、1回ごとの体験、マンツーマンレッスン、月謝のスクール、ロープのビレイ講習を、対象・料金・日時つきでまとめました。',
    category: 'beginner',
    tag: '講習・スクール',
    readingMinutes: 7,
    updatedAt: '2026-12-27',
    keywords: ['ボルダリング 教室 大人', 'ボルダリング スクール 大人 東京', 'ボルダリング 初心者講習', 'クライミング ビレイ講習 東京', 'ボルダリング マンツーマン'],
    summaryPoints: [
      '講習料がかからない講習を、21店舗の公式サイトで確認できた。予約がいらず、決まった曜日に行けば参加できるジムもある',
      '「無料」は講習料のこと。登録料・利用料・シューズのレンタル代は別にかかるジムがある',
      '個人レッスンの料金は時間も含まれるものも違う。利用料やレンタルを含む金額かどうかを先に見る',
      'ロープ・ビレイの講習は11店舗。中学生以下は受けられない講習や、トップロープの経験が条件の講習がある',
    ],
    sections: [
      {
        id: 'choose',
        heading: '目的で選ぶと、候補が絞れる',
        body: 'ジムの講習は、名前が似ていても中身が違います。安全の説明だけの15分のものもあれば、登り方を何回かに分けて習うものもあります。まず、何を教わりたいかを決めましょう。',
        bullets: [
          '一度だけ試したい：登録料・利用料・レンタルが入った体験コース。プロジェクト（横浜）は3,300円、エナジークライミングジム 柏は3,520円',
          '費用をかけずに登り方を習いたい：講習料が無料の講習。同じ曜日・時間に続けて開くジムなら、何度も通える',
          '人の目が気になる、自分に合わせて教わりたい：マンツーマンの個人レッスン',
          '仲間と続けたい：月謝のスクール。女性や50歳以上を対象にしたクラスもある',
          '高い壁をロープで登りたい：トップロープの体験から始めて、ビレイの講習に進む',
        ],
        sources: [SOURCE.project, SOURCE.energyKashiwa],
      },
      {
        id: 'free',
        heading: '無料の講習は、開催日と「別にかかるお金」を見る',
        body: '講習料が無料でも、ジムの利用料は別に払うのが基本です。初めてのジムなら、登録料とシューズのレンタル代も見込んでおきましょう。毎週決まった時間に開いているジムには、次の例があります。',
        bullets: [
          'RUNOUT 西国分寺：火・木・金曜20:00〜21:00と水曜15:00〜16:00。未経験でも参加でき、予約はいらない。祝日とホールド替えの期間は休み',
          'ゼロ さいたま：初心者講習は水曜20:00〜21:00。参加費は利用料に含まれる',
          'カルチェロッシュ（松戸）：団体レッスンのウィークリーセッションが水曜20:00〜21:30。申し込みはいらない',
          'GIRI.GIRI（西東京）：初心者講習会は日曜14:00〜15:00。予約が必要で、初回はシューズとハーネスのレンタルが無料',
          'PUMP1 川口：ボルダリング道場は、日曜16:00〜17:00が7級〜4級、水曜20:00〜21:00が4級〜2級の人向け',
        ],
        sources: [SOURCE.runout, SOURCE.zero, SOURCE.qroche, SOURCE.girigiri, SOURCE.pump1],
      },
      {
        id: 'price',
        heading: '料金は「何が含まれるか」をそろえて比べる',
        body: '同じ1回の講習でも、利用料やレンタルを含む金額と、講習だけの金額があります。講習だけの金額なら、そのジムの1日料金とレンタル代を足して比べてください。',
        bullets: [
          '含む例：カメロパルダリス（西立川）の初心者講習は1.5時間4,500円で、利用料とレンタル代込み。登録料は別',
          '含む例：マッドロック（八王子）の初心者体験会は1時間1,600円で、登録料とレンタル料込み',
          '含まない例：エナジークライミングジム 浦和のマンツーマンレッスンは1回2,500円で、利用料は別',
          '回数がまとまった例：J&S 池袋のスターターセットと、BETA（曙橋）の「初めてパック＋“プラス”」は、どちらもマンツーマン4回で13,200円。BETA は3か月以内に受け終える決まりで、残った回の返金はない',
        ],
        sources: [SOURCE.camelopardalis, SOURCE.madrock, SOURCE.energy, SOURCE.js, SOURCE.beta],
      },
      {
        id: 'rope',
        heading: 'ロープは「体験・ビレイ・リード」の順に進む',
        body: 'ロープの壁では、登る人の安全をもう1人がロープで確保します。これをビレイと呼びます。ロープクライミングの前に講習を受ける決まりのジムもあります。Base Camp Tokyo 江戸川橋の講習を例にすると、進み方は次のとおりです。',
        bullets: [
          'トップロープ体験：1時間1,100円。ボルダリングの経験があれば参加できる',
          'トップロープビレイ講習：1時間1,650円。トップロープの経験者が対象',
          'リードマスター講習：2時間を2回で14,520円。トップロープのビレイができる人が対象で、終日利用5回分のチケットがつく',
          'どれも利用料は別で、ビレイとリードの講習は中学生以下は受けられない',
          'ほかの例：PUMP1 川口とPUMP2 川崎は1講習3,300円（利用料は別）で、2人なら1人2,200円',
        ],
        tipBox: 'ほかのジムで講習を受けていても、初めて行くジムでビレイの技術を確認されることがあります。使える壁の条件は、行く前に公式サイトで確かめてください。',
        sources: [SOURCE.baseCamp, SOURCE.pocket, SOURCE.pump1, SOURCE.pump2],
      },
      {
        id: 'before-booking',
        heading: '申し込む前に確かめること',
        body: '講習の日時や料金は変わることがあります。次の5つを公式サイトか電話で確かめておくと、行ってから困りません。',
        bullets: [
          '予約がいるか、当日でも参加できるか。いつまでに申し込むか',
          '登録料・利用料・レンタル代は講習料に含まれるか',
          '対象の級や経験。「初心者」でも、一度は登ったことがある人を対象にする講習がある',
          '年齢の条件。未成年は保護者の同意が必要なことがある',
          '祝日・年末年始・ホールド替えの日に休みにならないか',
        ],
      },
    ],
    faqs: [
      {
        question: 'ボルダリングは講習を受けないと始められませんか？',
        answer:
          'ジムで違います。初めて利用する人に、ルールや登り方の説明や講習を受けてもらうジムがあります。ロープの壁は、登る前に講習を受ける決まりのジムもあります。初めての日は、説明の時間も見込んで早めに行くと、登る時間を長く取れます。',
      },
      {
        question: '50代・60代から始める人向けのスクールはありますか？',
        answer:
          'あります。モノリス 川越店の「大人のボルダリングクラブ」は50歳以上の初めての人や経験が少ない人が対象で、木曜14:00〜15:00の月3回、月謝10,560円です。Dボルダリング 本厚木のシニアスクールも50歳以上が対象で、月4回14,300円です。どちらも入る前に体験できます。持病や体の不安がある人は、始める前に医師に相談してください。',
      },
      {
        question: '1人でもロープクライミングの講習を受けられますか？',
        answer:
          '1人の料金と、2人以上の料金を分けて載せているジムがあります。PUMP1 川口とPUMP2 川崎は、1人なら1講習3,300円、2人なら1人2,200円です。ビッグロック 日吉店の「ルートクライミング体験会」は、ボルダリングの経験者でロープが初めての人が対象で、第1・第3土曜に開かれます（登録料と利用料は別）。',
      },
    ],
    relatedFeatureSlug: 'basecamp-dbouldering',
    relatedTipSlugs: ['bouldering-gym-registration-minor-consent', 'bouldering-first-time-guide', 'tokyo-lead-climbing-gyms-guide', 'solo-bouldering-tips-and-gym-picks', 'bouldering-pass-and-budget-guide'],
  },
];
