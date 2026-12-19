import { getEnAreaById } from './en-areas';
import { formatYen } from './gym-facts';
import { pickAdultDayPrice } from './gym-price-helpers';
import { getEnGymProfile } from './i18n-en';
import type { AreaId, Gym, GymFacts } from './schema';

export interface EnAreaFaq {
  q: string;
  a: string;
}

const WEEKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri'] as const;
const LATE = '22:00';
const ROPE_EN = { lead: 'lead', toprope: 'top-rope', autobelay: 'auto-belay', speed: 'speed' } as const;
const PUMP_GROUP = /^b?pump/;

const yen = (n: number) => formatYen(n, 'en');
const name = (g: Gym) => getEnGymProfile(g).enName;
/** gyms.json に会員限定・無人営業の注記があるジムは、閉店時刻が初回の人に当てはまらないことがある */
const MEMBER_NOTE = '; some hours are for registered members only, see the gym page';
const closeLabel = (g: Gym, close: string) => `${formatEnClose(close)}${g.memberHoursNote ? MEMBER_NOTE : ''}`;

interface AreaData {
  /** 前置詞を含む句（in Shinjuku & Shibuya / near JR Yamanote Line stations） */
  areaName: string;
  gyms: Gym[];
  facts: GymFacts[];
}

function collect(area: AreaId, gyms: readonly Gym[], allFacts: readonly GymFacts[]): AreaData {
  return collectGroup(`in ${getEnAreaById(area)?.nameEn ?? area}`, gyms.filter((g) => g.area === area), allFacts);
}

function collectGroup(groupName: string, groupGyms: readonly Gym[], allFacts: readonly GymFacts[]): AreaData {
  const ids = new Set(groupGyms.map((g) => g.id));
  return { areaName: groupName, gyms: [...groupGyms], facts: allFacts.filter((f) => ids.has(f.gymId)) };
}

/** 深夜跨ぎの「26:00」は英語の読者に通じにくいので「02:00 next day」と書く */
export function formatEnClose(close: string): string {
  const [h, m] = close.split(':').map(Number);
  if (h === 24 && m === 0) return 'midnight';
  return h >= 24 ? `${String(h - 24).padStart(2, '0')}:${String(m).padStart(2, '0')} next day` : close;
}

function latestWeekdayClose(g: Gym): string | null {
  const closes = WEEKDAYS.map((d) => g.regularHours[d]?.close).filter((c): c is string => Boolean(c));
  return closes.length > 0 ? closes.sort().at(-1)! : null;
}

function range(values: number[]): string | null {
  if (values.length === 0) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  return min === max ? yen(min) : `${yen(min)}–${yen(max)}`;
}

function latestCheckedAt(facts: readonly GymFacts[]): string | null {
  return facts.map((f) => f.checkedAt).sort().at(-1) ?? null;
}

function lateSentence({ areaName, gyms }: AreaData): string {
  const late = gyms
    .map((g) => ({ g, close: latestWeekdayClose(g) }))
    .filter((x): x is { g: Gym; close: string } => x.close !== null && x.close >= LATE);
  if (late.length === 0) {
    const latest = gyms
      .map((g) => ({ g, close: latestWeekdayClose(g) }))
      .filter((x): x is { g: Gym; close: string } => x.close !== null)
      .sort((a, b) => b.close.localeCompare(a.close))[0];
    return `None of the ${gyms.length} gyms we list ${areaName} close at ${LATE} or later on weekdays${latest ? `; the latest weekday closing time is ${formatEnClose(latest.close)} (${name(latest.g)}${latest.g.memberHoursNote ? MEMBER_NOTE : ''})` : ''}.`;
  }
  const list = late.map((x) => `${name(x.g)} (until ${closeLabel(x.g, x.close)})`).join(', ');
  return `${late.length} of the ${gyms.length} gyms we list ${areaName} close at ${LATE} or later on at least one weekday: ${list}.`;
}

function lateHighlight(data: AreaData): string {
  const withClose = data.gyms
    .map((g) => ({ g, close: latestWeekdayClose(g) }))
    .filter((x): x is { g: Gym; close: string } => x.close !== null)
    .sort((a, b) => b.close.localeCompare(a.close));
  const late = withClose.filter((x) => x.close >= LATE).length;
  const top = withClose[0];
  return `${late} of the ${data.gyms.length} gyms we list ${data.areaName} close at ${LATE} or later on at least one weekday${top ? `; the latest weekday closing time is ${formatEnClose(top.close)} (${name(top.g)}${top.g.memberHoursNote ? MEMBER_NOTE : ''})` : ''}.`;
}

function admissionHighlight({ gyms, facts }: AreaData): string | null {
  const priced = gyms
    .map((g) => {
      const f = facts.find((x) => x.gymId === g.id);
      const p = f ? pickAdultDayPrice(f) : undefined;
      return p ? { g, amount: p.amountYen } : null;
    })
    .filter((x): x is { g: Gym; amount: number } => x !== null)
    .sort((a, b) => a.amount - b.amount);
  if (priced.length === 0) return null;
  const low = priced[0];
  const high = priced.at(-1)!;
  if (priced.length === 1) return `Adult full-day admission listed on the official site: ${name(low.g)} ${yen(low.amount)}.`;
  return `Adult full-day admission listed on official sites (weekday rate where it differs; the general rate where a separate women’s rate exists) ranges from ${yen(low.amount)} at ${name(low.g)} to ${yen(high.amount)} at ${name(high.g)}, across ${priced.length} gyms.`;
}

function feeSentence({ facts }: AreaData): string | null {
  const reg = facts.filter((f) => f.registrationFeeYen !== undefined).map((f) => f.registrationFeeYen!);
  const day = facts.map((f) => pickAdultDayPrice(f)?.amountYen).filter((v): v is number => v !== undefined);
  const shoes = facts.filter((f) => f.rentalShoesYen !== undefined).map((f) => f.rentalShoesYen!);
  const parts = [
    range(reg) && `registration fee ${range(reg)} (${reg.length} gyms)`,
    range(day) && `adult full-day admission ${range(day)} (${day.length} gyms; weekday and general rate where weekday or women’s rates differ)`,
    range(shoes) && `shoe rental ${range(shoes)} (${shoes.length} gyms)`,
  ].filter(Boolean);
  if (parts.length === 0) return null;
  return `On the official pages we checked (latest check ${latestCheckedAt(facts)}): ${parts.join('; ')}.`;
}

function ropeGyms({ gyms, facts }: AreaData): string[] {
  return gyms.flatMap((g) => {
    const kinds = (facts.find((f) => f.gymId === g.id)?.disciplines ?? []).filter((d) => d !== 'boulder');
    return kinds.length > 0 ? [`${name(g)} (${kinds.map((k) => ROPE_EN[k]).join(', ')})`] : [];
  });
}

function ropeSentence(data: AreaData): string {
  const list = ropeGyms(data);
  const unchecked = data.gyms.filter((g) => !data.facts.find((f) => f.gymId === g.id)?.disciplines?.length);
  const uncheckedText = unchecked.length > 0 ? ` We have not checked the climbing styles of ${unchecked.map(name).join(', ')}.` : '';
  const head =
    list.length > 0
      ? `Rope climbing is listed on the official pages of ${list.join(', ')}.`
      : `None of the gyms whose climbing styles we checked ${data.areaName} list lead, top-rope or auto-belay climbing.`;
  return `${head}${uncheckedText}`;
}

function countFlag(gyms: readonly Gym[], facts: readonly GymFacts[], key: 'shower' | 'lockerRoom') {
  const value = (g: Gym) => facts.find((f) => f.gymId === g.id)?.[key];
  return {
    yes: gyms.filter((g) => value(g) === true).length,
    no: gyms.filter((g) => value(g) === false).length,
    unknown: gyms.filter((g) => value(g) === undefined).length,
  };
}

function flagText(label: string, c: { yes: number; no: number; unknown: number }): string {
  if (c.yes === 0 && c.no === 0) return `${label} not checked yet`;
  const parts = [`listed for ${c.yes}`];
  if (c.no > 0) parts.push(`stated as not available for ${c.no}`);
  if (c.unknown > 0) parts.push(`not checked for ${c.unknown}`);
  return `${label} ${parts.join(', ')}`;
}

function facilitySentence({ gyms, facts }: AreaData): string {
  return `Of the ${gyms.length} gyms on the official pages we checked: ${flagText('showers', countFlag(gyms, facts, 'shower'))}; ${flagText('changing rooms', countFlag(gyms, facts, 'lockerRoom'))}.`;
}

/** 英語エリアページの要点。営業時間（gyms.json）と公式で確かめた料金・設備（gym-facts.json）だけから作る。 */
export function buildEnAreaHighlights(area: AreaId, gyms: readonly Gym[], facts: readonly GymFacts[]): string[] {
  return highlightsOf(collect(area, gyms, facts));
}

/** 路線など任意のジムの集まりの要点。groupName は前置詞を含む英語の句（例: near JR Yamanote Line stations）。 */
export function buildEnGroupHighlights(groupName: string, groupGyms: readonly Gym[], facts: readonly GymFacts[]): string[] {
  return highlightsOf(collectGroup(groupName, groupGyms, facts));
}

function highlightsOf(data: AreaData): string[] {
  return [lateHighlight(data), admissionHighlight(data), ropeSentence(data), facilitySentence(data)].filter(
    (s): s is string => Boolean(s),
  );
}

function holidayAnswer({ gyms }: AreaData): string {
  const open = gyms.filter((g) => g.regularHours.holiday !== null);
  const closed = gyms.filter((g) => g.regularHours.holiday === null);
  const opens = open.map((g) => g.regularHours.holiday!.open).sort();
  const closes = open.map((g) => g.regularHours.holiday!.close).sort();
  const head =
    open.length > 0
      ? `${open.length} of the ${gyms.length} gyms have national-holiday hours in our data (opening ${opens[0]}–${opens.at(-1)}, closing ${formatEnClose(closes[0])}–${formatEnClose(closes.at(-1)!)}).`
      : `None of the ${gyms.length} gyms have national-holiday hours in our data.`;
  const tail = closed.length > 0 ? ` Closed on holidays: ${closed.map(name).join(', ')}.` : '';
  return `${head}${tail} The live status on this page uses the holiday hours on holidays, and announced reset closures take priority.`;
}

/** 英語エリアページの FAQ。データから組み立て、記録の無いことは書かない。 */
export function buildEnAreaFaqs(area: AreaId, gyms: readonly Gym[], facts: readonly GymFacts[]): EnAreaFaq[] {
  return faqsOf(collect(area, gyms, facts));
}

/** 路線など任意のジムの集まりの FAQ */
export function buildEnGroupFaqs(groupName: string, groupGyms: readonly Gym[], facts: readonly GymFacts[]): EnAreaFaq[] {
  return faqsOf(collectGroup(groupName, groupGyms, facts));
}

function faqsOf(data: AreaData): EnAreaFaq[] {
  const fee = feeSentence(data);
  const pump = data.gyms.some((g) => PUMP_GROUP.test(g.id))
    ? ' The PUMP group’s price page says the first-visit registration fee is charged at each PUMP/B-PUMP store you use for the first time.'
    : '';
  const faqs: EnAreaFaq[] = [
    {
      q: `How much does a first visit cost at gyms ${data.areaName}?`,
      a: `${fee ?? 'We have not checked the fees of the gyms in this area yet.'}${pump} Prices change, so check the official site before you go.`,
    },
    { q: `Which gyms ${data.areaName} are open late on weekdays?`, a: lateSentence(data) },
    { q: `Are gyms ${data.areaName} open on Japanese national holidays?`, a: holidayAnswer(data) },
  ];
  if (ropeGyms(data).length > 0) {
    faqs.push({ q: `Where can I rope climb ${data.areaName}?`, a: `${ropeSentence(data)} Check each gym’s official site for the rules and checks required before rope climbing.` });
  }
  return faqs;
}
