import { describe, expect, it } from 'vitest';
import { EN_AREA_GUIDES } from '../en-areas';
import { EN_GYM_PROFILES } from '../i18n-en';

describe('英語版のジム名', () => {
  it.each([
    ['basecamp-shinjuku', 'Urban Base Camp Shinjuku'],
    ['basecamp-shinbashi', 'Urban Base Camp Shinbashi'],
    ['basecamp-higashimurayama', 'Boulder Park Base Camp Higashimurayama'],
    ['basecamp-edogawabashi', 'Base Camp Tokyo Edogawabashi'],
    ['basecamp-kinshicho', 'Base Camp Tokyo Kinshicho'],
    ['basecamp-iruma', 'Climb Park Base Camp Iruma'],
    ['nextgen-niiza', 'Next Gen Bouldering (Niiza)'],
    ['girigiri-nishitokyo', 'Climbing Gym GIRI.GIRI Nishitokyo'],
  ])('%s は公式の表記に合わせて %s とする', (id, name) => {
    expect(EN_GYM_PROFILES[id].enName).toBe(name);
  });

  it('エリアの紹介文でも GIRI.GIRI の表記をそろえる', () => {
    expect(JSON.stringify(EN_AREA_GUIDES)).not.toContain('Girigiri');
  });
});
