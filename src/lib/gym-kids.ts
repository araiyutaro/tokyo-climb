import { GYM_REGISTRATION } from './gym-registration';
import type { GymFacts } from './schema';

/** 子どもが利用できる年齢と保護者の同伴の条件。照合済みの案内を優先し、無ければ設備の記録の原文を返す */
export function kidsGuidance(facts: GymFacts): string | undefined {
  return GYM_REGISTRATION[facts.gymId]?.age || facts.kids?.conditionJa;
}

/** 設備欄に出す短い形（最初の 1 文） */
export function kidsGuidanceShort(facts: GymFacts): string | undefined {
  const age = GYM_REGISTRATION[facts.gymId]?.age;
  return age ? age.split('。')[0] : facts.kids?.conditionJa;
}
