import { describe, expect, it } from 'vitest';
import { computeReadProgress, readTrackedEvent } from '../engagement-tracking';

function html(markup: string): HTMLElement {
  const root = document.createElement('div');
  root.innerHTML = markup;
  return root;
}

describe('readTrackedEvent', () => {
  it('reads the event name and snake_case params from data-track-* attributes', () => {
    const root = html(
      '<a href="https://example.jp" data-track-event="official_link_click" data-track-item-id="bpump-akiba" data-track-source="detail">公式</a>',
    );
    expect(readTrackedEvent(root.querySelector('a'))).toEqual({
      event: 'official_link_click',
      params: { item_id: 'bpump-akiba', source: 'detail' },
    });
  });

  it('finds the tracked ancestor when a child element is clicked', () => {
    const root = html(
      '<a href="#" data-track-event="official_link_click" data-track-item-id="x"><span><b>公式</b></span></a>',
    );
    expect(readTrackedEvent(root.querySelector('b'))?.event).toBe('official_link_click');
  });

  it('returns null for untracked elements, blank names and non-elements', () => {
    const root = html('<a href="#">a</a><button data-track-event="  ">b</button>');
    expect(readTrackedEvent(root.querySelector('a'))).toBeNull();
    expect(readTrackedEvent(root.querySelector('button'))).toBeNull();
    expect(readTrackedEvent(null)).toBeNull();
    expect(readTrackedEvent(document)).toBeNull();
  });
});

describe('computeReadProgress', () => {
  it('is 0 before the article enters the viewport', () => {
    expect(computeReadProgress({ top: 900, height: 2000 }, 800)).toBe(0);
  });

  it('is the share of the article that has passed the bottom of the viewport', () => {
    expect(computeReadProgress({ top: -700, height: 2000 }, 800)).toBe(0.75);
  });

  it('is capped at 1 and tolerates an empty article', () => {
    expect(computeReadProgress({ top: -5000, height: 2000 }, 800)).toBe(1);
    expect(computeReadProgress({ top: 0, height: 0 }, 800)).toBe(0);
  });
});
