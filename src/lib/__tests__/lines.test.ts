import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import {
  RAIL_LINES,
  RailLineSchema,
  getRailLineBySlug,
  filterGymsByRailLine,
  buildRailLineFaqJsonLd,
} from '../lines';

describe('tokyo-climb rail-line feature LPs', () => {
  const { gyms } = loadDataset();
  const gymIdSet = new Set(gyms.map((g) => g.id));

  it('defines 6 major rail lines with valid schemas and verified gym IDs', () => {
    expect(RAIL_LINES).toHaveLength(6);
    const slugs = new Set(RAIL_LINES.map((l) => l.slug));
    expect(slugs).toEqual(new Set(['yamanote', 'chuo', 'sobu', 'toyoko', 'keio', 'denentoshi']));

    for (const line of RAIL_LINES) {
      expect(RailLineSchema.safeParse(line).success, `Invalid rail line ${line.slug}`).toBe(true);
      for (const gymId of line.gymIds) {
        expect(gymIdSet.has(gymId), `Unknown gymId ${gymId} in line ${line.slug}`).toBe(true);
      }
      const matched = filterGymsByRailLine(line, gyms);
      expect(matched.length).toBeGreaterThanOrEqual(4);
      expect(matched).toHaveLength(line.gymIds.length);
    }
  });

  it('resolves rail line by slug and generates valid FAQPage JSON-LD', () => {
    const chuo = getRailLineBySlug('chuo');
    expect(chuo).toBeDefined();
    expect(chuo!.name).toContain('中央線');

    const chuoGyms = filterGymsByRailLine(chuo!, gyms);
    expect(chuoGyms.some((g) => g.id === 'bpump-ogikubo')).toBe(true);
    expect(chuoGyms.some((g) => g.id === 'mitaka-gym')).toBe(true);

    const faq = buildRailLineFaqJsonLd(chuo!);
    expect(faq['@type']).toBe('FAQPage');
    expect(faq.mainEntity.length).toBeGreaterThanOrEqual(3);
  });
});
