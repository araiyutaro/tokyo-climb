import { describe, expect, it } from 'vitest';
import type { ScheduleEvent } from '@/lib/schema';
import { pickLiveStatusEvents } from '@/lib/live-status';

const ev = (over: Partial<ScheduleEvent>): ScheduleEvent =>
  ({
    id: over.id ?? 'e',
    gymId: 'g1',
    type: 'closed',
    title: 't',
    startDate: '2026-12-24',
    endDate: '2026-12-24',
    source: { url: 'https://example.com', confidence: 'verified' },
    ...over,
  }) as ScheduleEvent;

describe('pickLiveStatusEvents', () => {
  it('そのジムの、営業時間に効く種類のイベントで、前日以降に終わるものだけを残す', () => {
    const events = [
      ev({ id: 'keep-closed', type: 'closed' }),
      ev({ id: 'keep-hold', type: 'hold_change_full', startDate: '2026-12-26', endDate: '2026-12-27' }),
      ev({ id: 'keep-hours', type: 'hours_change', startDate: '2026-12-23', endDate: '2026-12-23' }),
      ev({ id: 'other-gym', gymId: 'g2' }),
      ev({ id: 'partial', type: 'hold_change_partial' }),
      ev({ id: 'event', type: 'event' }),
      ev({ id: 'old', type: 'closed', startDate: '2026-12-01', endDate: '2026-12-22' }),
    ];
    const ids = pickLiveStatusEvents('g1', events, '2026-12-24').map((e) => e.id);
    expect(ids).toEqual(['keep-closed', 'keep-hold', 'keep-hours']);
  });

  it('元の配列を書き換えない', () => {
    const events = [ev({ id: 'a' }), ev({ id: 'b', gymId: 'g2' })];
    pickLiveStatusEvents('g1', events, '2026-12-24');
    expect(events.map((e) => e.id)).toEqual(['a', 'b']);
  });
});
