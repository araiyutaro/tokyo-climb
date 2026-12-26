import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import FeaturePage from '../page';
import { CLIMB_FEATURES, filterGymsByFeature } from '@/lib/features';
import { loadGymProfiles } from '@/lib/gym-profiles';
import { summarizeProfileLead } from '@/lib/gym-group-insights';
import { loadDataset } from '@/lib/data';

afterEach(cleanup);

const UNSUPPORTED =
  /最高峰|最多|広大|名店|玄人|聖地|最大級|圧倒的|不動|大人気|人気を誇|本格派|抜群|厳選|トップクラス|非常に高い|充実|大量|評判|最適|確実|完備|平山ユージ|共通の会員|共通会員|全店共通|ほぼすべて/;

describe('/features/[slug]', () => {
  it.each(CLIMB_FEATURES.map((f) => f.slug))('%s: 掲載ジムの比較と、各ジムの紹介文の冒頭を出す', async (slug) => {
    const feature = CLIMB_FEATURES.find((f) => f.slug === slug)!;
    const { container } = render(await FeaturePage({ params: Promise.resolve({ slug }) }));
    const text = container.textContent ?? '';
    expect(
      screen.getByRole('heading', { level: 2, name: `${feature.groupLabel}のジムを比べる` }),
    ).toBeTruthy();
    const ids = new Set(filterGymsByFeature(feature, loadDataset().gyms).map((g) => g.id));
    for (const profile of loadGymProfiles().filter((p) => ids.has(p.gymId))) {
      expect(text).toContain(summarizeProfileLead(profile.summary));
    }
  });

  it.each(CLIMB_FEATURES.map((f) => f.slug))('%s: 根拠のない評価語や未確認の断定を使わない', (slug) => {
    const feature = CLIMB_FEATURES.find((f) => f.slug === slug)!;
    const text = JSON.stringify(feature);
    expect(text).not.toMatch(UNSUPPORTED);
  });

  it('全店同額のときは、店名を並べずに同額と書く', async () => {
    const { container } = render(await FeaturePage({ params: Promise.resolve({ slug: 'noborock' }) }));
    const text = container.textContent ?? '';
    expect(text).toContain('8店舗とも1,890円');
    expect(text).not.toContain('いちばん安いのは');
    expect(screen.getByRole('heading', { level: 2, name: 'NOBOROCKの店舗別の営業時間と料金' })).toBeTruthy();
  });

  it('Base Camp 入間をリード壁のある店舗として挙げない（掲載データはボルダーとトップロープ）', () => {
    const f = CLIMB_FEATURES.find((x) => x.slug === 'basecamp-dbouldering')!;
    expect(JSON.stringify(f)).not.toMatch(/入間[^。]*リード/);
  });

  it('レンタル料金を掲載データの範囲外で書かない', () => {
    const text = JSON.stringify(CLIMB_FEATURES);
    expect(text).not.toContain('300〜500円前後');
    expect(text).not.toContain('100〜300円前後');
  });

  it('駅チカ特集はバス下車後の徒歩分数を駅からの徒歩として数えない', () => {
    const f = CLIMB_FEATURES.find((x) => x.slug === 'near-station')!;
    const names = filterGymsByFeature(f, loadDataset().gyms).map((g) => g.id);
    expect(names).not.toContain('nextgen-niiza');
    expect(names).not.toContain('pump1-kawaguchi');
    expect(names).toContain('noborock-machida');
  });
});
