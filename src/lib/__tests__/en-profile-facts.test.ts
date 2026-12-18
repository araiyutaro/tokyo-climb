import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { loadGymProfiles } from '../gym-profiles';
import { getEnGymProfile } from '../i18n-en';

/**
 * 英語の紹介文が、日本語の掲載データ（gyms.json の最寄り駅、公式サイトで裏取りした
 * data/gym-profiles.json）から外れていないかを検査する。英語だけに誤りが残るのを防ぐ。
 */
describe('英語の紹介文と日本語データの整合', () => {
  const { gyms } = loadDataset();
  const jaProfiles = new Map(loadGymProfiles().map((p) => [p.gymId, p]));

  const walkMinutes = (text: string) => [...text.matchAll(/(\d+)\s*min/g)].map((m) => Number(m[1])).sort((a, b) => a - b);
  // バスの所要時間（「バス10分・下車徒歩3分」）も含めて、分数の並びを比べる。
  const jaMinutes = (text: string) => [...text.matchAll(/(\d+)\s*分/g)].map((m) => Number(m[1])).sort((a, b) => a - b);

  it('enStation の徒歩分数は、日本語の最寄り駅の分数と同じ', () => {
    const offenders = gyms
      .filter((g) => JSON.stringify(walkMinutes(getEnGymProfile(g).enStation)) !== JSON.stringify(jaMinutes(g.nearestStation)))
      .map((g) => `${g.id}: "${getEnGymProfile(g).enStation}" vs "${g.nearestStation}"`);
    expect(offenders).toEqual([]);
  });

  it('enHighlight に、公式に無い評価の決まり文句を使わない', () => {
    const banned =
      /\b(famous|loved|popular|best|most|top(?!-rope)|legendary|iconic|world-class|world cup[- –]caliber|olympic|mega|huge|massive|sprawling|premier|ultimate|classic|must-visit|hidden gem|friendly|lively|clean)\b/i;
    const offenders = gyms
      .map((g) => [g.id, getEnGymProfile(g).enHighlight] as const)
      .filter(([, text]) => banned.test(text))
      .map(([id, text]) => `${id}: ${text}`);
    expect(offenders).toEqual([]);
  });

  it('enHighlight の数字は、日本語の紹介文にある数字だけ', () => {
    const offenders = gyms.flatMap((g) => {
      const ja = jaProfiles.get(g.id);
      const source = ja ? [ja.summary, ...ja.wallHighlights, ja.bestFor ?? ''].join(' ') : g.nearestStation;
      const sourceNumbers = new Set([...source.normalize('NFKC').matchAll(/\d+/g)].map((m) => m[0]));
      return [...getEnGymProfile(g).enHighlight.matchAll(/\d+/g)]
        .map((m) => m[0])
        .filter((n) => !sourceNumbers.has(n))
        .map((n) => `${g.id}: ${n}`);
    });
    expect(offenders).toEqual([]);
  });

  it('日本語で誤りと確認した記載を、英語でも使わない', () => {
    const text = (id: string) => {
      const gym = gyms.find((g) => g.id === id)!;
      const p = getEnGymProfile(gym);
      return `${p.enStation} ${p.enHighlight}`;
    };
    // https://underground-climb.com/ 「2023年1月にMOON BOARDを解体したため、現在は設置されていません」
    expect(text('underground-jujo')).not.toMatch(/moon ?board/i);
    // https://q-roche.com/ 「全13面のボルダリングエリア」。リード壁の記載なし
    expect(text('qroche-matsudo')).not.toMatch(/\blead\b/i);
    // https://www.d-b-c.jp/top/kasukabe/ 店舗前 10 台＋第二 P 15 台。無料の記載なし
    expect(text('dbouldering-kasukabe')).not.toMatch(/35|free parking/i);
  });
});
