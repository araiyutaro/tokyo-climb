export interface TrackedEvent {
  event: string;
  params: Record<string, string>;
}

const EVENT_ATTRIBUTE = 'data-track-event';
const PARAM_PREFIX = 'data-track-';

/**
 * クリックされた要素（またはその祖先）に付いた data-track-* 属性から、
 * 送信するイベント名とパラメータを読み取る。
 * 例: data-track-event="official_link_click" data-track-item-id="x"
 *     → { event: 'official_link_click', params: { item_id: 'x' } }
 */
export function readTrackedEvent(target: EventTarget | null): TrackedEvent | null {
  if (!(target instanceof Element)) return null;
  const el = target.closest(`[${EVENT_ATTRIBUTE}]`);
  if (!el) return null;

  const event = el.getAttribute(EVENT_ATTRIBUTE)?.trim();
  if (!event) return null;

  const params: Record<string, string> = {};
  for (const attr of Array.from(el.attributes)) {
    if (attr.name === EVENT_ATTRIBUTE || !attr.name.startsWith(PARAM_PREFIX)) continue;
    params[attr.name.slice(PARAM_PREFIX.length).replace(/-/g, '_')] = attr.value;
  }
  return { event, params };
}

/** 記事のうち、画面の下端より上に来た部分の割合（0〜1）。 */
export function computeReadProgress(
  rect: { top: number; height: number },
  viewportHeight: number,
): number {
  if (rect.height <= 0) return 0;
  const passed = (viewportHeight - rect.top) / rect.height;
  return Math.min(1, Math.max(0, passed));
}
