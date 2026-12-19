import { formatYen } from './gym-facts';
import { pickAdultDayPrice } from './gym-price-helpers';
import type { GymFacts } from './schema';

export interface EnFirstVisitItem {
  label: string;
  text: string;
}

const yen = (n: number) => formatYen(n, 'en');

function feesText(facts: GymFacts): string | null {
  const day = pickAdultDayPrice(facts);
  const reg = facts.registrationFeeYen;
  const dayText = day ? `${day.labelEn}: ${yen(day.amountYen)}` : null;
  const parts: string[] = [];
  if (reg !== undefined && reg > 0) parts.push(`The first visit needs a one-time registration fee of ${yen(reg)}`);
  else if (reg === 0) parts.push('Registration is free');
  if (dayText) parts.push(parts.length > 0 ? `plus admission (${dayText})` : `Admission (${dayText})`);
  if (facts.firstTimePack) parts.push(`; a first-visit package is listed at ${yen(facts.firstTimePack.amountYen)}`);
  if (parts.length === 0) return null;
  return `${parts.join(' ').replace(' ;', ';')}.`;
}

function rentalText(facts: GymFacts): string | null {
  const items: string[] = [];
  if (facts.rentalShoesYen !== undefined) items.push(`shoes ${yen(facts.rentalShoesYen)}`);
  if (facts.rentalChalkYen !== undefined) items.push(`chalk ${yen(facts.rentalChalkYen)}`);
  if (items.length === 0) return null;
  return `Rental: ${items.join(', ')}.`;
}

/**
 * 英語のジムページの初回来店ガイド。gym-facts（各ジムの公式ページで確かめた値）だけから組み立て、
 * 記録の無い項目は書かない。
 */
export function buildEnFirstVisitItems(facts: GymFacts | null | undefined): EnFirstVisitItem[] {
  if (!facts) {
    return [{ label: 'Fees', text: 'We have not checked the fees for this gym yet. Please see the official site before you go.' }];
  }
  const tax = facts.taxIncluded === undefined ? '' : facts.taxIncluded ? 'tax included, ' : 'tax excluded, ';
  const checked = `(${tax}checked on the official site on ${facts.checkedAt})`;
  const fees = feesText(facts);
  const rental = rentalText(facts);
  const items: EnFirstVisitItem[] = [];
  if (fees) items.push({ label: 'First-visit fees', text: `${fees} ${checked}` });
  if (rental) items.push({ label: 'Rental gear', text: `${rental} ${checked}` });
  if (items.length === 0) {
    items.push({ label: 'Fees', text: 'The official pages we checked do not list the first-visit fees. Please ask the gym.' });
  }
  return items;
}
