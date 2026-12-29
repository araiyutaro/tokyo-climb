import { describe, expect, it } from 'vitest';
import { getAllClimbTips } from '../tips';
import { CLIMB_FEATURES } from '../features';
import { loadGymFacts } from '../gym-facts';
import { median, pickAdultDayPrice, pickUnlimitedMonthPass } from '../gym-price-helpers';

/**
 * 公式サイトで確かめていない一般論・誇張を、記事と特集で言い切らない。
 * ジム全体について書くときは、gym-facts.json で確認できた件数を使う。
 */
const UNSOURCED = [
  'ほとんどの都内ジム',
  '店舗が大半',
  '多くの人が',
  '多くのジム',
  '多くの店舗',
  'ジムのほとんど',
  'のが一般的です',
  '圧倒的',
  '最強',
  '劇的',
  '大幅に',
  '人が多い',
  '数年の継続トレーニング',
  '最短ルート',
  '最短で',
  '最も効率',
  '理想ペース',
  '激減',
  '数秒でパンプ',
  '本格ゾーン',
  '鉄則',
  '厳選',
  'すぐ元が取れ',
];

const content = [
  ...getAllClimbTips().map((t) => [t.slug, JSON.stringify(t)] as const),
  ...CLIMB_FEATURES.map((f) => [`feature:${f.slug}`, JSON.stringify(f)] as const),
];

describe('記事・特集に出典の無い一般論を書かない', () => {
  it.each(content)('%s', (_slug, text) => {
    for (const phrase of UNSOURCED) expect(text, phrase).not.toContain(phrase);
  });
});

describe('記事に書いた件数が gym-facts.json と合っている', () => {
  const facts = loadGymFacts();
  const text = content.map(([, t]) => t).join('');

  it('子どもも利用できるジム', () => {
    const checked = facts.filter((f) => f.kids);
    const n = checked.filter((f) => f.kids?.allowed === true).length;
    expect(text).toContain(`確認できた${checked.length}店のうち${n}店は子どもも利用できる`);
  });

  it('更衣室を確認できたジム', () => {
    const n = facts.filter((f) => f.lockerRoom === true).length;
    expect(text).toContain(`${facts.length}店のうち${n}店で更衣室を確認`);
  });

  it('レンタルシューズの料金を確認できたジム', () => {
    const n = facts.filter((f) => typeof f.rentalShoesYen === 'number').length;
    expect(text).toContain(`${facts.length}店のうち${n}店でレンタルシューズの料金を確認`);
  });
});

describe('初回ガイド（bouldering-first-time-guide）は料金をデータから書く', () => {
  const facts = loadGymFacts();
  const tip = getAllClimbTips().find((t) => t.slug === 'bouldering-first-time-guide')!;
  const text = JSON.stringify(tip);
  const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`;
  const sorted = (xs: number[]) => [...xs].sort((a, b) => a - b);

  it('出典の無い相場・割合・混雑の言い切りを書かない', () => {
    for (const phrase of ['大半', '相場', '6〜7割', '非常に多く', '段違い', '10倍', 'ゴールデンタイム', '共通利用できる場合が多い', '最も空いて', 'ラッシュ', 'ほとんど']) {
      expect(text, phrase).not.toContain(phrase);
    }
  });

  it('登録料・1日料金・シューズの幅と中央値が gym-facts.json と一致する', () => {
    const reg = sorted(facts.flatMap((f) => (f.registrationFeeYen != null ? [f.registrationFeeYen] : [])));
    const day = sorted(facts.flatMap((f) => { const p = pickAdultDayPrice(f); return p ? [p.amountYen] : []; }));
    const shoes = sorted(facts.flatMap((f) => (f.rentalShoesYen != null ? [f.rentalShoesYen] : [])));
    expect(text).toContain(`登録料は${reg.length}店で${yen(reg[0])}〜${yen(reg.at(-1)!)}（中央値${yen(median(reg))}）`);
    expect(text).toContain(`1日料金は${day.length}店で${yen(day[0])}〜${yen(day.at(-1)!)}（中央値${yen(median(day))}）`);
    expect(text).toContain(`シューズは${shoes.length}店で${yen(shoes[0])}〜${yen(shoes.at(-1)!)}（中央値${yen(median(shoes))}）`);
  });

  it('初回の合計（登録料＋1日料金＋シューズ）がデータと一致する', () => {
    const totals = sorted(facts.flatMap((f) => {
      const p = pickAdultDayPrice(f);
      return p && f.registrationFeeYen != null && f.rentalShoesYen != null ? [f.registrationFeeYen + p.amountYen + f.rentalShoesYen] : [];
    }));
    expect(text).toContain(`3つとも確認できた${totals.length}店では${yen(totals[0])}〜${yen(totals.at(-1)!)}（中央値${yen(median(totals))}）`);
  });
});

describe('マナー・ホールド替え・シューズの記事に出典の無い言い切りを書かない', () => {
  const slugs = ['climbing-gym-etiquette', 'hold-change-strategy', 'first-climbing-shoes-guide'];
  const banned = ['大半', '相場', '非常に', '賑わ', '鉄板', '1.2〜1.8万', '12,000円〜18,000円', '400円', '35〜40回', '半年〜1年', '嘘のように', '強烈', '混雑も落ち着'];

  it.each(slugs)('%s', (slug) => {
    const text = JSON.stringify(getAllClimbTips().find((t) => t.slug === slug));
    for (const phrase of banned) expect(text, phrase).not.toContain(phrase);
  });

  it('シューズの元を取る回数はレンタル料の中央値から計算する', () => {
    const shoes = loadGymFacts().flatMap((f) => (f.rentalShoesYen != null ? [f.rentalShoesYen] : []));
    const m = median(shoes);
    const text = JSON.stringify(getAllClimbTips().find((t) => t.slug === 'first-climbing-shoes-guide'));
    expect(text).toContain(`${shoes.length}店のレンタル料の中央値${m}円`);
    expect(text).toContain(`約${Math.ceil(10000 / m)}回`);
  });
});

describe('月パスの記事（bouldering-pass-and-budget-guide）は料金をデータから書く', () => {
  const facts = loadGymFacts();
  const text = JSON.stringify(getAllClimbTips().find((t) => t.slug === 'bouldering-pass-and-budget-guide'));
  const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`;

  it('出典の無い相場・言い切りを書かない', () => {
    for (const phrase of ['相場', '約2,200円', '鉄板', '14,000円', 'も多い', '優秀', '無駄がない', '月7回（週1.7回）']) {
      expect(text, phrase).not.toContain(phrase);
    }
  });

  it('月パスの幅・中央値と、元が取れる回数がデータと一致する', () => {
    const months = facts.flatMap((f) => { const m = pickUnlimitedMonthPass(f); return m ? [m.amountYen] : []; }).sort((a, b) => a - b);
    const days = facts.flatMap((f) => { const d = pickAdultDayPrice(f); return d ? [d.amountYen] : []; });
    const visits = facts.flatMap((f) => {
      const m = pickUnlimitedMonthPass(f);
      const d = pickAdultDayPrice(f);
      return m && d ? [Math.ceil(m.amountYen / d.amountYen)] : [];
    }).sort((a, b) => a - b);
    expect(text).toContain(`通い放題の月パスは${months.length}店で${yen(months[0])}〜${yen(months.at(-1)!)}（中央値${yen(median(months))}）`);
    expect(text).toContain(`1日料金の中央値は${yen(median(days))}`);
    expect(text).toContain(`${visits.length}店で月${visits[0]}〜${visits.at(-1)}回（中央値${median(visits)}回）`);
  });
});

describe('残っていた「多い」の言い切り', () => {
  const all = JSON.stringify(getAllClimbTips());

  it('出典の無い頻度の言い切りを書かない', () => {
    for (const phrase of ['最も多い失敗', '誰でも楽しめる', 'OKのジムが多い', '休業になることが多い', '通常営業するケースが多い', '載せているジムも多い']) {
      expect(all, phrase).not.toContain(phrase);
    }
  });

  it('子ども料金を載せているジムの件数がデータと一致する', () => {
    const facts = loadGymFacts().filter((f) => f.kids);
    const n = facts.filter((f) => f.prices.some((p) => p.audience === 'kids' || p.audience === 'junior')).length;
    expect(all).toContain(`${facts.length}店のうち${n}店は、公式サイトに子ども（小学生など）の料金を載せている`);
  });
});
