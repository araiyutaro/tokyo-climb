import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// 静的書き出し（output: 'export'）では、Route Handler とメタデータルートに
// `dynamic = 'force-static'` の明示が要る（Next.js の build が
// 「export const dynamic = "force-static"/export const revalidate not configured」で止まる）。
const ROUTES = [
  'ads.txt/route.ts',
  'llms.txt/route.ts',
  'robots.ts',
  'sitemap.ts',
  'manifest.ts',
  'opengraph-image.tsx',
  'en/opengraph-image.tsx',
  'gyms/[id]/opengraph-image.tsx',
  'en/gyms/[id]/opengraph-image.tsx',
  'en/guides/[slug]/opengraph-image.tsx',
  'tips/[slug]/opengraph-image.tsx',
  'apple-icon.tsx',
] as const;

const APP_DIR = path.resolve(__dirname, '..');

describe('静的書き出しに対応したルート設定', () => {
  it.each(ROUTES)('%s は force-static を宣言している', (file) => {
    const source = readFileSync(path.join(APP_DIR, file), 'utf8');
    expect(source).toMatch(/export const dynamic = 'force-static';/);
  });

  it.each(ROUTES)('%s は force-dynamic を宣言していない', (file) => {
    const source = readFileSync(path.join(APP_DIR, file), 'utf8');
    expect(source).not.toMatch(/force-dynamic/);
  });
});
