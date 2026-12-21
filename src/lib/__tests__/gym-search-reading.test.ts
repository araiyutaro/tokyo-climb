import { describe, expect, it } from 'vitest';
import { withSearchReading } from '../gym-seo';
import { loadDataset } from '../data';

/**
 * 検索では「ノボロック 大宮」「新宿ロッキー」のようにカタカナで探されるため、
 * 英字のジム名にカタカナの呼び名を添える（根拠は Search Console の検索語）。
 */
describe('withSearchReading', () => {
  it('英字のチェーン名にカタカナの呼び名を添える', () => {
    expect(withSearchReading('NOBOROCK 大宮')).toBe('NOBOROCK 大宮（ノボロック）');
    expect(withSearchReading('ROCKY 新宿曙橋')).toBe('ROCKY 新宿曙橋（ロッキー）');
    expect(withSearchReading('B-PUMP TOKYO 秋葉原')).toBe('B-PUMP TOKYO 秋葉原（ビーパンプ）');
    expect(withSearchReading('PUMP2 川崎')).toBe('PUMP2 川崎（パンプ）');
    expect(withSearchReading('Urban Base Camp 新宿')).toBe('Urban Base Camp 新宿（ベースキャンプ）');
    expect(withSearchReading('Next Gen Bouldering')).toBe('Next Gen Bouldering（ネクストジェン）');
    expect(withSearchReading('WESTROCK 調布')).toBe('WESTROCK 調布（ウエストロック）');
    expect(withSearchReading('BOULCOM 川崎')).toBe('BOULCOM 川崎（ボルコム）');
  });

  it('和文の名前や、すでに読みが入っている名前はそのまま返す', () => {
    expect(withSearchReading('Dボルダリング +Lead 立川')).toBe('Dボルダリング +Lead 立川');
    expect(withSearchReading('クライミングジム GIRI.GIRI（ギリギリ）')).toBe('クライミングジム GIRI.GIRI（ギリギリ）');
    expect(withSearchReading('三鷹ジム')).toBe('三鷹ジム');
  });

  it('全ジムで読みは多くても 1 つ', () => {
    for (const gym of loadDataset().gyms) {
      const out = withSearchReading(gym.name);
      expect(out.length - gym.name.length, gym.id).toBeLessThanOrEqual(10);
    }
  });
});
