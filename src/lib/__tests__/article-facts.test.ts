import { describe, expect, it } from 'vitest';
import { loadDataset } from '../data';
import { CLIMB_FEATURES } from '../features';
import { getAllClimbTips } from '../tips';

const featuresText = JSON.stringify(CLIMB_FEATURES);
const tipsText = JSON.stringify(getAllClimbTips());
const gyms = loadDataset().gyms;
const countByChain = (chain: string) => gyms.filter((g) => g.chain === chain).length;

describe('記事本文は公式サイトと掲載データに合わせる', () => {
  it('ROCKY は系列の全店舗数ではなく掲載店舗数として書く', () => {
    // B-PUMP は公式サイトの店舗案内で全5店舗と確認済みなので、ROCKY の特集だけを見る
    expect(JSON.stringify(CLIMB_FEATURES.find((f) => f.slug === 'rocky'))).not.toContain('全5店舗');
    expect(featuresText).toContain(`掲載${countByChain('ROCKY')}店舗`);
  });

  it('ROCKY 品川の最寄駅は天王洲アイル駅', () => {
    expect(featuresText).not.toContain('北品川駅');
    expect(featuresText).toContain('天王洲アイル駅');
  });

  it.each(['Base Camp', 'D.Bouldering'])('%s の店舗数は掲載データの件数と一致する', (chain) => {
    const total = countByChain(chain);
    expect(featuresText).not.toContain('首都圏18店舗');
    expect(featuresText).toContain(`掲載${total}店舗`);
  });

  it('独立系ジムの件数表記は掲載データと一致する', () => {
    const total = countByChain('独立系');
    expect(featuresText).not.toContain('21選');
    expect(featuresText).toContain(`独立系ジム${total}店舗`);
  });

  it('D ボルダリング立川を立川駅徒歩5分と書かない', () => {
    expect(tipsText).not.toContain('立川駅徒歩5分');
  });

  it('BOULCOM を 24 時間対応と書かない', () => {
    expect(tipsText).not.toContain('会員24時間対応');
  });

  it('D.Bouldering を追加料金なしの全店共通パスとして紹介しない', () => {
    expect(tipsText).not.toContain('NOBOROCK・ROCKY・D.Bouldering等');
    expect(tipsText).toContain('他店舗の月パスを見せると通日1,100円');
  });

  it('B-PUMP は 2 店舗目以降も登録料がかかる店舗があると書く', () => {
    expect(tipsText).not.toContain('B-PUMP各店、NOBOROCK各店');
    expect(tipsText).toContain('B-PUMP荻窪は他のPUMP店の登録者1,100円');
  });

  it('月パスとシューズレンタルの相場は確認できた範囲で書く', () => {
    expect(tipsText).not.toContain('13,000〜15,500円');
    expect(tipsText).not.toContain('13,000〜15,000円');
    expect(tipsText).not.toContain('350〜500円');
    // 2026-12-26 に公式サイトで確認した 71 店舗のレンタルシューズは 0〜550 円（0 円は貸出無料の the FACTORY）
    expect(tipsText).toContain('0円〜550円');
  });
  it('公式サイトで裏が取れなかった言い回しを記事に戻さない', () => {
    for (const phrase of ['国際大会規格', '関東最大級', 'どのジムにも男女別の更衣室', '置きシューズロッカー', '（16cm〜）', '6大リード施設']) {
      expect(tipsText, phrase).not.toContain(phrase);
    }
  });
});
