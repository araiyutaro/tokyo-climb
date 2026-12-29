import { AREA_OPTIONS, type AreaId, type DayKey, type Gym, type ScheduleEvent } from './schema';
import {
  addDaysToDateStr,
  evaluateGymDayStatus,
  parseTimeToMinutes,
  type GymDayStatus,
} from './schedule';
import { formatDayHours } from './day-hours-text';
import { getStatusMeta } from './ui-helpers';

export interface AreaSeoMeta {
  id: AreaId;
  label: string;
  title: string;
  description: string;
  lead: string;
}

export const AREA_SEO_META: Record<AreaId, AreaSeoMeta> = {
  'shinjuku-shibuya': {
    id: 'shinjuku-shibuya',
    label: '新宿・渋谷',
    title: '新宿・渋谷のボルダリングジム｜駅から近い順・料金・営業時間',
    description:
      '新宿・渋谷・高田馬場・曙橋のボルダリングジムを、新宿駅・渋谷駅から近い順に比較。1日料金、レンタルシューズ、登録料、営業時間、ホールド替えの予定をまとめています。',
    lead: '新宿・渋谷・高田馬場・曙橋にある、NOBOROCK、ROCKY、Urban Base Camp、BETA などのジムをまとめました。',
  },
  'ikebukuro-north': {
    id: 'ikebukuro-north',
    label: '池袋・城北・練馬',
    title: '池袋のボルダリングジム｜駅から近い順・料金・営業時間（城北・練馬）',
    description:
      '池袋・江戸川橋・ときわ台・練馬・西日暮里・十条のボルダリングジムを、池袋駅から近い順に比較。1日料金、レンタルシューズ、登録料、営業時間、ホールド替えの予定をまとめています。',
    lead: '池袋・江戸川橋・ときわ台・練馬・西日暮里・十条にある、NOBOROCK 池袋、J&S 池袋、Base Camp Tokyo 江戸川橋、the FACTORY、クエール、Rhino and Bird、UNDERGROUND をまとめました。',
  },
  'akiba-east': {
    id: 'akiba-east',
    label: '秋葉原・城東',
    title: '秋葉原のボルダリングジム｜駅から近い順・料金・営業時間（城東エリア）',
    description:
      '秋葉原・神田・大手町・両国・菊川・錦糸町・東陽町などのボルダリングジムを、秋葉原駅から近い順に比較。1日料金、レンタルシューズ、登録料、営業時間、ホールド替えの予定をまとめています。',
    lead: '秋葉原・両国・錦糸町・東陽町・葛西・浅草・大手町・足立・新小岩のほか、菊川の HEADROCK など、都心の東側にあるジムをまとめました。',
  },
  'minato-shinagawa': {
    id: 'minato-shinagawa',
    label: '港区・品川',
    title: '品川・新橋・港区のボルダリングジム｜駅から近い順・料金・営業時間',
    description:
      '品川・田町・新橋・麻布十番・戸越のボルダリングジムを、品川駅・新橋駅から近い順に比較。1日料金、レンタルシューズ、登録料、営業時間、ホールド替えの予定をまとめています。',
    lead: '品川・田町・新橋・麻布十番・戸越にある、ROCKY 品川、Dボルダリング 田町、Urban Base Camp 新橋、SPIDER、PIGLET をまとめました。',
  },
  'chuo-west': {
    id: 'chuo-west',
    label: '中央線・杉並・西東京',
    title: '三鷹・荻窪・吉祥寺周辺のボルダリングジム｜駅から近い順・料金・営業時間（中央線）',
    description:
      '荻窪・三鷹・西東京・四谷のボルダリングジムを、荻窪駅・吉祥寺駅・三鷹駅から近い順に比較。1日料金、レンタルシューズ、登録料、営業時間、ホールド替えの予定をまとめています。',
    lead: '荻窪・西東京・三鷹・四谷にある、B-PUMP 荻窪、GIRI.GIRI、三鷹ジム、ジャムセッション 三鷹、Everfree をまとめました。吉祥寺駅から直線で最も近いのは、隣の三鷹駅前の 2 店です。',
  },
  tama: {
    id: 'tama',
    label: '多摩・調布・府中・立川・八王子',
    title: '八王子・立川・府中・調布・町田のボルダリングジム｜駅から近い順・料金・営業時間',
    description:
      '多摩地域のボルダリングジムを、八王子駅・立川駅・府中駅・調布駅・町田駅から近い順に比較。1日料金、レンタルシューズ、登録料、営業時間、ホールド替えの予定をまとめています。',
    lead: '町田・立川・八王子・調布・府中・東村山・昭島・西国分寺・武蔵村山のほか、京王堀之内のマッドロックなど、多摩地域のジムをまとめました。',
  },
  'kanagawa-saitama': {
    id: 'kanagawa-saitama',
    label: '神奈川・埼玉・千葉（近郊）',
    title: '神奈川・埼玉・千葉のボルダリングジム｜駅から近い順・料金・営業時間',
    description:
      '東京近郊のボルダリングジムを、横浜駅・川崎駅・大宮駅・船橋駅から近い順に比較。1日料金、レンタルシューズ、登録料、営業時間、ホールド替えの予定をまとめています。',
    lead: '川崎・武蔵中原・鶴見・日吉・横浜・相模原、川口・越谷・大宮・川越・入間、船橋・松戸・印西など、東京近郊の神奈川・埼玉・千葉にあるジムをまとめました。',
  },
};

const ALL_DAY_KEYS: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', 'holiday'];

export function getLatestCloseTime(gym: Gym): string | null {
  let bestClose: string | null = null;
  let bestMinutes = -1;
  for (const dk of ALL_DAY_KEYS) {
    const range = gym.regularHours[dk];
    if (!range) continue;
    const mins = parseTimeToMinutes(range.close);
    if (mins > bestMinutes) {
      bestMinutes = mins;
      bestClose = range.close;
    }
  }
  return bestClose;
}

export function isLateNightOr24hGym(gym: Gym): boolean {
  if (gym.is24HoursForMembers) return true;
  const latest = getLatestCloseTime(gym);
  if (!latest) return false;
  return parseTimeToMinutes(latest) >= 23 * 60;
}

export function getRecentHoldChangeGyms(
  gyms: Gym[],
  events: ScheduleEvent[],
  dateStr: string,
  withinDays = 30,
  now?: Date,
): GymDayStatus[] {
  return gyms
    .map((gym) => evaluateGymDayStatus(gym, dateStr, events, now))
    .filter(
      (ds) => ds.lastHoldChange !== undefined && ds.lastHoldChange.daysAgo <= withinDays,
    )
    .sort((a, b) => {
      const dA = a.lastHoldChange!.daysAgo;
      const dB = b.lastHoldChange!.daysAgo;
      if (dA !== dB) return dA - dB;
      return a.gym.name.localeCompare(b.gym.name, 'ja');
    });
}

export interface UpcomingGymEventItem {
  gym: Gym;
  event: ScheduleEvent;
}

export function getUpcomingHoldChangeEvents(
  gyms: Gym[],
  events: ScheduleEvent[],
  fromDateStr: string,
  daysAhead = 60,
): UpcomingGymEventItem[] {
  const gymMap = new Map(gyms.map((g) => [g.id, g]));
  const horizonEnd = addDaysToDateStr(fromDateStr, daysAhead);

  return events
    .filter(
      (ev) =>
        (ev.type === 'hold_change_full' ||
          ev.type === 'hold_change_partial' ||
          ev.type === 'closed') &&
        ev.endDate >= fromDateStr &&
        ev.startDate <= horizonEnd &&
        gymMap.has(ev.gymId),
    )
    .map((event) => ({
      gym: gymMap.get(event.gymId)!,
      event,
    }))
    .sort((a, b) => {
      if (a.event.startDate !== b.event.startDate) {
        return a.event.startDate.localeCompare(b.event.startDate);
      }
      return a.gym.name.localeCompare(b.gym.name, 'ja');
    });
}

export function buildGymShareText(dayStatus: GymDayStatus): string {
  const { gym, status, lastHoldChange } = dayStatus;
  const statusLabel = getStatusMeta(status).label;
  const hours = formatDayHours(dayStatus, { badgeShown: true });
  const hoursPart = hours ? (status === 'unconfirmed' ? hours : `本日 ${hours}`) : statusLabel;
  const setPart = lastHoldChange
    ? `｜最終ホールド替え ${
        lastHoldChange.daysAgo === 0
          ? '本日'
          : lastHoldChange.daysAgo === 1
            ? '昨日'
            : `${lastHoldChange.daysAgo}日前`
      }`
    : '';
  return `${gym.name}（${gym.nearestStation}）｜${hoursPart}・${statusLabel}${setPart} #TokyoClimb #ボルダリング`;
}

export function buildBreadcrumbJsonLd(
  siteUrl: string,
  items: Array<{ name: string; path: string }>,
) {
  const normalizedBase = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? `${normalizedBase}/` : `${normalizedBase}${item.path}`,
    })),
  };
}

export function getAreaOptionById(areaId: string) {
  return AREA_OPTIONS.find((a) => a.id === areaId);
}
