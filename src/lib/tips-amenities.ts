import type { ClimbTip } from './tips';

const SOURCE = {
  dbHachioji: { label: 'D.ボルダリング 八王子 施設のご紹介', url: 'https://www.d-b-c.jp/top/hachioji/facility/' },
  dbYokohama: { label: 'D.ボルダリング 横浜 施設のご紹介', url: 'https://www.d-b-c.jp/yokohama-news/facility/' },
  dbTsunashima: { label: 'D.ボルダリング 綱島 施設のご紹介', url: 'https://www.d-b-c.jp/top/tsunashima/facility/' },
  dbSoga: { label: 'D.ボルダリング 蘇我 施設のご紹介', url: 'https://www.d-b-c.jp/soga-news/facility/' },
  dbSogaPay: { label: 'D.ボルダリング 蘇我「お支払い方法変更のお知らせ」', url: 'https://www.d-b-c.jp/soga-news/%e3%80%90%e9%83%bd%e5%ba%a6%e5%88%a9%e7%94%a8%e3%81%ae%e3%81%8a%e5%ae%a2%e6%a7%98%e5%af%be%e8%b1%a1%e3%80%91%e3%81%8a%e6%94%af%e6%89%95%e3%81%84%e6%96%b9%e6%b3%95%e5%a4%89%e6%9b%b4%e3%81%ae%e3%81%8a/' },
  dbYachiyo: { label: 'D.ボルダリング 八千代 施設のご紹介', url: 'https://www.d-b-c.jp/yachiyo-news/facility/' },
  dbTachikawa: { label: 'D.ボルダリング 立川 施設のご紹介', url: 'https://www.d-b-c.jp/tachikawa-news/facility/' },
  dbTamachi: { label: 'D.ボルダリング 田町 施設のご紹介', url: 'https://www.d-b-c.jp/tamachi-news/facility/' },
  dbKasukabe: { label: 'D.ボルダリング 春日部 施設のご紹介', url: 'https://www.d-b-c.jp/kasukabe-news/facility/' },
  dbHonatsugi: { label: 'D.ボルダリング 本厚木 施設のご紹介', url: 'https://www.d-b-c.jp/top/honatsugi/facility/' },
  noborockMizonokuchi: { label: 'NOBOROCK 溝ノ口店', url: 'https://noborock-climbing.com/program/mizonokuchi/' },
  noborockFirst: { label: 'NOBOROCK 初めての方へ', url: 'https://noborock-climbing.com/%e5%88%9d%e3%82%81%e3%81%a6%e3%81%ae%e6%96%b9%e3%81%b8/' },
  girigiri: { label: 'GIRI.GIRI 施設案内', url: 'https://climbing-girigiri.com/facility/other-areas/' },
  iruma: { label: 'Base Camp 入間 施設案内', url: 'https://b-camp.jp/iruma/facilities/' },
  stonemagic: { label: 'ストーンマジック「ご利用ガイド」', url: 'https://stonemagic.jp/guide/' },
  bigrock: { label: 'ビッグロック 日吉店', url: 'https://big-rock.jp/hiyoshi' },
  boulcom: { label: 'BOULCOM 東京店', url: 'https://boulcom.jp/tokyo/' },
  dogwood: { label: 'ドッグウッド 初めての方へ', url: 'https://dogwood-climbing.jp/for-beginner/' },
  camelopardalis: { label: 'カメロパルダリス 初めての方へ', url: 'https://camelopardalis-tokyo.com/welcome/' },
  camelopardalisFaq: { label: 'カメロパルダリス よくある質問', url: 'https://camelopardalis-tokyo.com/welcome/faq.html' },
  everfree: { label: 'Everfree 初めての方へ', url: 'https://everfree-climbing.com/firsttime/' },
  westrock: { label: 'WEST ROCK 営業時間・料金', url: 'https://www.westrock-climbing.com/hours_price/' },
  westrockFuchu: { label: 'WEST ROCK 府中店', url: 'https://www.westrock-climbing.com/intro_fuchu/' },
  runoutFee: { label: 'RUNOUT 料金', url: 'https://runout.info/fee/' },
  runoutFacility: { label: 'RUNOUT 施設案内', url: 'https://runout.info/facility/' },
  headrock: { label: 'HEADROCK ジム紹介', url: 'https://headrock-climbing.com/about' },
  bum: { label: 'クライミングバム 横浜', url: 'https://www.climbingbum.jp/yokohama/' },
  monolithe: { label: 'モノリス 川越 壁の紹介', url: 'https://www.boulderinggym.jp/walls' },
  underground: { label: 'UNDERGROUND ジム紹介', url: 'https://underground-climb.com/about/' },
} as const;

/** シャワー・ロッカー・ボード・支払い方法の記事。ジムごとの一覧は gym-amenities.ts から作る。 */
export const AMENITY_TIPS: ClimbTip[] = [
  {
    slug: 'bouldering-gym-shower-locker-payment-board',
    title: 'シャワーのあるボルダリングジムは？ロッカー・支払い方法・Kilter Board・MoonBoardを東京・首都圏で比べる',
    shortTitle: 'シャワー・ロッカー・支払い方法',
    description:
      '東京・首都圏のボルダリングジムのシャワーと更衣室、貴重品ロッカー、現金とキャッシュレスの支払い方法、Kilter BoardやMoonBoardなどのトレーニングボード、飲食の決まりを、公式サイトの記載で比べます。',
    category: 'beginner',
    tag: '設備・支払い',
    readingMinutes: 6,
    updatedAt: '2026-12-27',
    keywords: ['ボルダリング シャワー', 'ボルダリングジム ロッカー', 'ボルダリング 支払い方法', 'キルターボード 東京', 'ムーンボード 東京', 'ボルダリング 更衣室'],
    summaryPoints: [
      '公式サイトに使えるシャワーの案内があるジムは7店舗。更衣室だけのジムのほうが多い',
      '支払いは、現金だけのジムと、キャッシュレスだけのジムの両方がある。初めての日は行く前に確かめる',
      '貴重品ロッカーは無料のジムがあり、荷物はカゴに入れるジムもある。通う人向けの残置ボックスは月額や半年額',
      'Kilter BoardとMoonBoardは、置いてある店舗が限られる',
    ],
    sections: [
      {
        id: 'shower',
        heading: 'シャワーを使えるジムと、使えないときの備え',
        body: '仕事の前や、登った後に予定がある日は、シャワーのあるジムが候補になります。ただし、シャワーの案内が見つかったジムは一部です。ほかのジムへ行く日は、着替え、体を拭くシート、替えの靴下を持っていきましょう。',
        bullets: [
          'D.ボルダリング 八王子：シャンプー、コンディショナー、ボディソープ、ドライヤーが無料',
          'D.ボルダリング 横浜、綱島：シャワールームがある。綱島はシャンプーとドライヤーも用意している',
          'NOBOROCK 溝ノ口：帰りにシャワーとジャグジーを使える',
          'Base Camp 入間：男女別の更衣室にシャワーがある（有料）',
          'GIRI.GIRI（西東京）、ストーンマジック（相模原）：シャワーとロッカールームがある',
          'ビッグロック 日吉：更衣室はあるが、シャワーは無い',
        ],
        tipBox: '料金の一覧ページでは、シャワーのあるジムだけに絞り込めます。タオルの有無と料金は、店舗に確かめてください。',
        sources: [SOURCE.dbHachioji, SOURCE.dbYokohama, SOURCE.dbTsunashima, SOURCE.noborockMizonokuchi, SOURCE.iruma, SOURCE.girigiri, SOURCE.stonemagic, SOURCE.bigrock],
      },
      {
        id: 'locker',
        heading: '荷物と貴重品はどこに置くか',
        body: '更衣室に荷物を置くジム、棚やカゴに入れるジム、鍵付きのロッカーがあるジムに分かれます。ノートパソコンなどを持って行く日は、鍵付きのロッカーがあるかを先に確かめると安心です。マットの上には、水筒やスマートフォンを置かないようにしましょう。',
        bullets: [
          '無料の鍵付きロッカー：D.ボルダリング 蘇我、八千代は、更衣室にある',
          '更衣室の鍵付きロッカー：BOULCOM 東京',
          '貴重品だけロッカー：ドッグウッド（高津）は、ほかの荷物を荷物用のカゴに入れる',
          '暗証番号の貴重品ボックス：カメロパルダリス（西立川）',
          '受付で預かる：Everfree（四谷）は、ロッカーのほかに受付でも貴重品を預けられる',
        ],
        sources: [SOURCE.dbSoga, SOURCE.dbYachiyo, SOURCE.boulcom, SOURCE.dogwood, SOURCE.camelopardalis, SOURCE.everfree],
      },
      {
        id: 'payment',
        heading: '現金だけのジムと、キャッシュレスだけのジムがある',
        body: '初回は、利用料のほかに登録料やレンタル代もかかります。支払い方法を確かめずに行くと、受付で困ることがあります。月パスや会員の会費は、1日の利用料と支払い方法が違うジムもあります。',
        bullets: [
          '現金だけ：WEST ROCK 調布・府中、RUNOUT（西国分寺）',
          'キャッシュレスだけ：NOBOROCKは、全店舗で利用料、レンタル料、物販をWEB決済にしている',
          'オンラインのカード決済が原則：D.ボルダリング 蘇我は、2026年11月以降の都度利用が対象',
          '使えない種類がある：Everfreeは現金、カード、PayPayを使えるが、デビットカードと電子マネーは使えない',
        ],
        tipBox: '同じチェーンでも、店舗で支払い方法が違うことがあります。D.ボルダリングは、店舗ごとのページで確かめてください。',
        sources: [SOURCE.westrock, SOURCE.runoutFee, SOURCE.noborockFirst, SOURCE.dbSogaPay, SOURCE.everfree],
      },
      {
        id: 'board',
        heading: 'Kilter Board・MoonBoardがあるジム',
        body: 'Kilter Board（キルターボード）とMoonBoard（ムーンボード）は、決まった配置のホールドを使い、アプリで課題を選んで登るトレーニング用の壁です。傾斜がきつく、経験者向けとしているジムもあります。使える時間や条件は、スタッフに聞いてください。',
        bullets: [
          'Kilter Board：D.ボルダリングの立川、田町（140°）、横浜、本厚木（140度）、春日部（140°）、蘇我（140度）',
          'MoonBoard：D.ボルダリングの八王子、綱島、八千代（130°）、WEST ROCK 府中、HEADROCK（菊川）、クライミングバム 横浜、モノリス 川越',
          'UNDERGROUND（十条）のMOON BOARDは、2023年1月に撤去された。キャンパスボードのエリアは残っている',
        ],
        sources: [SOURCE.dbTachikawa, SOURCE.dbTamachi, SOURCE.dbYokohama, SOURCE.dbHonatsugi, SOURCE.dbKasukabe, SOURCE.dbSoga, SOURCE.dbHachioji, SOURCE.dbTsunashima, SOURCE.dbYachiyo, SOURCE.westrockFuchu, SOURCE.headrock, SOURCE.bum, SOURCE.monolithe, SOURCE.underground],
      },
      {
        id: 'food',
        heading: '食べ物と飲み物を持ち込むとき',
        body: '長く登る日は、水分と軽い食べ物があると助かります。食べてよい場所は決まっていることが多いので、登るエリアに持ち込む前に確かめましょう。',
        bullets: [
          'D.ボルダリング 立川：休憩室で飲食できる。登るエリアに持ち込めるのは、蓋のある飲み物だけ',
          'カメロパルダリス：軽食と飲み物は、休憩室かカウンターでとれる。食事は控えるよう案内している',
          'RUNOUT：3階の休憩室で飲食できる。お湯と電子レンジがある',
          'ドッグウッド：食事は外のテラスを使う',
        ],
        sources: [SOURCE.dbTachikawa, SOURCE.camelopardalisFaq, SOURCE.runoutFacility, SOURCE.dogwood],
      },
    ],
    faqs: [
      {
        question: 'ボルダリングジムに、着替える場所はありますか？',
        answer:
          '更衣室の案内があるジムは多くありますが、公式サイトに記載が見つからないジムもあります。男女別か、シャワーがあるかも店舗で違います。下の一覧と各ジムのページで確かめてください。',
      },
      {
        question: 'ボルダリングジムは、クレジットカードやPayPayで払えますか？',
        answer:
          'ジムで違います。NOBOROCKは全店舗でWEB決済です。WEST ROCKとRUNOUTは現金だけで、カードは使えません。初めての日は、登録料とレンタル代も含めた金額と、支払い方法を先に確かめてください。',
      },
      {
        question: '毎回シューズを持ち歩かずに、ジムに置いておけますか？',
        answer:
          '有料の残置ボックスや契約ロッカーがあるジムがあります。WEST ROCKのレンタルBOXは月330円、HEADROCKの残置BOXは月300円です。空きがあるかは店舗に聞いてください。',
      },
    ],
    relatedFeatureSlug: 'basecamp-dbouldering',
    relatedTipSlugs: ['bouldering-after-work-checklist', 'bouldering-first-time-guide', 'bouldering-gym-membership-ticket-rules', 'tokyo-lead-climbing-gyms-guide', 'bouldering-3kyu-training-plan', 'climbing-gym-etiquette'],
  },
];
