import type { NextConfig } from 'next';

// STATIC_EXPORT=1 のときだけ静的書き出し（Cloudflare Workers Static Assets 向け）。
// 未設定の Vercel のビルドは従来どおり。
const isStaticExport = process.env.STATIC_EXPORT === '1';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(isStaticExport ? { output: 'export' as const } : {}),
};

export default nextConfig;
