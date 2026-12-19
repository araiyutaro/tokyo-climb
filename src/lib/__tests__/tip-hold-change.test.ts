import { describe, expect, it } from 'vitest';
import { getAllClimbTips } from '../tips';

/**
 * ホールド替えの記事。ジムごとに違うやり方（全部外して洗う・何か月ごと・どの級まで作り直す）を
 * 言い切らず、各ジムの告知で確かめるよう書く。ジム名は掲載データの名前と合わせる。
 */
const text = JSON.stringify(getAllClimbTips().find((t) => t.slug === 'hold-change-strategy'));

describe('ホールド替えの記事', () => {
  it('ジムごとに違うことを言い切らない', () => {
    for (const p of ['！', 'すべて取り外し', 'ホールドをすべて外して', '高圧洗浄', '1〜2か月ごと', '大きく引き上げ', '多数あります', 'すべて新しく作り直され', '最も確実', '最高に', '2大ピーク', '悲劇', '一大イベント', '飽きない', 'Base Camp入間', 'Fish & Bird']) {
      expect(text, p).not.toContain(p);
    }
  });

  it('ジム名は掲載データの名前で書く', () => {
    expect(text).toContain('Climb Park Base Camp 入間');
    expect(text).toContain('Fish and Bird 東陽町');
  });
});
