import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import { AREA_OPTIONS } from '../schema';
import {
  EN_AREA_LABELS,
  EN_GRADE_CHART,
  EN_VISITOR_GUIDE,
  buildEnGymJsonLd,
  getEnGymProfile,
  getEnStatusMeta,
} from '../i18n-en';
import sitemap from '@/app/sitemap';

describe('tokyo-climb English inbound localization (i18n-en)', () => {
  const { gyms } = loadDataset();

  it('provides verified English profiles (name, station, highlight) for all 70 gyms', () => {
    expect(gyms.length).toBeGreaterThanOrEqual(70);
    let touristCount = 0;

    for (const gym of gyms) {
      const profile = getEnGymProfile(gym);
      expect(profile.enName.length, `Missing enName for ${gym.id}`).toBeGreaterThan(2);
      expect(profile.enStation.length, `Missing enStation for ${gym.id}`).toBeGreaterThan(2);
      expect(profile.enHighlight.length, `Missing enHighlight for ${gym.id}`).toBeGreaterThan(10);
      // Should be ASCII/Latin readable (no untranslated Japanese characters in enName)
      expect(profile.enName, `Japanese chars left in enName for ${gym.id}`).not.toMatch(/[\u3040-\u30ff\u4e00-\u9faf]/);
      if (profile.touristPick) touristCount += 1;
    }

    expect(touristCount).toBeGreaterThanOrEqual(8);
    expect(getEnGymProfile(gyms.find((g) => g.id === 'bpump-ogikubo')!).touristPick).toBe(true);
    expect(getEnGymProfile(gyms.find((g) => g.id === 'noborock-shibuya')!).touristPick).toBe(true);
  });

  it('maps every area, status, grade conversion, and visitor guide section cleanly', () => {
    for (const area of AREA_OPTIONS) {
      expect(EN_AREA_LABELS[area.id]).toBeTruthy();
      expect(EN_AREA_LABELS[area.id]).not.toMatch(/[\u3040-\u30ff\u4e00-\u9faf]/);
    }

    expect(getEnStatusMeta('open').label).toBe('Open Now');
    expect(getEnStatusMeta('hold_change_closed').label).toContain('Reset');
    expect(EN_GRADE_CHART.length).toBeGreaterThanOrEqual(7);
    expect(EN_VISITOR_GUIDE.length).toBeGreaterThanOrEqual(4);

    const jsonLd = buildEnGymJsonLd(gyms[0], 'https://tokyo-climb.jp');
    expect(jsonLd['@type']).toBe('SportsActivityLocation');
    expect(jsonLd.url).toBe(`https://tokyo-climb.jp/en/gyms/${gyms[0].id}`);
  });

  it('exposes /en and all 70 /en/gyms/[id] routes in sitemap.xml', () => {
    const urls = new Set(sitemap().map((e) => e.url));
    const hasEnRoot = Array.from(urls).some((u) => u.endsWith('/en'));
    const enGymCount = Array.from(urls).filter((u) => u.includes('/en/gyms/')).length;
    expect(hasEnRoot).toBe(true);
    expect(enGymCount).toBe(gyms.length);
  });
});
