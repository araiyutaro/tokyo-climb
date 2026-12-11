import { haversineDistanceKm } from './geo';
import type { Gym } from './schema';

const ADSENSE_CLIENT_PATTERN = /^ca-pub-\d{10,20}$/;
const ADSENSE_SLOT_PATTERN = /^\d+$/;
/** AdSense ヘルプと .env.example に載っている例示用のスロット ID。本物として扱わない */
const ADSENSE_PLACEHOLDER_SLOTS = new Set(['1234567890', '0987654321']);

export interface AdSenseConfig {
  client: string | null;
  slotInfeed: string | null;
  slotDetail: string | null;
  /** インフィード広告ユニットのコードに含まれる data-ad-layout-key。AdSense の管理画面が発行する */
  infeedLayoutKey: string | null;
}

export function getSiteUrl(
  env: Record<string, string | undefined> = process.env,
): string {
  const raw =
    env.NEXT_PUBLIC_SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
      : env.VERCEL_URL
        ? `https://${env.VERCEL_URL}`
        : 'http://localhost:3000');

  return raw.replace(/\/+$/, '');
}

export function getTokyoPoolUrl(
  env: Record<string, string | undefined> = process.env,
): string {
  const raw = env.NEXT_PUBLIC_TOKYO_POOL_URL?.trim() || 'https://tokyo-pool.jp';
  return raw.replace(/\/+$/, '');
}

export function isValidAdSenseClient(client?: string | null): client is string {
  if (!client) return false;
  return ADSENSE_CLIENT_PATTERN.test(client.trim());
}

export function isValidAdSenseSlot(slot?: string | null): slot is string {
  if (!slot) return false;
  const value = slot.trim();
  return ADSENSE_SLOT_PATTERN.test(value) && !ADSENSE_PLACEHOLDER_SLOTS.has(value);
}

function resolveSlot(raw?: string): string | null {
  return isValidAdSenseSlot(raw) ? raw.trim() : null;
}

export function getAdSenseConfig(
  env: Record<string, string | undefined> = process.env,
): AdSenseConfig {
  const rawClient = env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim();
  const client = isValidAdSenseClient(rawClient) ? rawClient : null;
  const slotInfeed = resolveSlot(env.NEXT_PUBLIC_ADSENSE_SLOT_INFEED);
  const slotDetail = resolveSlot(env.NEXT_PUBLIC_ADSENSE_SLOT_DETAIL);

  const infeedLayoutKey = env.NEXT_PUBLIC_ADSENSE_INFEED_LAYOUT_KEY?.trim() || null;
  return { client, slotInfeed, slotDetail, infeedLayoutKey };
}

export function buildAdsTxtLine(client?: string | null): string | null {
  if (!isValidAdSenseClient(client)) return null;
  const pubId = client.trim().replace(/^ca-/, '');
  return `google.com, ${pubId}, DIRECT, f08c47fec0942fa0`;
}

export function buildBreadcrumbJsonLd(
  siteUrl: string,
  items: Array<{ name: string; path: string }>,
) {
  const base = siteUrl.replace(/\/+$/, '');
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.path === '/' ? `${base}/` : `${base}${it.path}`,
    })),
  };
}

export interface NearbyGymItem {
  gym: Gym;
  distanceKm: number;
}

export function findNearbyGyms(
  targetGym: Gym,
  allGyms: Gym[],
  limit = 4,
): NearbyGymItem[] {
  if (!targetGym.coordinates) return [];
  const origin = targetGym.coordinates;

  return allGyms
    .filter((g) => g.id !== targetGym.id && Boolean(g.coordinates))
    .map((gym) => ({
      gym,
      distanceKm: haversineDistanceKm(origin, gym.coordinates!),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}
