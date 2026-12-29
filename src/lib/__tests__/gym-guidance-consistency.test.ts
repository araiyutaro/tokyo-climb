import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { buildGymFactRows, getGymFacts, loadGymFacts } from '../gym-facts';
import { buildGymFaqs } from '../gym-faqs';
import { GYM_MEMBERSHIPS } from '../gym-memberships';
import { GYM_REGISTRATION } from '../gym-registration';

const gyms = loadDataset().gyms;
const faq = (id: string, q: RegExp) =>
  buildGymFaqs(gyms.find((g) => g.id === id)!, getGymFacts(id)).find((f) => q.test(f.question))?.answer ?? '';
const kidsRow = (id: string) => buildGymFactRows(getGymFacts(id)!, 'ja').find((r) => r.label === '子どもの利用')?.value;

describe('設備欄・FAQ と、確認済みの案内の食い違い', () => {
  it('「駐車場はない」と確認したジムを、駐車場ありと出さない', () => {
    const contradicting = loadGymFacts().filter((f) => {
      const text = GYM_MEMBERSHIPS[f.gymId]?.parking ?? '';
      return /((?<!提携)駐車場はない|駐車サービスはない|駐車場、駐輪場はない)/.test(text) && f.parking !== false;
    });
    expect(contradicting.map((f) => f.gymId)).toEqual([]);
    expect(getGymFacts('rocky-funabashi')?.parking).toBe(true);
  });

  it('駐車場の台数や料金を確認済みなら、FAQ でも答える', () => {
    expect(faq('dbouldering-funabashi', /アクセス/)).toContain(GYM_MEMBERSHIPS['dbouldering-funabashi'].parking);
    expect(faq('dbouldering-tamachi', /アクセス/)).toContain('田町タワー内の有料駐車場か近隣のコインパーキングを使う');
  });

  it('子どもの利用条件は、確認済みの年齢・同伴の案内で答える', () => {
    for (const { gymId } of loadGymFacts()) {
      const age = GYM_REGISTRATION[gymId]?.age;
      if (age) expect(faq(gymId, /子ども/), gymId).toContain(age);
    }
    expect(kidsRow('dbouldering-tamachi')).toBe('3歳から利用できる');
    expect(kidsRow('rocky-funabashi')).toBe('4歳以上から利用できる');
    expect(kidsRow('runout-nishikokubunji')).toBe('中学生以上から利用できる');
  });
});
