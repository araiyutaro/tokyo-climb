import { describe, it, expect } from 'vitest';
import {
  extractDateRanges,
  extractSpecialHours,
  extractScheduleEventFromArticle,
} from '../text-extractor';

describe('extractDateRanges', () => {
  const refDate = new Date('2026-11-24T00:00:00Z');

  it('parses full Japanese date range across month boundary', () => {
    const ranges = extractDateRanges(
      '全面ホールド替えのため、2026年11月30日（月）～12月4日（金）はお休みとなります。',
      refDate,
    );
    expect(ranges).toEqual([{ startDate: '2026-11-30', endDate: '2026-12-04' }]);
  });

  it('parses slash-formatted range without explicit year and handles Dec->Jan rollover', () => {
    const decRef = new Date('2026-12-20T00:00:00Z');
    const ranges = extractDateRanges('年末年始休業のお知らせ：12/30(水)〜1/2(土)', decRef);
    expect(ranges).toEqual([{ startDate: '2026-12-30', endDate: '2027-01-02' }]);
  });

  it('parses single Japanese date with day-of-week', () => {
    const ranges = extractDateRanges('11月26日（木）20:00〜 2F B Wallホールド外し', refDate);
    expect(ranges).toEqual([{ startDate: '2026-11-26', endDate: '2026-11-26' }]);
  });

  it('parses consecutive days joined by ・', () => {
    const ranges = extractDateRanges('11月28日・29日 Climbing Shoes Summit開催', refDate);
    expect(ranges).toEqual([{ startDate: '2026-11-28', endDate: '2026-11-29' }]);
  });
});

describe('extractSpecialHours', () => {
  it('extracts HH:MM range from Japanese shortening notice', () => {
    expect(extractSpecialHours('イベント準備のため 13:00〜19:00 の時短営業となります')).toEqual({
      open: '13:00',
      close: '19:00',
    });
    expect(extractSpecialHours('営業時間変更：10:00 - 18:30')).toEqual({
      open: '10:00',
      close: '18:30',
    });
  });

  it('returns undefined when no valid time range exists', () => {
    expect(extractSpecialHours('通常通り営業いたします')).toBeUndefined();
  });

  it('does not treat a temporary closure window as special opening hours', () => {
    expect(
      extractSpecialHours('11/5（木）に貸切利用のため、18:30～20:30の間は閉店とさせていただきます。'),
    ).toBeUndefined();
    expect(
      extractSpecialHours('マットメンテナンスのため、13:00～16:00までご利用できません。'),
    ).toBeUndefined();
  });
});

describe('extractScheduleEventFromArticle', () => {
  const refDate = new Date('2026-11-24T00:00:00Z');

  it('classifies full hold change closure', () => {
    const ev = extractScheduleEventFromArticle(
      {
        title: '【調布店】全面ホールド替えによる休業のお知らせ',
        body: '2026年11月30日（月）～12月4日（金）の5日間、全面ホールド替えのため休業いたします。',
        url: 'https://www.westrock-climbing.com/news/123',
        publishedAt: '2026-11-20T00:00:00Z',
      },
      { gymId: 'westrock-chofu', sourceLabel: '公式サイトRSS', storeKeyword: '調布' },
      refDate,
    );

    expect(ev).not.toBeNull();
    expect(ev?.type).toBe('hold_change_full');
    expect(ev?.startDate).toBe('2026-11-30');
    expect(ev?.endDate).toBe('2026-12-04');
  });

  it('skips multi-store article that does not match storeKeyword', () => {
    const ev = extractScheduleEventFromArticle(
      {
        title: '【調布店】全面ホールド替えによる休業のお知らせ',
        body: '2026年11月30日（月）～12月4日（金）は調布店お休みです。',
        url: 'https://www.westrock-climbing.com/news/123',
        publishedAt: '2026-11-20T00:00:00Z',
      },
      { gymId: 'westrock-fuchu', sourceLabel: '公式サイトRSS', storeKeyword: '府中' },
      refDate,
    );

    expect(ev).toBeNull();
  });

  it('classifies partial hold change when wall set does not close whole gym', () => {
    const ev = extractScheduleEventFromArticle(
      {
        title: '2F壁ホールド替えのお知らせ',
        body: '11月26日（木）は2F壁のホールド外し・セットを行います。他エリアは通常営業です。',
        url: 'https://pump-climbing.com/gym/akiba/news/456',
        publishedAt: '2026-11-22T00:00:00Z',
      },
      { gymId: 'bpump-akiba', sourceLabel: '公式サイトRSS' },
      refDate,
    );

    expect(ev?.type).toBe('hold_change_partial');
    expect(ev?.startDate).toBe('2026-11-26');
  });

  it('classifies hours_change and attaches specialHours', () => {
    const ev = extractScheduleEventFromArticle(
      {
        title: '12月5日 時短営業のお知らせ',
        body: '12月5日（土）はイベント準備のため 10:00〜18:00 の時短営業となります。',
        url: 'https://example.com/hours',
        publishedAt: '2026-11-24T00:00:00Z',
      },
      { gymId: 'bpump-ogikubo', sourceLabel: '公式サイトRSS' },
      refDate,
    );

    expect(ev?.type).toBe('hours_change');
    expect(ev?.specialHours).toEqual({ open: '10:00', close: '18:00' });
  });

  it('ignores irrelevant blog posts with no schedule keywords', () => {
    const ev = extractScheduleEventFromArticle(
      {
        title: '新作チョークバッグ入荷しました！',
        body: '11月24日より店頭にて販売開始です。ぜひチェックしてください。',
        url: 'https://example.com/shop',
        publishedAt: '2026-11-24T00:00:00Z',
      },
      { gymId: 'bpump-ogikubo', sourceLabel: '公式サイトRSS' },
      refDate,
    );

    expect(ev).toBeNull();
  });

  it('ignores WordPress RSS footer when matching storeKeyword', () => {
    const ev = extractScheduleEventFromArticle(
      {
        title: '【東京店】11/5(木) 貸切利用に伴う営業時間変更のお知らせ',
        body: 'BOULCOM東京店では11/5（木）に貸切利用のため、18:30～20:30の間は閉店とさせていただきます。The post 【東京店】11/5(木) 貸切利用に伴う営業時間変更のお知らせ first appeared on BOULCOM（ボルコム）公式サイト | 東京・川崎のボルダリングジム.',
        url: 'https://boulcom.jp/post-1072/',
        publishedAt: '2026-11-02T00:00:00Z',
      },
      { gymId: 'boulcom-kawasaki', sourceLabel: '公式サイトRSS', storeKeyword: '川崎' },
      refDate,
    );

    expect(ev).toBeNull();
  });
});

describe('日ごとの営業時間と休業が混ざった告知', () => {
  // Base Camp 江戸川橋の公式告知（https://b-camp.jp/edogawabashi/pickup/1368/、2026-12-11 確認）。
  // 先頭の日付（12/28 は通常営業）を休業にしてはいけない。
  const article = {
    title: '2026-2027 年末年始営業時間',
    url: 'https://b-camp.jp/edogawabashi/pickup/1368/',
    body: '【年末年始営業時間のお知らせ】 いつもご利用いただき誠にありがとうございます。 年末年始の営業時間についてご案内します。 12月28日(月)12:00〜23:00 12月29日(火)10:00〜21:00 12月30日(水)10:00〜21:00 12/31(木)臨時休業 1/1(金)臨時休業 1/2(土)10:00〜21:00 1/3(日)10:00〜21:00 1/4(月)12:00〜23:00',
  };
  const context = { gymId: 'basecamp-edogawabashi', sourceLabel: '公式サイト' };
  const ref = new Date('2026-12-11T00:00:00Z');

  it('休業の語が付いた日付を休業日にする', () => {
    const ev = extractScheduleEventFromArticle(article, context, ref);
    expect(ev?.type).toBe('closed');
    expect(ev?.startDate).toBe('2026-12-31');
    expect(ev?.endDate).toBe('2026-12-31');
  });

  it('休業の語がどの日付にも付いていなければ、休業イベントを作らない', () => {
    const ev = extractScheduleEventFromArticle(
      {
        ...article,
        body: '年末年始の営業時間です。臨時休業はありません。 12月28日(月)12:00〜23:00 12月29日(火)10:00〜21:00 1/2(土)10:00〜21:00',
      },
      context,
      ref,
    );
    expect(ev).toBeNull();
  });

  it('休業期間だけを書いた告知は従来どおり期間全体を休業にする', () => {
    const ev = extractScheduleEventFromArticle(
      { title: '年末年始休業のお知らせ', url: 'https://example.com/a', body: '12/30(水)〜1/2(土)は年末年始休業です。' },
      context,
      ref,
    );
    expect(ev?.type).toBe('closed');
    expect(ev?.startDate).toBe('2026-12-30');
    expect(ev?.endDate).toBe('2027-01-02');
  });
});
