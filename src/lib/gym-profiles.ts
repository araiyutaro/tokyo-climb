import gymProfilesJson from '../../data/gym-profiles.json';
import { GymProfilesFileSchema, type Gym, type GymProfile } from './schema';
import { AREA_LABEL_MAP } from './ui-helpers';

/** 公式サイトを取得できず、紹介文を書き起こせなかったジム（駅とエリアだけの短い紹介になる）。 */
export const PROFILE_UNREADABLE_GYM_IDS: readonly string[] = [
  'energy-kashiwa',
  'moripark-sports-wall',
  'maboo-musashimurayama',
];

export interface GymEditorialProfile {
  summary: string;
  wallHighlights: string[];
  bestFor?: string;
  visitTips?: string[];
  resetPattern?: string;
  sourceUrls: string[];
  checkedAt?: string;
}

let cache: readonly GymProfile[] | null = null;

export function loadGymProfiles(): readonly GymProfile[] {
  if (!cache) cache = GymProfilesFileSchema.parse(gymProfilesJson).profiles;
  return cache;
}

export function getGymEditorialProfile(gym: Gym): GymEditorialProfile {
  const recorded = loadGymProfiles().find((p) => p.gymId === gym.id);
  if (recorded) {
    const { gymId: _gymId, ...profile } = recorded;
    return profile;
  }
  return {
    summary: `${gym.name}は、${AREA_LABEL_MAP[gym.area]}エリアのクライミングジムです。最寄り駅は「${gym.nearestStation}」です。`,
    wallHighlights: [],
    sourceUrls: [],
  };
}
