import { ImageResponse } from 'next/og';
import { CLIMB_TIP_CATEGORY_MAP, getClimbTipBySlug } from '@/lib/tips';

export const dynamic = 'force-static';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const runtime = 'nodejs';
export { generateStaticParams } from './page';

async function loadJapaneseFontSubset(text: string): Promise<ArrayBuffer | null> {
  try {
    const uniqueChars = Array.from(new Set(text)).join('');
    const cssUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&text=${encodeURIComponent(uniqueChars)}`;
    const cssRes = await fetch(cssUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1',
      },
      signal: AbortSignal.timeout(4000),
    });
    if (!cssRes.ok) return null;
    const cssText = await cssRes.text();
    const match = cssText.match(/src:\s*url\(([^)]+)\)\s*format\(['"](?:truetype|opentype)['"]\)/);
    if (!match?.[1]) return null;
    const fontRes = await fetch(match[1], { signal: AbortSignal.timeout(4000) });
    if (!fontRes.ok) return null;
    return await fontRes.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function ClimbTipOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tip = getClimbTipBySlug(slug);
  const title = tip?.shortTitle ?? 'ボルダリング初心者＆ジム活用ガイド';
  const categoryLabel = tip ? CLIMB_TIP_CATEGORY_MAP[tip.category].label : 'クライミングガイド';
  const tag = tip?.tag ?? '東京70ジム掲載';
  const point = tip?.summaryPoints[0] ?? '服装・持ち物・グレード・ホールド替え活用まで解説';

  const allText = `${title}${categoryLabel}${tag}${point}Tokyo Climbガイド`;
  const fontData = await loadJapaneseFontSubset(allText);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 64,
          background: 'linear-gradient(135deg, #0f172a 0%, #115e59 55%, #065f46 100%)',
          color: '#ffffff',
          fontFamily: fontData ? '"Noto Sans JP", sans-serif' : 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', fontSize: 28, fontWeight: 700 }}>
            Tokyo Climb · ボルダリングガイド
          </div>
          <div
            style={{
              display: 'flex',
              padding: '8px 20px',
              borderRadius: 999,
              background: '#14b8a6',
              color: '#042f2e',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {categoryLabel}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, lineHeight: 1.25 }}>
            {title}
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#ccfbf1', fontWeight: 700, lineHeight: 1.4 }}>
            {point}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              padding: '10px 22px',
              borderRadius: 14,
              background: 'rgba(0,0,0,0.32)',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {tag}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      ...(fontData
        ? {
            fonts: [{ name: 'Noto Sans JP', data: fontData, style: 'normal', weight: 700 }],
          }
        : {}),
    },
  );
}
