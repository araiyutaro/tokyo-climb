import { cleanup } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import EnGymPage from '@/app/en/gyms/[id]/page';
import GymPage from '../page';

const GYM_ID = 'dbouldering-kawasaki';

vi.mock('@/lib/year-end-unconfirmed', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/lib/year-end-unconfirmed')>();
  // 告知を登録して一覧から外したあとも、表示の決まりを確かめられるように固定する
  return {
    ...original,
    isYearEndUnconfirmed: (gymId: string, date: string) =>
      gymId === 'dbouldering-kawasaki' && date >= '2026-12-28' && date <= '2027-01-04',
  };
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

async function html(page: typeof GymPage | typeof EnGymPage, now: string) {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date(now));
  return renderToStaticMarkup(await page({ params: Promise.resolve({ id: GYM_ID }) }));
}

describe('年末年始の営業が未確認の日のジムのページ（サーバーの HTML）', () => {
  it('通常の時間だと書き、公式の告知を確かめるよう案内する', async () => {
    const text = await html(GymPage, '2026-12-30T03:00:00Z');
    expect(text).toContain('通常 10:00 – 23:00');
    expect(text).toContain('年末年始の営業は、公式サイトで確認できていません');
  });

  it('期間を過ぎたら、その日の営業時間に戻す', async () => {
    const text = await html(GymPage, '2027-02-02T03:00:00Z');
    expect(text).not.toContain('通常 10:00 – 23:00');
    expect(text).not.toContain('年末年始の営業は、公式サイトで確認できていません');
  });

  it('英語のページでも通常の時間だと書く', async () => {
    const text = await html(EnGymPage, '2026-12-30T03:00:00Z');
    expect(text).toContain('Usually 10:00 – 23:00 (holiday hours unconfirmed)');
  });
});
