import { describe, expect, it } from 'vitest';
import { getAllEnGuides } from '../en-guides';
import { loadGymFacts } from '../gym-facts';

describe('英語記事の件数はデータと一致する', () => {
  it('登録料のあるジムの件数', () => {
    const facts = loadGymFacts();
    const withFee = facts.filter((f) => (f.registrationFeeYen ?? 0) > 0).length;
    const text = JSON.stringify(getAllEnGuides());
    expect(text).toContain(`Of the ${facts.length} gyms whose fees we checked on their official sites, ${withFee} list a one-time registration fee`);
  });
});
