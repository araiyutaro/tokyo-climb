import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { metadata as tipsMetadata } from '@/app/tips/page';
import { getAllClimbTips } from '@/lib/tips';

const SRC = path.join(process.cwd(), 'src');

/** src 以下の表示用ファイル（テストを除く） */
function listSources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === '__tests__' ? [] : listSources(full);
    return /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}

describe('ガイド記事の件数の表示', () => {
  const count = getAllClimbTips().length;

  it('一覧ページの説明文は実際の記事数を示す', () => {
    expect(tipsMetadata.description).toContain(`全${count}記事`);
  });

  it('件数を文字で直接書いた箇所が無い', () => {
    const hardCoded = listSources(SRC).flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/(?<![\d年月])\d+記事/g)].map((m) => `${path.relative(SRC, file)}: ${m[0]}`),
    );
    expect(hardCoded).toEqual([]);
  });
});
