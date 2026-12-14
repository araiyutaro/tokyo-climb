import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render } from '@testing-library/react';
import { EngagementTracker } from '../EngagementTracker';

vi.mock('next/navigation', () => ({
  usePathname: () => '/gyms/bpump-akiba',
}));

function mockArticleRect(el: Element, top: number, height: number) {
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
    top,
    height,
    bottom: top + height,
    left: 0,
    right: 0,
    width: 0,
    x: 0,
    y: top,
    toJSON: () => ({}),
  });
}

describe('EngagementTracker', () => {
  let gtag: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    gtag = vi.fn();
    window.gtag = gtag as unknown as Window['gtag'];
    Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });
  });

  afterEach(() => {
    cleanup();
    document.body.innerHTML = '';
    delete window.gtag;
    vi.restoreAllMocks();
  });

  it('sends the event declared on a clicked element, with the page path', () => {
    render(
      <>
        <EngagementTracker />
        <a href="#" data-track-event="official_link_click" data-track-item-id="bpump-akiba">
          <span>公式サイト</span>
        </a>
        <a href="#">その他</a>
      </>,
    );

    fireEvent.click(document.querySelector('span') as Element);
    fireEvent.click(document.querySelectorAll('a')[1]);

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith('event', 'official_link_click', {
      item_id: 'bpump-akiba',
      page_path: '/gyms/bpump-akiba',
    });
  });

  it('sends pwa_install when the app is installed', () => {
    render(<EngagementTracker />);
    window.dispatchEvent(new Event('appinstalled'));
    expect(gtag).toHaveBeenCalledWith('event', 'pwa_install', { page_path: '/gyms/bpump-akiba' });
  });

  it('sends article_read once when 75% of the marked article has been scrolled past', () => {
    render(
      <>
        <EngagementTracker />
        <article data-track-read="tip">本文</article>
      </>,
    );
    const article = document.querySelector('article') as Element;

    mockArticleRect(article, 0, 2000);
    fireEvent.scroll(window);
    expect(gtag).not.toHaveBeenCalled();

    mockArticleRect(article, -700, 2000);
    fireEvent.scroll(window);
    fireEvent.scroll(window);

    expect(gtag).toHaveBeenCalledTimes(1);
    expect(gtag).toHaveBeenCalledWith('event', 'article_read', {
      content_type: 'tip',
      page_path: '/gyms/bpump-akiba',
    });
  });

  it('does nothing on scroll when the page has no marked article', () => {
    render(<EngagementTracker />);
    fireEvent.scroll(window);
    expect(gtag).not.toHaveBeenCalled();
  });

  it('stops listening after unmount', () => {
    const { unmount } = render(<EngagementTracker />);
    unmount();
    window.dispatchEvent(new Event('appinstalled'));
    expect(gtag).not.toHaveBeenCalled();
  });
});
