import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { buildUncheckedLabel } from '../official-check';
import { getSearchReading } from '../gym-seo';

const { gyms } = loadDataset();
const gym = (id: string) => {
  const found = gyms.find((g) => g.id === id);
  if (!found) throw new Error(`unknown gym: ${id}`);
  return found;
};

/**
 * 住所・最寄駅・通常の営業時間の照合（確認日 2026-12-29、Issue #46）。
 * 公式ページの原文と突き合わせ、合っていた項目だけを記録する。
 */
const PLACE = ['address', 'access'];
const PLACE_HOURS = ['address', 'hours'];
const ALL = ['address', 'access', 'hours'];
const CHECKED: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['bpump-ogikubo', ALL],
  ['bpump-akiba', ALL],
  ['bpump-yokohama', ALL],
  ['pump1-kawaguchi', PLACE_HOURS],
  ['pump2-kawasaki', PLACE_HOURS],
  ['rocky-shinjuku', ALL],
  ['rocky-shinagawa', ALL],
  ['rocky-ryogoku', ALL],
  ['rocky-funabashi', ALL],
  ['rocky-inzai', ['access', 'hours']],
  ['noborock-shibuya', ALL],
  ['noborock-ikebukuro', ALL],
  ['noborock-machida', ALL],
  ['noborock-asakusa', ALL],
  ['noborock-takadanobaba', PLACE_HOURS],
  ['noborock-omiya', PLACE_HOURS],
  ['dbouldering-tachikawa', PLACE_HOURS],
  ['dbouldering-hachioji', ['access', 'hours']],
  ['dbouldering-tsunashima', PLACE_HOURS],
  ['dbouldering-tsudanuma', ALL],
  ['dbouldering-honatsugi', PLACE_HOURS],
  ['dbouldering-funabashi', ALL],
  ['dbouldering-nishihachioji', PLACE_HOURS],
  ['dbouldering-kasukabe', PLACE],
  ['westrock-chofu', ALL],
  ['westrock-fuchu', ALL],
  ['basecamp-shinjuku', ALL],
  ['basecamp-higashimurayama', ALL],
  ['basecamp-edogawabashi', ALL],
  ['basecamp-kinshicho', ALL],
  ['basecamp-shinbashi', PLACE_HOURS],
  ['basecamp-iruma', PLACE_HOURS],
  ['girigiri-nishitokyo', ALL],
  ['nextgen-niiza', PLACE_HOURS],
  ['rocklands-kasai', ALL],
  ['mitaka-gym', PLACE],
  ['camelopardalis-nishitachikawa', ALL],
  ['stonemagic-sagamihara', PLACE_HOURS],
  ['qroche-matsudo', PLACE_HOURS],
  ['runout-nishikokubunji', ALL],
];

/** 公式ページに書かれていない・表記が違う項目が残るジム。残った項目を確認済みにしない */
const PARTIAL: ReadonlyArray<readonly [string, readonly string[], readonly string[]]> = [
  // 店舗ページのアクセス欄に、駅からの徒歩分数の記載が無い
  ['noborock-shinjuku', PLACE_HOURS, ['access']],
  ['noborock-mizonokuchi', PLACE_HOURS, ['access']],
  ['project-yokohama', PLACE_HOURS, ['access']],
  ['rockcraft-kawagoe', PLACE_HOURS, ['access']],
  ['nose-machida', ['hours'], ['access']],
  // 田町駅の「三田口」、横浜駅の「西口」は公式ページに記載が無い
  ['dbouldering-tamachi', PLACE_HOURS, ['access']],
  ['dbouldering-yokohama', ['hours'], ['access']],
  // 公式の営業時間欄は「定休日 不定期」。月・金の休業は月ごとのカレンダーによる
  ['spider-azabujuban', ['access'], ['hours']],
];

// 年末年始の営業は別の課題（#20）で同じ日に記録しているので除く
const itemsOn = (id: string, date: string) =>
  (gym(id).officialChecks ?? [])
    .filter((c) => c.checkedAt === date && c.item !== 'yearEnd')
    .map((c) => c.item);

describe('確認記録: 2026-12-29 の照合', () => {
  it.each(CHECKED)('%s: 住所・最寄駅・営業時間がすべて照合済みになる', (id, items) => {
    expect(itemsOn(id, '2026-12-29').sort()).toEqual([...items].sort());
    expect(buildUncheckedLabel(gym(id).officialChecks)).toBeNull();
  });

  it.each(PARTIAL)('%s: 公式に記載が無い項目は照合済みにしない', (id, items, rest) => {
    expect(itemsOn(id, '2026-12-29').sort()).toEqual([...items].sort());
    const all = (gym(id).officialChecks ?? []).map((c) => c.item);
    for (const item of rest) expect(all).not.toContain(item);
  });

  it('同じ項目の記録が重複しない', () => {
    for (const g of gyms) {
      const items = (g.officialChecks ?? []).map((c) => c.item);
      expect(new Set(items).size, g.id).toBe(items.length);
    }
  });
});

describe('buildUncheckedLabel', () => {
  const base = { checkedAt: '2026-12-29', sourceUrls: ['https://example-gym.jp/'] };

  it('照合が済んでいない項目の名前だけを挙げる', () => {
    expect(buildUncheckedLabel([{ ...base, item: 'address' }, { ...base, item: 'yearEnd' }])).toBe(
      '最寄駅・営業時間は、公式サイトとの照合がまだ済んでいません。',
    );
  });

  it('住所・最寄駅・営業時間がそろっていれば何も出さない', () => {
    expect(
      buildUncheckedLabel([
        { ...base, item: 'address' },
        { ...base, item: 'access' },
        { ...base, item: 'hours' },
      ]),
    ).toBeNull();
  });
});

describe('getSearchReading', () => {
  it('英字の名前にはカナの呼び名を、和文の名前や読みが入った名前には null を返す', () => {
    expect(getSearchReading('NOBOROCK 新宿')).toBe('ノボロック');
    expect(getSearchReading('Next Gen Bouldering')).toBe('ネクストジェン');
    expect(getSearchReading('三鷹ジム')).toBeNull();
    expect(getSearchReading('クライミングジム GIRI.GIRI（ギリギリ）')).toBeNull();
  });
});
