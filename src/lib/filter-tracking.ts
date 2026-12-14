const SEARCH_TERM_MAX_LENGTH = 40;

export interface NoResultsInput {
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
export function buildNoResultsParams(input: NoResultsInput): Record<string, string> | null {
  const searchTerm = input.query.trim().slice(0, SEARCH_TERM_MAX_LENGTH);
  const filters = Object.entries(input.flags)
    .filter(([, on]) => on)
    .map(([name]) => name)
    .join(',');
  const narrowed = searchTerm !== '' || filters !== '' || input.tab !== 'all' || input.area !== 'all';
  if (!narrowed) return null;

  return {
    ...(searchTerm ? { search_term: searchTerm } : {}),
    tab: input.tab,
    area: input.area,
    ...(filters ? { filters } : {}),
  };
}
