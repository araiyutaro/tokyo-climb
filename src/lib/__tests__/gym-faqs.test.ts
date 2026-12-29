import { describe, expect, it } from 'vitest';
import { buildGymFaqs, summarizeWeeklyHours } from '../gym-faqs';
import { loadDataset } from '../data';
import { getGymFacts } from '../gym-facts';
import { GymFactsSchema, type Gym } from '../schema';

const open = (o: string, c: string) => ({ open: o, close: c });

const gym = {
  id: 'example-gym',
  name: 'サンプルジム',
  area: 'shinjuku',
  prefecture: '東京都',
  address: '東京都新宿区1-2-3',
  nearestStation: '新宿駅 徒歩5分',
  regularHours: {
    mon: null,
    tue: open('12:00', '23:00'),
    wed: open('12:00', '23:00'),
    thu: open('12:00', '23:00'),
    fri: open('12:00', '23:00'),
    sat: open('10:00', '21:00'),
    sun: open('10:00', '21:00'),
    holiday: open('10:00', '20:00'),
  },
  links: { website: 'https://example-gym.jp/', scheduleUrl: 'https://example-gym.jp/news/' },
  collector: { adapter: 'html-news', feedUrl: 'https://example-gym.jp/news/' },
} as unknown as Gym;

const facts = GymFactsSchema.parse({
  gymId: 'example-gym',
  checkedAt: '2026-12-18',
  sourceUrls: ['https://example-gym.jp/price/'],
  registrationFeeYen: 1650,
  prices: [
    { audience: 'student', plan: 'day', amountYen: 1870, labelJa: '学生 1日' },
    { audience: 'adult', plan: 'weekdayDay', amountYen: 2200, labelJa: '一般 平日 1日' },
  ],
  rentalShoesYen: 330,
  taxIncluded: true,
  kids: { allowed: true, conditionJa: '小学生以上、保護者同伴' },
  parking: false,
});

describe('summarizeWeeklyHours', () => {
  it('同じ営業時間の続く曜日をまとめ、定休日と祝日を分けて書く', () => {
    expect(summarizeWeeklyHours(gym.regularHours)).toBe(
      '火〜金 12:00〜23:00、土日 10:00〜21:00、祝日 10:00〜20:00、月曜定休（祝日は祝日の営業時間）',
    );
  });

  it('定休日をはさんで同じ営業時間になる曜日は、1 つにまとめて書く', () => {
    const r = open('12:00', '22:00');
    const w = open('10:00', '21:00');
    expect(
      summarizeWeeklyHours({ mon: r, tue: r, wed: null, thu: r, fri: r, sat: w, sun: w, holiday: w }),
    ).toBe('月火・木金 12:00〜22:00、土日 10:00〜21:00、祝日 10:00〜21:00、水曜定休（祝日は祝日の営業時間）');
  });

  it('毎日同じなら「毎日」と書く', () => {
    const daily = open('10:00', '23:00');
    expect(
      summarizeWeeklyHours({ mon: daily, tue: daily, wed: daily, thu: daily, fri: daily, sat: daily, sun: daily, holiday: daily }),
    ).toBe('毎日 10:00〜23:00');
  });
});

describe('buildGymFaqs', () => {
  const faqs = buildGymFaqs(gym, facts);
  const answer = (q: RegExp) => faqs.find((f) => q.test(f.question))?.answer ?? '';

  it('アクセス: 最寄り駅・住所と、公式の駐車場の案内を答える', () => {
    expect(answer(/アクセス/)).toBe(
      'サンプルジムの最寄り駅は「新宿駅 徒歩5分」、住所は「東京都新宿区1-2-3」です。公式サイトによると専用の駐車場はありません。',
    );
  });

  it('営業時間: 曜日ごとの営業時間と定休日を答える', () => {
    expect(answer(/営業時間/)).toBe(
      'サンプルジムの通常の営業時間は、火〜金 12:00〜23:00、土日 10:00〜21:00、祝日 10:00〜20:00、月曜定休（祝日は祝日の営業時間）です。',
    );
  });

  it('初めての料金: 登録料・一般の1日料金・レンタルシューズを、確認日と税の扱いつきで答える', () => {
    expect(answer(/初めて/)).toBe(
      'サンプルジムを初めて利用するときは、初回登録料 1,650円と利用料（一般 平日 1日 2,200円など）がかかります。レンタルシューズは 330円です（税込、2026年12月18日に公式サイトで確認）。',
    );
  });

  it('初めての料金: 初回向けのパックがあれば、その名称と金額も答える', () => {
    const withPack = { ...facts, firstTimePack: { amountYen: 2970, labelJa: '初回パック' } };
    expect(buildGymFaqs(gym, withPack).find((f) => /初めて/.test(f.question))?.answer).toBe(
      'サンプルジムを初めて利用するときは、初回登録料 1,650円と利用料（一般 平日 1日 2,200円など）がかかります。レンタルシューズは 330円です。初回向けの「初回パック」は 2,970円です（税込、2026年12月18日に公式サイトで確認）。',
    );
  });

  it('子ども: 公式の案内の条件を答える', () => {
    expect(answer(/子ども/)).toBe('サンプルジムの子どもの利用について、公式サイトの案内は次のとおりです。小学生以上、保護者同伴。');
  });

  it('ホールド替え: 予定の取り込み元を答える', () => {
    expect(answer(/ホールド替え/)).toBe(
      'サンプルジムのホールド替え・臨時休業の予定は、公式サイト（example-gym.jp）のお知らせから自動で取り込み、このページの予定欄に表示しています。',
    );
  });

  it('子どもの利用が「可」だけで条件の原文が無いときは、質問を出さない（公式で確認してくださいとしか答えられないため）', () => {
    const plain = { ...facts, kids: { allowed: true } };
    expect(buildGymFaqs(gym, plain).some((f) => /子ども/.test(f.question))).toBe(false);
    const no = { ...facts, kids: { allowed: false } };
    expect(buildGymFaqs(gym, no).find((f) => /子ども/.test(f.question))?.answer).toBe(
      'サンプルジムの公式サイトでは、子どもは利用できないと案内されています。',
    );
  });

  it('料金・設備の記録が無いジムでは、料金と子どもの質問を出さない', () => {
    const questions = buildGymFaqs(gym, null).map((f) => f.question);
    expect(questions.some((q) => /初めて|子ども/.test(q))).toBe(false);
    expect(questions).toHaveLength(3);
  });

  it('自動収集しないジムでは、手作業で確認している告知元を答える', () => {
    const manual = { ...gym, collector: { adapter: 'manual-only' }, links: { website: 'https://www.instagram.com/example/' } } as Gym;
    expect(buildGymFaqs(manual, null).find((f) => /ホールド替え/.test(f.question))?.answer).toBe(
      'サンプルジムのホールド替え・臨時休業の予定は、公式の告知（instagram.com）を確認して、このページの予定欄に載せています。',
    );
  });
});

describe('全ジムの FAQ（実データ）', () => {
  const { gyms } = loadDataset();

  it('営業時間以外の回答が、別のチェーンや独立系の 3 店舗以上で同じ文面にならない', () => {
    const owners = new Map<string, Gym[]>();
    for (const g of gyms) {
      for (const f of buildGymFaqs(g, getGymFacts(g.id))) {
        if (f.question.includes('営業時間')) continue; // 営業時間はデータそのもので、同じ時間のジムは同じ文になる
        const key = f.answer.split(g.name).join('');
        owners.set(key, [...(owners.get(key) ?? []), g]);
      }
    }
    const offenders = [...owners]
      .filter(([, list]) => list.length >= 3)
      .filter(([, list]) => {
        const chains = new Set(list.map((g) => g.chain ?? '独立系'));
        return chains.size > 1 || chains.has('独立系');
      })
      .map(([s, list]) => `${list.length}: ${s}`);
    expect(offenders).toEqual([]);
  });

  it('どのジムにも 3 問以上あり、回答にジム名が入っている', () => {
    for (const g of gyms) {
      const faqs = buildGymFaqs(g, getGymFacts(g.id));
      expect(faqs.length, g.id).toBeGreaterThanOrEqual(3);
      for (const f of faqs) expect(f.answer.startsWith(g.name), `${g.id}: ${f.question}`).toBe(true);
    }
  });
});
