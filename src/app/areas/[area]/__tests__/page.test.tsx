import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import AreaPage from '../page';
import { AREA_OPTIONS } from '@/lib/schema';
import { AREA_SEO_META } from '@/lib/seo';
import { loadGymProfiles } from '@/lib/gym-profiles';
import { summarizeProfileLead } from '@/lib/gym-group-insights';
import { loadDataset } from '@/lib/data';

afterEach(cleanup);

describe('/areas/[area]', () => {
  it.each(AREA_OPTIONS.map((a) => a.id))('%s: エリアの比較と、各ジムの紹介文の冒頭を出す', async (area) => {
    const { container } = render(await AreaPage({ params: Promise.resolve({ area }) }));
    const text = container.textContent ?? '';
    expect(screen.getByRole('heading', { level: 2, name: `${AREA_SEO_META[area].label}のジムを比べる` })).toBeTruthy();
    const areaGymIds = new Set(loadDataset().gyms.filter((g) => g.area === area).map((g) => g.id));
    for (const profile of loadGymProfiles().filter((p) => areaGymIds.has(p.gymId))) {
      expect(text).toContain(summarizeProfileLead(profile.summary));
    }
  });

  it('中心の駅から近い順の比較表を出し、ジムのページへリンクする', async () => {
    render(await AreaPage({ params: Promise.resolve({ area: 'akiba-east' }) }));
    const heading = screen.getByRole('heading', { level: 2, name: '秋葉原駅から近いボルダリングジム' });
    const section = heading.closest('section')!;
    const links = [...section.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    expect(links[0]).toBe('/gyms/bpump-akiba');
    expect(section.textContent).toContain('2,420円');
    expect(section.textContent).toContain('直線距離');
  });

  it('多摩: 八王子駅の表を出し、土日だけの料金に「土日」と添える', async () => {
    render(await AreaPage({ params: Promise.resolve({ area: 'tama' }) }));
    const section = screen.getByRole('heading', { level: 2, name: '八王子駅から近いボルダリングジム' }).closest('section')!;
    expect(section.textContent).toContain('1,980円（土日）');
    expect(section.textContent).toContain('2,300円');
  });

  it('駅別の表が複数あっても、料金の注記は最後の表の下に 1 回だけ出す', async () => {
    render(await AreaPage({ params: Promise.resolve({ area: 'tama' }) }));
    const notes = screen.getAllByText(/料金は大人の通常料金です/);
    expect(notes).toHaveLength(1);
    expect(notes[0].closest('section')!.textContent).toContain('町田駅から近いボルダリングジム');
  });

  it('中央線は、吉祥寺駅から最も近いジムが三鷹駅前にあることを紹介文で伝える', () => {
    expect(AREA_SEO_META['chuo-west'].lead).toMatch(/吉祥寺駅.*三鷹駅前/);
  });

  it('エリアの紹介文に根拠のない評価語を使わない', () => {
    for (const meta of Object.values(AREA_SEO_META)) {
      expect(meta.lead).not.toMatch(/名門|実力派|愛され|激戦区|遠征価値|網羅|抜群/);
    }
  });
});
