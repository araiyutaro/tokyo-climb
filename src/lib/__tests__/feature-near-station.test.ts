import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import { filterGymsByFeature, getClimbFeatureBySlug } from '../features';

const { gyms } = loadDataset();
const feature = getClimbFeatureBySlug('near-station')!;
const ids = filterGymsByFeature(feature, gyms).map((g) => g.id);

describe('特集「駅から徒歩5分以内」', () => {
  it('徒歩の秒数や駅直結で案内している店舗も載せる', () => {
    expect(ids).toContain('beta-akebonobashi'); // 曙橋駅 A1出口 徒歩20秒
    expect(ids).toContain('dbouldering-hachioji'); // 八王子駅 南口直結
  });

  it('徒歩6分以上の店舗と、バス停からの分数だけが短い店舗は載せない', () => {
    for (const id of ['boulders-adachi', 'rocky-ryogoku', 'nextgen-niiza', 'pump1-kawaguchi', 'monolithe-kawagoe', 'bigrock-hiyoshi']) {
      expect(ids, id).not.toContain(id);
    }
  });

  it('載せる条件の説明に、駅直結と秒の表記を含める', () => {
    expect(feature.lead).toContain('駅直結');
    expect(feature.points.join()).toContain('駅直結');
  });
});
