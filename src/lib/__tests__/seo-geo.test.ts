import fs from 'fs';
import path from 'path';
import { describe, it, expect } from 'vitest';
import { INDEXNOW_KEY, buildLlmsTxt, buildIndexNowPayload } from '../seo-geo';
import sitemap from '@/app/sitemap';

describe('tokyo-climb llms.txt & IndexNow SEO integrity', () => {
  it('provides a valid 32-char hex IndexNow key backed by public/<key>.txt', () => {
    expect(INDEXNOW_KEY).toMatch(/^[a-f0-9]{32}$/);
    const keyFile = path.join(process.cwd(), 'public', `${INDEXNOW_KEY}.txt`);
    expect(fs.existsSync(keyFile)).toBe(true);
    expect(fs.readFileSync(keyFile, 'utf8').trim()).toBe(INDEXNOW_KEY);
  });

  it('builds an llmstxt.org compliant llms.txt with rail lines, hold changes, and English guide', () => {
    const txt = buildLlmsTxt('https://tokyo-climb.jp');
    expect(txt.startsWith('# ')).toBe(true);
    expect(txt).toContain('https://tokyo-climb.jp/lines');
    expect(txt).toContain('https://tokyo-climb.jp/hold-changes');
    expect(txt).toContain('https://tokyo-climb.jp/en');
    expect(txt).toContain('65ジム');
    expect(txt).toContain('https://tokyo-climb.jp/sitemap.xml');
  });

  it('builds a valid IndexNow payload and sitemap has no duplicate URLs', () => {
    const entries = sitemap();
    const urls = entries.map((e) => e.url);
    expect(new Set(urls).size).toBe(urls.length);
    expect(urls.length).toBeGreaterThanOrEqual(195);

    const payload = buildIndexNowPayload('https://tokyo-climb.jp', ['https://tokyo-climb.jp/', 'https://tokyo-climb.jp/lines']);
    expect(payload.host).toBe('tokyo-climb.jp');
    expect(payload.key).toBe(INDEXNOW_KEY);
    expect(payload.keyLocation).toBe(`https://tokyo-climb.jp/${INDEXNOW_KEY}.txt`);
    expect(payload.urlList).toHaveLength(2);
  });
});
