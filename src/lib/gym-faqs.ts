import { formatYen } from './gym-facts';
import { kidsGuidance } from './gym-kids';
import { GYM_MEMBERSHIPS } from './gym-memberships';
import type { Gym, GymFacts, GymPrice, WeeklyHours } from './schema';

export interface GymFaqItem {
  question: string;
  answer: string;
}

const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const;
const DAY_LABEL: Record<(typeof DAYS)[number], string> = {
  mon: '月',
  tue: '火',
  wed: '水',
  thu: '木',
  fri: '金',
  sat: '土',
  sun: '日',
};

type Range = WeeklyHours['mon'];

const rangeText = (r: NonNullable<Range>) => `${r.open}〜${r.close}`;
const sameRange = (a: Range, b: Range) => (a === null || b === null ? a === b : a.open === b.open && a.close === b.close);

function dayGroupLabel(days: readonly (typeof DAYS)[number][]): string {
  if (days.length === 1) return DAY_LABEL[days[0]];
  if (days.length === 2) return days.map((d) => DAY_LABEL[d]).join('');
  return `${DAY_LABEL[days[0]]}〜${DAY_LABEL[days[days.length - 1]]}`;
}

/** 曜日ごとの営業時間を、同じ時間の続く曜日をまとめた 1 行にする（例: 火〜金 12:00〜23:00、月曜定休）。 */
export function summarizeWeeklyHours(hours: WeeklyHours): string {
  const all = [...DAYS.map((d) => hours[d]), hours.holiday];
  if (all[0] !== null && all.every((r) => sameRange(r, all[0]))) return `毎日 ${rangeText(all[0])}`;

  const groups: { days: (typeof DAYS)[number][]; range: NonNullable<Range> }[] = [];
  for (const day of DAYS) {
    const range = hours[day];
    if (range === null) continue;
    const last = groups[groups.length - 1];
    const prevDay = DAYS[DAYS.indexOf(day) - 1];
    if (last && prevDay && last.days[last.days.length - 1] === prevDay && sameRange(last.range, range)) {
      last.days.push(day);
    } else {
      groups.push({ days: [day], range });
    }
  }

  // 定休日をはさんで同じ時間に戻る曜日（例: 月火・木金）は 1 つの項目にまとめる。
  const merged: { labels: string[]; range: NonNullable<Range> }[] = [];
  for (const g of groups) {
    const same = merged.find((m) => sameRange(m.range, g.range));
    if (same) same.labels.push(dayGroupLabel(g.days));
    else merged.push({ labels: [dayGroupLabel(g.days)], range: g.range });
  }
  const parts = merged.map((m) => `${m.labels.join('・')} ${rangeText(m.range)}`);
  parts.push(hours.holiday ? `祝日 ${rangeText(hours.holiday)}` : '祝日休業');
  const closed = DAYS.filter((d) => hours[d] === null).map((d) => DAY_LABEL[d]);
  // 営業判定（schedule.ts）では祝日の営業時間が曜日より優先するので、定休日でも祝日なら開く。
  if (closed.length > 0) {
    parts.push(`${closed.join('・')}曜定休${hours.holiday ? '（祝日は祝日の営業時間）' : ''}`);
  }
  return parts.join('、');
}

function hostOf(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return null;
  }
}

function accessFaq(gym: Gym, facts: GymFacts | null): GymFaqItem {
  const guidance = GYM_MEMBERSHIPS[gym.id]?.parking;
  const parking = guidance
    ? `${gym.name}に車や自転車で行くときは、公式サイトで次のように案内されています。${guidance}。`
    : facts?.parking === true
      ? '公式サイトに駐車場の案内があります（台数や料金は公式サイトでご確認ください）。'
      : facts?.parking === false
        ? '公式サイトによると専用の駐車場はありません。'
        : '';
  return {
    question: `${gym.name}のアクセスと最寄り駅はどこですか？`,
    answer: `${gym.name}の最寄り駅は「${gym.nearestStation}」、住所は「${gym.address}」です。${parking}`,
  };
}

function hoursFaq(gym: Gym): GymFaqItem {
  return {
    question: `${gym.name}の営業時間と定休日を教えてください。`,
    answer: `${gym.name}の通常の営業時間は、${summarizeWeeklyHours(gym.regularHours)}です。`,
  };
}

function representativePrice(prices: readonly GymPrice[]): GymPrice | undefined {
  const adult = prices.filter((p) => p.audience === 'adult');
  return (
    adult.find((p) => p.plan === 'day' || p.plan === 'weekdayDay' || p.plan === 'weekendDay') ?? adult[0] ?? prices[0]
  );
}

function firstVisitFaq(gym: Gym, facts: GymFacts): GymFaqItem | null {
  const price = representativePrice(facts.prices.filter((p) => p.plan !== 'month'));
  const reg = facts.registrationFeeYen;
  const usage = price ? `利用料（${price.labelJa} ${formatYen(price.amountYen, 'ja')}など）` : null;

  const sentences: string[] = [];
  if (reg !== undefined && reg > 0 && usage) sentences.push(`初回登録料 ${formatYen(reg, 'ja')}と${usage}がかかります`);
  else if (reg === 0 && usage) sentences.push(`初回登録料は無料で、${usage}がかかります`);
  else if (usage) sentences.push(`${usage}がかかります`);
  else if (reg !== undefined) sentences.push(`初回登録料は${formatYen(reg, 'ja')}です`);

  const shoes =
    facts.rentalShoesYen === undefined
      ? null
      : facts.rentalShoesYen === 0
        ? 'レンタルシューズは無料です'
        : `レンタルシューズは ${formatYen(facts.rentalShoesYen, 'ja')}です`;
  const pack = facts.firstTimePack
    ? `初回向けの「${facts.firstTimePack.labelJa}」は ${formatYen(facts.firstTimePack.amountYen, 'ja')}です`
    : null;
  const lines = [...sentences, ...(shoes ? [shoes] : []), ...(pack ? [pack] : [])];
  if (lines.length === 0) return null;

  const [y, m, d] = facts.checkedAt.split('-').map(Number);
  const tax = facts.taxIncluded === undefined ? '' : facts.taxIncluded ? '税込、' : '税別、';
  const answer = `${gym.name}を初めて利用するときは、${lines.join('。')}（${tax}${y}年${m}月${d}日に公式サイトで確認）。`;
  return { question: `${gym.name}を初めて利用するときの料金はいくらですか？`, answer };
}

function kidsFaq(gym: Gym, facts: GymFacts): GymFaqItem | null {
  const kids = facts.kids;
  // 「可」だけでは来店前の判断に使えないので、条件が分かるか「不可」のときだけ答える。
  const guidance = kidsGuidance(facts);
  if (!kids || (kids.allowed && !guidance)) return null;
  const answer = guidance
    ? `${gym.name}の子どもの利用について、公式サイトの案内は次のとおりです。${guidance}。`
    : `${gym.name}の公式サイトでは、子どもは利用できないと案内されています。`;
  return { question: `${gym.name}は子どもも利用できますか？`, answer };
}

function holdChangeFaq(gym: Gym): GymFaqItem {
  const auto = gym.collector && gym.collector.adapter !== 'manual-only';
  const host = auto
    ? hostOf(gym.collector?.feedUrl) ?? hostOf(gym.links.scheduleUrl) ?? hostOf(gym.links.website)
    : hostOf(gym.links.scheduleUrl) ?? hostOf(gym.links.website) ?? hostOf(gym.links.instagram);
  const answer = auto
    ? `${gym.name}のホールド替え・臨時休業の予定は、公式サイト（${host}）のお知らせから自動で取り込み、このページの予定欄に表示しています。`
    : `${gym.name}のホールド替え・臨時休業の予定は、公式の告知（${host}）を確認して、このページの予定欄に載せています。`;
  return { question: `${gym.name}のホールド替えの予定はどこで確認できますか？`, answer };
}

/** ジムページの FAQ。どの回答もそのジムのデータ（営業時間・公式で確認した料金と設備）から組み立てる。 */
export function buildGymFaqs(gym: Gym, facts: GymFacts | null): GymFaqItem[] {
  const items: (GymFaqItem | null)[] = [
    accessFaq(gym, facts),
    hoursFaq(gym),
    facts ? firstVisitFaq(gym, facts) : null,
    facts ? kidsFaq(gym, facts) : null,
    holdChangeFaq(gym),
  ];
  return items.filter((f): f is GymFaqItem => f !== null);
}
