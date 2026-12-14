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
    ).toEqual({ search_term: '立川 24時間', tab: 'today', area: 'tama', filters: 'open,exclude_closed' });
  });

  it('omits empty parts and truncates a long search term', () => {
    const params = buildNoResultsParams({
      query: 'あ'.repeat(80),
      tab: 'all',
      area: 'all',
      flags: { open: false },
    });
    expect(params).toEqual({ search_term: 'あ'.repeat(40), tab: 'all', area: 'all' });
  });

  it('returns null when nothing narrows the list', () => {
    expect(buildNoResultsParams({ query: ' ', tab: 'all', area: 'all', flags: {} })).toBeNull();
  });
});
