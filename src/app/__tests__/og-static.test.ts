import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// 動的セグメントの OGP 画像は、generateStaticParams が無いとリクエストのたびに関数で生成され
// キャッシュもされない（Vercel の Fast Origin Transfer を消費する）。ビルド時に作らせる。
function findOgImages(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return findOgImages(p);
    return /^(opengraph|twitter)-image\.tsx$/.test(name) ? [p] : [];
  });
}

describe('動的セグメントの OGP 画像', () => {
  const files = findOgImages(join(process.cwd(), 'src/app')).filter((p) => p.includes('['));
  it('対象のファイルがある', () => expect(files.length).toBeGreaterThan(0));
  it.each(files)('%s は generateStaticParams を持つ', (file) => {
    expect(readFileSync(file, 'utf8')).toMatch(/export (async )?function generateStaticParams|export \{ generateStaticParams/);
  });
});
