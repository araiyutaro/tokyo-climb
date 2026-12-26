import type { ClimbTip } from './tips';

const SOURCE = {
  boulcom: { label: 'BOULCOM 東京店', url: 'https://boulcom.jp/tokyo/' },
  rocky: { label: 'ROCKY「団体予約割・貸切利用」', url: 'https://www.rockyclimbing.com/group/' },
  jam: { label: 'ジャムセッション 三鷹「貸切営業（完全貸切）」', url: 'https://xn--xckbj6a9jra6a4gy403a4b6j.com/page-3141' },
  westrock: { label: 'WESTROCK「団体・貸切利用」', url: 'https://www.westrock-climbing.com/group/' },
  madrock: { label: 'マッドロック「CLIMBING GYM」', url: 'https://www.bouldering-climbinggym-madrock.com/climbing-gym' },
  camelopardalis: { label: 'カメロパルダリス「貸切利用について」', url: 'https://camelopardalis-tokyo.com/about-us/kasikiri.html' },
  js: { label: 'J&S 池袋「貸切利用について」', url: 'https://js-climbing.com/ikebukuro/private-use/' },
  beta: { label: 'BETA Climbing Gym「貸切」', url: 'https://beta-climbing.com/rent' },
  dbouldering: { label: 'Dボルダリング「撮影・貸切利用・団体割のご案内」', url: 'https://www.d-b-c.jp/top/rental/' },
  stonemagic: { label: 'ストーンマジック「ご利用ガイド」', url: 'https://stonemagic.jp/guide/' },
  iruma: { label: 'Base Camp 入間「団体体験クライミングについて」', url: 'https://b-camp.jp/iruma/grouptrial/' },
} as const;

/** 貸切・団体割引の記事。ジムごとの一覧は gym-groups.ts から作る。 */
export const GROUP_TIPS: ClimbTip[] = [
  {
    slug: 'bouldering-gym-private-rental-group-discount',
    title: 'ボルダリングジムの貸切・団体割引｜会社・サークルで使える東京・首都圏のジムと料金',
    shortTitle: '貸切・団体割引のあるジム',
    description:
      '東京・首都圏のボルダリングジムを、会社のレクリエーションやサークル、友人の集まりで使うときの案内をまとめました。貸切の料金と時間帯、団体割引になる人数、予約の期限を、公式サイトの記載で比べます。',
    category: 'beginner',
    tag: '貸切・団体',
    readingMinutes: 6,
    updatedAt: '2026-12-27',
    keywords: ['ボルダリング 貸切 東京', 'ボルダリング 団体割引', 'ボルダリング サークル 東京', 'ボルダリング 会社 イベント', 'クライミングジム 貸切 料金'],
    summaryPoints: [
      '公式サイトで貸切の案内があるジムは36店舗。料金まで載せているジムと、問い合わせが必要なジムがある',
      '料金の決め方は、時間で決まる・人数で決まる・通常の利用料だけで貸し切れる、の3つに分かれる',
      '貸し切れる時間は、平日の午前や営業時間の前後に限るジムがある。夜や週末に使いたいときは、時間帯を先に見る',
      '登録料とシューズのレンタル代は、貸切の料金に入るジムと、別に払うジムがある',
    ],
    sections: [
      {
        id: 'price',
        heading: '貸切の料金は、3つの決め方で比べる',
        body: '同じ「貸切」でも、時間で払うジムと人数で払うジムがあります。集まる人数が決まっていないときは、人数が減っても困らない決め方のジムを選ぶと安心です。',
        bullets: [
          '時間で決まる：ROCKYは1時間20,000円（税込）で、10:00に始めるか23:00に終えるかのどちらか。BOULCOM 東京は時間あたり49,500円〜71,500円で、最低2時間',
          '人数で決まる：J&S 池袋は10名以上で1人2,000円（税別）、2時間。入会金とレンタルシューズを含む',
          '通常の利用料で貸し切れる：WESTROCKは平日の午前に15名以上。マッドロックは15名以上で、平日の昼か日曜の午前',
          '少人数でも貸し切れる：ジャムセッション 三鷹は平日11:00〜14:00に、4名分の利用料込みで9,800円（税別）',
          'まとめて払う：カメロパルダリスは15名まで2時間33,000円で、利用料とレンタル料を含む',
        ],
        tipBox: '「税別」と「税込」が混ざっています。見積もりを比べるときは、税込の合計にそろえてください。',
        sources: [SOURCE.rocky, SOURCE.boulcom, SOURCE.js, SOURCE.westrock, SOURCE.madrock, SOURCE.jam, SOURCE.camelopardalis],
      },
      {
        id: 'group',
        heading: '貸し切らずに、団体割引で行く',
        body: 'ほかのお客さんと一緒に登る形なら、割引だけを使えるジムがあります。割引になる人数はジムで違います。',
        bullets: [
          'WESTROCK：20名以上で10％、30名以上で15％の割引',
          'ストーンマジック（相模原）：同時に受付をすると、3〜4名で当日券が15％、5名以上で20％の割引。トップページでは、会員が同時に入場する場合と案内している',
          'ROCKY：団体予約割がある。金額と人数の条件は、予約の電話で確かめる',
          'Dボルダリング：定期的に使う団体は、利用料の割引を相談できる',
          'Base Camp 入間：10名以上で、インストラクターが付く団体体験を申し込める',
        ],
        sources: [SOURCE.westrock, SOURCE.stonemagic, SOURCE.rocky, SOURCE.dbouldering, SOURCE.iruma],
      },
      {
        id: 'booking',
        heading: '予約の期限とキャンセル料',
        body: '人数が多いと、貸し切らないときでも連絡が必要なことがあります。日程が決まったら、期限から逆算して動きましょう。',
        bullets: [
          '1か月前まで：J&S 池袋。人数分の半額を先に払い、キャンセルしても返金されない',
          '3週間前まで：マッドロック。2週間前まで：WESTROCK。1週間前まで：ROCKY。4日前まで：ジャムセッション 三鷹',
          'キャンセル料：BOULCOMは31日前まで無料。30日前から8日前は利用料の25％、7日前から2日前は50％、前日と当日は100％',
          '貸し切らなくても連絡が必要：BETA（曙橋）とマッドロックは、10名以上なら事前に連絡する。BETAは15名以上なら貸切での利用を頼んでいる',
        ],
        sources: [SOURCE.js, SOURCE.madrock, SOURCE.westrock, SOURCE.rocky, SOURCE.jam, SOURCE.boulcom, SOURCE.beta],
      },
      {
        id: 'prepare',
        heading: '幹事が前もって確かめること',
        body: '当日の受付は、人数分の登録で時間がかかります。申し込むときに、次のことをまとめて聞いておくと進めやすくなります。',
        bullets: [
          '登録料とシューズ・チョークのレンタル代が、料金に含まれるか',
          '誓約書を事前に配れるか。18歳未満がいる場合は、保護者の署名や同伴が必要か',
          '初めての人への説明を頼めるか。ROCKYは1時間2,000円（税込）でインストラクターを付けられる。WESTROCKとマッドロックは、進行の手伝いを相談できる',
          '参加する人の足のサイズ。人数分のシューズがそろうかを確かめる',
          '飲食の持ち込みができるか。BOULCOM、カメロパルダリス、Dボルダリングは持ち込める',
          'お酒を飲む予定があるなら、登り終わったあとにする',
        ],
        sources: [SOURCE.rocky, SOURCE.westrock, SOURCE.madrock, SOURCE.boulcom, SOURCE.camelopardalis, SOURCE.dbouldering],
      },
    ],
    faqs: [
      {
        question: 'ボルダリングジムは何人から貸し切れますか？',
        answer:
          'ジムで違います。J&S 池袋は10名以上、WESTROCKとマッドロックは15名以上です。ジャムセッション 三鷹は、4名分の利用料を含む料金で、平日の昼に1グループだけで使えます。WESTROCKは、15名に足りない人数分として1人1,100円（税込）を払えば利用できます。',
      },
      {
        question: 'サークルの練習で、毎回同じジムを使うと安くなりますか？',
        answer:
          '相談を受けているジムがあります。Dボルダリングは、定期的に利用する団体の割引などを相談できると案内しています。学生が中心のサークルなら、1人ずつ学割を使うほうが合うこともあるので、両方の合計を比べてください。',
      },
      {
        question: '障害者割引のあるボルダリングジムはありますか？',
        answer:
          'GIRI.GIRI（西東京市）は、障害者手帳を持つ一般の人が、平日に終日1,400円で利用できると案内しています。今回確かめた公式サイトで割引を見つけられたのはこのジムだけでした。案内が見つからなかったジムに割引が無いとは限らないので、行く前に問い合わせてください。',
      },
    ],
    relatedFeatureSlug: 'independent',
    relatedTipSlugs: ['bouldering-gym-membership-ticket-rules', 'bouldering-injury-accident-insurance', 'bouldering-gym-registration-minor-consent', 'bouldering-student-price-tokyo', 'bouldering-first-time-guide', 'climbing-lessons-for-adults-tokyo', 'climbing-gym-etiquette'],
  },
];
