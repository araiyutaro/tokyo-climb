import { loadDataset } from './data';
import { getEnGuideBySlug } from './en-guides';
import { EN_AREA_LABELS, getEnGymProfile } from './i18n-en';
import { formatTimeRange } from './ui-helpers';

export type EnOgpCardKind = 'home' | 'gym' | 'guide';

export interface EnOgpCardData {
  badge: string;
  headline: string;
  sub: string;
  pills: [string, string];
  gradient: string;
}

export function buildEnOgpCardData(kind: EnOgpCardKind, param?: string): EnOgpCardData {
  switch (kind) {
    case 'home': {
      const { gyms } = loadDataset();
      return {
        badge: 'English Guide · Live JST Hours',
        headline: 'Tokyo Climb — Bouldering in Tokyo',
        sub: `Live open status, hold-reset alerts & transit guides across ${gyms.length} gyms`,
        pills: [`${gyms.length} Gyms · 7 Areas · 6 Rail Lines`, '12 Tourist Climbing Guides'],
        gradient: 'linear-gradient(135deg, #0f172a 0%, #064e3b 55%, #0f766e 100%)',
      };
    }
    case 'gym': {
      const { gyms } = loadDataset();
      const gym = gyms.find((g) => g.id === param) ?? gyms[0];
      const profile = getEnGymProfile(gym);
      const areaLabel = EN_AREA_LABELS[gym.area];
      const weekday = formatTimeRange(gym.regularHours.mon);
      const weekend = formatTimeRange(gym.regularHours.sat);
      return {
        badge: `${areaLabel} · Bouldering Gym`,
        headline: profile.enName,
        sub: `${profile.enStation} — Live JST Hours & Reset Schedule`,
        pills: [
          weekday ? `Weekdays ${weekday}` : 'Check Live Hours',
          weekend ? `Weekends ${weekend}` : 'Tourist Drop-In Welcome',
        ],
        gradient: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #065f46 100%)',
      };
    }
    case 'guide': {
      const guide = param ? getEnGuideBySlug(param) : undefined;
      return {
        badge: guide?.badge ?? 'Tokyo Climbing Guide',
        headline: guide?.shortTitle ?? 'Tokyo Bouldering Visitor Guide',
        sub: guide?.description.slice(0, 96) ?? 'Costs, registration, shoe rentals & best gyms in Tokyo',
        pills: [
          guide ? `${guide.readingMinutes} min read` : '2026 Updated',
          'Tokyo Climb English Guide',
        ],
        gradient: 'linear-gradient(135deg, #0c4a6e 0%, #1e1b4b 55%, #0f172a 100%)',
      };
    }
  }
}
