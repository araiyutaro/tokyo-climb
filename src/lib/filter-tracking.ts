export interface NoResultsInput {
  /** 検索欄の入力。個人情報を含みうるため、有無の判定だけに使い、送信値には含めない */
  query: string;
  tab: string;
  area: string;
  /** 有効な絞り込みスイッチ（キーがそのまま送信値になる） */
  flags: Record<string, boolean>;
}

/**
 * 一覧が 0 件になったときに送る条件の要約。
 * 何も絞り込んでいない（データが空なだけ）の場合は null を返す。
 */
export function buildNoResultsParams(input: NoResultsInput): Record<string, string | boolean> | null {
  const hasQuery = input.query.trim() !== '';
  const filters = Object.entries(input.flags)
    .filter(([, on]) => on)
    .map(([name]) => name)
    .join(',');
  const narrowed = hasQuery || filters !== '' || input.tab !== 'all' || input.area !== 'all';
  if (!narrowed) return null;

  return {
    has_query: hasQuery,
    tab: input.tab,
    area: input.area,
    ...(filters ? { filters } : {}),
  };
}
