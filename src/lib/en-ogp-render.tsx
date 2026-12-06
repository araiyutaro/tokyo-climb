import { ImageResponse } from 'next/og';
import { buildEnOgpCardData, type EnOgpCardKind } from './en-ogp';

export const EN_OGP_SIZE = { width: 1200, height: 630 };
export const EN_OGP_CONTENT_TYPE = 'image/png';

export function renderEnOgpCardResponse(kind: EnOgpCardKind, param?: string) {
  const card = buildEnOgpCardData(kind, param);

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
          background: card.gradient,
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="36" height="36" viewBox="0 0 64 64">
                <path d="M8 50L25 18L36 36L44 23L56 50H8Z" fill="#0f172a" />
                <circle cx="44" cy="14" r="5" fill="#10b981" />
              </svg>
            </div>
            <div style={{ display: 'flex', fontSize: 30, fontWeight: 700 }}>Tokyo Climb</div>
          </div>

          <div
            style={{
              display: 'flex',
              padding: '8px 22px',
              borderRadius: 999,
              background: '#10b981',
              color: '#022c22',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {card.badge}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, lineHeight: 1.15 }}>
            {card.headline}
          </div>
          <div style={{ display: 'flex', fontSize: 28, color: '#cbd5e1', lineHeight: 1.3 }}>
            {card.sub}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              padding: '12px 24px',
              borderRadius: 16,
              background: 'rgba(15,23,42,0.75)',
              border: '1px solid rgba(148,163,184,0.4)',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {card.pills[0]}
          </div>
          <div
            style={{
              display: 'flex',
              padding: '12px 24px',
              borderRadius: 16,
              background: '#f59e0b',
              color: '#451a03',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {card.pills[1]}
          </div>
        </div>
      </div>
    ),
    { ...EN_OGP_SIZE },
  );
}
