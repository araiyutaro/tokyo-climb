import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import {
  EnGuideSchema,
  buildEnGuideArticleJsonLd,
  buildEnGuideFaqJsonLd,
  getAllEnGuides,
  getEnGuideBySlug,
} from '../en-guides';
import sitemap from '@/app/sitemap';

describe('tokyo-climb English inbound deep guides (/en/guides)', () => {
  const { gyms } = loadDataset();
  const gymIdSet = new Set(gyms.map((g) => g.id));

  it('validates 12 deep English guides with verified featured gym IDs and JSON-LD', () => {
    const guides = getAllEnGuides();
    expect(guides).toHaveLength(12);

    const slugs = new Set(guides.map((g) => g.slug));
    expect(slugs.size).toBe(12);

    for (const guide of guides) {
      expect(EnGuideSchema.safeParse(guide).success, `Invalid EN guide ${guide.slug}`).toBe(true);
      expect(guide.sections.length).toBeGreaterThanOrEqual(3);
      for (const gid of guide.featuredGymIds) {
        expect(gymIdSet.has(gid), `Unknown gymId ${gid} in EN guide ${guide.slug}`).toBe(true);
      }
      expect(buildEnGuideArticleJsonLd(guide, 'https://tokyo-climb.jp')['@type']).toBe('Article');
      expect(buildEnGuideFaqJsonLd(guide)['@type']).toBe('FAQPage');
    }

    expect(getEnGuideBySlug('bpump-ogikubo-vs-akihabara')).toBeDefined();
    expect(getEnGuideBySlug('mitake-outdoor-bouldering-day-trip-tokyo')).toBeDefined();
    expect(getEnGuideBySlug('tokyo-bouldering-3-day-itinerary')).toBeDefined();
    expect(getEnGuideBySlug('tokyo-top-10-bouldering-gyms-comparison')).toBeDefined();
  });

  it('exposes /en/guides and all 12 /en/guides/[slug] routes in sitemap.xml', () => {
    const urls = Array.from(new Set(sitemap().map((e) => e.url)));
    expect(urls.some((u) => u.endsWith('/en/guides'))).toBe(true);
    const guideUrls = urls.filter((u) => u.includes('/en/guides/'));
    expect(guideUrls).toHaveLength(12);
  });

  it('reflects Japan Nov 1, 2026 refund-at-departure tax-free rules in gear shopping guide', () => {
    const gearGuide = getEnGuideBySlug('buying-climbing-shoes-chalk-tokyo-gear-shops')!;
    const fullText = JSON.stringify(gearGuide);
    expect(fullText).toContain('tax-inclusive');
    expect(fullText).toContain('90 days');
    expect(fullText).toContain('customs confirmation');
    expect(fullText).not.toContain('instant passport tax-free');
    expect(fullText).not.toContain('sealed consumables cannot be opened');
  });
});
