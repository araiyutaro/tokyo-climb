import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';

describe('data integrity', () => {
  it('loads and validates all 82 configured Tokyo & nearby gyms with unique IDs', () => {
    const dataset = loadDataset();
    expect(dataset.gyms.length).toBe(82);

    const ids = new Set(dataset.gyms.map((g) => g.id));
    expect(ids.size).toBe(dataset.gyms.length);
    // Permanently closed gyms must stay excluded
    expect(ids.has('boulcom-shinjuku')).toBe(false);
    expect(ids.has('dogwood-chofu')).toBe(false);
    expect(ids.has('apex-yotsuya')).toBe(false);
    expect(ids.has('js-ebisu')).toBe(false);
    expect(ids.has('greenarrow-shinkoiwa')).toBe(false);
    expect(ids.has('greenarrow-myoden')).toBe(false);

    // Ensure key user-requested and newly added gyms are present
    const requiredIds = [
      'bpump-ogikubo',
      'bpump-akiba',
      'bpump-yokohama',
      'pump1-kawaguchi',
      'dbouldering-tachikawa',
      'dbouldering-hachioji',
      'dbouldering-tamachi',
      'dbouldering-yokohama',
      'dbouldering-tsunashima',
      'dbouldering-tsudanuma',
      'westrock-chofu',
      'westrock-fuchu',
      'basecamp-shinjuku',
      'basecamp-higashimurayama',
      'basecamp-edogawabashi',
      'basecamp-shinbashi',
      'basecamp-iruma',
      'noborock-asakusa',
      'noborock-omiya',
      'rocky-funabashi',
      'rocky-inzai',
      'boulcom-tokyo',
      'boulcom-kawasaki',
      'project-yokohama',
      'dogwood-takatsu',
      'moripark-sports-wall',
      'mitaka-gym',
      'jam-session-mitaka',
      'quail-nerima',
      'girigiri-nishitokyo',
      'nextgen-niiza',
      'fish-and-bird-toyocho',
      'rhino-and-bird-nishinippori',
      'everfree-higashinakano',
      'camelopardalis-nishitachikawa',
      'boulders-adachi',
      'dbouldering-honatsugi',
      'dbouldering-funabashi',
      'rockcraft-kawagoe',
      'stonemagic-sagamihara',
      'qroche-matsudo',
      'runout-nishikokubunji',
      'maboo-musashimurayama',
      'energy-kashiwa',
      'energy-urawa',
      'spider-azabujuban',
      'dbouldering-nishihachioji',
      'zero-saitama',
      'bum-yokohama',
      'nose-machida',
      'dbouldering-kasukabe',
      'dbouldering-kawasaki',
    ];
    for (const id of requiredIds) {
      expect(ids.has(id), `Expected gym ${id} to be present`).toBe(true);
    }

    for (const gym of dataset.gyms) {
      expect(gym.links.scheduleUrl ?? '').not.toContain('%e3%82%ab%e3%83%ac%e3%83%b3%e3%83%80%e3%83%bc');
      expect(gym.coordinates, `Expected coordinates on ${gym.id}`).toBeDefined();
      expect(gym.coordinates!.lat).toBeGreaterThan(35.0);
      expect(gym.coordinates!.lat).toBeLessThan(36.3);
      expect(gym.coordinates!.lng).toBeGreaterThan(139.0);
      expect(gym.coordinates!.lng).toBeLessThan(140.5);
    }
  });

  it('ensures every schedule event references a valid gymId', () => {
    const dataset = loadDataset();
    const gymIds = new Set(dataset.gyms.map((g) => g.id));

    for (const ev of dataset.events) {
      expect(gymIds.has(ev.gymId), `Event ${ev.id} references unknown gymId ${ev.gymId}`).toBe(
        true,
      );
    }
  });

  it('matches official regular hours for verified gyms', () => {
    const dataset = loadDataset();
    const byId = new Map(dataset.gyms.map((g) => [g.id, g]));

    // B-PUMP 横浜: 平日 13:00-23:00 / 土祝 11:00-21:00 / 日 10:00-21:00
    expect(byId.get('bpump-yokohama')?.regularHours.mon).toEqual({ open: '13:00', close: '23:00' });
    expect(byId.get('bpump-yokohama')?.regularHours.sat).toEqual({ open: '11:00', close: '21:00' });
    expect(byId.get('bpump-yokohama')?.regularHours.sun).toEqual({ open: '10:00', close: '21:00' });
    expect(byId.get('bpump-yokohama')?.regularHours.holiday).toEqual({
      open: '11:00',
      close: '21:00',
    });

    // Dボルダリング立川 (スタッフ有人時間): 平日 15:00-22:00 / 土日祝 10:00-19:00
    expect(byId.get('dbouldering-tachikawa')?.regularHours.mon).toEqual({
      open: '15:00',
      close: '22:00',
    });
    expect(byId.get('dbouldering-tachikawa')?.regularHours.sat).toEqual({
      open: '10:00',
      close: '19:00',
    });

    // Base Camp 東村山: 平日 14:00-22:30 / 土 10:00-21:00 / 日祝 10:00-20:00
    expect(byId.get('basecamp-higashimurayama')?.regularHours.mon).toEqual({
      open: '14:00',
      close: '22:30',
    });

    // BETA 曙橋: https://beta-climbing.com/hours 「新宿店 年中無休 ２４時間」（2026-12-11 確認）
    expect(byId.get('beta-akebonobashi')?.regularHours.sun).toEqual({
      open: '00:00',
      close: '24:00',
    });
    expect(byId.get('beta-akebonobashi')?.regularHours.holiday).toEqual({
      open: '00:00',
      close: '24:00',
    });

    // PROJECT 横浜: 月休 / 火金 15:00-23:00 / 水 19:00-23:00 / 木 15:00-23:30 / 土日祝 12:00-20:00
    expect(byId.get('project-yokohama')?.regularHours.mon).toBeNull();
    expect(byId.get('project-yokohama')?.regularHours.tue).toEqual({ open: '15:00', close: '23:00' });
    expect(byId.get('project-yokohama')?.regularHours.wed).toEqual({ open: '19:00', close: '23:00' });
    expect(byId.get('project-yokohama')?.regularHours.thu).toEqual({ open: '15:00', close: '23:30' });
    expect(byId.get('project-yokohama')?.regularHours.fri).toEqual({ open: '15:00', close: '23:00' });
    expect(byId.get('project-yokohama')?.regularHours.sat).toEqual({ open: '12:00', close: '20:00' });

    // 三鷹ジム（料金・アクセスのページ）: 平日 13:00-25:00 / 土日祝 10:00-25:00
    expect(byId.get('mitaka-gym')?.regularHours.mon).toEqual({ open: '13:00', close: '25:00' });
    expect(byId.get('mitaka-gym')?.regularHours.sat).toEqual({ open: '10:00', close: '25:00' });
    expect(byId.get('mitaka-gym')?.regularHours.sun).toEqual({ open: '10:00', close: '25:00' });
    expect(byId.get('mitaka-gym')?.memberHoursNote).toContain('平日22:00〜翌1:00');

    // BOULCOM 川崎: 平日 10:00-23:00 / 土日祝 10:00-21:00
    expect(byId.get('boulcom-kawasaki')?.regularHours.mon).toEqual({ open: '10:00', close: '23:00' });
    expect(byId.get('boulcom-kawasaki')?.regularHours.sat).toEqual({ open: '10:00', close: '21:00' });

    // DOGWOOD 高津: 月〜木 13:00-23:30 / 金定休 / 土日祝 10:00-21:00
    expect(byId.get('dogwood-takatsu')?.regularHours.mon).toEqual({ open: '13:00', close: '23:30' });
    expect(byId.get('dogwood-takatsu')?.regularHours.fri).toBeNull();
    expect(byId.get('dogwood-takatsu')?.regularHours.sat).toEqual({ open: '10:00', close: '21:00' });

    // MORIPARK Sports Wall & Studio (昭島): 水定休 / 平日 12:00-22:00 / 土日祝 10:00-21:00
    expect(byId.get('moripark-sports-wall')?.regularHours.mon).toEqual({
      open: '12:00',
      close: '22:00',
    });
    expect(byId.get('moripark-sports-wall')?.regularHours.wed).toBeNull();
    expect(byId.get('moripark-sports-wall')?.regularHours.sat).toEqual({
      open: '10:00',
      close: '21:00',
    });

    // カルチェロッシュ（松戸）: 月曜定休（祝日・振替休日は営業）
    expect(byId.get('qroche-matsudo')?.regularHours.mon).toBeNull();
    expect(byId.get('qroche-matsudo')?.regularHours.holiday).toEqual({
      open: '10:00',
      close: '22:00',
    });

    // Everfree Climbing Gym: 四谷2-1 四谷ビル1F（四ツ谷駅徒歩4分）
    const everfree = byId.get('everfree-higashinakano');
    expect(everfree?.address).toContain('四谷2-1');
    expect(everfree?.nearestStation).toContain('四ツ谷');
    expect(everfree?.coordinates?.lng).toBeGreaterThan(139.71);

    // D.Bouldering 本厚木: 中町2-12-15 アミューあつぎ2F
    const honatsugi = byId.get('dbouldering-honatsugi');
    expect(honatsugi?.address).toContain('中町2-12-15');
    expect(honatsugi?.address).toContain('アミューあつぎ');
    expect(honatsugi?.links.website).toBe('https://www.d-b-c.jp/top/honatsugi/');

    // D.Bouldering プラス 船橋: 山手1-1-8 イオンモール船橋2F（新船橋駅）
    const funabashi = byId.get('dbouldering-funabashi');
    expect(funabashi?.address).toContain('山手1-1-8');
    expect(funabashi?.address).toContain('イオンモール船橋');
    expect(funabashi?.nearestStation).toContain('新船橋');
    expect(funabashi?.links.website).toBe('https://www.d-b-c.jp/top/funabashi/');

    // カメロパルダリス: 昭島市東町3-4-11
    expect(byId.get('camelopardalis-nishitachikawa')?.address).toContain('昭島市東町3-4-11');

    // ZEROさいたま: 月曜定休（祝日営業）
    expect(byId.get('zero-saitama')?.regularHours.mon).toBeNull();
    expect(byId.get('zero-saitama')?.regularHours.holiday).toEqual({
      open: '10:00',
      close: '21:00',
    });

    // NOSE町田: 火〜金 16:00-23:00 / 土日祝 10:00-22:00 / 月曜定休（祝日営業）
    expect(byId.get('nose-machida')?.regularHours.mon).toBeNull();
    expect(byId.get('nose-machida')?.regularHours.tue).toEqual({ open: '16:00', close: '23:00' });
    expect(byId.get('nose-machida')?.regularHours.holiday).toEqual({
      open: '10:00',
      close: '22:00',
    });

    // エナジー柏: 新公式URL & 月〜金 10:30-23:00 / 土日祝 10:00-21:00（第2金曜定休）
    expect(byId.get('energy-kashiwa')?.regularHours.mon).toEqual({ open: '10:30', close: '23:00' });
    expect(byId.get('energy-kashiwa')?.links.website).toBe('https://nrg-climbing.jp/kashiwa/');

    // 公式サイト照合済みの住所修正リグレッション防止
    expect(byId.get('noborock-takadanobaba')?.address).toContain('高田馬場4-9-9');
    expect(byId.get('noborock-ikebukuro')?.address).toContain('西池袋5-13-12');
    expect(byId.get('noborock-machida')?.address).toContain('原町田6-13-21');
    expect(byId.get('dbouldering-tachikawa')?.address).toContain('柴崎町2-12-24');
    expect(byId.get('dbouldering-tamachi')?.address).toContain('芝5-33-11');
    expect(byId.get('basecamp-shinjuku')?.address).toContain('西新宿7-3-1');
    expect(byId.get('basecamp-higashimurayama')?.address).toContain('本町2-7-1');
    expect(byId.get('basecamp-shinbashi')?.address).toContain('西新橋2-39-3');
    expect(byId.get('basecamp-kinshicho')?.address).toContain('江東区毛利2-10-12');
    expect(byId.get('quail-nerima')?.address).toContain('早宮2-26-19');
    expect(byId.get('quail-nerima')?.nearestStation).toContain('平和台');
    expect(byId.get('girigiri-nishitokyo')?.address).toContain('西原町5-2-1');
    expect(byId.get('nextgen-niiza')?.address).toContain('野火止3-13-26');
    expect(byId.get('boulcom-kawasaki')?.address).toContain('南幸町2-19');

    // D.Bouldering＋ 足立保木間（旧 BOULDERS 足立・2026年11月リニューアル）
    const adachi = byId.get('boulders-adachi');
    expect(adachi?.name).toContain('D.Bouldering');
    expect(adachi?.chain).toBe('D.Bouldering');
    expect(adachi?.links.website).toBe('https://www.d-b-c.jp/top/adachi-hokima/');
    expect(adachi?.nearestStation).toContain('六町');
    expect(adachi?.regularHours.mon).toBeNull();
    expect(adachi?.regularHours.tue).toEqual({ open: '13:00', close: '22:00' });
    expect(adachi?.regularHours.sat).toEqual({ open: '11:00', close: '20:00' });
  });

  it('2026-12-11 の事実検証で見つかった誤記を再混入させない', () => {
    const byId = new Map(loadDataset().gyms.map((gym) => [gym.id, gym]));
    // 公式告知（2026-11-20）の閉店日は 2027年7月25日。この日は日曜で、「（土）」は誤記
    const shinbashi = byId.get('basecamp-shinbashi');
    expect(shinbashi?.notes).toContain('2027年7月25日');
    expect(shinbashi?.notes).not.toContain('7月25日（土）');
    // https://climbing-zero.com/ は TLS エラーで接続できず、公式サイトは http のみで配信されている
    expect(byId.get('zero-saitama')?.links.website).toBe('http://climbing-zero.com/gym/saitama/');
    expect(byId.get('zero-saitama')?.links.scheduleUrl).toBe('http://climbing-zero.com/gym/saitama/');
  });
});
