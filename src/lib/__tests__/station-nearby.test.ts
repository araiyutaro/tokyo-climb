import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { AREA_OPTIONS } from '@/lib/schema';
import { AREA_HUB_STATIONS, buildNearbyGyms } from '@/lib/station-nearby';
import { loadGymFacts } from '@/lib/gym-facts';
import { AREA_SEO_META } from '@/lib/seo';

const gyms = loadDataset().gyms;
const nearby = (name: string) => {
  const hub = Object.values(AREA_HUB_STATIONS).flat().find((h) => h.name === name)!;
  return buildNearbyGyms(hub, gyms, loadGymFacts());
};

describe('駅から近い順のジム', () => {
  it('全エリアに中心の駅がある', () => {
    for (const { id } of AREA_OPTIONS) expect(AREA_HUB_STATIONS[id].length, id).toBeGreaterThan(0);
  });

  it('近い順に並び、上限の件数と距離に収まる', () => {
    for (const hub of Object.values(AREA_HUB_STATIONS).flat()) {
      const rows = buildNearbyGyms(hub, gyms, loadGymFacts());
      expect(rows.length, hub.name).toBeGreaterThanOrEqual(3);
      expect(rows.length).toBeLessThanOrEqual(6);
      const distances = rows.map((r) => r.distanceKm);
      expect(distances).toEqual([...distances].sort((a, b) => a - b));
      expect(Math.max(...distances)).toBeLessThanOrEqual(10);
    }
  });

  it('秋葉原駅は B-PUMP TOKYO 秋葉原が先頭で、別エリアのジムも含む', () => {
    const rows = nearby('秋葉原駅');
    expect(rows[0].gym.id).toBe('bpump-akiba');
    expect(rows[1].gym.id).toBe('boulcom-tokyo');
    expect(new Set(rows.map((r) => r.gym.area)).size).toBeGreaterThan(1);
  });

  it('料金は確認済みのデータから出し、未確認なら null にする', () => {
    const akiba = nearby('秋葉原駅')[0];
    expect(akiba).toMatchObject({ dayPriceYen: 2420, rentalShoesYen: 330, registrationFeeYen: 2200 });
    const hub = AREA_HUB_STATIONS['akiba-east'][0];
    expect(buildNearbyGyms(hub, gyms, [])[0]).toMatchObject({ dayPriceYen: null, rentalShoesYen: null, registrationFeeYen: null });
  });

  it('八王子駅は八王子OPA・西八王子の順で、土日だけ料金があるジムはそれと分かるようにする', () => {
    const rows = nearby('八王子駅');
    expect(rows.slice(0, 2).map((r) => r.gym.id)).toEqual(['dbouldering-hachioji', 'dbouldering-nishihachioji']);
    expect(rows[0]).toMatchObject({ dayPriceYen: 2300, weekendOnlyPrice: false });
    expect(rows[1]).toMatchObject({ dayPriceYen: 1980, weekendOnlyPrice: true });
  });

  it('1日料金が無く、時間や時間帯で決まる平日料金があるジムは、条件つきで料金を出す', () => {
    const find = (id: string) => {
      const gym = gyms.find((g) => g.id === id)!;
      return buildNearbyGyms(gym.coordinates!, [gym], loadGymFacts())[0];
    };
    expect(find('camelopardalis-nishitachikawa')).toMatchObject({
      dayPriceYen: null,
      timedPrice: { amountYen: 1800, condition: '平日4時間' },
    });
    expect(find('boulcom-tokyo')).toMatchObject({
      dayPriceYen: null,
      timedPrice: { amountYen: 1760, condition: '平日12〜17時' },
    });
    expect(find('bpump-akiba').timedPrice).toBeNull();
    expect(find('dbouldering-nishihachioji').timedPrice).toBeNull();
  });

  it('多摩エリアは府中駅・調布駅・町田駅からも引ける', () => {
    expect(AREA_HUB_STATIONS.tama.map((h) => h.name)).toEqual(['立川駅', '八王子駅', '府中駅', '調布駅', '町田駅']);
    expect(nearby('府中駅')[0].gym.id).toBe('westrock-fuchu');
    expect(nearby('調布駅')[0].gym.id).toBe('westrock-chofu');
    expect(nearby('町田駅')[0].gym.id).toBe('noborock-machida');
  });

  it('中央線は吉祥寺駅・三鷹駅、近郊は川崎駅・船橋駅からも引ける', () => {
    expect(AREA_HUB_STATIONS['chuo-west'].map((h) => h.name)).toEqual(['荻窪駅', '吉祥寺駅', '三鷹駅']);
    expect(AREA_HUB_STATIONS['kanagawa-saitama'].map((h) => h.name)).toEqual(['横浜駅', '川崎駅', '大宮駅', '船橋駅']);
    expect(nearby('三鷹駅').slice(0, 2).map((r) => r.gym.name).sort()).toEqual(['ジャムセッション 三鷹', '三鷹ジム'].sort());
    expect(nearby('川崎駅')[0].gym.name).toBe('Dボルダリング 川崎');
    expect(nearby('船橋駅')[0].gym.address).toContain('船橋市');
  });

  it('どのエリアも、題名と説明文で駅から近い順に比べられることと、基準の駅を伝える', () => {
    for (const { id } of AREA_OPTIONS) {
      const { title, description } = AREA_SEO_META[id];
      expect(title, id).toContain('駅から近い順');
      expect(description, id).toContain('1日料金');
      for (const hub of AREA_HUB_STATIONS[id]) expect(description, id).toContain(hub.name);
    }
  });

  it('Dボルダリング立川の1日料金は、曜日を分けない「通日」2,400円', () => {
    expect(nearby('立川駅')[0]).toMatchObject({ dayPriceYen: 2400, weekendOnlyPrice: false });
    const facts = loadGymFacts().find((f) => f.gymId === 'dbouldering-tachikawa')!;
    const daily = facts.prices.filter((p) => p.plan !== 'month');
    expect(daily.map((p) => [p.audience, p.plan, p.amountYen])).toEqual([
      ['adult', 'day', 2400],
      ['student', 'day', 1800],
      ['kids', 'day', 1750],
    ]);
    for (const p of daily) expect(p.labelJa).not.toContain('土日');
  });

  it('Dボルダリングプラス西八王子は、ビジターの受付が土日だけであることを書く', () => {
    const note = gyms.find((g) => g.id === 'dbouldering-nishihachioji')!.memberHoursNote ?? '';
    expect(note).toContain('月パス会員');
    expect(note).toContain('土日12:00〜17:00');
  });
});
