import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { buildEnGymDescription, summarizeWeeklyHoursEn } from '../en-gym-seo';
import { getGymFacts } from '../gym-facts';

const { gyms } = loadDataset();
const gymById = (id: string) => gyms.find((g) => g.id === id)!;
const describeGym = (id: string) => buildEnGymDescription(gymById(id), getGymFacts(id));

describe('summarizeWeeklyHoursEn', () => {
  const day = { open: '10:00', close: '23:00' };
  const weekend = { open: '10:00', close: '21:00' };

  it('同じ時間が続く曜日をまとめる', () => {
    expect(
      summarizeWeeklyHoursEn({ mon: day, tue: day, wed: day, thu: day, fri: day, sat: weekend, sun: weekend, holiday: weekend }),
    ).toBe('Mon–Fri 10:00–23:00, Sat–Sun & holidays 10:00–21:00');
  });

  it('全日同じなら daily とする', () => {
    expect(
      summarizeWeeklyHoursEn({ mon: day, tue: day, wed: day, thu: day, fri: day, sat: day, sun: day, holiday: day }),
    ).toBe('daily 10:00–23:00');
  });

  it('定休日と、祝日だけ違う時間を書く', () => {
    expect(
      summarizeWeeklyHoursEn({ mon: null, tue: day, wed: day, thu: day, fri: day, sat: day, sun: day, holiday: weekend }),
    ).toBe('Tue–Sun 10:00–23:00, holidays 10:00–21:00, closed Mon');
  });

  it('祝日が休みなら closed に入れる', () => {
    expect(
      summarizeWeeklyHoursEn({ mon: day, tue: day, wed: null, thu: day, fri: day, sat: day, sun: day, holiday: null }),
    ).toBe('Mon–Tue / Thu–Sun 10:00–23:00, closed Wed & holidays');
  });
});

describe('buildEnGymDescription', () => {
  it('都県名・料金・営業時間を入れる', () => {
    const text = describeGym('noborock-omiya');
    expect(text).toContain('Saitama');
    expect(text).not.toContain('Yokohama / Saitama / Chiba');
    expect(text).toContain('¥1,890');
    expect(text).toContain('¥2,190');
    expect(text).toContain('Mon–Fri 10:00–23:00');
  });

  it('会員とビジターで1日料金が違うジムでは、両方を出す', () => {
    const text = describeGym('bum-yokohama');
    expect(text).toContain('¥2,200');
    expect(text).toContain('¥3,500');
  });

  it('昭島のジムの英語名を、今の名前に合わせる', () => {
    expect(describeGym('moripark-sports-wall')).toContain('MORIPARK Sports Wall & Studio');
  });

  it('料金の記録が無いジムでは、料金を出さない', () => {
    expect(describeGym('moripark-sports-wall')).not.toContain('¥');
  });

  it('全ジムで、同じ決まり文句に頼らず、日本語が混ざらない', () => {
    for (const gym of gyms) {
      const text = describeGym(gym.id);
      expect(text, gym.id).not.toMatch(/Check live JST|undefined|null|[ぁ-んァ-ヶ一-龥]/);
    }
  });
});
