import { loadDataset } from './data';
import { formatYen, loadGymFacts } from './gym-facts';
import { GYM_LESSONS, GYM_LESSON_KIND_LABELS, GYM_LESSON_KIND_ORDER } from './gym-lessons';
import { GROUP_KIND_LABELS, GROUP_KIND_ORDER, GYM_GROUPS, type GroupKind } from './gym-groups';
import { AMENITY_FIELDS, GYM_AMENITIES } from './gym-amenities';
import { GYM_MEMBERSHIPS, MEMBERSHIP_FIELDS } from './gym-memberships';
import { ALONE_LABELS, ALONE_ORDER, GYM_REGISTRATION, type AloneFrom } from './gym-registration';
import type { Gym, GymFacts } from './schema';
import { listStudentPrices } from './student-prices';
import type { ClimbTip } from './tips';
import {
  ROPE_KINDS,
  ROPE_LABEL,
  earliestWeekdayClose,
  findAdult,
  formatCloseTime,
  median,
  pickAdultDayPrice,
  pickUnlimitedMonthPass,
} from './gym-price-helpers';

export { formatCloseTime } from './gym-price-helpers';

type TipSection = ClimbTip['sections'][number];

const yen = (amount: number) => formatYen(amount, 'ja');

function formatJaDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}

function latestCheckedAt(list: readonly GymFacts[]): string {
  return list.reduce((latest, f) => (f.checkedAt > latest ? f.checkedAt : latest), list[0].checkedAt);
}

function withGym(gyms: readonly Gym[], list: readonly GymFacts[]) {
  const byId = new Map(gyms.map((g) => [g.id, g]));
  return list.flatMap((facts) => {
    const gym = byId.get(facts.gymId);
    return gym ? [{ gym, facts }] : [];
  });
}

function buildPassSection(gyms: readonly Gym[], list: readonly GymFacts[]): TipSection[] {
  const rows = withGym(gyms, list).flatMap(({ gym, facts }) => {
    const month = pickUnlimitedMonthPass(facts);
    const day = pickAdultDayPrice(facts);
    if (!month || !day) return [];
    return [{ gym, facts, month: month.amountYen, day: day.amountYen, dayLabel: day.plan === 'weekdayDay' ? '平日1日' : '1日', visits: Math.ceil(month.amountYen / day.amountYen) }];
  });
  if (rows.length === 0) return [];

  const visitCounts = [...new Set(rows.map((r) => r.visits))].sort((a, b) => a - b);
  const bullets = visitCounts.map((visits) => {
    const names = rows
      .filter((r) => r.visits === visits)
      .map((r) => `${r.gym.name}（月パス${yen(r.month)}・${r.dayLabel}${yen(r.day)}）`);
    return `月${visits}回で元が取れる: ${names.join('、')}`;
  });

  const date = formatJaDate(latestCheckedAt(rows.map((r) => r.facts)));
  const medianVisits = Math.ceil(median(rows.map((r) => r.month)) / median(rows.map((r) => r.day)));
  return [
    {
      id: 'data-breakeven',
      heading: `公式料金で計算した「月パスの元が取れる回数」（${rows.length}店舗）`,
      body:
        `${date}までに各ジムの公式サイトで確認した大人の料金で、1か月の通い放題パスの金額を1日料金（平日料金があるジムは平日料金、性別で分かれるジムは男性（一般）料金。昼割などの時間限定の料金は除く）で割り、何回通えば都度払いの合計が月パスの金額以上になる（元が取れる）かを計算しました。` +
        `${rows.length}店舗の中央値は月パス${yen(median(rows.map((r) => r.month)))}、1日料金${yen(median(rows.map((r) => r.day)))}で、月${medianVisits}回が目安です。` +
        `少ないジムは月${visitCounts[0]}回、多いジムは月${visitCounts[visitCounts.length - 1]}回でした。`,
      bullets,
      tipBox:
        '男女で料金が違うジムは男性の料金で計算しています。月パスには「1店舗のみ」「全店共通」「初月の料金」など条件の違いがあり、登録料も別にかかることがあります。申し込む前に、各ジムのページから公式サイトの料金表を確認してください。',
    },
  ];
}

function buildRopeSection(gyms: readonly Gym[], list: readonly GymFacts[]): TipSection[] {
  const rows = withGym(gyms, list).flatMap(({ gym, facts }) => {
    const kinds = ROPE_KINDS.filter((k) => facts.disciplines?.includes(k));
    return kinds.length > 0 ? [{ gym, facts, kinds }] : [];
  });
  if (rows.length === 0) return [];

  const count = (kind: keyof typeof ROPE_LABEL) => rows.filter((r) => r.kinds.includes(kind)).length;
  const date = formatJaDate(latestCheckedAt(rows.map((r) => r.facts)));
  return [
    {
      id: 'data-rope-gyms',
      heading: `公式サイトでロープの壁を確認できたジム（${rows.length}店舗）`,
      body:
        `${date}までに、このサイトで扱うジムの公式サイトを確認し、リード・トップロープ・オートビレイのいずれかがあると分かったジムです。` +
        `リードができるのは${count('lead')}店舗、確保してくれる相手がいなくても登れるオートビレイがあるのは${count('autobelay')}店舗でした。`,
      bullets: rows.map((r) => `${r.gym.name}: ${r.kinds.map((k) => ROPE_LABEL[k]).join('・')}`),
      tipBox:
        'ロープの壁を使う条件（講習の受講、ビレイ技術の確認、パートナーの有無など）はジムごとに決まっています。初めて行く日は、公式サイトで条件を確認してください。',
    },
  ];
}

const isInTokyo = (gym: Gym) => gym.prefecture === '東京都';

/** 「A駅 徒歩1分 / B駅 徒歩3分」の先頭の駅 */
const firstStation = (gym: Gym) => gym.nearestStation.split(' / ')[0];

function buildChildPriceSections(rows: readonly { gym: Gym; facts: GymFacts }[]): TipSection[] {
  const priced = rows
    .flatMap(({ gym, facts }) => {
      const childPrices = facts.prices.filter((p) => p.audience === 'kids' || p.audience === 'junior');
      if (childPrices.length === 0) return [];
      return [{ gym, cheapest: childPrices.reduce((min, p) => (p.amountYen < min.amountYen ? p : min)) }];
    })
    .sort((a, b) => a.cheapest.amountYen - b.cheapest.amountYen);

  const section = (id: string, place: string, list: typeof priced): TipSection[] =>
    list.length === 0
      ? []
      : [
          {
            id,
            heading: `${place}で子ども料金を確認できたジム（${list.length}店舗）`,
            body: '公式サイトに子ども向けの料金を載せているジムと、その中で一番安い料金を、安い順に並べました。',
            bullets: list.map(
              ({ gym, cheapest }) => `${gym.name}: ${cheapest.labelJa} ${yen(cheapest.amountYen)}｜${firstStation(gym)}`,
            ),
            tipBox: '子ども料金の対象年齢や、利用できる時間帯はジムごとに違います。料金の名前に書かれた条件もあわせて確認してください。',
          },
        ];

  return [
    ...section('data-kids-price-tokyo', '東京都内', priced.filter(({ gym }) => isInTokyo(gym))),
    ...section('data-kids-price-suburbs', '神奈川・埼玉・千葉', priced.filter(({ gym }) => !isInTokyo(gym))),
  ];
}

function buildKidsSection(gyms: readonly Gym[], list: readonly GymFacts[]): TipSection[] {
  const rows = withGym(gyms, list).filter(({ facts }) => facts.kids);
  if (rows.length === 0) return [];

  const notAllowed = rows.filter(({ facts }) => facts.kids?.allowed === false);
  const allowed = rows.filter(({ facts }) => facts.kids?.allowed);
  const notAllowedText = notAllowed
    .map(({ gym, facts }) =>
      facts.kids?.conditionJa
        ? `${gym.name}は「${facts.kids.conditionJa}」と案内しています。`
        : `${gym.name}は子どもの利用を受け付けていないと案内しています。`,
    )
    .join('');
  const date = formatJaDate(latestCheckedAt(rows.map((r) => r.facts)));
  return [
    {
      id: 'data-kids',
      heading: '公式サイトで確認した子どもの利用条件と料金',
      body:
        `${date}までに${rows.length}店舗の公式サイトで子どもの利用について確認しました。` +
        `子どもも利用できると案内しているのは${allowed.length}店舗で、対象年齢や保護者の同伴などの条件はジムごとに違います。${notAllowedText}` +
        '各ジムの条件は、ジムのページの「年齢・保護者の同伴」にまとめています。',
    },
    ...buildChildPriceSections(rows),
  ];
}

function buildLateSection(gyms: readonly Gym[], list: readonly GymFacts[]): TipSection[] {
  const late = gyms.flatMap((gym) => {
    const close = earliestWeekdayClose(gym);
    return close && close >= '23:00' ? [{ gym, close }] : [];
  });
  if (late.length === 0) return [];

  const closeTimes = [...new Set(late.map((r) => r.close))].sort().reverse();
  const bullets = closeTimes.map(
    (close) => `${formatCloseTime(close)}まで: ${late.filter((r) => r.close === close).map((r) => r.gym.name).join('、')}`,
  );

  const evening = withGym(gyms, list).flatMap(({ facts }) => {
    const p = findAdult(facts.prices, ['evening']);
    return p ? [p.amountYen] : [];
  });
  const eveningText =
    evening.length > 0
      ? `夜間料金を公式サイトに載せているのは${evening.length}店舗で、大人の夜間料金の中央値は${yen(median(evening))}でした。`
      : '';

  return [
    {
      id: 'data-late-gyms',
      heading: `平日は23時以降まで開いているジム（${late.length}店舗）`,
      body:
        `このサイトに登録している通常の営業時間で、平日の営業日はどの日も23時以降まで開いているジムを、閉店時刻ごとにまとめました。${eveningText}` +
        '祝日や年末年始、ホールド替えの日は営業時間が変わることがあるので、行く日の営業状況は各ジムのページで確認してください。',
      bullets,
    },
  ];
}

type FirstTimePackRow = { gym: Gym; facts: GymFacts; pack: NonNullable<GymFacts['firstTimePack']> };

function buildPackSection(id: string, place: string, rows: readonly FirstTimePackRow[]): TipSection[] {
  if (rows.length === 0) return [];
  return [
    {
      id,
      heading: `${place}で初回向けのパック・料金があるジム（${rows.length}店舗）`,
      body:
        `${formatJaDate(latestCheckedAt(rows.map((r) => r.facts)))}までに公式サイトで確認した、初めての人向けのパックや料金を安い順に並べました。` +
        '含まれる内容（登録料・レンタル・講習など）と対象（平日のみ・男女別など）はジムごとに違うので、各ジムのページから公式サイトで確認してください。',
      bullets: rows.map(
        ({ gym, pack }) => `${gym.name}: ${pack.labelJa} ${yen(pack.amountYen)}｜${firstStation(gym)}`,
      ),
    },
  ];
}

function buildAutobelaySection(gyms: readonly Gym[]): TipSection[] {
  if (gyms.length === 0) return [];
  const prefectures = [...new Set(gyms.map((g) => g.prefecture))];
  return [
    {
      id: 'data-autobelay',
      heading: `1人でもロープの壁を登れるジム（オートビレイ・${gyms.length}店舗）`,
      body: 'オートビレイは、ロープを自動で巻き取る機械です。確保してくれる相手がいなくても、1人でロープの壁を登れます。初回の講習や利用の条件はジムごとに違うので、行く前に公式サイトで確認してください。',
      bullets: prefectures.map(
        (prefecture) => `${prefecture}: ${gyms.filter((g) => g.prefecture === prefecture).map((g) => g.name).join('、')}`,
      ),
    },
  ];
}

function buildSoloSection(gyms: readonly Gym[], list: readonly GymFacts[]): TipSection[] {
  const joined = withGym(gyms, list);
  const packs = joined
    .flatMap(({ gym, facts }) => (facts.firstTimePack ? [{ gym, facts, pack: facts.firstTimePack }] : []))
    .sort((a, b) => a.pack.amountYen - b.pack.amountYen);
  const autobelay = joined.filter(({ facts }) => facts.disciplines?.includes('autobelay')).map(({ gym }) => gym);
  return [
    ...buildPackSection('data-first-time-packs', '東京都内', packs.filter(({ gym }) => isInTokyo(gym))),
    ...buildPackSection('data-first-time-packs-suburbs', '神奈川・埼玉・千葉', packs.filter(({ gym }) => !isInTokyo(gym))),
    ...buildAutobelaySection(autobelay),
  ];
}

function buildStudentSection(gyms: readonly Gym[], list: readonly GymFacts[]): TipSection[] {
  const rows = listStudentPrices(gyms, list);
  if (rows.length === 0) return [];

  const amounts = [...new Set(rows.map((r) => r.student))];
  return [
    {
      id: 'data-student',
      heading: `学生の1日料金が安い順の一覧（${rows.length}店舗）`,
      body:
        `${formatJaDate(latestCheckedAt(rows.map((r) => r.facts)))}までに各ジムの公式サイトで確認した、学生と一般の1日料金です。平日と土日祝で料金が違うジムは平日の料金で、かっこの中が一般（男女で違うジムは男性）の料金です。` +
        '時間制の料金しか確認できなかったジムは入れていません。',
      bullets: amounts.map(
        (amount) =>
          `学生${yen(amount)}: ${rows
            .filter((r) => r.student === amount)
            .map((r) => `${r.gym.name}（${yen(r.adult)}）`)
            .join('、')}`,
      ),
      tipBox:
        '登録料やシューズのレンタル代が別にかかるジムがあります。土日祝は学生料金も上がるジムがあるので、行く前に各ジムのページから公式サイトの料金表を確認してください。',
    },
  ];
}

function buildLessonSections(gyms: readonly Gym[]): TipSection[] {
  return GYM_LESSON_KIND_ORDER.flatMap((kind, i) => {
    const rows = gyms.flatMap((gym) => {
      const lessons = (GYM_LESSONS[gym.id] ?? []).filter((l) => l.kind === kind);
      return lessons.length > 0 ? [{ gym, lessons }] : [];
    });
    if (rows.length === 0) return [];
    const lead =
      i === 0
        ? '2026年12月27日に各ジムの公式サイトで確認した内容です。確認できたものだけを載せているので、名前が無いジムに講習が無いとは限りません。対象・日時・出典は、各ジムのページの「講習・スクール」にまとめています。'
        : '講習の名前と料金です。対象と日時は、各ジムのページで確認できます。';
    return [
      {
        id: `data-lessons-${kind}`,
        heading: `${GYM_LESSON_KIND_LABELS[kind]}があるジム（${rows.length}店舗）`,
        body: lead,
        bullets: rows.map(({ gym, lessons }) => `${gym.name}: ${lessons.map((l) => `${l.name}（${l.fee}）`).join('、')}`),
      },
    ];
  });
}

const ALONE_NOTES: Record<AloneFrom, string> = {
  elementary: '保護者なしで利用できる時間や手続きも、あわせて確かめてください。',
  'elementary-upper': '学年によって条件が変わります。初回の手続きも、あわせて確かめてください。',
  junior:
    '「小学生以下は保護者同伴」のように案内しているジムも、ここに入れています。中学生でも、初回だけは保護者の来店や署名した書類が必要なことがあります。',
  high: '「中学生以下は保護者同伴」のように案内しているジムです。高校生でも、初回は保護者が署名した書類が必要なことがあります。',
  adult: '高校生でも、18歳未満は保護者と一緒に行く必要があります。',
  conditional: '条件は、各ジムのページで確かめてください。',
  unknown: '公式サイトで確認できた条件だけを載せています。子どもだけで行く前に、ジムに問い合わせてください。',
};

/** 同じ条件の店舗（チェーン店など）を1行にまとめる */
function groupByText(rows: readonly { name: string; text: string }[]): string[] {
  const texts = [...new Set(rows.map((r) => r.text))];
  return texts.map((text) => `${rows.filter((r) => r.text === text).map((r) => r.name).join('、')}: ${text}`);
}

function buildRegistrationSections(gyms: readonly Gym[]): TipSection[] {
  const rows = gyms.flatMap((gym) => {
    const registration = GYM_REGISTRATION[gym.id];
    return registration ? [{ gym, registration }] : [];
  });
  if (rows.length === 0) return [];

  const date = formatJaDate(rows.reduce((d, r) => (r.registration.checkedAt > d ? r.registration.checkedAt : d), ''));
  const consent = rows.filter((r) => r.registration.consent);
  const alone = ALONE_ORDER.flatMap((key) => {
    const group = rows.filter((r) => r.registration.alone === key);
    if (group.length === 0) return [];
    return [
      {
        id: `data-alone-${key}`,
        heading: `${ALONE_LABELS[key]}（${group.length}店舗）`,
        body: ALONE_NOTES[key],
        bullets: groupByText(group.map(({ gym, registration }) => ({ name: gym.name, text: registration.age || registration.consent }))),
      },
    ];
  });
  return [
    {
      id: 'data-consent',
      heading: `未成年の同意書・保護者の署名の案内があるジム（${consent.length}店舗）`,
      body:
        `${date}までに各ジムの公式サイトで確認した内容です。確認できたものだけを載せているので、名前が無いジムで同意書がいらないとは限りません。` +
        '出典と登録の方法は、各ジムのページにまとめています。',
      bullets: groupByText(consent.map(({ gym, registration }) => ({ name: gym.name, text: registration.consent }))),
    },
    ...alone,
  ];
}

const GROUP_NOTES: Record<GroupKind, string> = {
  charter: '公式サイトに貸切の案内があるジムです。料金は変わることがあるので、日程と人数を伝えて見積もりを確かめてください。',
  group: '団体の料金か、団体の受け入れの案内があるジムです。貸切ができるかは、ジムに問い合わせてください。',
  contact: '人数が多いときは、先に連絡や予約をするよう案内しているジムです。',
  no: '公式サイトで、貸切や団体での利用を受けていないと案内しているジムです。',
};

function buildGroupSections(gyms: readonly Gym[]): TipSection[] {
  const rows = gyms.flatMap((gym) => (GYM_GROUPS[gym.id] ? [{ gym, item: GYM_GROUPS[gym.id] }] : []));
  return GROUP_KIND_ORDER.flatMap((kind, index) => {
    const list = rows.filter((r) => r.item.kind === kind);
    if (list.length === 0) return [];
    const lead =
      index === 0
        ? '2026年12月27日に各ジムの公式サイトで確認した内容です。名前が無いジムで、貸切や団体の利用ができないとは限りません。出典は、各ジムのページにまとめています。'
        : '';
    return [
      {
        id: `data-group-${kind}`,
        heading: `${GROUP_KIND_LABELS[kind]}（${list.length}店舗）`,
        body: `${lead}${GROUP_NOTES[kind]}`,
        bullets: groupByText(
          list.map(({ gym, item }) => ({
            name: gym.name,
            text: [item.charter, item.group, item.booking].filter(Boolean).join('／'),
          })),
        ),
      },
    ];
  });
}

const MEMBERSHIP_LEAD =
  '2026年12月27日に各ジムの公式サイトで確認した内容です。名前が無いジムに、その扱いが無いとは限りません。出典は、各ジムのページにまとめています。';

function buildMembershipSections(gyms: readonly Gym[]): TipSection[] {
  return MEMBERSHIP_FIELDS.flatMap(({ key, heading, label }, index) => {
    const list = gyms.flatMap((gym) => {
      const text = GYM_MEMBERSHIPS[gym.id]?.[key];
      return text ? [{ name: gym.name, text }] : [];
    });
    if (list.length === 0) return [];
    return [
      {
        id: `data-membership-${key}`,
        heading: `${heading}の案内があるジム（${list.length}店舗）`,
        body: index === 0 ? MEMBERSHIP_LEAD : `${label}について、公式サイトに案内があったジムです。`,
        bullets: groupByText(list),
      },
    ];
  });
}

const AMENITY_LEAD =
  '2026年12月27日に各ジムの公式サイトで確認した内容です。名前が無いジムに、その設備が無いとは限りません。出典は、各ジムのページにまとめています。';

function buildAmenitySections(gyms: readonly Gym[]): TipSection[] {
  return AMENITY_FIELDS.flatMap(({ key, heading, label }, index) => {
    const list = gyms.flatMap((gym) => {
      const text = GYM_AMENITIES[gym.id]?.[key];
      return text ? [{ name: gym.name, text }] : [];
    });
    if (list.length === 0) return [];
    return [
      {
        id: `data-amenity-${key}`,
        heading: `${heading}の案内があるジム（${list.length}店舗）`,
        body: index === 0 ? AMENITY_LEAD : `${label}について、公式サイトに案内があったジムです。`,
        bullets: groupByText(list),
      },
    ];
  });
}

const BUILDERS: Record<string, (gyms: readonly Gym[], list: readonly GymFacts[]) => TipSection[]> = {
  'bouldering-pass-and-budget-guide': buildPassSection,
  'tokyo-lead-climbing-gyms-guide': buildRopeSection,
  'kids-and-family-bouldering-tokyo': buildKidsSection,
  'bouldering-after-work-checklist': buildLateSection,
  'solo-bouldering-tips-and-gym-picks': buildSoloSection,
  'bouldering-student-price-tokyo': buildStudentSection,
  'climbing-lessons-for-adults-tokyo': buildLessonSections,
  'bouldering-gym-registration-minor-consent': buildRegistrationSections,
  'bouldering-gym-private-rental-group-discount': buildGroupSections,
  'bouldering-gym-membership-ticket-rules': buildMembershipSections,
  'bouldering-gym-shower-locker-payment-board': buildAmenitySections,
};

export const TIP_DATA_SECTION_SLUGS = Object.keys(BUILDERS);

/** 料金・設備・営業時間のデータから記事の節を組み立てる。対象外の記事は空配列 */
export function buildTipDataSections(
  slug: string,
  gyms: readonly Gym[],
  list: readonly GymFacts[],
): TipSection[] {
  const builder = BUILDERS[slug];
  return builder ? builder(gyms, list) : [];
}

export function getTipDataSections(slug: string): TipSection[] {
  return buildTipDataSections(slug, loadDataset().gyms, loadGymFacts());
}
