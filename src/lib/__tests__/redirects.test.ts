import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';

const FILE = path.resolve(__dirname, '../../../public/_redirects');

interface Rule {
  from: string;
  to: string;
  code: string;
}

function readRules(): Rule[] {
  if (!existsSync(FILE)) return [];
  return readFileSync(FILE, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [from, to, code] = line.split(/\s+/);
      return { from, to, code };
    });
}

const { gyms } = loadDataset();
const ids = new Set(gyms.map((x) => x.id));
const areas = new Set<string>(gyms.map((x) => x.area));
const rules = readRules();

// 掲載をやめた施設の URL は検索結果に残るので、404 にせず近い施設を探せるページへ送る
describe('掲載をやめた施設の URL の転送（public/_redirects）', () => {
  it.each([
    ['/gyms/greenarrow-myoden', '/areas/kanagawa-saitama'],
    ['/en/gyms/greenarrow-myoden', '/en/areas/kanagawa-saitama'],
    ['/gyms/greenarrow-shinkoiwa', '/areas/akiba-east'],
    ['/en/gyms/greenarrow-shinkoiwa', '/en/areas/akiba-east'],
    ['/gyms/js-ebisu', '/areas/shinjuku-shibuya'],
    ['/en/gyms/js-ebisu', '/en/areas/shinjuku-shibuya'],
    ['/gyms/apex-yotsuya', '/areas/shinjuku-shibuya'],
    ['/en/gyms/apex-yotsuya', '/en/areas/shinjuku-shibuya'],
    ['/gyms/dogwood-chofu', '/areas/tama'],
    ['/en/gyms/dogwood-chofu', '/en/areas/tama'],
    ['/gyms/boulcom-shinjuku', '/gyms/boulcom-tokyo'],
    ['/en/gyms/boulcom-shinjuku', '/en/gyms/boulcom-tokyo'],
  ])('%s は %s へ送る', (from, to) => {
    expect(rules).toContainEqual({ from, to, code: '301' });
  });

  it('いま掲載している施設の URL は転送しない（_redirects は実在するページより優先される）', () => {
    expect(rules.length).toBeGreaterThan(0);
    for (const { from } of rules) {
      const id = from.match(/^(?:\/en)?\/gyms\/([a-z0-9-]+)$/)?.[1];
      expect(id, from).toBeTruthy();
      expect(ids.has(id ?? ''), from).toBe(false);
    }
  });

  it('転送先は、施設のあるエリアか掲載中の施設のページ', () => {
    for (const { to } of rules) {
      const [, kind, id] = to.match(/^(?:\/en)?\/(areas|gyms)\/([a-z0-9-]+)$/) ?? [];
      const known = kind === 'areas' ? areas.has(id) : ids.has(id);
      expect(known, to).toBe(true);
    }
  });
});
