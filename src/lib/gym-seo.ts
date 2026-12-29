import { summarizeWeeklyHours } from './gym-faqs';
import { formatYen } from './gym-facts';
import { addDaysToDateStr } from './schedule';
import type { Gym, GymFacts, ScheduleEvent } from './schema';

const TITLE_SUFFIX = ' | Tokyo Climb';
/** この日数以内に始まる予定を、タイトルと説明文で知らせる */
const NOTICE_DAYS = 30;

function formatDate(dateStr: string): string {
  const [, m, d] = dateStr.split('-').map(Number);
  return `${m}月${d}日`;
}

function formatRange(ev: ScheduleEvent): string {
  return ev.startDate === ev.endDate
    ? formatDate(ev.startDate)
    : `${formatDate(ev.startDate)}〜${formatDate(ev.endDate)}`;
}

function isHoldChange(ev: ScheduleEvent): boolean {
  return ev.type === 'hold_change_full' || ev.type === 'hold_change_partial';
}

/** 今日以降に終わり、NOTICE_DAYS 以内に始まる予定のうち最も早いものを返す */
function findNext(
  events: readonly ScheduleEvent[],
  todayStr: string,
  match: (ev: ScheduleEvent) => boolean,
): ScheduleEvent | undefined {
  const horizon = addDaysToDateStr(todayStr, NOTICE_DAYS);
  return events
    .filter((ev) => match(ev) && ev.endDate >= todayStr && ev.startDate <= horizon)
    .slice()
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0];
}

/**
 * 登れる壁の一覧は確認できていないが、公式サイトがボルダリングのジムと書いているジム（2026-12-29 確認）。
 * - https://noborock-climbing.com/program/machida/ 「東京のボルダリングジムなら【NOBOROCK】」
 * - https://www.rockyclimbing.com/ 「ボルダリングジム - ROCKY Climbing & Fitness Gym」
 * - https://www.westrock-climbing.com/ 「府中店は1～2階がボルダリングエリア」
 */
const OFFICIAL_BOULDERING_GYM_ID = /^(noborock|rocky)-|^westrock-fuchu$/;

/** 施設の種類。ボルダーの壁を公式サイトで確認できていないジムは null */
export function getGymKindLabel(disciplines: GymFacts['disciplines'], gymId = ''): string | null {
  if (!disciplines) return OFFICIAL_BOULDERING_GYM_ID.test(gymId) ? 'ボルダリングジム' : null;
  if (!disciplines.includes('boulder')) return null;
  return disciplines.length > 1 ? 'ボルダリング・クライミングジム' : 'ボルダリングジム';
}

/**
 * ジム名で検索した人に、公式サイトには無い「次のホールド替え」を検索結果の時点で伝える。
 * 予定が無いときは、検索されやすい項目を並べた標準のタイトルにする。
 * 「秋葉原 ボルダリング」のような検索が多いため、名前に「ボルダリング」が無いジムには種類を添える。
 */
export function buildGymSeoTitle(
  gymName: string,
  events: readonly ScheduleEvent[],
  todayStr: string,
  kindLabel: string | null = null,
): string {
  const kind = kindLabel && !gymName.includes('ボルダリング') ? `${kindLabel}の` : '';
  const rest = `${kind}営業時間・休業日・アクセス`;
  const next = findNext(events, todayStr, isHoldChange);
  if (!next) return `${gymName}${kind ? `｜${kind}` : 'の'}営業時間・ホールド替え・休業日・アクセス${TITLE_SUFFIX}`;
  if (next.startDate <= todayStr) return `${gymName}は本日ホールド替え｜${rest}${TITLE_SUFFIX}`;
  return `${gymName}のホールド替えは${formatDate(next.startDate)}｜${rest}${TITLE_SUFFIX}`;
}

/** 説明文の先頭に、直近のホールド替えと休業の予定を付ける。予定が無ければ元の文をそのまま返す。 */
export function buildGymSeoDescription(
  baseDescription: string,
  events: readonly ScheduleEvent[],
  todayStr: string,
): string {
  const holdChange = findNext(events, todayStr, isHoldChange);
  const closed = findNext(events, todayStr, (ev) => ev.type === 'closed');
  const notices = [
    holdChange
      ? `【ホールド替え】${formatRange(holdChange)}（${holdChange.type === 'hold_change_full' ? '全面' : '一部'}）`
      : null,
    closed ? `【休業】${formatRange(closed)}` : null,
  ].filter((n): n is string => n !== null);
  return notices.length > 0 ? `${notices.join('')}。${baseDescription}` : baseDescription;
}

/** 住所から市区町村を取り出す（政令指定都市は区まで）。例: さいたま市大宮区、新宿区、町田市 */
export function getCityLabel(address: string): string {
  const rest = address.replace(/^(?:東京都|北海道|(?:京都|大阪)府|.{2,3}県)/, '');
  const hit = rest.match(/^[^0-9]{1,4}?市[^0-9市]{1,3}区/) ?? rest.match(/^.[^0-9]*?[市区]/) ?? rest.match(/^.[^0-9]*?[町村]/);
  return hit ? hit[0] : rest;
}

/** 一般料金のうち、全日共通のもの（会員とビジターで違うことがあるので 2 つまで）。無ければ平日と土日祝を 1 つずつ。表記は公式のまま */
export function pickAdultPrices(facts: GymFacts): GymFacts['prices'] {
  const find = (plan: string) => facts.prices.find((p) => p.audience === 'adult' && p.plan === plan && p.labelJa);
  const allDays = facts.prices.filter((p) => p.audience === 'adult' && p.plan === 'day' && p.labelJa).slice(0, 2);
  if (allDays.length > 0) return allDays;
  return [find('weekdayDay'), find('weekendDay')].filter((p) => p !== undefined);
}

/** 検索結果に出る説明文の本体。記録のある料金と通常の営業時間を、実際の値で入れる。 */
export function buildGymBaseDescription(
  gym: Gym,
  facts: GymFacts | null,
  highlights: readonly string[],
): string {
  const prices = facts ? pickAdultPrices(facts) : [];
  const sentences = [
    `${gym.name}（${getCityLabel(gym.address)}・${gym.nearestStation}）の営業時間・ホールド替え・臨時休業の予定`,
    prices.length > 0 ? `料金は${prices.map((p) => `${p.labelJa} ${formatYen(p.amountYen, 'ja')}`).join('、')}` : null,
    `営業時間は${summarizeWeeklyHours(gym.regularHours)}`,
    highlights.length > 0 ? highlights.join('／') : null,
  ].filter((t): t is string => t !== null);
  return `${sentences.join('。')}。`;
}

/**
 * 英字のジム名と、検索で使われるカタカナの呼び名の対応。
 * 各ジムの公式サイトにはカタカナ表記が無いため、Search Console の検索語
 * （2026-11-20〜12-20 の表示回数）で実際に使われている呼び名だけを載せる。
 * 先に一致したものを使うので、長い名前（B-PUMP）を短い名前（PUMP）より前に置く。
 */
const SEARCH_READINGS: ReadonlyArray<readonly [RegExp, string]> = [
  [/NOBOROCK/, 'ノボロック'],
  [/ROCKY/, 'ロッキー'],
  [/B-PUMP/, 'ビーパンプ'],
  [/^PUMP\d/, 'パンプ'],
  [/Base Camp/, 'ベースキャンプ'],
  [/^Next Gen Bouldering/, 'ネクストジェン'],
  [/WESTROCK/, 'ウエストロック'],
  [/BOULCOM/, 'ボルコム'],
];

/** 英字のジム名に対応するカタカナの呼び名。和文の名前や、読みが入っている名前は null */
export function getSearchReading(gymName: string): string | null {
  const hit = SEARCH_READINGS.find(([pattern]) => pattern.test(gymName));
  if (!hit || gymName.includes(hit[1])) return null;
  return hit[1];
}

/** 英字のジム名の後ろに、検索で使われるカタカナの呼び名を（）で添える */
export function withSearchReading(gymName: string): string {
  const reading = getSearchReading(gymName);
  return reading ? `${gymName}（${reading}）` : gymName;
}
