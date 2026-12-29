import { OFFICIAL_CHECK_ITEMS, type OfficialCheck } from './schema';

const ITEM_LABEL: Record<(typeof OFFICIAL_CHECK_ITEMS)[number], string> = {
  address: '住所',
  access: '最寄駅',
  hours: '営業時間',
  url: '公式 URL',
  yearEnd: '年末年始の営業',
};

function formatDateLabel(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  return `${y}年${m}月${d}日`;
}

/**
 * ジムページに出す「どの項目を・いつ公式サイトで確認したか」の一文。
 * 確認記録が無いジムは null（確認済みと見せない）。
 */
export function buildOfficialCheckLabel(checks: readonly OfficialCheck[] | undefined): string | null {
  if (!checks || checks.length === 0) return null;
  const parts = OFFICIAL_CHECK_ITEMS.flatMap((item) => {
    const found = checks.find((c) => c.item === item);
    return found ? [`${ITEM_LABEL[item]}（${formatDateLabel(found.checkedAt)}）`] : [];
  });
  return `公式サイトで確認した項目：${parts.join('・')}`;
}

const BASIC_ITEMS = ['address', 'access', 'hours'] as const;

/**
 * 住所・最寄駅・営業時間のうち、まだ照合していない項目を挙げる一文。
 * すべて照合済みなら null。料金などは別の節で確認日を出しているので、ここでは触れない。
 */
export function buildUncheckedLabel(checks: readonly OfficialCheck[] | undefined): string | null {
  const unchecked = BASIC_ITEMS.filter((item) => !(checks ?? []).some((c) => c.item === item));
  if (unchecked.length === 0) return null;
  return `${unchecked.map((item) => ITEM_LABEL[item]).join('・')}は、公式サイトとの照合がまだ済んでいません。`;
}
