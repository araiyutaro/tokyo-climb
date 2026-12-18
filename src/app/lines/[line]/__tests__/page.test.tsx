import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import LinePage from '../page';
import { RAIL_LINES } from '@/lib/lines';

afterEach(cleanup);

describe('/lines/[line]', () => {
  it.each(RAIL_LINES.map((l) => l.slug))('%s: 路線のジムを比べる節を出す', async (line) => {
    render(await LinePage({ params: Promise.resolve({ line }) }));
    const meta = RAIL_LINES.find((l) => l.slug === line)!;
    expect(screen.getByRole('heading', { level: 2, name: `${meta.shortName}沿線のジムを比べる` })).toBeTruthy();
  });

  it('路線の文章に根拠のない評価語を使わない', () => {
    const banned = /聖地|最強|激戦区|名門|屈指|圧倒的|実力派|御用達|巨頭|網羅|大人気|高評価|ワールドカップ/;
    for (const line of RAIL_LINES) {
      const text = JSON.stringify(line);
      expect(text, line.slug).not.toMatch(banned);
    }
  });
});
