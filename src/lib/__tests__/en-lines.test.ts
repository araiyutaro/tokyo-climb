import { buildEnGroupFaqs } from '../en-area-facts';
import { loadGymFacts } from '../gym-facts';
import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import { RAIL_LINES, filterGymsByRailLine, getRailLineBySlug } from '../lines';
import {
  EN_RAIL_LINES,
  EnRailLineSchema,
  buildEnRailLineFaqJsonLd,
  getEnRailLineBySlug,
} from '../en-lines';
import sitemap from '@/app/sitemap';

describe('tokyo-climb English rail-line guides (/en/lines)', () => {
  const { gyms } = loadDataset();

  it('defines 6 validated English rail-line guides matching every JP rail line', () => {
    expect(EN_RAIL_LINES).toHaveLength(RAIL_LINES.length);
    const slugs = new Set<string>();

    for (const enLine of EN_RAIL_LINES) {
      expect(EnRailLineSchema.safeParse(enLine).success, `Invalid EN line ${enLine.slug}`).toBe(
        true,
      );
      expect(slugs.has(enLine.slug)).toBe(false);
      slugs.add(enLine.slug);

      const jpLine = getRailLineBySlug(enLine.slug);
      expect(jpLine, `Missing matching JP line for ${enLine.slug}`).toBeDefined();
      expect(filterGymsByRailLine(jpLine!, gyms).length).toBeGreaterThanOrEqual(4);

      const matched = filterGymsByRailLine(jpLine!, gyms);
      const faqs = buildEnGroupFaqs(`near ${enLine.shortName} stations`, matched, loadGymFacts());
      const faq = buildEnRailLineFaqJsonLd(faqs);
      expect(faq['@type']).toBe('FAQPage');
      expect(faq.mainEntity.length).toBeGreaterThanOrEqual(3);

      const fixed = [enLine.title, enLine.description, enLine.lead].join(' ');
      expect(fixed).not.toMatch(/best|iconic|world-class|beloved|famous|legendary|cult|unforgettable|relaxed|bright|welcoming|typically|most /i);
    }

    expect(getEnRailLineBySlug('yamanote')?.name).toContain('Yamanote');
    expect(getEnRailLineBySlug('unknown')).toBeUndefined();
  });

  it('exposes /en/lines and all 6 /en/lines/[line] URLs in sitemap.xml', () => {
    const urls = Array.from(new Set(sitemap().map((e) => e.url)));
    expect(urls.some((u) => u.endsWith('/en/lines'))).toBe(true);
    const enLineUrls = urls.filter((u) => u.includes('/en/lines/'));
    expect(enLineUrls).toHaveLength(6);
  });
});
