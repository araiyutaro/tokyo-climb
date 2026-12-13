import type { Metadata } from 'next';
import { describe, expect, it } from 'vitest';
import { AREA_OPTIONS } from '@/lib/schema';
import { EN_AREA_GUIDES } from '@/lib/en-areas';
import { EN_RAIL_LINES } from '@/lib/en-lines';
import { RAIL_LINES } from '@/lib/lines';
import { generateMetadata as jaArea } from '@/app/areas/[area]/page';
import { generateMetadata as enArea } from '@/app/en/areas/[area]/page';
import { generateMetadata as jaLine } from '@/app/lines/[line]/page';
import { generateMetadata as enLine } from '@/app/en/lines/[line]/page';
import { metadata as jaLines } from '@/app/lines/page';
import { metadata as enLines } from '@/app/en/lines/page';
import { metadata as enAreas } from '@/app/en/areas/page';
import { metadata as enGuides } from '@/app/en/guides/page';
import { metadata as jaTips } from '@/app/tips/page';

const languages = (m: Metadata) => (m.alternates?.languages ?? {}) as Record<string, string>;

/** hreflang は相互参照でないと無視される。日英どちらのページも同じ 3 つを指すこと。 */
function expectReciprocal(ja: Metadata, en: Metadata, jaPath: string, enPath: string) {
  const expected = { ja: jaPath, en: enPath, 'x-default': jaPath };
  expect(languages(ja)).toEqual(expected);
  expect(languages(en)).toEqual(expected);
  expect(ja.alternates?.canonical).toBe(jaPath);
  expect(en.alternates?.canonical).toBe(enPath);
}

describe('hreflang の相互参照', () => {
  it('英語のエリアページは、日本語に同じ ID のページがあるものだけ', () => {
    const jaIds = AREA_OPTIONS.map((a) => a.id as string);
    for (const a of EN_AREA_GUIDES) expect(jaIds).toContain(a.id);
  });

  it('エリアページ: 日英が互いを指す', async () => {
    for (const a of EN_AREA_GUIDES) {
      const ja = await jaArea({ params: Promise.resolve({ area: a.id }) });
      const en = await enArea({ params: Promise.resolve({ area: a.id }) });
      expectReciprocal(ja, en, `/areas/${a.id}`, `/en/areas/${a.id}`);
    }
  });

  it('路線ページ: 日英が互いを指す', async () => {
    expect(EN_RAIL_LINES.map((l) => l.slug).sort()).toEqual(RAIL_LINES.map((l) => l.slug).sort());
    for (const l of RAIL_LINES) {
      const ja = await jaLine({ params: Promise.resolve({ line: l.slug }) });
      const en = await enLine({ params: Promise.resolve({ line: l.slug }) });
      expectReciprocal(ja, en, `/lines/${l.slug}`, `/en/lines/${l.slug}`);
    }
  });

  it('路線一覧: 日英が互いを指す', () => {
    expectReciprocal(jaLines, enLines, '/lines', '/en/lines');
  });

  it('対応する日本語ページが無い英語ページは、別のページを ja として指さない', () => {
    // /en/areas に対応する日本語のエリア一覧は無い。/en/guides と /tips は別の記事群。
    expect(languages(enAreas).ja).toBeUndefined();
    expect(languages(enGuides).ja).toBeUndefined();
    expect(languages(jaTips).en).toBeUndefined();
  });
});
