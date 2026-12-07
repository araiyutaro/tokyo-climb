import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import {
  CLIMB_FEATURES,
  ClimbFeatureSchema,
  buildClimbFeatureFaqJsonLd,
  filterGymsByFeature,
  getClimbFeatureBySlug,
} from '../features';
import {
  CLIMB_TIP_CATEGORIES,
  ClimbTipSchema,
  buildClimbTipArticleJsonLd,
  buildClimbTipFaqJsonLd,
  filterClimbTips,
  getAllClimbTips,
  getClimbTipBySlug,
  getRelatedClimbTips,
} from '../tips';

describe('tokyo-climb feature & chain LPs engine', () => {
  const { gyms } = loadDataset();

  it('defines 6 valid feature/chain LPs with accurate gym filtering', () => {
    expect(CLIMB_FEATURES).toHaveLength(6);
    const slugs = new Set<string>();
    for (const f of CLIMB_FEATURES) {
      expect(ClimbFeatureSchema.safeParse(f).success, `Invalid feature ${f.slug}`).toBe(true);
      expect(slugs.has(f.slug)).toBe(false);
      slugs.add(f.slug);
    }

    expect(filterGymsByFeature(getClimbFeatureBySlug('near-station')!, gyms).length).toBeGreaterThanOrEqual(25);
    expect(filterGymsByFeature(getClimbFeatureBySlug('bpump')!, gyms)).toHaveLength(5);
    expect(filterGymsByFeature(getClimbFeatureBySlug('noborock')!, gyms)).toHaveLength(8);
    expect(filterGymsByFeature(getClimbFeatureBySlug('rocky')!, gyms)).toHaveLength(5);
    expect(filterGymsByFeature(getClimbFeatureBySlug('basecamp-dbouldering')!, gyms)).toHaveLength(17);
    expect(filterGymsByFeature(getClimbFeatureBySlug('independent')!, gyms)).toHaveLength(21);

    const faq = buildClimbFeatureFaqJsonLd(getClimbFeatureBySlug('near-station')!);
    expect(faq['@type']).toBe('FAQPage');
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(3);
  });
});

describe('tokyo-climb beginner & training tips dataset', () => {
  it('validates 16 climbing guides with cross-links, filtering, and JSON-LD', () => {
    const tips = getAllClimbTips();
    expect(tips).toHaveLength(16);
    expect(CLIMB_TIP_CATEGORIES).toHaveLength(3);

    const slugs = new Set(tips.map((t) => t.slug));
    expect(slugs.size).toBe(16);

    for (const tip of tips) {
      expect(ClimbTipSchema.safeParse(tip).success, `Invalid tip ${tip.slug}`).toBe(true);
      for (const rel of tip.relatedTipSlugs) {
        expect(slugs.has(rel)).toBe(true);
      }
    }

    const gear = filterClimbTips('gear', '');
    expect(gear.length).toBeGreaterThanOrEqual(3);
    expect(filterClimbTips('all', 'チョーク').some((t) => t.slug === 'chalk-and-skincare-tips')).toBe(true);

    const first = getClimbTipBySlug('bouldering-first-time-guide')!;
    expect(getRelatedClimbTips(first).length).toBeGreaterThanOrEqual(2);
    expect(buildClimbTipArticleJsonLd(first, 'https://tokyo-climb.jp')['@type']).toBe('Article');
    expect(buildClimbTipFaqJsonLd(first)['@type']).toBe('FAQPage');
  });
});
