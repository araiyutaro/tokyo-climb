import { describe, expect, it } from 'vitest';
import { loadDataset } from '@/lib/data';
import { haversineDistanceKm } from '@/lib/geo';

/** 国土地理院の住所検索（2026-12-26）で、各ジムの公式住所から引いた座標 */
const ADDRESS_POINTS: Record<string, [number, number]> = {
  'pump2-kawasaki': [35.6257, 139.5491],
  'rocky-shinjuku': [35.6936, 139.7178],
  'rocky-shinagawa': [35.6268, 139.7567],
  'rocky-ryogoku': [35.7027, 139.7985],
  'dbouldering-hachioji': [35.6558, 139.3362],
  'westrock-chofu': [35.6609, 139.5331],
  'westrock-fuchu': [35.6624, 139.4626],
  'basecamp-higashimurayama': [35.7628, 139.4669],
  'basecamp-edogawabashi': [35.7097, 139.7374],
  'basecamp-kinshicho': [35.6929, 139.8171],
  'quail-nerima': [35.7564, 139.6499],
  'nextgen-niiza': [35.7921, 139.5541],
  'underground-jujo': [35.7643, 139.7285],
  'rocklands-kasai': [35.6635, 139.8779],
  'pump1-kawaguchi': [35.7933, 139.73],
  'basecamp-iruma': [35.826, 139.4034],
  'rocky-funabashi': [35.7002, 139.9738],
  'rocky-inzai': [35.8031, 140.1649],
  'dbouldering-tsudanuma': [35.6938, 140.0206],
  'project-yokohama': [35.5126, 139.5607],
  'jam-session-mitaka': [35.7014, 139.5588],
  'boulcom-kawasaki': [35.5318, 139.6915],
  'boulders-adachi': [35.7934, 139.8156],
  'rockcraft-kawagoe': [35.9111, 139.4804],
  'stonemagic-sagamihara': [35.5609, 139.4009],
  'qroche-matsudo': [35.8173, 139.9258],
  'maboo-musashimurayama': [35.7426, 139.376],
  'energy-urawa': [35.8494, 139.6395],
  'spider-azabujuban': [35.6518, 139.7333],
  'dbouldering-kasukabe': [35.9885, 139.7359],
};

describe('ジムの座標', () => {
  it.each(Object.entries(ADDRESS_POINTS))('%s は住所の位置から 150m 以内', (id, [lat, lng]) => {
    const coordinates = loadDataset().gyms.find((g) => g.id === id)?.coordinates;
    expect(coordinates).toBeDefined();
    expect(haversineDistanceKm(coordinates!, { lat, lng })).toBeLessThan(0.15);
  });
});
