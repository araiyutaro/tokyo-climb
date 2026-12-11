import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import type { Gym } from '../schema';
import { EN_GYM_PROFILES } from '../i18n-en';
import { GYM_EDITORIAL_PROFILES } from '../gym-profiles';

/**
 * 各ジムの公式サイトで確認した値を固定する回帰テスト（確認日 2026-12-11）。
 * 値を変えるときは、出典ページを取得し直してからテストとデータを一緒に更新する。
 */
const gyms = new Map(loadDataset().gyms.map((g) => [g.id, g]));

function gym(id: string): Gym {
  const g = gyms.get(id);
  if (!g) throw new Error(`gym not found: ${id}`);
  return g;
}

describe('住所', () => {
  // https://www.d-b-c.jp/top/hachioji/ 「〒192-0083 東京都八王子市旭町 1-12 八王子オーパ6F JR八王子駅南口デッキ直結」
  it('Dボルダリング八王子: 八王子オーパ 6F', () => {
    expect(gym('dbouldering-hachioji').address).toContain('八王子オーパ6F');
    expect(EN_GYM_PROFILES['dbouldering-hachioji'].enStation).toContain('OPA 6F');
    expect(JSON.stringify(GYM_EDITORIAL_PROFILES['dbouldering-hachioji'])).not.toContain('5F');
  });

  // https://www.d-b-c.jp/top/yokohama/ 「〒220-0004 神奈川県横浜市西区北幸2丁目2-1 ハマボールビルディング6階601区画」
  it('Dボルダリング横浜: ハマボールビルディング 6F', () => {
    expect(gym('dbouldering-yokohama').address).toContain('ハマボールビルディング6F');
  });
});

describe('最寄駅', () => {
  it.each([
    // https://www.d-b-c.jp/top/tachikawa/ 「立川駅徒歩4分、立川南駅徒歩2分」
    ['dbouldering-tachikawa', '立川駅 徒歩4分 / 立川南駅 徒歩2分'],
    // https://noborock-climbing.com/program/takadanobaba/ 「高田馬場駅徒歩4分！」「駅の出口は、JR早稲田口」
    ['noborock-takadanobaba', '高田馬場駅 早稲田口 徒歩4分'],
    // https://pump-climbing.com/gym/pump2/ ACCESS 欄「JR「中野島駅」徒歩10分」
    ['pump2-kawasaki', '中野島駅 徒歩10分'],
    // https://b-camp.jp/shinbashi/ 「新橋駅徒歩8分、内幸町駅徒歩5分、御成門駅徒歩5分」
    ['basecamp-shinbashi', '内幸町駅・御成門駅 徒歩5分 / 新橋駅 徒歩8分'],
  ])('%s: %s', (id, station) => {
    expect(gym(id).nearestStation).toBe(station);
  });

  it('PUMP2 川崎: 英語版と紹介文も徒歩10分', () => {
    expect(EN_GYM_PROFILES['pump2-kawasaki'].enStation).toContain('10 min walk');
    expect(JSON.stringify(GYM_EDITORIAL_PROFILES['pump2-kawasaki'])).not.toContain('徒歩8分');
  });
});

describe('公式サイトの URL', () => {
  // 店舗ページに住所がある: 調布「東京都調布市富士見町1-20-3」、府中「東京都府中市分梅町5-9-1」
  it('WESTROCK は店舗ごとのページを指す', () => {
    expect(gym('westrock-chofu').links.website).toBe('https://www.westrock-climbing.com/intro_chofu/');
    expect(gym('westrock-fuchu').links.website).toBe('https://www.westrock-climbing.com/intro_fuchu/');
  });
});
