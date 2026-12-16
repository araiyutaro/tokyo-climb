import { describe, expect, it } from 'vitest';
import { buildNoResultsParams } from '../filter-tracking';

describe('buildNoResultsParams', () => {
  it('summarises the active conditions', () => {
    expect(
      buildNoResultsParams({
        query: '  立川 24時間 ',
        tab: 'today',
        area: 'tama',
        flags: { open: true, favorites: false, exclude_closed: true },
      }),
    ).toEqual({ has_query: true, tab: 'today', area: 'tama', filters: 'open,exclude_closed' });
  });

  it.each(['山田太郎', 'taro@example.com', '090-1234-5678', '東京都港区1-2-3'])(
    '入力文（%s）をどのパラメータにも含めない',
    (query) => {
      const params = buildNoResultsParams({ query, tab: 'all', area: 'all', flags: { open: false } });
      expect(params).toEqual({ has_query: true, tab: 'all', area: 'all' });
      expect(JSON.stringify(params)).not.toContain(query);
    },
  );

  it('入力が無く選択条件だけなら has_query は false', () => {
    expect(buildNoResultsParams({ query: ' ', tab: 'x', area: 'x', flags: { open: false } })).toEqual({
      has_query: false,
      tab: 'x', area: 'x',
    });
  });

  it('returns null when nothing narrows the list', () => {
    expect(buildNoResultsParams({ query: ' ', tab: 'all', area: 'all', flags: {} })).toBeNull();
  });
});
