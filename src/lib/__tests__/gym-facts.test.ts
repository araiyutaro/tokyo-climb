import { describe, expect, it } from 'vitest';
import { GymFactsSchema } from '../schema';
import { buildGymFactRows, buildGymFactsSourceLabel, getGymFacts, loadGymFacts } from '../gym-facts';
import { loadDataset } from '../data';

const sample = {
  gymId: 'example-gym',
  checkedAt: '2026-12-18',
  sourceUrls: ['https://example-gym.jp/price/'],
  registrationFeeYen: 1650,
  prices: [
    { audience: 'adult' as const, plan: 'day' as const, amountYen: 2200, labelJa: '一般 1日' },
    { audience: 'student' as const, plan: 'day' as const, amountYen: 1870, labelJa: '学生 1日' },
    { audience: 'adult' as const, plan: 'evening' as const, amountYen: 1760, labelJa: '一般 ナイト（20時以降）' },
  ],
  rentalShoesYen: 330,
  rentalChalkYen: 0,
  taxIncluded: true,
  disciplines: ['boulder' as const, 'lead' as const],
  kids: { allowed: true, conditionJa: '小学生以上、保護者同伴' },
  shower: false,
  parking: true,
};

describe('GymFactsSchema', () => {
  it('出典と確認日のある料金・設備の記録は通る', () => {
    expect(GymFactsSchema.parse(sample).prices).toHaveLength(3);
  });

  it('出典が無い、金額が負・小数、未知の区分は弾く', () => {
    expect(GymFactsSchema.safeParse({ ...sample, sourceUrls: [] }).success).toBe(false);
    expect(GymFactsSchema.safeParse({ ...sample, registrationFeeYen: -1 }).success).toBe(false);
    expect(GymFactsSchema.safeParse({ ...sample, rentalShoesYen: 330.5 }).success).toBe(false);
    expect(GymFactsSchema.safeParse({ ...sample, checkedAt: '2026/12/18' }).success).toBe(false);
    expect(
      GymFactsSchema.safeParse({
        ...sample,
        prices: [{ audience: 'everyone', plan: 'day', amountYen: 2200, labelJa: '一般' }],
      }).success,
    ).toBe(false);
  });
});

describe('buildGymFactRows', () => {
  it('日本語: 登録料・料金・レンタル・設備を、公式の表記と金額で並べる', () => {
    const rows = buildGymFactRows(GymFactsSchema.parse(sample), 'ja');
    expect(rows).toEqual([
      { label: '初回登録料', value: '1,650円' },
      { label: '一般 1日', value: '2,200円' },
      { label: '学生 1日', value: '1,870円' },
      { label: '一般 ナイト（20時以降）', value: '1,760円' },
      { label: 'レンタルシューズ', value: '330円' },
      { label: 'レンタルチョーク', value: '無料' },
      { label: '登れる壁', value: 'ボルダー、リード' },
      { label: '子どもの利用', value: '小学生以上、保護者同伴' },
      { label: 'シャワー', value: 'なし' },
      { label: '駐車場', value: 'あり' },
    ]);
  });

  it('英語: 英語の見出しがある料金だけを円記号で並べる（区分からは組み立てない）', () => {
    const withEn = {
      ...sample,
      prices: [{ ...sample.prices[0], labelEn: 'Adult day pass' }, sample.prices[1]],
    };
    const rows = buildGymFactRows(GymFactsSchema.parse(withEn), 'en');
    expect(rows.slice(0, 3)).toEqual([
      { label: 'First-time registration fee', value: '¥1,650' },
      { label: 'Adult day pass', value: '¥2,200' },
      { label: 'Rental shoes', value: '¥330' },
    ]);
    expect(rows).toContainEqual({ label: 'Rental chalk', value: 'Free' });
    expect(rows).toContainEqual({ label: 'Climbing', value: 'Bouldering, Lead' });
    expect(rows).toContainEqual({ label: 'Kids', value: 'Conditions apply (see the official site)' });
  });

  it('子どもの利用: 公式の条件があればその原文を、無ければ可・不可を出す', () => {
    const base = { gymId: 'x', checkedAt: '2026-12-18', sourceUrls: ['https://x.jp/'], prices: [] };
    const row = (kids: object) => buildGymFactRows(GymFactsSchema.parse({ ...base, kids }), 'ja')[0].value;
    expect(row({ allowed: false, conditionJa: '中学生以上から利用可能です' })).toBe('中学生以上から利用可能です');
    expect(row({ allowed: true })).toBe('可');
    const en = (kids: object) => buildGymFactRows(GymFactsSchema.parse({ ...base, kids }), 'en')[0].value;
    expect(en({ allowed: true })).toBe('Allowed');
    expect(en({ allowed: false })).toBe('Not allowed');
    expect(en({ allowed: false, conditionJa: '中学生以上から利用可能です' })).toBe(
      'Conditions apply (see the official site)',
    );
    expect(row({ allowed: false })).toBe('不可');
  });

  it('記録の無い項目は行を出さない', () => {
    const rows = buildGymFactRows(
      GymFactsSchema.parse({ gymId: 'x', checkedAt: '2026-12-18', sourceUrls: ['https://x.jp/'], prices: [], rentalShoesYen: 300 }),
      'ja',
    );
    expect(rows).toEqual([{ label: 'レンタルシューズ', value: '300円' }]);
  });
});

describe('buildGymFactsSourceLabel', () => {
  it('税の扱いと確認日を 1 文で示す', () => {
    expect(buildGymFactsSourceLabel(GymFactsSchema.parse(sample), 'ja')).toBe(
      '金額は税込。2026年12月18日に公式サイトで確認',
    );
    expect(buildGymFactsSourceLabel(GymFactsSchema.parse({ ...sample, taxIncluded: undefined }), 'en')).toBe(
      'Checked on the official site on 2026-12-18',
    );
  });
});

describe('data/gym-facts.json（実データ）', () => {
  const facts = loadGymFacts();
  const gyms = new Map(loadDataset().gyms.map((g) => [g.id, g]));

  it('掲載中のジムだけを指し、同じジムが 2 回出ない', () => {
    const ids = facts.map((f) => f.gymId);
    expect(ids.filter((id) => !gyms.has(id))).toEqual([]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('出典 URL は、そのジムの公式サイトと同じドメイン', () => {
    const base = (url: string) => new URL(url).hostname.replace(/^www\./, '');
    const offenders = facts.flatMap((f) => {
      const official = base(gyms.get(f.gymId)!.links.website);
      return f.sourceUrls.filter((u) => base(u) !== official).map((u) => `${f.gymId}: ${u}`);
    });
    expect(offenders).toEqual([]);
  });

  it('どの記録にも、表示できる事実が 1 つ以上ある', () => {
    expect(facts.filter((f) => buildGymFactRows(f, 'ja').length === 0).map((f) => f.gymId)).toEqual([]);
  });

  it('金額は 100,000 円未満で、1 回利用の料金は 300 円以上', () => {
    const odd = facts.flatMap((f) =>
      f.prices
        .filter((p) => p.amountYen >= 100000 || (p.plan !== 'month' && p.amountYen < 300))
        .map((p) => `${f.gymId}: ${p.labelJa} ${p.amountYen}`),
    );
    expect(odd).toEqual([]);
  });

  it('掲載 82 店舗のうち 60 店舗以上に、料金の記録がある', () => {
    expect(facts.filter((f) => f.prices.length > 0).length).toBeGreaterThanOrEqual(60);
  });

  it('getGymFacts は記録の無いジムで null を返す', () => {
    expect(getGymFacts('no-such-gym')).toBeNull();
  });
});

describe('B-PUMP 荻窪の料金（2025年2月改定）', () => {
  it('月会員は、共通ページではなく店舗の料金表の金額を載せる', () => {
    const month = (id: string) => getGymFacts(id)?.prices.find((p) => p.plan === 'month' && p.audience === 'adult')?.amountYen;
    expect(month('bpump-ogikubo')).toBe(15950);
    expect(month('bpump-akiba')).toBe(14960);
  });
});

describe('設備の追加確認（2026-12-22）', () => {
  it('Dボルダリング津田沼: 専用駐車場がある（近隣駐車場ご案内）', () => {
    const f = getGymFacts('dbouldering-tsudanuma');
    expect(f?.parking).toBe(true);
    expect(f?.sourceUrls).toContain(
      'https://www.d-b-c.jp/tsudanuma-news/%e8%bf%91%e9%9a%a3%e9%a7%90%e8%bb%8a%e5%a0%b4%e3%81%94%e6%a1%88%e5%86%85/',
    );
  });

  it('NOBOROCK新宿: 「全店舗更衣室・空調完備。」で更衣室あり', () => {
    const f = getGymFacts('noborock-shinjuku');
    expect(f?.lockerRoom).toBe(true);
    expect(f?.sourceUrls).toContain('https://noborock-climbing.com/');
  });
});
