import { describe, it, expect } from 'vitest';
import { loadDataset } from '../data';

describe('data integrity', () => {
  it('loads and validates all 60 configured Tokyo & nearby gyms with unique IDs', () => {
    const dataset = loadDataset();
    expect(dataset.gyms.length).toBeGreaterThanOrEqual(60);

    const ids = new Set(dataset.gyms.map((g) => g.id));
    expect(ids.size).toBe(dataset.gyms.length);
    expect(ids.has('boulcom-shinjuku')).toBe(false);
    expect(ids.has('dogwood-chofu')).toBe(false);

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
      'greenarrow-shinkoiwa',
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

    // BETA 曙橋: 平日 10:00-23:00 / 土日祝 08:00-23:00
    expect(byId.get('beta-akebonobashi')?.regularHours.sun).toEqual({
      open: '08:00',
      close: '23:00',
    });
    expect(byId.get('beta-akebonobashi')?.regularHours.holiday).toEqual({
      open: '08:00',
      close: '23:00',
    });

    // PROJECT 横浜: 月休 / 火金 15:00-23:00 / 水 19:00-23:00 / 木 15:00-23:30 / 土日祝 12:00-20:00
    expect(byId.get('project-yokohama')?.regularHours.mon).toBeNull();
    expect(byId.get('project-yokohama')?.regularHours.tue).toEqual({ open: '15:00', close: '23:00' });
    expect(byId.get('project-yokohama')?.regularHours.wed).toEqual({ open: '19:00', close: '23:00' });
    expect(byId.get('project-yokohama')?.regularHours.thu).toEqual({ open: '15:00', close: '23:30' });
    expect(byId.get('project-yokohama')?.regularHours.fri).toEqual({ open: '15:00', close: '23:00' });
    expect(byId.get('project-yokohama')?.regularHours.sat).toEqual({ open: '12:00', close: '20:00' });

    // 三鷹ジム: 平日 13:00-24:00 / 土日祝 10:00-24:00
    expect(byId.get('mitaka-gym')?.regularHours.sat).toEqual({ open: '10:00', close: '24:00' });
    expect(byId.get('mitaka-gym')?.regularHours.sun).toEqual({ open: '10:00', close: '24:00' });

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
  });
});
