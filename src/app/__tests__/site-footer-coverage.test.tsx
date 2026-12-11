import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LocaleSiteFooter } from '@/components/LocaleSiteFooter';

const APP_DIR = path.resolve(import.meta.dirname, '..');
const pathnameMock = vi.hoisted(() => ({ value: '/' }));

vi.mock('next/navigation', () => ({
  usePathname: () => pathnameMock.value,
}));

function collectPageFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectPageFiles(full);
    return entry.name === 'page.tsx' ? [full] : [];
  });
}

function footerHrefs(pathname: string): Array<string | null> {
  pathnameMock.value = pathname;
  render(<LocaleSiteFooter />);
  return screen.getAllByRole('link').map((link) => link.getAttribute('href'));
}

describe('共通フッター（信頼性リンクを全ページに出す）', () => {
  afterEach(cleanup);

  it('日本語ページでは日本語のフッターを出し、運営者情報・プライバシーポリシー・お問い合わせへリンクする', () => {
    const hrefs = footerHrefs('/lines/yamanote');
    expect(hrefs).toEqual(expect.arrayContaining(['/', '/about', '/privacy', '/contact']));
    expect(screen.getByText('プライバシーポリシー')).toBeTruthy();
  });

  it.each(['/en', '/en/guides/some-guide'])('英語ページ %s では英語のフッターを出す', (pathname) => {
    const hrefs = footerHrefs(pathname);
    expect(hrefs).toEqual(expect.arrayContaining(['/en', '/about', '/privacy', '/contact']));
    expect(screen.getByText('Privacy Policy')).toBeTruthy();
  });

  it('/en で始まるだけの日本語ルートを英語扱いしない', () => {
    footerHrefs('/enjoy');
    expect(screen.getByText('プライバシーポリシー')).toBeTruthy();
  });

  it('ルートレイアウトが LocaleSiteFooter を描画し、全ページに行き渡る', () => {
    const layout = readFileSync(path.join(APP_DIR, 'layout.tsx'), 'utf8');
    expect(layout).toMatch(/<LocaleSiteFooter\b/);
  });

  it('各ページは SiteFooter を個別に置かない（二重表示と付け忘れの防止）', () => {
    const pages = collectPageFiles(APP_DIR);
    expect(pages.length).toBeGreaterThan(15);
    const offenders = pages
      .filter((file) => /<SiteFooter\b/.test(readFileSync(file, 'utf8')))
      .map((file) => path.relative(APP_DIR, file));
    expect(offenders).toEqual([]);
  });
});
