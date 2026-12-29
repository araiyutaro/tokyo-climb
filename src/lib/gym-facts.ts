import { kidsGuidanceShort } from './gym-kids';
import gymFactsJson from '../../data/gym-facts.json';
import { GymFactsFileSchema, type GymFacts } from './schema';

export type FactsLocale = 'ja' | 'en';

export interface GymFactRow {
  label: string;
  value: string;
}

const DISCIPLINE_LABEL: Record<NonNullable<GymFacts['disciplines']>[number], Record<FactsLocale, string>> = {
  boulder: { ja: 'ボルダー', en: 'Bouldering' },
  lead: { ja: 'リード', en: 'Lead' },
  toprope: { ja: 'トップロープ', en: 'Top rope' },
  autobelay: { ja: 'オートビレイ', en: 'Auto belay' },
  speed: { ja: 'スピード', en: 'Speed' },
};

const TEXT = {
  ja: {
    registration: '初回登録料',
    shoes: 'レンタルシューズ',
    chalk: 'レンタルチョーク',
    climbing: '登れる壁',
    kids: '子どもの利用',
    shower: 'シャワー',
    lockerRoom: '更衣室',
    parking: '駐車場',
    free: '無料',
    yes: 'あり',
    no: 'なし',
    allowed: '可',
    notAllowed: '不可',
    separator: '、',
  },
  en: {
    registration: 'First-time registration fee',
    shoes: 'Rental shoes',
    chalk: 'Rental chalk',
    climbing: 'Climbing',
    kids: 'Kids',
    shower: 'Showers',
    lockerRoom: 'Changing rooms',
    parking: 'Parking',
    free: 'Free',
    yes: 'Yes',
    no: 'No',
    allowed: 'Allowed',
    notAllowed: 'Not allowed',
    conditions: 'Conditions apply (see the official site)',
    separator: ', ',
  },
} as const;

function groupDigits(amount: number): string {
  return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function formatYen(amount: number, locale: FactsLocale): string {
  if (amount === 0) return TEXT[locale].free;
  return locale === 'ja' ? `${groupDigits(amount)}円` : `¥${groupDigits(amount)}`;
}

function kidsValue(facts: GymFacts, kids: NonNullable<GymFacts['kids']>, locale: FactsLocale): string {
  // 「可」「不可」と並べると年齢条件と食い違って読めるので、条件があれば条件だけを出す。
  // 英語ページでは訳さず（意味を変えないため）、条件があることだけを伝える。
  const condition = locale === 'ja' ? kidsGuidanceShort(facts) : kids.conditionJa && TEXT.en.conditions;
  if (condition) return condition;
  return kids.allowed ? TEXT[locale].allowed : TEXT[locale].notAllowed;
}

/** 記録のある項目だけを、表示順に並べた行にする。 */
export function buildGymFactRows(facts: GymFacts, locale: FactsLocale): GymFactRow[] {
  const t = TEXT[locale];
  const rows: GymFactRow[] = [];
  const yesNo = (v: boolean) => (v ? t.yes : t.no);

  if (facts.registrationFeeYen !== undefined) {
    rows.push({ label: t.registration, value: formatYen(facts.registrationFeeYen, locale) });
  }
  for (const price of facts.prices) {
    const label = locale === 'ja' ? price.labelJa : price.labelEn;
    if (label) rows.push({ label, value: formatYen(price.amountYen, locale) });
  }
  if (facts.firstTimePack && locale === 'ja') {
    const includes = facts.firstTimePack.includesJa ? `（${facts.firstTimePack.includesJa}）` : '';
    rows.push({
      label: facts.firstTimePack.labelJa,
      value: `${formatYen(facts.firstTimePack.amountYen, locale)}${includes}`,
    });
  }
  if (facts.rentalShoesYen !== undefined) rows.push({ label: t.shoes, value: formatYen(facts.rentalShoesYen, locale) });
  if (facts.rentalChalkYen !== undefined) rows.push({ label: t.chalk, value: formatYen(facts.rentalChalkYen, locale) });
  if (facts.disciplines) {
    rows.push({
      label: t.climbing,
      value: facts.disciplines.map((d) => DISCIPLINE_LABEL[d][locale]).join(t.separator),
    });
  }
  if (facts.kids) rows.push({ label: t.kids, value: kidsValue(facts, facts.kids, locale) });
  if (facts.shower !== undefined) rows.push({ label: t.shower, value: yesNo(facts.shower) });
  if (facts.lockerRoom !== undefined) rows.push({ label: t.lockerRoom, value: yesNo(facts.lockerRoom) });
  if (facts.parking !== undefined) rows.push({ label: t.parking, value: yesNo(facts.parking) });
  return rows;
}

export function buildGymFactsSourceLabel(facts: GymFacts, locale: FactsLocale): string {
  const [y, m, d] = facts.checkedAt.split('-').map(Number);
  if (locale === 'en') {
    const tax =
      facts.taxIncluded === undefined ? '' : facts.taxIncluded ? 'Prices include tax. ' : 'Prices exclude tax. ';
    return `${tax}Checked on the official site on ${facts.checkedAt}`;
  }
  const tax = facts.taxIncluded === undefined ? '' : facts.taxIncluded ? '金額は税込。' : '金額は税別。';
  return `${tax}${y}年${m}月${d}日に公式サイトで確認`;
}

let cache: readonly GymFacts[] | null = null;

export function loadGymFacts(): readonly GymFacts[] {
  if (!cache) cache = GymFactsFileSchema.parse(gymFactsJson).facts;
  return cache;
}

export function getGymFacts(gymId: string): GymFacts | null {
  return loadGymFacts().find((f) => f.gymId === gymId) ?? null;
}
