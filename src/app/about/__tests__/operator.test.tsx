import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AboutPage from '../page';

const tsxFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (e.name === '__tests__') return [];
    const path = join(dir, e.name);
    return e.isDirectory() ? tsxFiles(path) : path.endsWith('.tsx') ? [path] : [];
  });

describe('運営者情報', () => {
  it('運営者名を書く', () => {
    expect(render(<AboutPage />).container.textContent).toContain('JLo（個人');
  });

  it('実在しない編集部・運営事務局を名乗らない', () => {
    const files = ['src/app', 'src/components'].flatMap((d) => tsxFiles(join(process.cwd(), d)));
    expect(files.length).toBeGreaterThan(10);
    expect(files.filter((f) => /編集部|運営事務局/.test(readFileSync(f, 'utf8')))).toEqual([]);
  });
});
