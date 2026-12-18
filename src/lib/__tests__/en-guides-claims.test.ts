import { describe, expect, it } from 'vitest';
import gymFacts from '../../../data/gym-facts.json';
import { getAllEnGuides } from '../en-guides';

/** 一次情報で確かめられない誇張・ランキング表現。 */
const UNVERIFIABLE = [
  /world[- ]class/i,
  /hardest/i,
  /most famous/i,
  /legendary/i,
  /pilgrimage/i,
  /world cup/i,
  /\bIFSC\b/,
  /olympic/i,
  /national team/i,
  /rooftop/i,
  /arguably/i,
  /on earth/i,
  /unbeatable/i,
  /unforgettable/i,
  /notoriously/i,
  /brutal/i,
  /\bmecca\b/i,
  /iconic/i,
];

/** 掲載データ（gym-facts.json）にある金額。ガイドの ¥ 表記はこの中の値に限る。 */
function knownYenAmounts(): Set<number> {
  const set = new Set<number>();
  for (const f of gymFacts.facts as Array<Record<string, unknown>>) {
    for (const key of ['registrationFeeYen', 'rentalShoesYen', 'rentalChalkYen']) {
      const v = f[key];
      if (typeof v === 'number') set.add(v);
    }
    for (const p of (f.prices as Array<{ amountYen: number }> | undefined) ?? []) set.add(p.amountYen);
  }
  return set;
}

describe('英語ガイドの記述が裏取り済みの範囲に収まる', () => {
  const guides = getAllEnGuides();

  it.each(guides.map((g) => [g.slug, JSON.stringify(g)] as const))(
    '%s に確かめられない誇張表現が無い',
    (_slug, text) => {
      for (const re of UNVERIFIABLE) expect(text).not.toMatch(re);
    },
  );

  it.each(guides.map((g) => [g.slug, JSON.stringify(g)] as const))(
    '%s の金額はすべて掲載データにある',
    (_slug, text) => {
      const known = knownYenAmounts();
      const amounts = [...text.matchAll(/¥([0-9][0-9,]*)/g)].map((m) => Number(m[1].replace(/,/g, '')));
      for (const yen of amounts) expect(known.has(yen), `¥${yen} が gym-facts.json に無い`).toBe(true);
    },
  );
});
