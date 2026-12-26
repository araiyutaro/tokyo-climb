import { getAllClimbTips } from '@/lib/tips';

export const INDEXNOW_KEY = 'e5b8a2c63f148b752a09c4f86d35b1e7';

export interface IndexNowPayload {
  host: string;
  key: string;
  keyLocation: string;
  urlList: string[];
}

export function buildIndexNowPayload(siteUrl: string, urls: string[]): IndexNowPayload {
  const base = siteUrl.replace(/\/+$/, '');
  const host = new URL(base).host;
  return {
    host,
    key: INDEXNOW_KEY,
    keyLocation: `${base}/${INDEXNOW_KEY}.txt`,
    urlList: Array.from(new Set(urls)).slice(0, 10_000),
  };
}

export function buildLlmsTxt(siteUrl: string): string {
  const base = siteUrl.replace(/\/+$/, '');
  return `# Tokyo Climb — 東京・首都圏ボルダリングジム営業＆ホールド替え速報

> 東京・神奈川・埼玉・千葉の主要82ボルダリング・クライミングジムの「今営業中か」「ホールド替え・臨時休業予定」「駅近・路線別一覧」「登攀グレードログ」をリアルタイム確認できる無料PWA。訪日クライマー向け英語版ガイドも完備。

## Core Pages (Japanese)
- [全82ジム リアルタイム営業状況・マップ・カレンダー](${base}/)
- [ホールド替え・臨時休業速報](${base}/hold-changes)
- [路線別ジム特集（山手線・中央線・総武線・東横線・京王線・田園都市線）](${base}/lines)
- [チェーン・条件別ジム特集](${base}/features)
- [深夜・24時間営業ジム一覧](${base}/late-night)
- [年末年始の営業（休業日・特別営業時間の一覧）](${base}/year-end)
- [ボルダリング初心者＆上達ガイド（全${getAllClimbTips().length}記事）](${base}/tips)
- [ギア・チョーク紹介](${base}/gear)

## English Inbound Guide for Travelers
- [Tokyo Bouldering Gym Guide (English — 82 Gyms Live Hours & Etiquette)](${base}/en)
- [Tokyo Bouldering Gyms by Neighborhood (7 Major Areas)](${base}/en/areas)
- [Tokyo Bouldering Gyms by Train Line (6 Major Rail Corridors)](${base}/en/lines)
- [Tokyo Climbing Visitor Guides (12 In-Depth Articles: 3-Day Itinerary, Top 10 Gyms, B-PUMP Review, Kyu/Dan Grades, Mitake Outdoor & Gear Shops)](${base}/en/guides)

## Sitemap & Policy
- [XML Sitemap](${base}/sitemap.xml)
- [About](${base}/about)
- [Privacy Policy](${base}/privacy)

## Sister Apps
- [Tokyo Pool（首都圏公営プール55施設）](https://tokyo-pool.jp/)
- [手取り計算シミュレーター](https://tedori-calc.jp/)
- [子育て支援ナビ](https://kosodate-navi.jp/)
- [資格試験カレンダー](https://shikaku-calendar.jp/)
`;
}
