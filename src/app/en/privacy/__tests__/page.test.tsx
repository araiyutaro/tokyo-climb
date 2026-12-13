import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import EnPrivacyPage, { metadata } from '../page';
import { metadata as jaMetadata } from '../../../privacy/page';
import sitemap from '../../../sitemap';

afterEach(cleanup);

/**
 * AdSense の「必須コンテンツ」に沿った記載を英語でも持つ。
 * 出典: https://support.google.com/adsense/answer/1348695?hl=en （確認日 2026-12-13）
 */
describe('/en/privacy', () => {
  it('Google を含む第三者配信事業者の Cookie 利用と、無効化の方法を英語で説明する', () => {
    const { container } = render(<EnPrivacyPage />);
    const text = container.textContent ?? '';
    expect(screen.getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeTruthy();
    expect(text).toContain('Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites');
    const hrefs = screen.getAllByRole('link').map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('https://adssettings.google.com/');
    expect(hrefs).toContain('https://www.aboutads.info/choices/');
  });

  it('位置情報と LocalStorage をサーバーに送らないことを書いている', () => {
    const text = render(<EnPrivacyPage />).container.textContent ?? '';
    expect(text).toContain('never sent to our servers');
  });

  it('日本語版と相互に hreflang を張る', () => {
    expect(metadata.alternates).toMatchObject({
      canonical: '/en/privacy',
      languages: { ja: '/privacy', en: '/en/privacy' },
    });
    expect(jaMetadata.alternates).toMatchObject({
      canonical: '/privacy',
      languages: { ja: '/privacy', en: '/en/privacy' },
    });
  });

  it('サイトマップに載り、英語トップのフッターからリンクされる', () => {
    expect(sitemap().some((entry) => entry.url.endsWith('/en/privacy'))).toBe(true);
    expect(readFileSync('src/components/EnTokyoClimbApp.tsx', 'utf8')).toContain('href="/en/privacy"');
  });
});

describe('.env.example', () => {
  it('AdSense のクライアント ID は実在の形式ではないプレースホルダーにする', () => {
    const env = readFileSync('.env.example', 'utf8');
    expect(env).toMatch(/^NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-X+$/m);
  });
});
