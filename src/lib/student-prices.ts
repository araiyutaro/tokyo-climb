import { pickAdultDayPrice } from './gym-price-helpers';
import type { Gym, GymFacts } from './schema';

type Price = GymFacts['prices'][number];

export interface StudentPriceRow {
  gym: Gym;
  facts: GymFacts;
  student: number;
  adult: number;
}

/** 「学生」向けの料金。「高校・大学生」のように高校生の区分で登録した料金も含め、年齢だけで決まる U22 などは含めない */
const STUDENT_LABEL = /学生|大学/;
const isStudentPrice = (p: Price) =>
  (p.audience === 'student' && STUDENT_LABEL.test(p.labelJa)) || (p.audience === 'highschool' && /大学生/.test(p.labelJa));

/** 昼だけ・時間制・特定の曜日だけの料金 */
const LIMITED_PRICE = /昼|夜|学生DAY|\d+\s*時間|\d+\s*h(?![a-z])|\d{1,2}(?::\d{2})?\s*[~～〜∼]\s*\d{1,2}/;

/** 学生の 1 日料金。平日料金があればそれを選ぶ */
export function pickStudentDayPrice(facts: GymFacts): Price | undefined {
  const candidates = facts.prices.filter((p) => isStudentPrice(p) && !LIMITED_PRICE.test(p.labelJa));
  return candidates.find((p) => p.plan === 'weekdayDay') ?? candidates.find((p) => p.plan === 'day');
}

/** 学生と一般の 1 日料金を両方確認できたジムを、学生料金の安い順に並べる */
export function listStudentPrices(gyms: readonly Gym[], list: readonly GymFacts[]): StudentPriceRow[] {
  const byId = new Map(gyms.map((g) => [g.id, g]));
  return list
    .flatMap((facts) => {
      const gym = byId.get(facts.gymId);
      const student = pickStudentDayPrice(facts);
      const adult = pickAdultDayPrice(facts);
      return gym && student && adult ? [{ gym, facts, student: student.amountYen, adult: adult.amountYen }] : [];
    })
    .sort((a, b) => a.student - b.student || a.gym.name.localeCompare(b.gym.name, 'ja'));
}
