import { describe, expect, it } from 'vitest';
import { AREA_SEO_META } from '../seo';
import { loadDataset } from '../data';
import { getGymFacts } from '../gym-facts';
import { loadGymProfiles } from '../gym-profiles';
import { getEnGymProfile } from '../i18n-en';
import { RAIL_LINES } from '../lines';
import { resolveDayHours } from '../schedule';

const { gyms, events } = loadDataset();
const NEW_GYMS = {
  'beborn-koshigaya': { prefecture: '埼玉県', host: 'beborn.boy.jp', day: 2200, shoes: 440 },
  'rockcube-minamikoshigaya': { prefecture: '埼玉県', host: 'rockcube.net', day: 1800, shoes: 440 },
  'maru-kawaguchi': { prefecture: '埼玉県', host: 'climbing-maru.com', day: 1800, shoes: 300 },
  'monolithe-kawagoe': { prefecture: '埼玉県', host: 'www.boulderinggym.jp', day: 2580, shoes: 440 },
  'krimp-tsurumi': { prefecture: '神奈川県', host: 'krimp-climbing.jp', day: 2200, shoes: 330 },
  'pocket-musashinakahara': { prefecture: '神奈川県', host: 'pocket-climbing.com', day: 1650, shoes: 340 },
  'bigrock-hiyoshi': { prefecture: '神奈川県', host: 'big-rock.jp', day: 2420, shoes: 550 },
} as const;
const find = (id: string) => gyms.find((g) => g.id === id)!;
const hoursOn = (id: string, date: string) => {
  const h = resolveDayHours(find(id), date, events).effectiveHours;
  return h ? `${h.open}-${h.close}` : null;
};

describe('2026-12-26 に追加した神奈川・埼玉の 7 店', () => {
  it.each(Object.entries(NEW_GYMS))('%s: 公式を出典に、料金・紹介文・英語名・座標がそろう', (id, want) => {
    const gym = find(id);
    expect(gym).toBeDefined();
    expect(gym.area).toBe('kanagawa-saitama');
    expect(gym.prefecture).toBe(want.prefecture);
    expect(gym.coordinates).toBeDefined();
    expect(gym.officialChecks?.map((c) => c.item)).toEqual(
      expect.arrayContaining(['address', 'access', 'hours', 'url', 'yearEnd']),
    );
    const facts = getGymFacts(id)!;
    const profile = loadGymProfiles().find((p) => p.gymId === id)!;
    expect(facts.rentalShoesYen).toBe(want.shoes);
    expect(facts.prices.find((p) => p.audience === 'adult' && /[dD]ay$/.test(p.plan))?.amountYen).toBe(want.day);
    for (const url of [gym.links.website, ...facts.sourceUrls, ...profile.sourceUrls]) {
      expect(new URL(url).host).toBe(want.host);
    }
    expect(getEnGymProfile(gym).enName).toMatch(/^[\x20-\x7e]+$/);
  });

  it.each([
    ['beborn-koshigaya', { '12-28': '10:00-23:00', '12-30': '10:00-21:00', '12-31': '09:00-18:00', '01-01': '10:00-18:00', '01-03': '10:00-20:00', '01-04': '13:00-23:00' }],
    ['rockcube-minamikoshigaya', { '12-28': null, '12-29': '10:00-21:00', '12-30': null, '01-02': null, '01-03': '10:00-21:00', '01-04': null }],
    ['maru-kawaguchi', { '12-28': '10:00-16:00', '12-29': null, '01-01': null, '01-02': '12:00-19:00', '01-03': '10:00-20:00', '01-04': '10:00-22:30', '01-07': null }],
    ['monolithe-kawagoe', { '12-27': '10:00-18:00', '12-28': '12:00-17:00', '12-29': '12:00-17:00', '12-30': null, '01-02': null, '01-03': '12:00-17:00', '01-04': null, '01-05': '13:30-22:30' }],
    ['krimp-tsurumi', { '12-27': '10:00-17:00', '12-28': null, '12-29': null, '12-30': '13:00-20:00', '12-31': '10:00-20:00', '01-01': null, '01-03': '10:00-20:00', '01-04': '11:00-23:00' }],
    ['pocket-musashinakahara', { '12-28': '12:00-21:00', '12-30': '10:00-18:00', '12-31': null, '01-01': null, '01-02': '10:00-18:00', '01-04': null, '01-05': '12:00-23:00' }],
    ['bigrock-hiyoshi', { '12-29': '13:00-22:30', '12-30': '12:00-20:00', '12-31': null, '01-02': null, '01-03': '12:00-20:00', '01-04': '13:00-22:30', '01-08': null }],
  ] as const)('%s: 年末年始は公式の告知どおりの営業になる', (id, want) => {
    for (const [md, hours] of Object.entries(want)) {
      const date = `${md.startsWith('12') ? 2026 : 2027}-${md}`;
      expect(hoursOn(id, date), date).toBe(hours);
    }
  });

  it('月曜定休の店は、祝日の 1/11 に営業する。翌日を振替で休む店は 1/12 が休み', () => {
    expect(hoursOn('monolithe-kawagoe', '2027-01-11')).toBe('10:00-20:00');
    expect(hoursOn('monolithe-kawagoe', '2027-01-12')).toBe('13:30-22:30');
    for (const id of ['rockcube-minamikoshigaya', 'pocket-musashinakahara']) {
      expect(hoursOn(id, '2027-01-11')).toBe('10:00-21:00');
      expect(hoursOn(id, '2027-01-12')).toBeNull();
    }
  });

  it('モノリス川越の全面セットに伴う短縮営業と休業を反映する', () => {
    expect(hoursOn('monolithe-kawagoe', '2027-01-17')).toBe('10:00-18:00');
    expect(hoursOn('monolithe-kawagoe', '2027-01-19')).toBeNull();
  });

  it('近郊エリアの紹介文に地名を、東横線に BIGROCK 日吉を載せる', () => {
    const { lead } = AREA_SEO_META['kanagawa-saitama'];
    for (const place of ['越谷', '川越', '鶴見', '武蔵中原', '日吉']) expect(lead).toContain(place);
    const toyoko = RAIL_LINES.find((l) => l.slug === 'toyoko')!;
    expect(toyoko.gymIds).toContain('bigrock-hiyoshi');
    expect(toyoko.keyStations).toContain('日吉');
    expect(toyoko.faqs.find((f) => f.q.includes('綱島・日吉'))!.a).toContain('BIGROCK 日吉');
  });
});
