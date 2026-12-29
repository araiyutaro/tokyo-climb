import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { getGymFacts } from '../gym-facts';
import {
  buildGymBaseDescription,
  buildGymSeoDescription,
  buildGymSeoTitle,
  getCityLabel,
  getGymKindLabel,
} from '../gym-seo';
import type { ScheduleEvent } from '../schema';

const TODAY = '2026-12-14';

function event(partial: Partial<ScheduleEvent> & Pick<ScheduleEvent, 'type' | 'startDate' | 'endDate'>): ScheduleEvent {
  return {
    id: `ev-${partial.type}-${partial.startDate}`,
    gymId: 'bpump-akiba',
    title: 'テスト',
    source: { url: 'https://example.com/', label: '公式', confidence: 'verified', fetchedAt: '2026-12-01' },
    ...partial,
  };
}

describe('buildGymSeoTitle', () => {
  it('予定が無いジムは、検索されやすい項目を並べた標準のタイトルにする', () => {
    expect(buildGymSeoTitle('B-PUMP 秋葉原', [], TODAY)).toBe(
      'B-PUMP 秋葉原の営業時間・ホールド替え・休業日・アクセス | Tokyo Climb',
    );
  });

  it('30 日以内のホールド替えがあれば日付を先頭に出す', () => {
    const events = [event({ type: 'hold_change_partial', startDate: '2026-12-18', endDate: '2026-12-19' })];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY)).toBe(
      'B-PUMP 秋葉原のホールド替えは12月18日｜営業時間・休業日・アクセス | Tokyo Climb',
    );
  });

  it('ホールド替えの当日・期間中は「本日」と書く', () => {
    const events = [event({ type: 'hold_change_full', startDate: '2026-12-13', endDate: '2026-12-14' })];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY)).toBe(
      'B-PUMP 秋葉原は本日ホールド替え｜営業時間・休業日・アクセス | Tokyo Climb',
    );
  });

  it('31 日以上先・終了済みのホールド替えと、ホールド替え以外の予定はタイトルに出さない', () => {
    const events = [
      event({ type: 'hold_change_full', startDate: '2027-01-20', endDate: '2027-01-20' }),
      event({ type: 'hold_change_full', startDate: '2026-12-10', endDate: '2026-12-11' }),
      event({ type: 'closed', startDate: '2026-12-16', endDate: '2026-12-16' }),
    ];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY)).toBe(
      'B-PUMP 秋葉原の営業時間・ホールド替え・休業日・アクセス | Tokyo Climb',
    );
  });

  it('複数あるときは最も早いホールド替えを使う', () => {
    const events = [
      event({ type: 'hold_change_full', startDate: '2026-12-25', endDate: '2026-12-25' }),
      event({ type: 'hold_change_partial', startDate: '2026-12-20', endDate: '2026-12-20' }),
    ];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY)).toContain('ホールド替えは12月20日');
  });
});

describe('施設の種類（ボルダリングジム）', () => {
  it('登れる壁から種類を決め、ボルダーが無い・確認できていないときは null', () => {
    expect(getGymKindLabel(['boulder'])).toBe('ボルダリングジム');
    expect(getGymKindLabel(['boulder', 'lead'])).toBe('ボルダリング・クライミングジム');
    expect(getGymKindLabel(['lead'])).toBeNull();
    expect(getGymKindLabel(undefined)).toBeNull();
  });

  it('登れる壁が未確認でも、公式サイトがボルダリングのジムと書いているジムは種類を出す', () => {
    for (const id of ['noborock-shinjuku', 'noborock-omiya', 'rocky-shinjuku', 'rocky-funabashi', 'westrock-fuchu']) {
      expect(getGymKindLabel(undefined, id), id).toBe('ボルダリングジム');
    }
    expect(getGymKindLabel(undefined, 'nose-machida')).toBeNull();
    // 登れる壁を確認できているジムは、そちらを優先する
    expect(getGymKindLabel(['boulder', 'lead'], 'rocky-shinjuku')).toBe('ボルダリング・クライミングジム');
  });

  it('名前に「ボルダリング」が無いジムの題名に種類を入れる', () => {
    expect(buildGymSeoTitle('B-PUMP 秋葉原', [], TODAY, 'ボルダリングジム')).toBe(
      'B-PUMP 秋葉原｜ボルダリングジムの営業時間・ホールド替え・休業日・アクセス | Tokyo Climb',
    );
    const events = [event({ type: 'hold_change_full', startDate: '2026-12-18', endDate: '2026-12-18' })];
    expect(buildGymSeoTitle('B-PUMP 秋葉原', events, TODAY, 'ボルダリングジム')).toBe(
      'B-PUMP 秋葉原のホールド替えは12月18日｜ボルダリングジムの営業時間・休業日・アクセス | Tokyo Climb',
    );
  });

  it('名前に「ボルダリング」があるジムの題名は変えない', () => {
    expect(buildGymSeoTitle('Dボルダリング 川崎', [], TODAY, 'ボルダリングジム')).toBe(
      'Dボルダリング 川崎の営業時間・ホールド替え・休業日・アクセス | Tokyo Climb',
    );
  });

  it('ボルダーの壁を確認できている全ジムの題名に「ボルダリング」が入る', () => {
    for (const gym of loadDataset().gyms) {
      const kind = getGymKindLabel(getGymFacts(gym.id)?.disciplines, gym.id);
      const title = buildGymSeoTitle(gym.name, [], TODAY, kind);
      if (kind) expect(title, gym.id).toContain('ボルダリング');
    }
  });
});

describe('buildGymSeoDescription', () => {
  const base = 'B-PUMP 秋葉原（秋葉原駅 徒歩5分）の特徴を解説。';

  it('予定が無ければ元の説明文をそのまま返す', () => {
    expect(buildGymSeoDescription(base, [], TODAY)).toBe(base);
  });

  it('ホールド替えと休業の予定を先頭で知らせる', () => {
    const events = [
      event({ type: 'closed', startDate: '2026-12-31', endDate: '2027-01-02' }),
      event({ type: 'hold_change_full', startDate: '2026-12-18', endDate: '2026-12-18' }),
    ];
    expect(buildGymSeoDescription(base, events, TODAY)).toBe(
      `【ホールド替え】12月18日（全面）【休業】12月31日〜1月2日。${base}`,
    );
  });

  it('一部のホールド替えは「一部」と書き、複数日は期間で示す', () => {
    const events = [event({ type: 'hold_change_partial', startDate: '2026-12-18', endDate: '2026-12-19' })];
    expect(buildGymSeoDescription(base, events, TODAY)).toBe(`【ホールド替え】12月18日〜12月19日（一部）。${base}`);
  });
});

describe('getCityLabel', () => {
  it.each([
    ['埼玉県さいたま市大宮区仲町1-54-3', 'さいたま市大宮区'],
    ['東京都新宿区西新宿7-3-1', '新宿区'],
    ['東京都町田市原町田1-1', '町田市'],
    ['東京都東村山市栄町1-1', '東村山市'],
    ['東京都武蔵村山市榎1-1', '武蔵村山市'],
    ['千葉県市川市市川1-1', '市川市'],
  ])('%s → %s', (address, city) => {
    expect(getCityLabel(address)).toBe(city);
  });

  it('全ジムの住所から市区町村を取り出せる', () => {
    for (const gym of loadDataset().gyms) {
      expect(getCityLabel(gym.address), gym.id).toMatch(/^[^0-9 ]{1,10}[市区町村]$/);
    }
  });
});

describe('buildGymBaseDescription', () => {
  const { gyms } = loadDataset();
  const describeGym = (id: string) =>
    buildGymBaseDescription(gyms.find((g) => g.id === id)!, getGymFacts(id), ['見どころ']);

  it('市区町村・公式の表記の料金・営業時間を入れる', () => {
    const text = describeGym('noborock-omiya');
    expect(text).toContain('さいたま市大宮区');
    expect(text).toContain('男性 1日利用料 平日 1,890円');
    expect(text).toContain('男性 1日利用料 土日祝日 2,190円');
    expect(text).toContain('月〜金 10:00〜23:00');
    expect(text).not.toContain('神奈川・埼玉・千葉（近郊）');
    expect(text).toContain('見どころ。');
  });

  it('全日共通の料金があれば、それだけを出す', () => {
    const text = describeGym('bpump-akiba');
    expect(text).toContain('一般 通日 2,420円');
    expect(text).not.toContain('昼間');
  });

  it('会員とビジターで1日料金が違うジムでは、両方を出す', () => {
    const text = describeGym('bum-yokohama');
    expect(text).toContain('2,200円');
    expect(text).toContain('3,500円');
  });

  it('料金の記録が無いジムでは、料金の文を出さない', () => {
    const text = describeGym('moripark-sports-wall');
    expect(text).not.toMatch(/円|料金は/);
    expect(text).toContain('営業時間は');
  });

  it('どのジムも、同じ決まり文句だけの説明文にしない', () => {
    const texts = gyms.map((g) => buildGymBaseDescription(g, getGymFacts(g.id), []));
    expect(new Set(texts).size).toBe(gyms.length);
    for (const text of texts) expect(text).not.toMatch(/undefined|null|。。/);
  });
});
