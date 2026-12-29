import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { getAllEnGuides } from '../en-guides';
import { buildLlmsTxt } from '../seo-geo';
import { getAllClimbTips } from '../tips';

describe('件数の表記', () => {
  const txt = buildLlmsTxt('https://tokyo-climb.jp');
  const { gyms } = loadDataset();

  it('llms.txt の自サイトの件数は実データと同じ', () => {
    expect(txt).toContain(`全${gyms.length}ジム`);
    expect(txt).toContain(`${gyms.length} Gyms`);
    expect(txt).toContain(`${getAllEnGuides().length} In-Depth Articles`);
  });

  it('更新で古くなる姉妹サイトの件数は書かない', () => {
    expect(txt.split('## Sister Apps')[1]).not.toMatch(/\d/);
  });

  it('記事に書いた掲載ジムの数は実データと同じ', () => {
    const counts = [...JSON.stringify(getAllClimbTips()).matchAll(/東京近郊の(\d+)のジム/g)].map((m) => Number(m[1]));
    expect(counts.length).toBeGreaterThan(0);
    for (const n of counts) expect(n).toBe(gyms.length);
  });
});
