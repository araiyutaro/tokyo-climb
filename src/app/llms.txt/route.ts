import { buildLlmsTxt } from '@/lib/seo-geo';
import { getSiteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export function GET() {
  return new Response(buildLlmsTxt(getSiteUrl()), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
