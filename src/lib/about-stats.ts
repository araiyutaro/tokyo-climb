import type { Gym, GymFacts, GymProfile } from './schema';

export interface AboutStats {
  gymCount: number;
  /** 料金・設備を公式サイトで確認できたジムの数 */
  factsCount: number;
  /** 紹介文を公式サイトの記載から書き起こしたジムの数 */
  profileCount: number;
  /** 料金・設備を確認できなかったジム（公式サイトが読めない・閉鎖中など） */
  uncheckedGymNames: string[];
  /** ホールド替え・臨時休業を公式サイトから自動で集めているジムの数 */
  autoCollectCount: number;
  /** 自動で集められず、手動で登録しているジムの数 */
  manualOnlyCount: number;
  /** 料金・設備・紹介文の出典にした公式ページの数（重複を除く） */
  sourceUrlCount: number;
  latestCheckedAt: string;
  eventsCollectedAt: string;
}

export interface SiteChangelogEntry {
  date: string;
  text: string;
}

/** 利用者に関係する主な更新。日付は git の記録による。新しい順に並べる */
export const SITE_CHANGELOG: readonly SiteChangelogEntry[] = [
  {
    date: '2026-12-26',
    text: 'Be born・ROCK CUBE（越谷）、MARU（川口）、モノリス（川越）、Krimp（鶴見）、POCKET（武蔵中原）、BIGROCK（日吉）を追加し、掲載を82店舗に',
  },
  { date: '2026-12-26', text: 'the FACTORY（ときわ台）・J&S 池袋・PIGLET（戸越）・HEADROCK（菊川）・マッドロック（八王子）を追加し、掲載を75店舗に' },
  { date: '2026-12-26', text: 'D.Boulderingの海浜幕張・蘇我・八千代を追加し、掲載を70店舗に。D.Boulderingの店舗一覧を追加' },
  {
    date: '2026-12-18',
    text: '64店舗の料金・設備と紹介文を、公式サイトの記載から作り直し、出典と確認日を表示。ボルダリングガイドの記事10本を書き直し、根拠を確認できない記述を削除',
  },
  { date: '2026-12-16', text: 'ディーボルダリングプラス新小岩を追加し、掲載を67店舗に' },
  { date: '2026-12-14', text: 'ジムごとに、公式サイトで確認した項目と確認日を表示' },
  { date: '2026-12-13', text: '年末年始の営業（休業・特別営業時間）を24ジム分登録' },
  {
    date: '2026-12-11',
    text: '掲載店舗の営業時間・住所・最寄り駅を公式サイトと照合し、閉店した4店舗を掲載から外して誤りを修正',
  },
  { date: '2026-12-01', text: '英語版（/en）と、路線別のジム一覧を追加' },
  { date: '2026-11-27', text: 'エリア別のジム一覧、ホールド替えの一覧、深夜営業のジム一覧を追加' },
  { date: '2026-11-25', text: 'ジムごとのページ、プライバシーポリシー、このページを追加' },
  { date: '2026-11-24', text: '公開。28店舗の営業状況と月間カレンダー、ホールド替え情報の自動収集を開始' },
];

const JST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** ISO の日時（UTC）または YYYY-MM-DD を、JST の「YYYY年M月D日」にする */
export function formatJstDate(value: string): string {
  const ymd = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? value
    : new Date(new Date(value).getTime() + JST_OFFSET_MS).toISOString().slice(0, 10);
  const [y, m, d] = ymd.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}

export function buildAboutStats(input: {
  gyms: readonly Gym[];
  facts: readonly GymFacts[];
  profiles: readonly GymProfile[];
  eventsUpdatedAt: string;
}): AboutStats {
  const { gyms, facts, profiles, eventsUpdatedAt } = input;
  const factIds = new Set(facts.map((f) => f.gymId));
  const checkedDates = [...facts, ...profiles].map((x) => x.checkedAt).sort();
  const manualOnlyCount = gyms.filter((g) => (g.collector?.adapter ?? 'manual-only') === 'manual-only').length;

  return {
    gymCount: gyms.length,
    factsCount: facts.length,
    profileCount: profiles.length,
    uncheckedGymNames: gyms.filter((g) => !factIds.has(g.id)).map((g) => g.name),
    autoCollectCount: gyms.length - manualOnlyCount,
    manualOnlyCount,
    sourceUrlCount: new Set([...facts, ...profiles].flatMap((x) => x.sourceUrls)).size,
    latestCheckedAt: checkedDates.length > 0 ? formatJstDate(checkedDates[checkedDates.length - 1]) : '',
    eventsCollectedAt: formatJstDate(eventsUpdatedAt),
  };
}
