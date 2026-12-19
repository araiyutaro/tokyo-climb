import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { getClimbTipBySlug } from '@/lib/tips';
import gymFacts from '../../../data/gym-facts.json';

const ROOT = join(__dirname, '../../..');
const read = (path: string) => readFileSync(join(ROOT, path), 'utf8');

const FILES = [
  'src/app/page.tsx',
  'src/app/gear/page.tsx',
  'src/components/TokyoClimbApp.tsx',
  'src/lib/seo-geo.ts',
  'src/lib/tips.ts',
  'src/lib/tips-extra.ts',
  'src/lib/features.ts',
];

const HYPE = ['人気の', '定番', '王道', '狙い目', '段違い', 'ベストです！', '完全ガイド', '完全版', '穴場', 'おすすめジム20選'];

describe('根拠のない宣伝的な表現を使わない', () => {
  it.each(FILES)('%s', (path) => {
    const text = read(path);
    for (const word of HYPE) {
      expect(text, `${path} に「${word}」`).not.toContain(word);
    }
  });
});

describe('チョーク記事', () => {
  const tip = getClimbTipBySlug('chalk-and-skincare-tips');
  const text = JSON.stringify(tip);

  it('確認できない断定（全ジムで使える・ほぼすべてのジムで禁止）を書かない', () => {
    expect(text).not.toContain('全ジムで使える');
    expect(text).not.toContain('ほぼすべての日本のジム');
    expect(text).not.toContain('1,000〜1,800円');
  });

  it('ジムのルール例として公式の利用案内を挙げる', () => {
    expect(text).toContain('B-PUMP');
    expect(text).toContain('ONI GYM');
  });

  it('レンタルチョーク料金の幅が収録データと一致する', () => {
    const list = gymFacts.facts as Array<{
      rentalChalkYen?: number;
    }>;
    const yen = list.map((f) => f.rentalChalkYen).filter((v): v is number => v !== undefined);
    const max = Math.max(...yen);
    const hasFree = yen.includes(0);
    expect(text).toContain(`${hasFree ? '無料' : `${Math.min(...yen)}円`}〜${max}円`);
  });
});

describe('「〜に最適」を使わない', () => {
  it('深夜営業ページ', () => {
    expect(read('src/app/late-night/page.tsx')).not.toContain('最適');
  });
});
