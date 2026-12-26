import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { filterGymsByFeature, getClimbFeatureBySlug } from '../features';
import { getGymFacts } from '../gym-facts';
import { loadGymProfiles } from '../gym-profiles';
import { EN_GYM_PROFILES } from '../i18n-en';
import { RAIL_LINES } from '../lines';
import { resolveDayHours } from '../schedule';

const { gyms, events } = loadDataset();
const gymOf = (id: string) => gyms.find((g) => g.id === id)!;
const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;
const WEEKEND = ['sat', 'sun', 'holiday'] as const;

// 出典（2026-12-26 確認）:
// https://www.d-b-c.jp/top/kaihin-makuhari/ 「平日 13:00～23:00（L.O.22:00） 土日祝 10:00～20:00（L.O.19:00） 年中無休」
// https://www.d-b-c.jp/top/soga/ 「＜都度利用受付時間＞平日 12:30～21:00（L.O.20:30） 土日祝 10:00～18:00（L.O.17:30） 年中無休」
// https://www.d-b-c.jp/top/yachiyo/ 「＜有人時間 都度利用受付時間＞平日 16:00〜22:00 土日祝 10:00〜19:00 ＜定休日＞火曜日、木曜日」
describe('D.Bouldering の千葉 3 店', () => {
  it.each([
    ['dbouldering-kaihinmakuhari', '千葉市美浜区ひび野2-4', '海浜幕張駅 南口 徒歩2分', ['13:00', '23:00'], ['10:00', '20:00']],
    ['dbouldering-soga', '千葉市中央区川崎町57-5', '蘇我駅 西口 徒歩6分', ['12:30', '21:00'], ['10:00', '18:00']],
    ['dbouldering-yachiyo', '八千代市大和田新田312-19', '八千代中央駅 徒歩9分', ['16:00', '22:00'], ['10:00', '19:00']],
  ])('%s: 所在地・最寄駅・都度利用の受付時間', (id, address, station, weekday, weekend) => {
    const gym = gymOf(id);
    expect(gym?.chain).toBe('D.Bouldering');
    expect(gym.prefecture).toBe('千葉県');
    expect(gym.address).toContain(address);
    expect(gym.nearestStation).toContain(station);
    const closed = id === 'dbouldering-yachiyo' ? ['tue', 'thu'] : [];
    for (const d of WEEKDAYS) {
      expect(gym.regularHours[d], d).toEqual(
        closed.includes(d) ? null : { open: weekday[0], close: weekday[1] },
      );
    }
    for (const d of WEEKEND) {
      expect(gym.regularHours[d], d).toEqual({ open: weekend[0], close: weekend[1] });
    }
  });

  it.each([
    ['dbouldering-kaihinmakuhari', 2150, 2250, '2才'],
    ['dbouldering-soga', 2200, 2400, '5才'],
    ['dbouldering-yachiyo', 2100, 2200, '4才'],
  ])('%s: 料金・子どもの条件・紹介文・英語名がある', (id, weekday, weekend, kidsAge) => {
    const facts = getGymFacts(id)!;
    expect(facts.registrationFeeYen).toBe(1650);
    expect(facts.rentalShoesYen).toBe(330);
    const adult = (plan: string) =>
      facts.prices.find((p) => p.audience === 'adult' && p.plan === plan)?.amountYen;
    expect(adult('weekdayDay')).toBe(weekday);
    expect(adult('weekendDay')).toBe(weekend);
    expect(facts.kids?.conditionJa).toContain(kidsAge);
    expect(loadGymProfiles().some((p) => p.gymId === id)).toBe(true);
    expect(EN_GYM_PROFILES[id]?.enPrefecture).toBe('Chiba');
  });

  it('月パス会員の 24 時間利用を、都度利用の営業時間と混同しない', () => {
    for (const id of ['dbouldering-soga', 'dbouldering-yachiyo']) {
      expect(gymOf(id).memberHoursNote).toMatch(/月パス会員.*24時間/);
    }
  });

  it('公式の年末年始の案内を反映する', () => {
    // 海浜幕張: 12/31・1/1 は 10:00〜20:00、蘇我: 12/29〜1/3 は祝日営業
    const hours = (id: string, date: string) => {
      const r = resolveDayHours(gymOf(id), date, events);
      return JSON.stringify(r);
    };
    for (const date of ['2026-12-31', '2027-01-01']) {
      expect(hours('dbouldering-kaihinmakuhari', date)).toContain('"open":"10:00","close":"20:00"');
    }
    for (const date of ['2026-12-29', '2026-12-31', '2027-01-03']) {
      expect(hours('dbouldering-soga', date)).toContain('"open":"10:00","close":"18:00"');
    }
    expect(hours('dbouldering-soga', '2027-01-04')).toContain('"open":"12:30","close":"21:00"');
  });
});

describe('D.Bouldering 単独の店舗一覧特集', () => {
  const feature = getClimbFeatureBySlug('dbouldering')!;
  const stores = gyms.filter((g) => g.chain === 'D.Bouldering');

  it('D.Bouldering の全店だけを載せ、件数の表記が一致する', () => {
    expect(feature).toBeDefined();
    expect(filterGymsByFeature(feature, gyms).map((g) => g.id)).toEqual(stores.map((g) => g.id));
    expect(feature.title).toContain('店舗一覧');
    expect(feature.title).toContain(`${stores.length}店`);
    expect(feature.keywords).toContain('dボルダリング 店舗一覧');
  });

  it('大人の土日祝の1日料金の幅が、掲載データと一致する', () => {
    const yen = stores.map((g) => {
      const prices = getGymFacts(g.id)!.prices.filter((p) => p.audience === 'adult');
      return (prices.find((p) => p.plan === 'weekendDay') ?? prices.find((p) => p.plan === 'day'))!.amountYen;
    });
    const f = (n: number) => n.toLocaleString('en-US');
    expect(JSON.stringify(feature)).toContain(`${f(Math.min(...yen))}〜${f(Math.max(...yen))}円`);
  });

  it('リードのある店舗と定休日のある店舗を漏れなく挙げる', () => {
    const text = JSON.stringify([feature.points, feature.faqs]);
    const place = (name: string) => name.replace(/（.*$/, '').split(' ').pop()!;
    for (const g of stores) {
      const hasLead = getGymFacts(g.id)?.disciplines?.includes('lead');
      const hasClosedDay = Object.values(g.regularHours).some((h) => h === null);
      if (hasLead || hasClosedDay) expect(text, g.id).toContain(place(g.name));
    }
  });

  it('旧まとめ特集は URL を残し、Base Camp だけにする', () => {
    const f = getClimbFeatureBySlug('basecamp-dbouldering')!;
    const list = filterGymsByFeature(f, gyms);
    expect(list).toHaveLength(6);
    expect(new Set(list.map((g) => g.chain))).toEqual(new Set(['Base Camp']));
    expect(f.title).not.toContain('Bouldering');
  });

  it('子どもの利用条件を確認できていない店舗があるのに「全店」と書かない', () => {
    expect(getGymFacts('dbouldering-nishihachioji')?.kids).toBeUndefined();
    expect(JSON.stringify(feature)).not.toMatch(/\d+店舗?とも子ども/);
  });
});

it('総武線の一覧に新小岩を載せる', () => {
  expect(RAIL_LINES.find((l) => l.slug === 'sobu')!.gymIds).toContain('dbouldering-shinkoiwa');
});

it('llms.txt の「主要N」も掲載件数と一致する', () => {
  const m = readFileSync('src/lib/seo-geo.ts', 'utf8').match(/主要(\d+)ボルダリング/);
  expect(Number(m?.[1])).toBe(gyms.length);
});
