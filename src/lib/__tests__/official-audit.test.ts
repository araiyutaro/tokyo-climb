import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';
import type { Gym } from '../schema';
import { EN_GYM_PROFILES } from '../i18n-en';
import { loadGymProfiles } from '../gym-profiles';

const GYM_EDITORIAL_PROFILES = Object.fromEntries(loadGymProfiles().map((p) => [p.gymId, p]));
import { resolveDayHours } from '../schedule';

/**
 * 各ジムの公式サイトで確認した値を固定する回帰テスト（確認日 2026-12-11）。
 * 値を変えるときは、出典ページを取得し直してからテストとデータを一緒に更新する。
 */
const dataset = loadDataset();
const gyms = new Map(dataset.gyms.map((g) => [g.id, g]));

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
    // https://www.rockyclimbing.com/ryougoku/ 「都営大江戸線蔵前駅から徒歩9分 都営大江戸線両国駅から徒歩10分 JR総武線両国駅東口から徒歩15分」
    ['rocky-ryogoku', '蔵前駅 徒歩9分 / 都営両国駅 徒歩10分 / JR両国駅東口 徒歩15分'],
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

describe('最寄駅: 2・3 組目', () => {
  it.each([
    // https://b-camp.jp/iruma/access/ 「西武池袋線 武蔵藤沢駅より徒歩１３分」
    ['basecamp-iruma', '武蔵藤沢駅 徒歩13分'],
    // https://noborock-climbing.com/program/omiya/ 「大宮駅徒歩 3 分。東口を出て高島屋方面に。」
    ['noborock-omiya', '大宮駅 東口 徒歩3分'],
    // https://pump-climbing.com/gym/pump1/ 「赤羽駅よりバス10分～徒歩3分。」（川口元郷駅の記載は無い）
    ['pump1-kawaguchi', '赤羽駅からバス10分・下車徒歩3分'],
    // https://www.nextgen-bouldering.com/アクセス 「＋ 徒歩5分 新座駅からバスで5分 清瀬駅からバスで15分 志木駅からバスで15分」
    ['nextgen-niiza', 'JR武蔵野線 新座駅からバス5分・下車徒歩5分'],
    // https://www.d-b-c.jp/top/tsunashima/ 「綱島駅から徒歩2分」（新綱島駅の記載は無い）
    ['dbouldering-tsunashima', '綱島駅 徒歩2分'],
    // 公式トップ「アクセス 西立川駅から徒歩５分」
    ['camelopardalis-nishitachikawa', '西立川駅 徒歩5分'],
    // https://www.d-b-c.jp/top/honatsugi/ 「アミューあつぎ2F 本厚木駅徒歩3分」
    ['dbouldering-honatsugi', '本厚木駅 徒歩3分'],
    // https://www.d-b-c.jp/top/nishihachioji/ 「NSビルB1F 西八王子駅から徒歩5分」
    ['dbouldering-nishihachioji', 'JR中央線 西八王子駅 徒歩5分'],
    // https://stonemagic.jp/access/ 「JR横浜線「淵野辺駅」南口より徒歩15分」
    ['stonemagic-sagamihara', '淵野辺駅 南口 徒歩15分'],
    // https://q-roche.com/about/ 「「馬橋駅」より徒歩12分」「「新松戸駅」より徒歩15分」
    ['qroche-matsudo', '新松戸駅 徒歩15分 / 馬橋駅 徒歩12分'],
  ])('%s: %s', (id, station) => {
    expect(gym(id).nearestStation).toBe(station);
  });

  it('英語版・紹介文にも修正前の徒歩分数を残さない', () => {
    expect(EN_GYM_PROFILES['basecamp-iruma'].enStation).toContain('13 min');
    expect(EN_GYM_PROFILES['noborock-omiya'].enStation).toContain('3 min');
    expect(EN_GYM_PROFILES['pump1-kawaguchi'].enStation).not.toContain('Kawaguchi-Motogo');
    expect(EN_GYM_PROFILES['camelopardalis-nishitachikawa'].enStation).toContain('5 min');
    expect(EN_GYM_PROFILES['dbouldering-honatsugi'].enStation).toContain('3 min');
    expect(EN_GYM_PROFILES['dbouldering-nishihachioji'].enStation).toContain('5 min');
    expect(EN_GYM_PROFILES['stonemagic-sagamihara'].enStation).toContain('15 min');
    expect(EN_GYM_PROFILES['qroche-matsudo'].enStation).toContain('15 min walk from Shin-Matsudo');
    const profiles = JSON.stringify(GYM_EDITORIAL_PROFILES);
    for (const stale of ['川口元郷駅から徒歩約12分', '淵野辺駅から徒歩12分', '新松戸駅徒歩14分', '西立川駅から徒歩10分', '新綱島駅徒歩4分', '本厚木駅東口徒歩5分', '西八王子駅南口徒歩3分', '大宮駅東口から徒歩4分', '大宮駅東口徒歩4分']) {
      expect(profiles).not.toContain(stale);
    }
  });
});

describe('名称・住所: 2・3 組目', () => {
  // https://www.rockyclimbing.com/inzai/ 「印西店 - ROCKY Climbing & Fitness Gym」「千葉県印西市原1-2 BIGHOPモール棟2F」
  it('ROCKY 印西: 公式に無い「MEGA」を付けない', () => {
    const g = gym('rocky-inzai');
    expect(g.name).toBe('ROCKY 印西');
    expect(g.address).toBe('千葉県印西市原1-2 BIGHOPモール棟2F');
  });

  // https://www.noseclimbinggym.com/blank-4 「東京都町田市南つくし野3-1-3 CKすずかけ台 2F」
  it('NOSE 町田: CKすずかけ台 2F', () => {
    expect(gym('nose-machida').address).toBe('東京都町田市南つくし野3-1-3 CKすずかけ台2F');
  });

  // https://climbing-spider.com/kuraimingu/ 「〒106-0047 東京都港区南麻布1-3-16‐1階」（ビル名の記載は無い）
  it('SPIDER: 公式に無いビル名を書かない', () => {
    expect(gym('spider-azabujuban').address).toBe('東京都港区南麻布1-3-16 1F');
  });
});

describe('営業時間: 2・3 組目', () => {
  const range = (id: string, day: keyof Gym['regularHours']) => {
    const r = gym(id).regularHours[day];
    return r ? `${r.open}-${r.close}` : null;
  };

  // https://beta-climbing.com/hours 「新宿店 年中無休 ２４時間」
  it('BETA 曙橋: 年中無休・24時間', () => {
    for (const day of ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun', 'holiday'] as const) {
      expect(range('beta-akebonobashi', day)).toBe('00:00-24:00');
    }
    expect(gym('beta-akebonobashi').notes).toContain('24時間');
  });

  // 公式カレンダー画像（2026年12月）「月 - 金 (Weekdays) : 2pm - 10pm」、水曜は「18時OPEN / Open at 6pm」、
  // 月曜（12/7・14・21）と金曜（12/4・11・18・25）は「休業 Closed」
  it('SPIDER: 水曜は18時〜22時、月曜・金曜は休業', () => {
    expect(range('spider-azabujuban', 'wed')).toBe('18:00-22:00');
    expect(range('spider-azabujuban', 'mon')).toBeNull();
    expect(range('spider-azabujuban', 'fri')).toBeNull();
    expect(range('spider-azabujuban', 'tue')).toBe('14:00-22:00');
    expect(range('spider-azabujuban', 'sat')).toBe('06:00-19:00');
  });

  // https://www.d-b-c.jp/top/kasukabe/ 「＜都度利用受付時間＞ 平日 14時～22時 （LO 21:00） 土日祝 9時～18時 （LO 17:00）」
  it('Dボルダリング春日部: 都度利用は平日14〜22時、土日祝9〜18時', () => {
    expect(range('dbouldering-kasukabe', 'mon')).toBe('14:00-22:00');
    expect(range('dbouldering-kasukabe', 'fri')).toBe('14:00-22:00');
    expect(range('dbouldering-kasukabe', 'sat')).toBe('09:00-18:00');
    expect(range('dbouldering-kasukabe', 'sun')).toBe('09:00-18:00');
  });
});

/**
 * 年末年始（2026-12-28〜2027-01-04）の営業。各ジムの公式告知の本文で確認した分だけ（確認日 2026-12-11）。
 * 2026-12-13 の追加分は、画像だけの告知も画像を取得して目視で確認した。
 */
describe('年末年始の営業（公式告知）', () => {
  const day = (id: string, date: string) => {
    const r = resolveDayHours(gym(id), date, dataset.events);
    return r.effectiveHours ? `${r.effectiveHours.open}-${r.effectiveHours.close}` : 'closed';
  };

  it.each([
    // B-PUMP 荻窪「📌12月29日 10:00-21:00」「📌12月30日～1月2日 休業」「📌1月3日 10:00-21:00」「📌1月4日 13:00-23:00」
    ['bpump-ogikubo', '2026-12-29', '10:00-21:00'],
    ['bpump-ogikubo', '2026-12-30', 'closed'],
    ['bpump-ogikubo', '2027-01-02', 'closed'],
    ['bpump-ogikubo', '2027-01-03', '10:00-21:00'],
    ['bpump-ogikubo', '2027-01-04', '13:00-23:00'],
    // B-PUMP 横浜「30日(水)は短縮営業11:00 – 19:00 31日(木)は終日休業」
    ['bpump-yokohama', '2026-12-30', '11:00-19:00'],
    ['bpump-yokohama', '2026-12-31', 'closed'],
    // NOBOROCK 渋谷「【年末年始営業】 12/30(水) 10:00 – 22:00 12/31(木) 10:00 – 22:00 1/1(金) 10:00 – 22:00 1/2(土) 10:00 – 22:00」
    ['noborock-shibuya', '2026-12-30', '10:00-22:00'],
    ['noborock-shibuya', '2027-01-01', '10:00-22:00'],
    // NOBOROCK 新宿・池袋・町田・浅草・大宮「12/30(水) 13:00 – 19:00 12/31(木) 13:00 – 19:00 1/1(金) 13:00 – 19:00 1/2(土) 13:00 – 19:00」
    ['noborock-shinjuku', '2026-12-31', '13:00-19:00'],
    ['noborock-ikebukuro', '2027-01-01', '13:00-19:00'],
    ['noborock-machida', '2026-12-30', '13:00-19:00'],
    ['noborock-asakusa', '2027-01-02', '13:00-19:00'],
    ['noborock-omiya', '2026-12-30', '13:00-19:00'],
    // NOBOROCK 高田馬場「12/30(水) 13:00 open – 19:00 close 12/31(木) 13:00 open – 19:00 close 1/1(金) close 1/2(土) 13:00 open – 19:00 close」
    ['noborock-takadanobaba', '2026-12-31', '13:00-19:00'],
    ['noborock-takadanobaba', '2027-01-01', 'closed'],
    ['noborock-takadanobaba', '2027-01-02', '13:00-19:00'],
    // NOBOROCK 溝ノ口「【年末年始営業】 12/30(水) – 1/3(日) close」
    ['noborock-mizonokuchi', '2026-12-30', 'closed'],
    ['noborock-mizonokuchi', '2027-01-03', 'closed'],
    // WESTROCK 調布・府中「12月29日 （火） 10:00～18:00 … 1月3日 （日） 10:00～18:00」「12月28日 （月） 通常営業 (13:00～23:00）」
    ['westrock-chofu', '2026-12-28', '13:00-23:00'],
    ['westrock-chofu', '2026-12-29', '10:00-18:00'],
    ['westrock-fuchu', '2027-01-01', '10:00-18:00'],
    ['westrock-fuchu', '2027-01-03', '10:00-18:00'],
    // Base Camp 江戸川橋「12月28日(月)12:00〜23:00 12月29日(火)10:00〜21:00 12月30日(水)10:00〜21:00 12/31(木)臨時休業 1/1(金)臨時休業 1/2(土)10:00〜21:00」
    ['basecamp-edogawabashi', '2026-12-28', '12:00-23:00'],
    ['basecamp-edogawabashi', '2026-12-29', '10:00-21:00'],
    ['basecamp-edogawabashi', '2026-12-31', 'closed'],
    ['basecamp-edogawabashi', '2027-01-01', 'closed'],
    ['basecamp-edogawabashi', '2027-01-02', '10:00-21:00'],
    // Rocklands 葛西「12/28（月）〜30（水）：12:00〜21:00」「12/31（木）〜1/3（日）：全館休業」「1/4（月）より通常営業」
    ['rocklands-kasai', '2026-12-29', '12:00-21:00'],
    ['rocklands-kasai', '2027-01-03', 'closed'],
    ['rocklands-kasai', '2027-01-04', '12:00-23:00'],
    // 三鷹ジム「28日（月）|13:00〜25:00」「29日（火）|13:00〜25:00」「30日（水）|10:00〜25:00」「31日（木）|10:00〜25:00」
    ['mitaka-gym', '2026-12-28', '13:00-25:00'],
    // 三鷹ジム 2026-12-23 の告知「12月26日（土）・27日（日）は17:00までの短縮営業」、画像「1/1〜1/3 有人 10:00〜・無人 〜25:00」
    ['mitaka-gym', '2026-12-26', '10:00-17:00'],
    ['mitaka-gym', '2026-12-27', '10:00-17:00'],
    ['mitaka-gym', '2027-01-01', '10:00-25:00'],
    ['mitaka-gym', '2027-01-02', '10:00-25:00'],
    ['mitaka-gym', '2027-01-03', '10:00-25:00'],
    ['mitaka-gym', '2027-01-04', '13:00-25:00'],
    // 三鷹ジム 1月の営業案内「1月27日（水）・28日（木）両日とも22:00閉店」「1月30日（土）スタッフ在店：12:00〜19:00 夜間無人営業：19:00〜25:00」
    ['mitaka-gym', '2027-01-27', '13:00-22:00'],
    ['mitaka-gym', '2027-01-28', '13:00-22:00'],
    ['mitaka-gym', '2027-01-30', '12:00-25:00'],
    // カメロパルダリス 1月カレンダー画像「5(火)臨時休業・6(水)18時オープン」
    ['camelopardalis-nishitachikawa', '2027-01-05', 'closed'],
    ['camelopardalis-nishitachikawa', '2027-01-06', '18:00-22:30'],
    // Base Camp 新宿「1/20（水）1/21(木)はエアコン清掃のため」画像「13:00-23:00」
    ['basecamp-shinjuku', '2027-01-20', '13:00-23:00'],
    ['basecamp-shinjuku', '2027-01-21', '13:00-23:00'],
    // キューロッシュ松戸 12月カレンダー画像: 28日（月）は「休」の印が無く「はじめての LEAD Lesson 28日(月) 13:00~14:30」。時間は公式の平日営業時間
    ['qroche-matsudo', '2026-12-28', '13:00-23:00'],
    ['mitaka-gym', '2026-12-31', '10:00-25:00'],
    // ランナウト「●冬季休業 2026年12月31日～2027年1月4日まで。」
    ['runout-nishikokubunji', '2026-12-31', 'closed'],
    ['runout-nishikokubunji', '2027-01-04', 'closed'],
    // Dボルダリング津田沼「28日〜31日は 休日営業10:00〜20:00 となります」（28日は定休日の月曜）
    ['dbouldering-tsudanuma', '2026-12-28', '10:00-20:00'],
    ['dbouldering-tsudanuma', '2026-12-31', '10:00-20:00'],
    // SPIDER 12月カレンダー画像「1/4(月)までお休み。1/5(火)から営業」（12/28〜1/4 の帯）
    ['spider-azabujuban', '2026-12-29', 'closed'],
    ['spider-azabujuban', '2027-01-03', 'closed'],
    // ---- 以下は 2026-12-13 に各ジムの公式告知（画像は目視）で確認した分 ----
    // Dボルダリング綱島 年末年始の告知画像「12/29〜31 10:00〜21:00、1/1 11:00〜20:00、1/2 休業、1/3 11:30〜20:00」
    ['dbouldering-tsunashima', '2026-12-28', '10:00-23:00'],
    ['dbouldering-tsunashima', '2026-12-29', '10:00-21:00'],
    ['dbouldering-tsunashima', '2026-12-30', '10:00-21:00'],
    ['dbouldering-tsunashima', '2026-12-31', '10:00-21:00'],
    ['dbouldering-tsunashima', '2027-01-01', '11:00-20:00'],
    ['dbouldering-tsunashima', '2027-01-02', 'closed'],
    ['dbouldering-tsunashima', '2027-01-03', '11:30-20:00'],
    // プロジェクト横浜 年末年始の告知画像「12/29・30 13:00〜21:00、12/31 13:00〜19:00、1/1・1/2 休業、1/3 13:00〜19:00、1/4 定休、1/5 通常」
    ['project-yokohama', '2026-12-28', 'closed'],
    ['project-yokohama', '2026-12-29', '13:00-21:00'],
    ['project-yokohama', '2026-12-30', '13:00-21:00'],
    ['project-yokohama', '2026-12-31', '13:00-19:00'],
    ['project-yokohama', '2027-01-01', 'closed'],
    ['project-yokohama', '2027-01-02', 'closed'],
    ['project-yokohama', '2027-01-03', '13:00-19:00'],
    ['project-yokohama', '2027-01-04', 'closed'],
    // Dボルダリング船橋「12月カレンダー」画像「12/31 20:00 閉店、1/1 9:00 開店・21:00 閉店」
    ['dbouldering-funabashi', '2026-12-31', '10:00-20:00'],
    ['dbouldering-funabashi', '2027-01-01', '09:00-21:00'],
    // Dボルダリング本厚木 告知画像「12/31 10:00〜18:00、1/1 元日休業、1/2・1/3 10:00〜18:00、1/4 10:00〜22:00」
    ['dbouldering-honatsugi', '2026-12-31', '10:00-18:00'],
    ['dbouldering-honatsugi', '2027-01-01', 'closed'],
    ['dbouldering-honatsugi', '2027-01-02', '10:00-18:00'],
    ['dbouldering-honatsugi', '2027-01-03', '10:00-18:00'],
    ['dbouldering-honatsugi', '2027-01-04', '10:00-22:00'],
    // カメロパルダリス 営業カレンダー画像「12/30・31・1/1・1/2 お休み」（12/28 は定休の月曜、1/3 は 9:00〜20:00）
    ['camelopardalis-nishitachikawa', '2026-12-28', 'closed'],
    ['camelopardalis-nishitachikawa', '2026-12-30', 'closed'],
    ['camelopardalis-nishitachikawa', '2026-12-31', 'closed'],
    ['camelopardalis-nishitachikawa', '2027-01-01', 'closed'],
    ['camelopardalis-nishitachikawa', '2027-01-02', 'closed'],
    ['camelopardalis-nishitachikawa', '2027-01-03', '09:00-20:00'],
    // Base Camp 年末年始の営業時間表（新宿）「12/28 10〜23、12/29・30 10〜22、12/31・1/1 臨時休業、1/2 10〜20、1/3 10〜22」
    ['basecamp-shinjuku', '2026-12-28', '10:00-23:00'],
    ['basecamp-shinjuku', '2026-12-29', '10:00-22:00'],
    ['basecamp-shinjuku', '2026-12-30', '10:00-22:00'],
    ['basecamp-shinjuku', '2026-12-31', 'closed'],
    ['basecamp-shinjuku', '2027-01-01', 'closed'],
    ['basecamp-shinjuku', '2027-01-02', '10:00-20:00'],
    ['basecamp-shinjuku', '2027-01-03', '10:00-22:00'],
    // Base Camp 新橋 年末年始の営業時間表「12/28 10〜23、12/29・30 10〜21、12/31 10〜19、1/1・1/2 12:00〜18:30、1/3 10〜21」
    ['basecamp-shinbashi', '2026-12-28', '10:00-23:00'],
    ['basecamp-shinbashi', '2026-12-29', '10:00-21:00'],
    ['basecamp-shinbashi', '2026-12-30', '10:00-21:00'],
    ['basecamp-shinbashi', '2026-12-31', '10:00-19:00'],
    ['basecamp-shinbashi', '2027-01-01', '12:00-18:30'],
    ['basecamp-shinbashi', '2027-01-02', '12:00-18:30'],
    ['basecamp-shinbashi', '2027-01-03', '10:00-21:00'],
    // Base Camp 年末年始の営業時間表（錦糸町）「12/28 12〜23、12/29・30 10〜21、12/31・1/1 臨時休業、1/2・1/3 10〜21」
    ['basecamp-kinshicho', '2026-12-28', '12:00-23:00'],
    ['basecamp-kinshicho', '2026-12-29', '10:00-21:00'],
    ['basecamp-kinshicho', '2026-12-30', '10:00-21:00'],
    ['basecamp-kinshicho', '2026-12-31', 'closed'],
    ['basecamp-kinshicho', '2027-01-01', 'closed'],
    ['basecamp-kinshicho', '2027-01-02', '10:00-21:00'],
    // Base Camp 年末年始の営業時間表（入間）「12/28 12:30〜22:30、12/29・30 10〜20、12/31・1/1 臨時休業、1/2・1/3 10〜20」
    ['basecamp-iruma', '2026-12-28', '12:30-22:30'],
    ['basecamp-iruma', '2026-12-29', '10:00-20:00'],
    ['basecamp-iruma', '2026-12-30', '10:00-20:00'],
    ['basecamp-iruma', '2026-12-31', 'closed'],
    ['basecamp-iruma', '2027-01-01', 'closed'],
    ['basecamp-iruma', '2027-01-02', '10:00-20:00'],
    ['basecamp-iruma', '2027-01-03', '10:00-20:00'],
    // Base Camp 東村山 年末年始の営業時間表「12/28 14:00〜22:30、12/29・30 10〜20、12/31〜1/2 臨時休業、1/3 10〜20」
    ['basecamp-higashimurayama', '2026-12-28', '14:00-22:30'],
    ['basecamp-higashimurayama', '2026-12-29', '10:00-20:00'],
    ['basecamp-higashimurayama', '2026-12-30', '10:00-20:00'],
    ['basecamp-higashimurayama', '2026-12-31', 'closed'],
    ['basecamp-higashimurayama', '2027-01-01', 'closed'],
    ['basecamp-higashimurayama', '2027-01-02', 'closed'],
    ['basecamp-higashimurayama', '2027-01-03', '10:00-20:00'],
    // PUMP1 川口「12/30 12:00〜20:00、12/31・1/1 休業、1/2 12:00〜20:00」
    ['pump1-kawaguchi', '2026-12-30', '12:00-20:00'],
    ['pump1-kawaguchi', '2026-12-31', 'closed'],
    ['pump1-kawaguchi', '2027-01-01', 'closed'],
    ['pump1-kawaguchi', '2027-01-02', '12:00-20:00'],
    // PUMP2 川崎「年末年始の営業日程」12/28 休業、12/29 通常、12/30 12:00〜20:00、12/31・1/1 休業、1/2 12:00〜20:00、1/3 10:00〜21:00、1/4 休業
    ['pump2-kawasaki', '2026-12-28', 'closed'],
    ['pump2-kawasaki', '2026-12-29', '12:00-23:00'],
    ['pump2-kawasaki', '2026-12-30', '12:00-20:00'],
    ['pump2-kawasaki', '2026-12-31', 'closed'],
    ['pump2-kawasaki', '2027-01-01', 'closed'],
    ['pump2-kawasaki', '2027-01-02', '12:00-20:00'],
    ['pump2-kawasaki', '2027-01-03', '10:00-21:00'],
    ['pump2-kawasaki', '2027-01-04', 'closed'],
    // Dボルダリング足立保木間「足立保木間店 年末年始及び1月営業カレンダー」（2026/12/25）
    // 「12/31（木）、1/1（金）は店休日となります。」（2026-12-26 確認）
    ['boulders-adachi', '2026-12-30', '13:00-22:00'],
    ['boulders-adachi', '2026-12-31', 'closed'],
    ['boulders-adachi', '2027-01-01', 'closed'],
    ['boulders-adachi', '2027-01-02', '11:00-20:00'],
    // MORIPARK 2027年1月スケジュール画像「30・31・1 年末年始休業日」「2 2027年 初回営業 営業時間 10:00〜21:00」（2026-12-26 確認）
    ['moripark-sports-wall', '2026-12-29', '12:00-22:00'],
    ['moripark-sports-wall', '2026-12-30', 'closed'],
    ['moripark-sports-wall', '2026-12-31', 'closed'],
    ['moripark-sports-wall', '2027-01-01', 'closed'],
    ['moripark-sports-wall', '2027-01-02', '10:00-21:00'],
    // GIRI.GIRI 2026-11-07 のお知らせ「１２／３０〜１／３は休業です。」（2026-12-15 確認）
    ['girigiri-nishitokyo', '2026-12-29', '14:00-22:00'],
    ['girigiri-nishitokyo', '2026-12-30', 'closed'],
    ['girigiri-nishitokyo', '2027-01-03', 'closed'],
    ['girigiri-nishitokyo', '2027-01-04', '14:00-22:00'],
    // B-PUMP 秋葉原「年末年始営業のお知らせ」（2026.12.14）「12月29日(火)、12月30日(水) 祝日営業 11:00-21:00」
    // 「12月31日(木)〜1月2日(土) 終日休業」「1月3日(日)〜 通常営業」
    ['bpump-akiba', '2026-12-29', '11:00-21:00'],
    ['bpump-akiba', '2026-12-30', '11:00-21:00'],
    ['bpump-akiba', '2026-12-31', 'closed'],
    ['bpump-akiba', '2027-01-01', 'closed'],
    ['bpump-akiba', '2027-01-02', 'closed'],
    // ROCKY 新宿曙橋 12月スケジュール画像「12/30 10:00〜21:00、12/31 終日休業」（1 月分は未掲載）
    ['rocky-shinjuku', '2026-12-30', '10:00-21:00'],
    ['rocky-shinjuku', '2026-12-31', 'closed'],
    // ROCKY 品川 12月スケジュール画像「12/27 10:00〜17:00、12/30 10:00〜21:00、12/31 終日休業」
    ['rocky-shinagawa', '2026-12-27', '10:00-17:00'],
    ['rocky-shinagawa', '2026-12-30', '10:00-21:00'],
    ['rocky-shinagawa', '2026-12-31', 'closed'],
    // ROCKY 両国 12月スケジュール画像「12/23 終日休業（セット）、12/30 10:00〜21:00、12/31 終日休業」
    ['rocky-ryogoku', '2026-12-23', 'closed'],
    ['rocky-ryogoku', '2026-12-30', '10:00-21:00'],
    ['rocky-ryogoku', '2026-12-31', 'closed'],
    // ROCKY 船橋 12月スケジュール画像「12/23〜26 臨時休業、12/28 17:00〜23:00、12/30 10:00〜21:00、12/31 終日休業」
    ['rocky-funabashi', '2026-12-23', 'closed'],
    ['rocky-funabashi', '2026-12-24', 'closed'],
    ['rocky-funabashi', '2026-12-25', 'closed'],
    ['rocky-funabashi', '2026-12-26', 'closed'],
    ['rocky-funabashi', '2026-12-28', '17:00-23:00'],
    ['rocky-funabashi', '2026-12-30', '10:00-21:00'],
    ['rocky-funabashi', '2026-12-31', 'closed'],
    // ROCKY 印西 12月スケジュール画像「12/30 10:00〜21:00、12/31 終日休業」
    ['rocky-inzai', '2026-12-30', '10:00-21:00'],
    ['rocky-inzai', '2026-12-31', 'closed'],
    // Dボルダリング立川「12月カレンダー」画像「12/29〜1/3 変則営業 10:00〜18:00、1/4〜通常営業」
    ['dbouldering-tachikawa', '2026-12-29', '10:00-18:00'],
    ['dbouldering-tachikawa', '2026-12-30', '10:00-18:00'],
    ['dbouldering-tachikawa', '2026-12-31', '10:00-18:00'],
    ['dbouldering-tachikawa', '2027-01-01', '10:00-18:00'],
    ['dbouldering-tachikawa', '2027-01-02', '10:00-18:00'],
    ['dbouldering-tachikawa', '2027-01-03', '10:00-18:00'],
    ['dbouldering-tachikawa', '2027-01-04', '15:00-22:00'],
    // Dボルダリング田町「12月のカレンダー」画像「1/1 終日 CLOSE」（12/29〜31 の時短は時刻の記載が無く未登録）
    ['dbouldering-tamachi', '2027-01-01', 'closed'],
    // Dボルダリング横浜「年末年始の営業時間について」12/30〜1/3 10:00〜19:00
    ['dbouldering-yokohama', '2026-12-30', '10:00-19:00'],
    ['dbouldering-yokohama', '2026-12-31', '10:00-19:00'],
    ['dbouldering-yokohama', '2027-01-01', '10:00-19:00'],
    ['dbouldering-yokohama', '2027-01-02', '10:00-19:00'],
    ['dbouldering-yokohama', '2027-01-03', '10:00-19:00'],
    // カルチェロッシュ 12月カレンダー画像 12/31・1/1 に「休」
    ['qroche-matsudo', '2026-12-31', 'closed'],
    ['qroche-matsudo', '2027-01-01', 'closed'],
    // NOSE 町田 12月カレンダー画像「12/28〜1/4 休業、1/5 営業開始」
    ['nose-machida', '2026-12-28', 'closed'],
    ['nose-machida', '2026-12-29', 'closed'],
    ['nose-machida', '2026-12-30', 'closed'],
    ['nose-machida', '2026-12-31', 'closed'],
    ['nose-machida', '2027-01-01', 'closed'],
    ['nose-machida', '2027-01-02', 'closed'],
    ['nose-machida', '2027-01-03', 'closed'],
    ['nose-machida', '2027-01-04', 'closed'],
    ['nose-machida', '2027-01-05', '16:00-23:00'],
    // ロッククラフト川越 公式サイト埋め込みの Google カレンダー「12/26 一般営業はいたしません」「12/28・29・1/3・1/4 10:00〜19:00 特別時間営業」「12/30〜1/2 12:00〜18:00 年末年始時間営業」
    ['rockcraft-kawagoe', '2026-12-26', 'closed'],
    ['rockcraft-kawagoe', '2026-12-28', '10:00-19:00'],
    ['rockcraft-kawagoe', '2026-12-29', '10:00-19:00'],
    ['rockcraft-kawagoe', '2026-12-30', '12:00-18:00'],
    ['rockcraft-kawagoe', '2026-12-31', '12:00-18:00'],
    ['rockcraft-kawagoe', '2027-01-01', '12:00-18:00'],
    ['rockcraft-kawagoe', '2027-01-02', '12:00-18:00'],
    ['rockcraft-kawagoe', '2027-01-03', '10:00-19:00'],
    ['rockcraft-kawagoe', '2027-01-04', '10:00-19:00'],
    // Everfree 四谷「年末年始営業時間のお知らせ」（2026-12-15）12/29・30 10:00〜18:00、12/31 10:00〜17:00、1/1 元旦休業、1/2・3 10:00〜18:00
    ['everfree-higashinakano', '2026-12-29', '10:00-18:00'],
    ['everfree-higashinakano', '2026-12-30', '10:00-18:00'],
    ['everfree-higashinakano', '2026-12-31', '10:00-17:00'],
    ['everfree-higashinakano', '2027-01-01', 'closed'],
    ['everfree-higashinakano', '2027-01-02', '10:00-18:00'],
    ['everfree-higashinakano', '2027-01-03', '10:00-18:00'],
    // BOULCOM 東京・川崎「年末年始営業時間のお知らせ」画像（2026-12-18）12/29・30 10:00〜19:00、12/31 10:00〜17:00、1/1 休業、1/2 10:00〜17:00、1/3 10:00〜19:00
    ['boulcom-tokyo', '2026-12-28', '07:00-23:00'],
    ['boulcom-tokyo', '2026-12-29', '10:00-19:00'],
    ['boulcom-tokyo', '2026-12-30', '10:00-19:00'],
    ['boulcom-tokyo', '2026-12-31', '10:00-17:00'],
    ['boulcom-tokyo', '2027-01-01', 'closed'],
    ['boulcom-tokyo', '2027-01-02', '10:00-17:00'],
    ['boulcom-tokyo', '2027-01-03', '10:00-19:00'],
    ['boulcom-tokyo', '2027-01-04', '07:00-23:00'],
    ['boulcom-kawasaki', '2026-12-29', '10:00-19:00'],
    ['boulcom-kawasaki', '2026-12-30', '10:00-19:00'],
    ['boulcom-kawasaki', '2026-12-31', '10:00-17:00'],
    ['boulcom-kawasaki', '2027-01-01', 'closed'],
    ['boulcom-kawasaki', '2027-01-02', '10:00-17:00'],
    ['boulcom-kawasaki', '2027-01-03', '10:00-19:00'],
    // エナジー柏: 公式の 2026年12月 営業スケジュール（画像）。28日は14時OPEN、30日は10時〜18時、31日は年末休業
    ['energy-kashiwa', '2026-12-28', '14:00-23:00'],
    ['energy-kashiwa', '2026-12-29', '10:30-23:00'],
    ['energy-kashiwa', '2026-12-30', '10:00-18:00'],
    ['energy-kashiwa', '2026-12-31', 'closed'],
  ])('%s %s は %s', (id, date, expected) => {
    expect(day(id, date)).toBe(expected);
  });
});

/**
 * 確認記録が無かった 18 ジムの照合（確認日 2026-12-25、Issue #27）。
 * 公式ページの原文と突き合わせ、合っていた項目だけを officialChecks に記録する。
 */
describe('最寄駅: 2026-12-25 の照合で公式の表記に合わせた 4 ジム', () => {
  it.each([
    // https://everfree-climbing.com/access/ 「四ツ谷駅（赤坂口）より 徒歩4分」。四谷三丁目駅の記載は無い
    ['everfree-higashinakano', '四ツ谷駅 赤坂口 徒歩4分', '4 min walk from Yotsuya Sta. Akasaka Exit'],
    // https://www.d-b-c.jp/top/adachi-hokima/ 「「六町」駅より徒歩15分」。竹ノ塚駅からのバスの記載は無い
    ['boulders-adachi', '六町駅 徒歩15分', '15 min walk from Rokucho Sta.'],
    // https://climbingbum.jp/yokohama/ 「横浜市営地下鉄ブルーライン センター北駅徒歩3分」。出口番号の記載は無い
    [
      'bum-yokohama',
      '横浜市営地下鉄ブルーライン センター北駅 徒歩3分',
      '3 min walk from Center-Kita Sta. (Yokohama Municipal Subway Blue Line)',
    ],
    // https://www.d-b-c.jp/top/kawasaki/ 「JR川崎駅 アゼリア地下街と直結（30番・31番出口）」「京急川崎駅 中央口より徒歩1分」
    [
      'dbouldering-kawasaki',
      'JR川崎駅 アゼリア地下街直結（30番・31番出口） / 京急川崎駅 中央口 徒歩1分',
      'Directly connected to JR Kawasaki Sta. via the Azalea underground mall (Exits 30/31) / 1 min walk from Keikyu Kawasaki Sta. Central Exit',
    ],
  ])('%s', (id, station, enStation) => {
    expect(gym(id).nearestStation).toBe(station);
    expect(EN_GYM_PROFILES[id].enStation).toBe(enStation);
  });
});

describe('確認記録: 2026-12-25 の照合', () => {
  const ALL = ['address', 'access', 'hours'];
  it.each([
    ['fish-and-bird-toyocho', ALL, ['https://fish-bird.co.jp/fishandbird/']],
    ['rhino-and-bird-nishinippori', ALL, ['https://www.rhino-bird.com/']],
    ['underground-jujo', ALL, ['https://underground-climb.com/access/']],
    ['beta-akebonobashi', ALL, ['https://beta-climbing.com/hours']],
    ['dogwood-takatsu', ALL, ['https://dogwood-climbing.jp/access/']],
    ['boulcom-tokyo', ALL, ['https://boulcom.jp/tokyo/']],
    ['boulcom-kawasaki', ALL, ['https://boulcom.jp/kawasaki/']],
    ['moripark-sports-wall', ALL, ['https://moripark-sports-wallstudio.jimdosite.com/']],
    ['energy-urawa', ALL, ['https://energy-climbing.co.jp/urawa/']],
    ['everfree-higashinakano', ALL, ['https://everfree-climbing.com/access/']],
    ['boulders-adachi', ALL, ['https://www.d-b-c.jp/top/adachi-hokima/']],
    ['bum-yokohama', ALL, ['https://climbingbum.jp/yokohama/']],
    ['dbouldering-kawasaki', ALL, ['https://www.d-b-c.jp/top/kawasaki/']],
    // 最寄駅からの徒歩分数は公式ページに記載が無いので、アクセスは記録しない
    ['zero-saitama', ['address', 'hours'], ['http://climbing-zero.com/gym/saitama/']],
  ])('%s: 照合できた項目と出典', (id, items, urls) => {
    const checks = (gym(id).officialChecks ?? []).filter((c) => c.checkedAt === '2026-12-25');
    expect(checks.map((c) => c.item).sort()).toEqual([...items].sort());
    for (const c of checks) expect(c.sourceUrls).toEqual(urls);
  });

  it.each([
    [
      'jam-session-mitaka',
      'https://xn--xckbj6a9jra6a4gy403a4b6j.com/guide',
      'https://xn--xckbj6a9jra6a4gy403a4b6j.com/page-2668',
    ],
    ['energy-kashiwa', 'https://nrg-climbing.jp/kashiwa/access/', 'https://nrg-climbing.jp/kashiwa/'],
  ])('%s: 住所・アクセスと営業時間で出典ページが分かれる', (id, placeUrl, hoursUrl) => {
    const byItem = new Map((gym(id).officialChecks ?? []).map((c) => [c.item, c]));
    expect(byItem.get('address')?.sourceUrls).toEqual([placeUrl]);
    expect(byItem.get('access')?.sourceUrls).toEqual([placeUrl]);
    expect(byItem.get('hours')?.sourceUrls).toEqual([hoursUrl]);
    expect(byItem.get('hours')?.checkedAt).toBe('2026-12-25');
  });

  it.each([
    // 公式サイトが HTTP 500 を返し、原文を取得できなかった
    'quail-nerima',
    // 公式サイトが無く、照合できる原文が無い
    'maboo-musashimurayama',
  ])('%s: 原文を取得できていないので確認済みにしない', (id) => {
    expect(gym(id).officialChecks ?? []).toEqual([]);
  });
});
