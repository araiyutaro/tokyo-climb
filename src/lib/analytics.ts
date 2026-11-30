const GA_MEASUREMENT_ID_PATTERN = /^G-[A-Z0-9]{6,20}$/;
const GA_PLACEHOLDER_PATTERN = /^G-(?:X+|0+)$/;

export type GtagEventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isValidGaMeasurementId(id?: string | null): id is string {
  if (!id) return false;
  const trimmed = id.trim();
  return GA_MEASUREMENT_ID_PATTERN.test(trimmed) && !GA_PLACEHOLDER_PATTERN.test(trimmed);
}

export function getGaMeasurementId(
  env: Record<string, string | undefined> = process.env,
): string | null {
  const raw = env.NEXT_PUBLIC_GA_ID?.trim();
  return isValidGaMeasurementId(raw) ? raw : null;
}

export function buildPagePath(pathname: string, search?: string): string {
  const normalizedSearch = search?.replace(/^\?/, '').trim() ?? '';
  return normalizedSearch ? `${pathname}?${normalizedSearch}` : pathname;
}

export function trackPageView(measurementId: string, pagePath: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (!isValidGaMeasurementId(measurementId)) return;
  window.gtag('config', measurementId.trim(), { page_path: pagePath });
}

export function trackEvent(action: string, params?: GtagEventParams): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const normalizedAction = action.trim();
  if (!normalizedAction) return;

  const cleanParams: Record<string, string | number | boolean> = {};
  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        cleanParams[key] = value;
      }
    }
  }

  window.gtag('event', normalizedAction, cleanParams);
}
