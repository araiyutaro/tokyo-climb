import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  buildPagePath,
  getGaMeasurementId,
  isValidGaMeasurementId,
  trackEvent,
  trackPageView,
} from '../analytics';

describe('GA4 analytics helpers', () => {
  const originalGtag = window.gtag;

  beforeEach(() => {
    delete (window as { gtag?: unknown }).gtag;
  });

  afterEach(() => {
    window.gtag = originalGtag;
  });

  describe('isValidGaMeasurementId / getGaMeasurementId', () => {
    it('accepts valid GA4 measurement IDs and trims whitespace', () => {
      expect(isValidGaMeasurementId('G-AB12CD34EF')).toBe(true);
      expect(isValidGaMeasurementId('  G-9Z8Y7X6W5V  ')).toBe(true);
      expect(getGaMeasurementId({ NEXT_PUBLIC_GA_ID: '  G-AB12CD34EF  ' })).toBe('G-AB12CD34EF');
    });

    it('rejects missing, invalid, legacy UA, or placeholder IDs', () => {
      expect(isValidGaMeasurementId(undefined)).toBe(false);
      expect(isValidGaMeasurementId(null)).toBe(false);
      expect(isValidGaMeasurementId('')).toBe(false);
      expect(isValidGaMeasurementId('G-XXXXXXXXXX')).toBe(false);
      expect(isValidGaMeasurementId('G-0000000000')).toBe(false);
      expect(isValidGaMeasurementId('UA-12345678-1')).toBe(false);
      expect(isValidGaMeasurementId('G-123')).toBe(false);
      expect(isValidGaMeasurementId('G-AB12!@#$')).toBe(false);
      expect(getGaMeasurementId({ NEXT_PUBLIC_GA_ID: 'G-XXXXXXXXXX' })).toBeNull();
      expect(getGaMeasurementId({})).toBeNull();
    });
  });

  describe('buildPagePath', () => {
    it('builds normalized path with or without query string', () => {
      expect(buildPagePath('/gyms/b-pump-ogikubo')).toBe('/gyms/b-pump-ogikubo');
      expect(buildPagePath('/gyms/b-pump-ogikubo', '')).toBe('/gyms/b-pump-ogikubo');
      expect(buildPagePath('/', 'area=shibuya')).toBe('/?area=shibuya');
      expect(buildPagePath('/', '?area=shibuya')).toBe('/?area=shibuya');
    });
  });

  describe('trackPageView / trackEvent', () => {
    it('no-ops safely when window.gtag is unavailable or arguments are invalid', () => {
      expect(() => trackPageView('G-AB12CD34EF', '/')).not.toThrow();
      expect(() => trackEvent('gym_filter', { area: 'shibuya' })).not.toThrow();

      const gtag = vi.fn();
      window.gtag = gtag;

      trackPageView('G-XXXXXXXXXX', '/');
      trackEvent('   ');
      expect(gtag).not.toHaveBeenCalled();
    });

    it('sends page_path config and cleaned custom event params to window.gtag', () => {
      const gtag = vi.fn();
      window.gtag = gtag;

      trackPageView('G-AB12CD34EF', '/gyms/b-pump-ogikubo?tab=schedule');
      expect(gtag).toHaveBeenCalledWith('config', 'G-AB12CD34EF', {
        page_path: '/gyms/b-pump-ogikubo?tab=schedule',
      });

      trackEvent('gym_filter', {
        area: 'shibuya',
        open_only: true,
        result_count: 12,
        unused: undefined,
      });
      expect(gtag).toHaveBeenCalledWith('event', 'gym_filter', {
        area: 'shibuya',
        open_only: true,
        result_count: 12,
      });
    });
  });
});
