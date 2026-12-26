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
  'the-factory-tokiwadai': { area: 'ikebukuro-north', host: 'thefactory-climbing.com', mention: 'the FACTORY' },
  'js-ikebukuro': { area: 'ikebukuro-north', host: 'js-climbing.com', mention: 'J&S 池袋' },
  'piglet-togoshi': { area: 'minato-shinagawa', host: 'piglet-climb.com', mention: 'PIGLET' },
  'headrock-kikukawa': { area: 'akiba-east', host: 'headrock-climbing.com', mention: 'HEADROCK' },
  'madrock-hachioji': { area: 'tama', host: 'www.bouldering-climbinggym-madrock.com', mention: 'マッドロック' },
} as const;
const find = (id: string) => gyms.find((g) => g.id === id)!;
const hoursOn = (id: string, date: string) => {
  const h = resolveDayHours(find(id), date, events).effectiveHours;
  return h ? `${h.open}-${h.close}` : null;
};

describe('2026-12-26 に追加した都内 5 店', () => {
  it.each(Object.entries(NEW_GYMS))('%s: 公式を出典に、料金・紹介文・英語名・座標がそろう', (id, want) => {
    const gym = find(id);
    expect(gym).toBeDefined();
    expect(gym.area).toBe(want.area);
    expect(gym.coordinates).toBeDefined();
    expect(gym.officialChecks?.map((c) => c.item)).toEqual(
      expect.arrayContaining(['address', 'access', 'hours', 'url', 'yearEnd']),
    );
    const facts = getGymFacts(id)!;
    const profile = loadGymProfiles().find((p) => p.gymId === id)!;
    expect(facts.prices.some((p) => p.audience === 'adult' && p.plan === 'month')).toBe(true);
    for (const url of [gym.links.website, ...facts.sourceUrls, ...profile.sourceUrls]) {
      expect(new URL(url).host).toBe(want.host);
    }
    expect(getEnGymProfile(gym).enName).toMatch(/^[\x20-\x7e]+$/);
    const seo = AREA_SEO_META[want.area];
    expect(seo.lead).toContain(want.mention);
  });

  it('年末年始は公式の告知どおりの営業になる', () => {
    expect(hoursOn('the-factory-tokiwadai', '2026-12-28')).toBe('10:00-23:00');
    expect(hoursOn('the-factory-tokiwadai', '2027-01-01')).toBe('13:00-21:00');
    expect(hoursOn('the-factory-tokiwadai', '2027-01-03')).toBe('10:00-23:00');
    expect(hoursOn('js-ikebukuro', '2026-12-28')).toBe('16:00-22:00');
    expect(hoursOn('js-ikebukuro', '2026-12-29')).toBe('16:00-22:00');
    for (const d of ['2026-12-30', '2027-01-01', '2027-01-02']) expect(hoursOn('js-ikebukuro', d)).toBeNull();
    expect(hoursOn('js-ikebukuro', '2027-01-03')).toBe('12:00-20:00');
    expect(hoursOn('piglet-togoshi', '2026-12-31')).toBeNull();
    expect(hoursOn('piglet-togoshi', '2027-01-02')).toBe('13:00-21:00');
    expect(hoursOn('headrock-kikukawa', '2026-12-28')).toBe('13:00-23:30');
    expect(hoursOn('headrock-kikukawa', '2026-12-30')).toBeNull();
    expect(hoursOn('headrock-kikukawa', '2027-01-04')).toBe('13:00-23:30');
    expect(hoursOn('headrock-kikukawa', '2027-01-07')).toBe('17:00-23:30');
    expect(hoursOn('madrock-hachioji', '2027-01-03')).toBeNull();
  });

  it('祝日の月曜と、全面セット替えの休業を反映する', () => {
    expect(hoursOn('js-ikebukuro', '2027-01-11')).toBe('12:00-20:00');
    expect(hoursOn('js-ikebukuro', '2027-01-12')).toBeNull();
    expect(hoursOn('madrock-hachioji', '2027-01-10')).toBe('12:00-22:00');
    expect(hoursOn('madrock-hachioji', '2027-01-18')).toBeNull();
  });

  it('山手線に J&S 池袋、京王線にマッドロックを載せる', () => {
    const ids = (slug: string) => RAIL_LINES.find((l) => l.slug === slug)!.gymIds;
    expect(ids('yamanote')).toContain('js-ikebukuro');
    expect(ids('keio')).toContain('madrock-hachioji');
  });
});
