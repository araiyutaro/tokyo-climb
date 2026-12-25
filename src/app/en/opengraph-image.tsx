import { EN_OGP_CONTENT_TYPE, EN_OGP_SIZE, renderEnOgpCardResponse } from '@/lib/en-ogp-render';

export const dynamic = 'force-static';

export const size = EN_OGP_SIZE;
export const contentType = EN_OGP_CONTENT_TYPE;
export const runtime = 'nodejs';

export default function EnHomeOpenGraphImage() {
  return renderEnOgpCardResponse('home');
}
