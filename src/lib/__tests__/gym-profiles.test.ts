import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import {
  GYM_EDITORIAL_PROFILES,
  buildGymFaqs,
  getGymEditorialProfile,
} from '../gym-profiles';
import { getClimbTipBySlug } from '../tips';

describe('gym editorial profiles (AdSense content quality)', () => {
  const { gyms } = loadDataset();

  it('provides a unique, substantive Japanese editorial profile for every single gym', () => {
    const summaries = new Set<string>();

    for (const gym of gyms) {
      const explicit = GYM_EDITORIAL_PROFILES[gym.id];
      expect(explicit, `Missing explicit editorial profile for ${gym.id}`).toBeDefined();

      const profile = getGymEditorialProfile(gym);
      expect(profile.summary.length, `Summary too short for ${gym.id}`).toBeGreaterThanOrEqual(60);
      expect(profile.wallHighlights.length, `wallHighlights count for ${gym.id}`).toBeGreaterThanOrEqual(3);
      expect(profile.bestFor.length, `bestFor too short for ${gym.id}`).toBeGreaterThanOrEqual(15);
      expect(profile.visitTips.length, `visitTips too short for ${gym.id}`).toBeGreaterThanOrEqual(35);
      expect(profile.resetPattern.length, `resetPattern too short for ${gym.id}`).toBeGreaterThanOrEqual(35);

      expect(summaries.has(profile.summary), `Duplicate summary for ${gym.id}`).toBe(false);
      summaries.add(profile.summary);
    }
  });

  it('builds at least 3 gym-specific FAQs referencing the gym name', () => {
    const sample = gyms[0];
    const profile = getGymEditorialProfile(sample);
    const faqs = buildGymFaqs(sample, profile);

    expect(faqs.length).toBeGreaterThanOrEqual(3);
    for (const faq of faqs) {
      expect(faq.question.length).toBeGreaterThanOrEqual(10);
      expect(faq.answer.length).toBeGreaterThanOrEqual(25);
    }
    expect(faqs.some((f) => f.question.includes(sample.name) || f.answer.includes(sample.name))).toBe(true);
  });

  it('ensures the 6 flagship Japanese tips guides have deep multi-section content', () => {
    const coreSlugs = [
      'bouldering-first-time-guide',
      'bouldering-grades-explained',
      'climbing-gym-etiquette',
      'hold-change-strategy',
      'first-climbing-shoes-guide',
      'chalk-and-skincare-tips',
    ];

    for (const slug of coreSlugs) {
      const tip = getClimbTipBySlug(slug);
      expect(tip, `Missing core tip ${slug}`).toBeDefined();
      expect(tip!.sections.length, `${slug} should have at least 4 sections`).toBeGreaterThanOrEqual(4);
      expect(tip!.faqs.length, `${slug} should have at least 3 FAQs`).toBeGreaterThanOrEqual(3);

      const visibleChars =
        tip!.summaryPoints.join('').length +
        tip!.sections
          .map((s) => s.heading + s.body + (s.bullets?.join('') ?? '') + (s.tipBox ?? ''))
          .join('').length +
        tip!.faqs.map((f) => f.question + f.answer).join('').length;

      expect(visibleChars, `${slug} visible Japanese text should be >= 1400 chars`).toBeGreaterThanOrEqual(1400);
    }
  });
});
