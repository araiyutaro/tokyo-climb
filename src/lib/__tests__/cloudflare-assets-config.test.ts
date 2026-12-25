import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../../..');

function parseHeaders(text: string): Map<string, string[]> {
  const rules = new Map<string, string[]>();
  let current: string | null = null;
  for (const raw of text.split('\n')) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;
    if (/^\s/.test(raw)) {
      if (current) rules.set(current, [...(rules.get(current) ?? []), raw.trim()]);
    } else {
      current = raw.trim();
      rules.set(current, []);
    }
  }
  return rules;
}

describe('Cloudflare Workers Static Assets の設定', () => {
  // 拡張子の無い OGP 画像・アイコンは Wrangler が MIME を決められないため明示する
  const headers = parseHeaders(readFileSync(path.join(ROOT, 'public/_headers'), 'utf8'));

  // `*` は Cloudflare の _headers では `/` をまたいで一致する（/en/gyms/x/opengraph-image も対象）
  it.each(['/opengraph-image', '/*/opengraph-image', '/apple-icon'])(
    '%s を image/png で返す',
    (rule) => {
      expect(headers.get(rule)).toContain('Content-Type: image/png');
    },
  );

  const wrangler = JSON.parse(
    readFileSync(path.join(ROOT, 'wrangler.jsonc'), 'utf8').replace(/^\s*\/\/.*$/gm, ''),
  );

  it('out/ を静的アセットとして配信する', () => {
    expect(wrangler.assets.directory).toBe('./out');
  });

  it('/foo は foo.html を返し、URL の形（末尾スラッシュなし）を変えない', () => {
    expect(wrangler.assets.html_handling).toBe('auto-trailing-slash');
  });

  it('見つからない URL は 404.html を 404 で返す', () => {
    expect(wrangler.assets.not_found_handling).toBe('404-page');
  });

  it('workers.dev の URL は公開しない（本番ドメインと同じ内容が別の URL で出るため）', () => {
    expect(wrangler.workers_dev).toBe(false);
    expect(wrangler.preview_urls).toBe(false);
  });

  it('Worker のスクリプトは持たない（静的配信のみ）', () => {
    expect(wrangler.main).toBeUndefined();
  });
});
