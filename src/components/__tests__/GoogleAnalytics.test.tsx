import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { GoogleAnalytics } from '../GoogleAnalytics';

const navigationState = {
  pathname: '/',
  search: '',
};

vi.mock('next/navigation', () => ({
  usePathname: () => navigationState.pathname,
  useSearchParams: () => new URLSearchParams(navigationState.search),
}));

vi.mock('next/script', () => ({
  default: ({
    id,
    src,
    strategy,
    children,
  }: {
    id?: string;
    src?: string;
    strategy?: string;
    children?: ReactNode;
  }) => (
    <script data-testid={id} src={src} data-strategy={strategy}>
      {children}
    </script>
  ),
}));

describe('GoogleAnalytics component', () => {
  const originalGtag = window.gtag;

  beforeEach(() => {
    navigationState.pathname = '/';
    navigationState.search = '';
    delete (window as { gtag?: unknown }).gtag;
  });

  afterEach(() => {
    window.gtag = originalGtag;
  });

  it('renders nothing when measurementId is missing or placeholder', () => {
    const { container: c1 } = render(<GoogleAnalytics measurementId={null} />);
    expect(c1.firstChild).toBeNull();

    const { container: c2 } = render(<GoogleAnalytics measurementId="G-XXXXXXXXXX" />);
    expect(c2.firstChild).toBeNull();
  });

  it('renders gtag loader and init script when measurementId is valid', () => {
    const { getByTestId } = render(<GoogleAnalytics measurementId="G-AB12CD34EF" />);

    const loader = getByTestId('google-analytics-src');
    expect(loader.getAttribute('src')).toBe(
      'https://www.googletagmanager.com/gtag/js?id=G-AB12CD34EF',
    );
    expect(loader.getAttribute('data-strategy')).toBe('afterInteractive');

    const init = getByTestId('google-analytics-init');
    expect(init.textContent).toContain("gtag('config', 'G-AB12CD34EF')");
  });

  it('tracks client-side route transitions without double-counting initial mount', () => {
    const gtag = vi.fn();
    window.gtag = gtag;

    const { rerender } = render(<GoogleAnalytics measurementId="G-AB12CD34EF" />);
    expect(gtag).not.toHaveBeenCalled();

    navigationState.pathname = '/gyms/b-pump-ogikubo';
    navigationState.search = 'ref=list';
    rerender(<GoogleAnalytics measurementId="G-AB12CD34EF" />);

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith('config', 'G-AB12CD34EF', {
      page_path: '/gyms/b-pump-ogikubo?ref=list',
    });
  });
});
