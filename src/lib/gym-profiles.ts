import type { Gym } from './schema';
import { AREA_LABEL_MAP, formatTimeRange } from './ui-helpers';
import { GYM_EDITORIAL_PROFILES_PART1 } from './gym-profiles-part1';
import { GYM_EDITORIAL_PROFILES_PART2 } from './gym-profiles-part2';

export interface GymEditorialProfile {
  summary: string;
  wallHighlights: [string, string, string];
  bestFor: string;
  visitTips: string;
  resetPattern: string;
}

export interface GymFaqItem {
  question: string;
  answer: string;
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

export function buildGymFaqs(gym: Gym, profile: GymEditorialProfile): GymFaqItem[] {
  const weekdayHours = formatTimeRange(gym.regularHours.wed ?? gym.regularHours.thu ?? gym.regularHours.fri);
  const weekendHours = formatTimeRange(gym.regularHours.sat);
  const closedDays = (['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const)
    .filter((d) => gym.regularHours[d] === null)
    .map((d) => ({ mon: '月曜', tue: '火曜', wed: '水曜', thu: '木曜', fri: '金曜', sat: '土曜', sun: '日曜' }[d]));

  const closedAnswer =
    closedDays.length > 0
      ? `${gym.name}の通常定休日は${closedDays.join('・')}です（祝日の場合は営業・振替休となる場合があります）。平日の通常営業目安は${weekdayHours}、土曜は${weekendHours}です。`
      : `${gym.name}は通常定休日なし（年中無休または不定休）で、平日の営業目安は${weekdayHours}、土曜は${weekendHours}です。ホールド替えや年末年始は臨時休業となる場合があります。`;

  return [
    {
      question: `${gym.name}のアクセスと最寄り駅はどこですか？`,
      answer: `${gym.name}の最寄り駅は「${gym.nearestStation}」、住所は「${gym.address}」です。${profile.visitTips}`,
    },
    {
      question: `${gym.name}の定休日や営業時間の目安を教えてください。`,
      answer: closedAnswer,
    },
    {
      question: `${gym.name}は初心者や手ぶらでも利用できますか？`,
      answer: `東京・首都圏の多くのボルダリングジム同様、動きやすい服装と靴下があればレンタルシューズ・チョークを利用して始められます。${gym.name}は特に「${profile.bestFor}」におすすめです。最新の初回登録料・利用料金や予約要否は公式サイトをご確認ください。`,
    },
    {
      question: `${gym.name}のホールド替え（セット替え）はどう確認すればいいですか？`,
      answer: profile.resetPattern,
    },
  ];
}
