import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { CLIMB_FEATURES, filterGymsByFeature } from '../features';
import { buildLlmsTxt } from '../seo-geo';

/**
 * 特集ページの手書きの本文が data/gyms.json と食い違わないことを確かめる（2026-12-13）。
 */
const dataset = loadDataset();

describe('特集ページの件数表記と実データの整合', () => {
  it('タイトル・説明・リードの「N店舗」は、その特集で抽出されるジム数と一致する', () => {
    for (const f of CLIMB_FEATURES) {
      const actual = filterGymsByFeature(f, dataset.gyms).length;
      const counts = [...`${f.title} ${f.shortTitle} ${f.description} ${f.lead}`.matchAll(/(\d+)店舗/g)].map((m) =>
        Number(m[1]),
      );
      for (const n of counts) {
        if (n === dataset.gyms.length) continue; // サイト全体の掲載数
        expect(n, f.slug).toBe(actual);
      }
    }
  });

  it('ROCKY 特集は掲載していない店舗（富津）を挙げず、掲載 5 店舗の地名を挙げる', () => {
    const f = CLIMB_FEATURES.find((x) => x.slug === 'rocky');
    if (!f) throw new Error('feature not found');
    const ids = filterGymsByFeature(f, dataset.gyms).map((g) => g.id).sort();
    expect(ids).toEqual(['rocky-funabashi', 'rocky-inzai', 'rocky-ryogoku', 'rocky-shinagawa', 'rocky-shinjuku']);
    expect(JSON.stringify(f)).not.toContain('富津');
    expect(f.description).toContain('両国');
  });

  it('llms.txt の姉妹サイト Tokyo Pool の説明に施設数を書かない', () => {
    const txt = buildLlmsTxt('https://example.com');
    expect(txt).not.toContain('60施設');
    expect(txt).toContain('Tokyo Pool（東京と近郊の公営プール）');
  });
});
