import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { resolveDayHours } from '@/lib/schedule';
import { buildYearEndSchedule, getYearEndDays } from '@/lib/year-end';

const dataset = loadDataset();
const TODAY = '2026-12-22';

describe('getYearEndDays', () => {
  it('7月以降は今年の 12/28〜翌年 1/4 の8日を返す', () => {
    const days = getYearEndDays('2026-12-22');
    expect(days).toHaveLength(8);
    expect(days[0]).toBe('2026-12-28');
    expect(days[7]).toBe('2027-01-04');
  });

  it('1〜6月は前年の年末年始を返す', () => {
    expect(getYearEndDays('2027-01-02')[0]).toBe('2026-12-28');
  });

  it('翌シーズンは翌年の年末を返す', () => {
    expect(getYearEndDays('2027-08-01')[0]).toBe('2027-12-28');
  });
});

describe('buildYearEndSchedule', () => {
  const schedule = buildYearEndSchedule(dataset.gyms, dataset.events, TODAY);
  const row = (id: string) => schedule.rows.find((r) => r.gym.id === id);

  it('年末年始の告知（休業・営業時間変更）が登録されたジムだけを表の行にする', () => {
    expect(row('bpump-ogikubo')).toBeDefined();
    expect(row('runout-nishikokubunji')).toBeDefined();
    expect(row('dbouldering-kawasaki')).toBeUndefined();
    expect(schedule.unannounced.map((g) => g.id)).toContain('dbouldering-kawasaki');
    expect(schedule.unannounced.map((g) => g.id)).not.toContain('bpump-ogikubo');
    expect(schedule.rows.length + schedule.unannounced.length).toBe(dataset.gyms.length);
    expect(schedule.rows.length).toBeGreaterThanOrEqual(40);
  });

  it('各日のセルは営業判定と同じ時間・休業を返し、告知で変わる日に印を付ける', () => {
    const ogikubo = row('bpump-ogikubo')!;
    const cell = (date: string) => ogikubo.cells.find((c) => c.date === date)!;
    expect(cell('2026-12-29')).toMatchObject({ kind: 'special', label: '10:00〜21:00' });
    expect(cell('2026-12-30')).toMatchObject({ kind: 'closed', label: '休業' });
    expect(cell('2027-01-02')).toMatchObject({ kind: 'closed', label: '休業' });
    const runout = row('runout-nishikokubunji')!;
    expect(runout.cells.find((c) => c.date === '2026-12-31')?.kind).toBe('closed');
    expect(runout.cells.find((c) => c.date === '2027-01-04')?.kind).toBe('closed');
  });

  it('告知の無い日は通常（祝日は祝日）の営業時間を出し、定休日は「定休日」とする', () => {
    const tsudanuma = row('dbouldering-tsudanuma')!;
    for (const c of tsudanuma.cells) {
      const r = resolveDayHours(tsudanuma.gym, c.date, dataset.events);
      if (r.effectiveHours) {
        expect(c.label).toBe(`${r.effectiveHours.open}〜${r.effectiveHours.close}`);
      } else {
        expect(['休業', '定休日']).toContain(c.label);
      }
    }
  });

  it('日ごとの営業ジム数は、表の行のうち営業する（休業・定休日でない）数', () => {
    for (const day of schedule.days) {
      const open = schedule.rows.filter((r) => ['special', 'regular'].includes(r.cells.find((c) => c.date === day)!.kind)).length;
      expect(schedule.openCounts[day]).toBe(open);
    }
    expect(schedule.openCounts['2027-01-01']).toBeLessThan(schedule.openCounts['2026-12-28']);
  });

  it('行ごとに年末年始の告知の出典 URL を重複なく持つ', () => {
    const ogikubo = row('bpump-ogikubo')!;
    expect(ogikubo.sourceUrls.length).toBeGreaterThanOrEqual(1);
    expect(new Set(ogikubo.sourceUrls).size).toBe(ogikubo.sourceUrls.length);
    expect(row('runout-nishikokubunji')!.sourceUrls).toContain('https://runout.info/2026/12/05/2608/');
  });

  it('年末年始の期間の告知が1件も無ければ行は空', () => {
    const empty = buildYearEndSchedule(dataset.gyms, [], TODAY);
    expect(empty.rows).toHaveLength(0);
    expect(empty.unannounced).toHaveLength(dataset.gyms.length);
  });
});
