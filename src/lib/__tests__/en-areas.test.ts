import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { AREA_OPTIONS } from '../schema';
import {
  EN_AREA_GUIDES,
  buildEnAreaFaqJsonLd,
  getEnAreaById,
} from '../en-areas';
import sitemap from '@/app/sitemap';
import { buildLlmsTxt } from '../seo-geo';
import { getSiteUrl } from '../site';

describe('tokyo-climb English neighborhood area guides (/en/areas & /en/areas/[area])', () => {
  it('defines complete English area guides covering all 7 AREA_OPTIONS with valid gyms and FAQs', () => {
    const { gyms } = loadDataset();
    expect(EN_AREA_GUIDES).toHaveLength(AREA_OPTIONS.length);

    const areaIds = new Set(AREA_OPTIONS.map((a) => a.id));
    const seen = new Set<string>();

    for (const guide of EN_AREA_GUIDES) {
      expect(areaIds.has(guide.id), `Unknown area id ${guide.id}`).toBe(true);
      expect(seen.has(guide.id), `Duplicate area id ${guide.id}`).toBe(false);
      seen.add(guide.id);

      const areaGyms = gyms.filter((g) => g.area === guide.id);
      expect(areaGyms.length, `No gyms in area ${guide.id}`).toBeGreaterThanOrEqual(2);
      expect(guide.highlights.length).toBeGreaterThanOrEqual(3);
      expect(guide.faqs.length).toBeGreaterThanOrEqual(3);

      const faqLd = buildEnAreaFaqJsonLd(guide);
      expect(faqLd['@type']).toBe('FAQPage');
      expect(faqLd.mainEntity).toHaveLength(guide.faqs.length);
    }

    expect(getEnAreaById('shinjuku-shibuya')?.nameEn).toContain('Shinjuku');
    expect(getEnAreaById('chuo-west')?.nameEn).toContain('Ogikubo');
    expect(getEnAreaById('unknown')).toBeUndefined();
  });

  it('includes /en/areas and all 7 /en/areas/[area] URLs in sitemap and llms.txt', () => {
    const siteUrl = getSiteUrl();
    const urls = new Set(sitemap().map((e) => e.url));

    expect(urls.has(`${siteUrl}/en/areas`)).toBe(true);
    for (const area of AREA_OPTIONS) {
      expect(urls.has(`${siteUrl}/en/areas/${area.id}`)).toBe(true);
    }

    const llms = buildLlmsTxt('https://tokyo-climb.jp');
    expect(llms).toContain('https://tokyo-climb.jp/en/areas');
  });
});
