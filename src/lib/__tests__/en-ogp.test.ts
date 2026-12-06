import fs from 'fs';
import path from 'path';
import { describe, expect, it } from 'vitest';
import { buildEnOgpCardData } from '../en-ogp';

describe('tokyo-climb English dynamic OGP image generators', () => {
  it('provides opengraph-image.tsx for /en, /en/gyms/[id], and /en/guides/[slug]', () => {
    const routes = [
      'src/app/en/opengraph-image.tsx',
      'src/app/en/gyms/[id]/opengraph-image.tsx',
      'src/app/en/guides/[slug]/opengraph-image.tsx',
    ];
    for (const rel of routes) {
      expect(fs.existsSync(path.join(process.cwd(), rel)), `Missing ${rel}`).toBe(true);
    }
  });

  it('builds accurate English OGP card metadata for home, gym, and guide pages', () => {
    const home = buildEnOgpCardData('home');
    expect(home.headline).toContain('Tokyo');
    expect(home.sub).toContain('55');
    expect(home.pills).toHaveLength(2);

    const gym = buildEnOgpCardData('gym', 'b-pump-ogikubo');
    expect(gym.headline.toUpperCase()).toContain('B-PUMP');
    expect(gym.sub).toContain('Ogikubo');
    expect(gym.pills).toHaveLength(2);

    const guide = buildEnOgpCardData('guide', 'tokyo-bouldering-3-day-itinerary');
    expect(guide.headline).toContain('3-Day');
    expect(guide.badge.length).toBeGreaterThan(2);
    expect(guide.pills).toHaveLength(2);
  });
});
