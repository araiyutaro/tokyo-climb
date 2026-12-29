import { haversineDistanceKm, type Coordinates } from './geo';
import { pickAdultDayPrice, pickAdultTimedWeekdayPrice, pickAdultWeekendPrice, type TimedPrice } from './gym-price-helpers';
import type { AreaId, Gym, GymFacts } from './schema';

export interface HubStation extends Coordinates {
  name: string;
}

export interface NearbyGym {
  gym: Gym;
  distanceKm: number;
  /** 公式サイトで確認できていない料金は null */
  dayPriceYen: number | null;
  /** 平日の料金が無く、dayPriceYen が土日の料金のとき true */
  weekendOnlyPrice: boolean;
  /** 1 日料金が無く、時間や時間帯で決まる平日料金だけがあるときの料金 */
  timedPrice: TimedPrice | null;
  rentalShoesYen: number | null;
  registrationFeeYen: number | null;
}

/** エリアページで基準にする駅。座標は国土地理院の地名検索で確認した JR 線（府中駅・調布駅は京王線）の駅の位置（2026-12-26。吉祥寺・三鷹・川崎・船橋は 2026-12-29） */
export const AREA_HUB_STATIONS: Record<AreaId, HubStation[]> = {
  'shinjuku-shibuya': [
    { name: '新宿駅', lat: 35.6896, lng: 139.69954 },
    { name: '渋谷駅', lat: 35.65877, lng: 139.70233 },
  ],
  'ikebukuro-north': [{ name: '池袋駅', lat: 35.73005, lng: 139.71109 }],
  'akiba-east': [{ name: '秋葉原駅', lat: 35.69834, lng: 139.77317 }],
  'minato-shinagawa': [
    { name: '品川駅', lat: 35.6286, lng: 139.73923 },
    { name: '新橋駅', lat: 35.66626, lng: 139.75852 },
  ],
  'chuo-west': [
    { name: '荻窪駅', lat: 35.70443, lng: 139.62019 },
    { name: '吉祥寺駅', lat: 35.70304, lng: 139.57927 },
    { name: '三鷹駅', lat: 35.70253, lng: 139.56155 },
  ],
  tama: [
    { name: '立川駅', lat: 35.69761, lng: 139.41424 },
    { name: '八王子駅', lat: 35.6554, lng: 139.33915 },
    { name: '府中駅', lat: 35.67205, lng: 139.48019 },
    { name: '調布駅', lat: 35.65161, lng: 139.54508 },
    { name: '町田駅', lat: 35.54152, lng: 139.44606 },
  ],
  'kanagawa-saitama': [
    { name: '横浜駅', lat: 35.46565, lng: 139.62012 },
    { name: '川崎駅', lat: 35.53101, lng: 139.69708 },
    { name: '大宮駅', lat: 35.9066, lng: 139.6229 },
    { name: '船橋駅', lat: 35.70166, lng: 139.98452 },
  ],
};

const MAX_ROWS = 6;
const MAX_DISTANCE_KM = 10;

/** 駅から直線距離が近い順のジム。エリアの区切りをまたいで選ぶ */
export function buildNearbyGyms(
  station: Coordinates,
  gyms: readonly Gym[],
  factsList: readonly GymFacts[],
): NearbyGym[] {
  const factsById = new Map(factsList.map((f) => [f.gymId, f]));
  return gyms
    .flatMap((gym) => {
      if (!gym.coordinates) return [];
      const facts = factsById.get(gym.id);
      const dayPrice = facts && pickAdultDayPrice(facts);
      const weekendPrice = facts && !dayPrice ? pickAdultWeekendPrice(facts) : undefined;
      return [
        {
          gym,
          distanceKm: haversineDistanceKm(station, gym.coordinates),
          dayPriceYen: (dayPrice ?? weekendPrice)?.amountYen ?? null,
          weekendOnlyPrice: Boolean(weekendPrice),
          timedPrice: facts && !dayPrice && !weekendPrice ? pickAdultTimedWeekdayPrice(facts) : null,
          rentalShoesYen: facts?.rentalShoesYen ?? null,
          registrationFeeYen: facts?.registrationFeeYen ?? null,
        },
      ];
    })
    .filter((row) => row.distanceKm <= MAX_DISTANCE_KM)
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, MAX_ROWS);
}
