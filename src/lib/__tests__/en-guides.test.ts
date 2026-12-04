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

  it('validates 10 deep English guides with verified featured gym IDs and JSON-LD', () => {
    const guides = getAllEnGuides();
    expect(guides).toHaveLength(10);

    const slugs = new Set(guides.map((g) => g.slug));
    expect(slugs.size).toBe(10);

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
  });

  it('exposes /en/guides and all 10 /en/guides/[slug] routes in sitemap.xml', () => {
    const urls = Array.from(new Set(sitemap().map((e) => e.url)));
    expect(urls.some((u) => u.endsWith('/en/guides'))).toBe(true);
    const guideUrls = urls.filter((u) => u.includes('/en/guides/'));
    expect(guideUrls).toHaveLength(10);
  });
});
