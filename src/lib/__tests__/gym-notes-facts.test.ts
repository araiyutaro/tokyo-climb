import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { loadGymProfiles } from '../gym-profiles';

const notes = new Map(loadDataset().gyms.map((g) => [g.id, g.notes ?? '']));

describe('ジムの注記', () => {
  it('公式の言葉でない形容を使わない', () => {
    const vague = Array.from(notes).filter(([, note]) => /本格|大型|充実|快適/.test(note));
    expect(vague.map(([id]) => id)).toEqual([]);
  });

  // https://q-roche.com/about/ 「マット面から垂直距離4.4m以下」「全部で13面」。リード壁の記載は無い
  it('カルチェロッシュは、ボルダリングの施設として書く', () => {
    expect(notes.get('qroche-matsudo')).not.toContain('リード');
    expect(notes.get('qroche-matsudo')).toContain('13面');
  });

  // https://www.d-b-c.jp/top/honatsugi/ と https://www.d-b-c.jp/top/honatsugi/facility/
  it('本厚木は、キッズエリアの対象と、公式の徒歩の分数が2通りあることを書く', () => {
    const note = notes.get('dbouldering-honatsugi')!;
    expect(note).toContain('2歳〜小学生');
    expect(note).toContain('保護者');
    expect(note).toContain('徒歩3分');
    expect(note).toContain('徒歩5分');
  });

  // https://stonemagic.jp/ 「250坪、高さ8m」
  it('ストーンマジックは、広さと壁の高さを書く', () => {
    expect(notes.get('stonemagic-sagamihara')).toContain('250坪');
    expect(notes.get('stonemagic-sagamihara')).toContain('8m');
  });

  // https://www.d-b-c.jp/top/kawasaki/ 「アゼリア地下街と直結（30番・31番出口）」
  it('川崎は、地下街と直結していることを書く', () => {
    expect(notes.get('dbouldering-kawasaki')).toContain('アゼリア地下街');
  });
});

describe('ジムの特徴', () => {
  it('NOBOROCK 池袋の壁を「充実」と書かない', () => {
    const profile = loadGymProfiles().find((p) => p.gymId === 'noborock-ikebukuro')!;
    expect(profile.wallHighlights.join('')).not.toContain('充実');
  });
});
