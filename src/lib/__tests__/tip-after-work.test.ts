import { describe, expect, it } from 'vitest';
import { getClimbTipBySlug } from '@/lib/tips';
import { loadDataset } from '@/lib/data';

const text = () => JSON.stringify(getClimbTipBySlug('bouldering-after-work-checklist'));

describe('仕事帰りボルダリングの記事', () => {
  it('出典の無い効果・断定・誇張表現を書かない', () => {
    for (const w of ['鉄則', '最大の敵', '睡眠の質', '実践ハック', '半分以下', '怪我の原因', 'NOBOROCK各店', '戦略']) {
      expect(text(), w).not.toContain(w);
    }
  });

  it('挙げたジムの平日の閉店時刻は掲載データと一致する', () => {
    const { gyms } = loadDataset();
    const close = (id: string) => gyms.find((g) => g.id === id)!.regularHours.tue!.close;
    expect(close('noborock-takadanobaba')).toBe('22:45');
    expect(text()).toContain('NOBOROCK 高田馬場は平日22:45まで');
    expect(close('basecamp-shinjuku')).toBe('23:00');
    expect(text()).toContain('Urban Base Camp 新宿');
    expect(close('mitaka-gym')).toBe('25:00');
    expect(text()).toContain('三鷹ジム（三鷹駅北口徒歩1分、平日は翌1:00まで）');
  });
});
