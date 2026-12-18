import { pickAdultDayPrice } from './gym-price-helpers';
import type { GymFacts } from './schema';

export interface EnVisitorGuideItem {
  title: string;
  body: string;
}

interface Range {
  n: number;
  min: number;
  max: number;
}

function toRange(values: readonly (number | undefined)[]): Range | null {
  const xs = values.filter((v): v is number => typeof v === 'number').sort((a, b) => a - b);
  if (xs.length === 0) return null;
  return { n: xs.length, min: xs[0], max: xs[xs.length - 1] };
}

const yen = (n: number) => `¥${n.toLocaleString('en-US')}`;

function rangeSentence(label: string, r: Range | null, total: number): string {
  if (!r) return '';
  return `${label} is ${yen(r.min)}–${yen(r.max)}, based on the ${r.n} of the ${total} gyms we have checked whose official pages list it.`;
}

/**
 * 英語トップの来店ガイド。金額と件数は gym-facts.json（各ジムの公式ページで確認した値）から数える。
 */
export function buildEnVisitorGuide(facts: readonly GymFacts[]): EnVisitorGuideItem[] {
  const total = facts.length;
  const registration = toRange(facts.map((f) => f.registrationFeeYen));
  const dayPass = toRange(facts.map((f) => pickAdultDayPrice(f)?.amountYen));
  const shoes = toRange(facts.map((f) => f.rentalShoesYen));
  const lockers = facts.filter((f) => f.lockerRoom === true).length;

  return [
    {
      title: 'Registration & Drop-In Fees',
      body: [
        'First-time visitors pay a one-time registration fee in addition to the day pass.',
        rangeSentence('The registration fee', registration, total),
        rangeSentence('An adult full-day pass (the weekday rate where weekday and weekend prices differ)', dayPass, total),
        'Daytime discounts and time-limited plans are not included in that range; each gym page lists the plans confirmed on its official site.',
        'Payment methods and ID requirements differ between gyms, so check the official site before you go.',
      ]
        .filter(Boolean)
        .join(' '),
    },
    {
      title: 'Shoe Rental & Changing Rooms',
      body: [
        rangeSentence('Shoe rental', shoes, total),
        `Changing rooms are mentioned on the official pages of ${lockers} of the ${total} gyms we have checked.`,
        'Each gym page shows the confirmed rental and facility details.',
      ]
        .filter(Boolean)
        .join(' '),
    },
    {
      title: 'House Rules & Safety',
      body: 'Each gym explains its own rules during the first-visit registration. Never stand or walk under someone who is climbing, keep belongings off the mats, and ask staff whenever a rule or marking is unclear.',
    },
    {
      title: 'Watch Out for Reset Closures ("Hold Changes")',
      body: 'Gyms close on announced dates to reset their walls (ホールド替え). Our live status and hold-change schedule use the dates each gym has announced, so check them before heading out.',
    },
  ];
}
