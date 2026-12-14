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
