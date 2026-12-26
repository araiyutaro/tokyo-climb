import type { ClimbTip } from './tips';

const SOURCE = {
  pumpCoupon: { label: 'PUMP「回数券」の利用規約', url: 'http://pump-climbing.com/couponpolicy' },
  pumpMonth: { label: 'PUMP「月払い会員」', url: 'https://pump-climbing.com/month-member/' },
  rockyPrice: { label: 'ROCKY 料金', url: 'https://www.rockyclimbing.com/price/' },
  rockyRules: { label: 'ROCKY メンバーシップ会員規約（PDF）', url: 'https://www.rockyclimbing.com/pdf/%E3%83%A1%E3%83%B3%E3%83%8F%E3%82%99%E3%83%BC%E3%82%B7%E3%83%83%E3%83%95%E3%82%9A%E4%BC%9A%E5%93%A1%E8%A6%8F%E7%B4%84.pdf' },
  rockyMember: { label: 'ROCKY メンバーシップ', url: 'https://www.rockyclimbing.com/price/membership.html' },
  noborock: { label: 'NOBOROCK 料金プラン', url: 'https://noborock-climbing.com/%e6%96%99%e9%87%91%e3%83%97%e3%83%a9%e3%83%b3/' },
  basecamp: { label: 'Base Camp 新宿 料金', url: 'https://b-camp.jp/shinjuku/charge/' },
  basecampRules: { label: 'Base Camp サブスクパス規約（PDF）', url: 'https://b-camp.jp/shinjuku/wp-content/uploads/2023/03/527822cd0b36cd3187ab58096e29322e.pdf' },
  stonemagic: { label: 'ストーンマジック「ご利用ガイド」', url: 'https://stonemagic.jp/guide/' },
  piglet: { label: 'ピグレット 料金', url: 'https://piglet-climb.com/top-2/prices/' },
  bigrock: { label: 'ビッグロック 日吉店', url: 'https://big-rock.jp/hiyoshi' },
  boulcom: { label: 'BOULCOM 東京店', url: 'https://boulcom.jp/tokyo/' },
  spider: { label: 'SPIDER 料金', url: 'https://climbing-spider.com/menu/' },
  runout: { label: 'RUNOUT 料金', url: 'https://runout.info/fee/' },
  beta: { label: 'BETA Climbing Gym 料金', url: 'https://beta-climbing.com/price' },
  rhino: { label: 'Rhino and Bird', url: 'https://www.rhino-bird.com/' },
  bum: { label: 'クライミングバム 利用規約', url: 'https://climbingbum.jp/terms_of_service/' },
  dbTsunashima: { label: 'D.ボルダリング 綱島「月パスについて」', url: 'https://www.d-b-c.jp/tsunashima/2018/08/955/' },
  dbTsunashimaGuide: { label: 'D.ボルダリング 綱島「ご利用ガイド・よくある質問」', url: 'https://www.d-b-c.jp/top/tsunashima/guide/' },

  dbKawasaki: { label: 'D.ボルダリング 川崎「駐車場・駐輪場のご案内」', url: 'https://www.d-b-c.jp/kawasaki-news/%e9%a7%90%e8%bb%8a%e5%a0%b4%e3%83%bb%e9%a7%90%e8%bc%aa%e5%a0%b4%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/' },
} as const;

/** 回数券・月パスの決まりの記事。ジムごとの一覧は gym-memberships.ts から作る。 */
export const MEMBERSHIP_TIPS: ClimbTip[] = [
  {
    slug: 'bouldering-gym-membership-ticket-rules',
    title: 'ボルダリングジムの回数券・月パスの決まり｜有効期限・退会・休会・再入場を東京・首都圏で比べる',
    shortTitle: '回数券の期限と月パスの退会・休会',
    description:
      '東京・首都圏のボルダリングジムの回数券の有効期限と使える人、月パスの自動更新と退会の締め切り、けがや妊娠での休会、再入場、駐輪場の案内を、公式サイトの記載で比べます。',
    category: 'beginner',
    tag: '会員・回数券',
    readingMinutes: 7,
    updatedAt: '2026-12-27',
    keywords: ['ボルダリング 回数券 有効期限', 'ボルダリングジム 退会', 'ボルダリング 月パス 休会', 'ボルダリング 再入場', 'ボルダリング 駐輪場'],
    summaryPoints: [
      '公式サイトに回数券の案内があるジムは41店舗。有効期限は、31日から無期限まで差がある',
      '回数券を友人と一緒に使えるジムと、買った本人しか使えないジムがある',
      '自動で更新される月パスは、退会の締め切りがジムで違う。更新日の前日のほか、当月15日や月末日のジムがある',
      'けがや妊娠で休めるか、期限を延ばせるかも、ジムで扱いが分かれる',
    ],
    sections: [
      {
        id: 'ticket',
        heading: '回数券は「期限」と「使える人」を見る',
        body: '1回あたりの割引だけで選ぶと、期限までに使い切れないことがあります。月に行く回数で割って、使い切れる枚数かどうかを先に考えましょう。',
        bullets: [
          '期限が無い：ストーンマジックとビッグロック 日吉の回数券、ピグレットのプリペイド式の回数券',
          '1年：PUMP・B-PUMP（22,000円で24,200円分）、BETA（11回分）',
          '6か月：Base Camp（5回分9,900円）、RUNOUT（11回分）',
          '短い：BOULCOM 東京の3回券は31日間、11回券は120日間',
          '本人だけ：PUMP・B-PUMP、Base Camp',
          '複数人で使える：ROCKYのプリペイドカード（20,000円で22,000円分）、RUNOUT',
        ],
        tipBox: '「○○円分」の回数券は、レンタル代や登録料に使えるかがジムで違います。ROCKYはレンタル料にも使え、PUMP・B-PUMPはビジターの利用料金だけに使えます。',
        sources: [SOURCE.stonemagic, SOURCE.piglet, SOURCE.bigrock, SOURCE.pumpCoupon, SOURCE.beta, SOURCE.basecamp, SOURCE.runout, SOURCE.boulcom, SOURCE.rockyPrice],
      },
      {
        id: 'cancel',
        heading: '月パスの退会は、締め切りと手続きの場所を先に確かめる',
        body: 'クレジットカードなどで自動的に更新される月パスは、手続きをするまで支払いが続きます。電話やメールでは退会できないジムもあるので、申し込む日に締め切りを予定表に入れておきましょう。',
        bullets: [
          'PUMP・B-PUMPの月払い：毎月1日に自動で課金される。退会は前日までに、申し込んだ店舗で',
          'Base Campのサブスク：当月15日までに店頭で手続きすると、当月末に解約になる',
          'ROCKYの月額会員：月末日までに店頭で手続きすると、翌月末に退会になる。退会した月から3ヶ月は再入会できない',
          'NOBOROCKの「のぼスク」：登録した店舗で本人が手続きする。翌日から使えなくなり、日割りの返金は無い',
          'D.ボルダリング 綱島：更新日の前日までに店頭で申し出る。期間の途中の返金は無い',
        ],
        tipBox: '入会時の費用が無料になる条件として、3ヶ月の継続に同意する形のプランがあります（NOBOROCKの登録料、ROCKYの入会金）。短い期間だけ通うつもりなら、都度払いや回数券とも比べてください。',
        sources: [SOURCE.pumpMonth, SOURCE.basecamp, SOURCE.rockyMember, SOURCE.rockyRules, SOURCE.noborock, SOURCE.dbTsunashima],
      },
      {
        id: 'pause',
        heading: 'けが・病気・妊娠で通えなくなったとき',
        body: '登れない期間の扱いは、休会できる、期限を延ばせる、どちらも無い、に分かれます。診断書や申し込みの期限があるジムでは、早めに店舗へ連絡しましょう。',
        bullets: [
          '休める：Base Campのサブスクは、医師の判断があるけが・病気で最大24カ月、妊娠で最大12カ月。診断日から2カ月以内に申し込む',
          '期限を延ばせる：Rhino and Birdは、そのジムの中で大きなけがをした場合に、治療期間の分を延長できる。施設の外でのけがや病気は対象外',
          '途中で解約して返金：クライミングバム 横浜は、妊娠や傷病による解約なら、届け出た後の分を日割りで返金する。傷病では診断書が必要で、キャンセル料が引かれる',
          '休会や延長が無い：NOBOROCKは休会の制度が無い。ROCKYは、けがや病気でも返金や期間の延長をしない',
        ],
        sources: [SOURCE.basecampRules, SOURCE.rhino, SOURCE.bum, SOURCE.noborock, SOURCE.rockyRules],
      },
      {
        id: 'visit',
        heading: '再入場と、自転車・車で行くとき',
        body: '昼食や買い物で一度外に出たいときは、再入場できるかを受付で聞いておきましょう。自転車で行く場合は、店の前に停められるとは限りません。',
        bullets: [
          '再入場できる：BOULCOM 東京は再入場が無料。SPIDER 麻布十番は、1日料金なら出入り自由',
          '提携の駐輪場がある：D.ボルダリング 川崎は、同じビルの2階にある駐輪場を3時間まで無料で使える',
          '駐輪場が無い：D.ボルダリング 綱島は、近くの駐輪場を使うよう案内している',
        ],
        sources: [SOURCE.boulcom, SOURCE.spider, SOURCE.dbKawasaki, SOURCE.dbTsunashimaGuide],
      },
    ],
    faqs: [
      {
        question: 'ボルダリングの回数券は、友人と一緒に使えますか？',
        answer:
          'ジムで違います。ROCKYのプリペイドカードとRUNOUTの回数券は、複数人でも使えます。PUMP・B-PUMPとBase Campの回数券は、買った本人だけが使えます。友人と使えるジムでも、友人の初回登録料は別にかかることがあります。',
      },
      {
        question: '使い切れなかった回数券は返金してもらえますか？',
        answer:
          '返金しないと案内しているジムがあります。Base Camp、BETA、ストーンマジック、RUNOUTは払い戻しをしません。PUMP・B-PUMPは、購入した店舗が閉店した場合に限り、残高などの条件を満たせば返金します。初めて買うときは、少ない回数の券から試すと無駄が出にくくなります。',
      },
      {
        question: '月パスは、買った日から1か月使えますか？',
        answer:
          '買った日から1か月のジムと、月初めに更新されるプランがあります。ジャムセッション 三鷹の月パスは、購入日から1か月間です。PUMP・B-PUMPの月払いは、毎月1日に課金されます。月の途中で始めるときは、最初の月の料金を店舗で確かめてください。',
      },
    ],
    relatedFeatureSlug: 'noborock',
    relatedTipSlugs: ['bouldering-gym-shower-locker-payment-board', 'bouldering-pass-and-budget-guide', 'bouldering-gym-registration-minor-consent', 'bouldering-injury-accident-insurance', 'bouldering-student-price-tokyo', 'bouldering-gym-private-rental-group-discount', 'bouldering-after-work-checklist'],
  },
];
