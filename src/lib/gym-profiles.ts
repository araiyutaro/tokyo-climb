import type { Gym } from './schema';
import { AREA_LABEL_MAP } from './ui-helpers';
import { GYM_EDITORIAL_PROFILES_PART1 } from './gym-profiles-part1';
import { GYM_EDITORIAL_PROFILES_PART2 } from './gym-profiles-part2';

export interface GymEditorialProfile {
  summary: string;
  wallHighlights: [string, string, string];
  bestFor: string;
  visitTips: string;
  resetPattern: string;
}

export const GYM_EDITORIAL_PROFILES: Record<string, GymEditorialProfile> = {
  ...GYM_EDITORIAL_PROFILES_PART1,
  ...GYM_EDITORIAL_PROFILES_PART2,
};

export function getGymEditorialProfile(gym: Gym): GymEditorialProfile {
  const explicit = GYM_EDITORIAL_PROFILES[gym.id];
  if (explicit) return explicit;

  const areaLabel = AREA_LABEL_MAP[gym.area];
  return {
    summary: `${gym.name}は、${areaLabel}エリア（${gym.nearestStation}）に位置するボルダリング・クライミングジムです。通常営業時間や祝日営業に加え、ホールド替えに伴う休業・壁制限情報を確認してから訪問することで無駄足なくセッションを楽しめます。`,
    wallHighlights: [
      `${gym.nearestStation}からのアクセス`,
      `${gym.chain ?? '独立系'}ならではの課題構成`,
      'レンタル・初回利用対応（公式要確認）',
    ],
    bestFor: `${areaLabel}周辺で通いやすいクライミングジムを探している初心者から中上級者`,
    visitTips:
      '初めて利用する場合は、動きやすい服装と靴下・飲み物を持参し、受付で初回登録とルール説明を受ける流れが一般的です。最新の料金や混雑状況は公式サイト・SNSでご確認ください。',
    resetPattern:
      'ボルダリングジムは1〜2か月周期で壁面ごとのホールド替えや全面セット作業が行われます。出発前に公式サイトおよびInstagramで臨時休業・一部壁制限の有無を確認しておくと安心です。',
  };
}
