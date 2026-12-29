import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/** 特集の件数を手で書くと、特集を足したときに古くなる（実数 7 本に対し「全6選」と出ていた）。 */
const FILES = ['TokyoClimbApp.tsx', 'TodayGymList.tsx'];

describe('トップページの特集への案内', () => {
  it.each(FILES)('%s に特集の件数と「人気特集」を書かない', (file) => {
    const src = readFileSync(join(process.cwd(), 'src/components', file), 'utf8');
    expect(src).not.toMatch(/全\s*\d+\s*(選|特集)/);
    expect(src).not.toContain('人気特集');
  });
});
