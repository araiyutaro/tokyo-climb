import { describe, expect, it } from 'vitest';
import { buildEnClosedDayNote } from '../en-closed-days';
import { loadDataset } from '../data';

const gyms = loadDataset().gyms;
const byId = (id: string) => gyms.find((g) => g.id === id)!;

describe('英語ジムページの定休日の注記', () => {
  it('定休日があり祝日の営業時間があるジムは、その時間を出す（PUMP2 川崎）', () => {
    const note = buildEnClosedDayNote(byId('pump2-kawasaki'));
    expect(note).toContain('Regular closed day');
    expect(note).toContain('10:00');
    expect(note).toContain('21:00');
    expect(note).not.toContain('often');
  });

  it('全ジムで「often open on national holidays」のような推測を書かない', () => {
    for (const g of gyms) expect(buildEnClosedDayNote(g)).not.toMatch(/often|generally/i);
  });

  it('定休日の無いジムは毎日営業と書く', () => {
    const open = gyms.find((g) => (['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const).every((d) => g.regularHours[d] !== null))!;
    expect(buildEnClosedDayNote(open)).toMatch(/every day/);
  });
});

describe('深夜跨ぎの祝日営業', () => {
  it('祝日の閉店が 24 時以降なら翌日表記にする', () => {
    for (const g of gyms) expect(buildEnClosedDayNote(g)).not.toMatch(/2[4-9]:\d\d/);
  });
});
