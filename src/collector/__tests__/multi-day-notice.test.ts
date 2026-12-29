import { describe, expect, it } from 'vitest';
import type { WeeklyHours } from '@/lib/schema';
import { extractScheduleEventsFromArticle } from '../text-extractor';

const weekday = { open: '07:00', close: '23:00' };
const weekend = { open: '10:00', close: '21:00' };
const regularHours: WeeklyHours = {
  mon: weekday,
  tue: weekday,
  wed: weekday,
  thu: weekday,
  fri: weekday,
  sat: weekend,
  sun: weekend,
  holiday: weekend,
};
const ref = new Date('2026-12-29T00:00:00Z');

const summarize = (events: ReturnType<typeof extractScheduleEventsFromArticle>) =>
  events.map((e) => [e.type, e.startDate, e.endDate, e.specialHours ? `${e.specialHours.open}-${e.specialHours.close}` : null]);

describe('日ごとに時短と休業が並ぶホールド替えの告知', () => {
  // https://boulcom.jp/post-1086/（2026-12-29 確認）
  const boulcom = {
    title: '【東京店】1/17(日) 営業時間変更、1/18(月)1/19(火)休業のお知らせ',
    url: 'https://boulcom.jp/post-1086/',
    body: 'BOULCOM東京店では、ホールド外し・ホールド替えのため 下記日程で営業時間の変更を行います。 1/17 ホールド外しのため 15:00 左壁（強傾斜側）close 17:00 完全閉店 1/18,19 ホールド替えのため終日休業 ご来店の際はご注意ください。',
  };
  const boulcomContext = { gymId: 'boulcom-tokyo', sourceLabel: '公式サイトRSS', storeKeyword: '東京', regularHours };

  it('早じまいの日は時短、終日休業の日は休業にする', () => {
    const events = extractScheduleEventsFromArticle(boulcom, boulcomContext, ref);
    expect(summarize(events)).toEqual([
      ['hours_change', '2027-01-17', '2027-01-17', '10:00-17:00'],
      ['hold_change_full', '2027-01-18', '2027-01-19', null],
    ]);
    expect(new Set(events.map((e) => e.id)).size).toBe(2);
  });

  it('題名の日付に誤記があっても、本文の日付を使う', () => {
    const events = extractScheduleEventsFromArticle(
      {
        title: '【川崎店】12/20(日) 営業時間変更、12/21(月)11/22(火)休業のお知らせ',
        url: 'https://boulcom.jp/post-1085/',
        body: 'BOULCOM川崎店では、ホールド外し・ホールド替えのため 下記日程で営業時間の変更を行います。 12/20 ホールド外しのため 15:00 奥壁close 17:00 完全閉店 12/21,22 ホールド替えのため終日休業',
      },
      { ...boulcomContext, gymId: 'boulcom-kawasaki', storeKeyword: '川崎' },
      ref,
    );
    expect(summarize(events)).toEqual([
      ['hours_change', '2026-12-20', '2026-12-20', '10:00-17:00'],
      ['hold_change_full', '2026-12-21', '2026-12-22', null],
    ]);
  });

  it('「終日閉店」と、読点で並べた 2 日間も休業として読み取る', () => {
    const events = extractScheduleEventsFromArticle(
      {
        title: '【川崎店】10/25(日) 営業時間変更、10/26(月)10/27(火)休業のお知らせ',
        url: 'https://boulcom.jp/post-1064/',
        body: 'BOULCOM川崎店では、ホールド外し・ホールド替えのため 下記日程で営業時間の変更を行います。 10/25（日） ホールド外しのため 15:00 奥壁close 17:00 閉店 10/26（月）、10/27（火） ホールド替えのため終日閉店 10/28（水）〜 通常営業',
      },
      { ...boulcomContext, gymId: 'boulcom-kawasaki', storeKeyword: '川崎' },
      new Date('2026-10-20T00:00:00Z'),
    );
    expect(summarize(events)).toEqual([
      ['hours_change', '2026-10-25', '2026-10-25', '10:00-17:00'],
      ['hold_change_full', '2026-10-26', '2026-10-27', null],
    ]);
  });

  it('一部の壁だけのセット予定は、休業にも時短にもしない', () => {
    const events = extractScheduleEventsFromArticle(
      {
        title: '2F RIGHT セット',
        url: 'https://pump-climbing.com/gym/bpump2/',
        body: '2F RIGHTをルートチェンジ！ 12月21日(月) 20:00- ホールド外し開始 12月22日(火) 18:00- 1DAY SET OPEN',
      },
      { gymId: 'bpump-yokohama', sourceLabel: '公式サイトRSS', regularHours },
      ref,
    );
    expect(events.map((e) => e.type)).toEqual(['hold_change_partial']);
  });

  // https://b-camp.jp/shinbashi/route/888/（2026-12-29 確認）
  const shinbashiContext = { gymId: 'basecamp-shinbashi', sourceLabel: '公式サイトRSS', regularHours };
  const shinbashiExpected = [
    ['hours_change', '2027-01-17', '2027-01-17', '10:00-18:00'],
    ['hold_change_full', '2027-01-18', '2027-01-18', null],
    ['hours_change', '2027-01-19', '2027-01-19', '18:00-23:00'],
  ];

  it.each([
    [
      'RSS の本文',
      'ROUTE SET INFORMATION 1月のセットインフォです ーーーーー 1/17(日) 18:00CLOSE ホールド外し作業のため 1/18(月) 臨時休業日 1/19(火) ラインセットリニューアル OPEN 18:00 〜 CLOSE 23:00 ーーーーー 1/16は新年会開催予定です',
    ],
    [
      'ページの本文',
      '【1/17(日) 18:00close】【1/18(月) 終日close】【1/19(火) 18:00OPEN】 新橋セットインフォメーション ## 1/17(日) ⚠️18:00close⚠️ ホールド外し作業のため # 1/18(月) ⚠️臨時休業日⚠️ # 1/19(火) ラインセットリニューアル🚪 OPEN 18:00 〜 CLOSED 23:00',
    ],
  ])('休業明けに遅く開く日の営業時間も読み取る（%s）', (_, body) => {
    const events = extractScheduleEventsFromArticle(
      { title: '1月全面ホールド替えのお知らせ', url: 'https://b-camp.jp/shinbashi/route/888/', body },
      shinbashiContext,
      ref,
    );
    expect(summarize(events)).toEqual(shinbashiExpected);
  });

  it('通常の営業時間が分からないときは、早じまいの日を作らず休業日だけにする', () => {
    const events = extractScheduleEventsFromArticle(boulcom, { ...boulcomContext, regularHours: undefined }, ref);
    expect(summarize(events)).toEqual([['hold_change_full', '2027-01-18', '2027-01-19', null]]);
  });

  it('休業の期間だけを書いた告知は、従来どおり 1 件にする', () => {
    const events = extractScheduleEventsFromArticle(
      {
        title: '【調布店】全面ホールド替えによる休業のお知らせ',
        url: 'https://www.westrock-climbing.com/news/123',
        body: '2026年11月30日（月）～12月4日（金）の5日間、全面ホールド替えのため休業いたします。',
      },
      { gymId: 'westrock-chofu', sourceLabel: '公式サイトRSS', regularHours },
      new Date('2026-11-24T00:00:00Z'),
    );
    expect(summarize(events)).toEqual([['hold_change_full', '2026-11-30', '2026-12-04', null]]);
  });

  it('予定と関係のない記事からは何も作らない', () => {
    expect(
      extractScheduleEventsFromArticle(
        { title: 'スタッフ紹介', url: 'https://example.com/a', body: '新しいスタッフが入りました。' },
        shinbashiContext,
        ref,
      ),
    ).toEqual([]);
  });
});
