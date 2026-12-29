import { z } from 'zod';
import { AreaIdSchema, type AreaId } from './schema';

export const EnAreaGuideSchema = z.object({
  id: AreaIdSchema,
  nameEn: z.string().min(4),
  shortNameEn: z.string().min(3),
  tagline: z.string().min(10),
  title: z.string().min(15),
  description: z.string().min(30),
  lead: z.string().min(40),
  stationHubs: z.string().min(5),
  vibeBadge: z.string().min(3),
});

export type EnAreaGuide = z.infer<typeof EnAreaGuideSchema>;

const RAW_EN_AREA_GUIDES: readonly EnAreaGuide[] = [
  {
    id: 'shinjuku-shibuya',
    nameEn: 'Shinjuku & Shibuya',
    shortNameEn: 'Shinjuku / Shibuya',
    tagline: 'Bouldering gyms around Shinjuku, Shibuya, Takadanobaba and Akebonobashi',
    title: 'Bouldering Gyms in Shinjuku & Shibuya — Live Hours, Fees & Hold Changes',
    description: 'Bouldering gyms near Shinjuku, Shibuya, Takadanobaba and Akebonobashi with live JST opening hours, hold-change closures and fees confirmed on each official site.',
    lead: 'This page lists the bouldering gyms we track around Shinjuku, Shibuya, Takadanobaba and Akebonobashi. Opening status is recalculated in JST from each gym’s regular hours and announced closures, and fees come from each gym’s official pages.',
    stationHubs: 'Shibuya, Shinjuku, Seibu-Shinjuku, Takadanobaba, Akebonobashi',
    vibeBadge: 'Central Tokyo',
  },
  {
    id: 'ikebukuro-north',
    nameEn: 'Ikebukuro, Toshima & North Tokyo',
    shortNameEn: 'Ikebukuro / North',
    tagline: 'Bouldering gyms around Ikebukuro, Edogawabashi, Nishi-Nippori, Jujo and Nerima',
    title: 'Bouldering Gyms in Ikebukuro & North Tokyo — Live Hours, Fees & Hold Changes',
    description: 'Bouldering gyms around Ikebukuro, Edogawabashi, Tokiwadai, Nishi-Nippori, Higashi-Jujo and Heiwadai with live JST opening hours, hold-change closures and official fees.',
    lead: 'This page lists the bouldering gyms we track in Ikebukuro and northern Tokyo, from Ikebukuro and Edogawabashi to Tokiwadai, Nishi-Nippori, Higashi-Jujo and Heiwadai in Nerima. Status and fees come from each gym’s regular hours, announcements and official pages.',
    stationHubs: 'Ikebukuro, Edogawabashi, Nishi-Nippori, Higashi-Jujo, Heiwadai',
    vibeBadge: 'North Tokyo',
  },
  {
    id: 'akiba-east',
    nameEn: 'Akihabara, Ochanomizu & East Tokyo',
    shortNameEn: 'Akihabara / East',
    tagline: 'Bouldering gyms around Akihabara, Otemachi, Asakusa, Kinshicho and Kasai',
    title: 'Akihabara & East Tokyo Bouldering Gyms — Live Hours, Fees & Hold Changes',
    description: 'Bouldering gyms around Akihabara, Otemachi, Asakusa, Ryogoku, Kikukawa, Kinshicho, Toyocho, Kasai, Shin-Koiwa and Adachi with live JST opening hours and official fees.',
    lead: 'This page lists the bouldering gyms we track in eastern Tokyo, including B-PUMP TOKYO Akihabara, BOULCOM Tokyo near Otemachi, and gyms in Asakusa, Ryogoku, Kikukawa, Kinshicho, Toyocho, Kasai, Shin-Koiwa and Adachi.',
    stationHubs: 'Akihabara, Otemachi, Asakusa, Kinshicho, Kasai, Shin-Koiwa',
    vibeBadge: 'East Tokyo',
  },
  {
    id: 'minato-shinagawa',
    nameEn: 'Minato, Shinagawa & Tokyo Bay',
    shortNameEn: 'Minato / Shinagawa',
    tagline: 'Bouldering gyms around Tamachi, Shinbashi, Azabu-Juban and Tennozu Isle',
    title: 'Minato & Shinagawa Bouldering Gyms — Live Hours, Fees & Hold Changes',
    description: 'Bouldering gyms around Tamachi, Mita, Shinbashi, Azabu-Juban, Togoshi and Tennozu Isle (Shinagawa) with live JST opening hours, hold-change closures and official fees.',
    lead: 'This page lists the bouldering gyms we track in Minato and Shinagawa: near Tamachi and Mita, Shinbashi and Uchisaiwaicho, Azabu-Juban, Togoshi, and Tennozu Isle (with a bus from Shinagawa Station).',
    stationHubs: 'Tamachi, Mita, Shinbashi, Azabu-Juban, Tennozu Isle',
    vibeBadge: 'South Central Tokyo',
  },
  {
    id: 'chuo-west',
    nameEn: 'Ogikubo, Mitaka & West Tokyo',
    shortNameEn: 'Ogikubo / West',
    tagline: 'Bouldering gyms around Yotsuya, Ogikubo, Mitaka and Tanashi',
    title: 'Ogikubo, Mitaka & West Tokyo Bouldering Gyms — Live Hours, Fees & Hold Changes',
    description: 'Bouldering gyms around Yotsuya, Ogikubo, Mitaka and Tanashi (Nishitokyo) with live JST opening hours, hold-change closures and fees confirmed on each official site.',
    lead: 'This page lists the bouldering gyms we track west of central Tokyo: Everfree in Yotsuya, B-PUMP Ogikubo, two gyms at Mitaka Station, and GIRI.GIRI in Nishitokyo near Tanashi on the Seibu Shinjuku Line.',
    stationHubs: 'Yotsuya, Ogikubo, Mitaka, Tanashi',
    vibeBadge: 'JR Chuo Line',
  },
  {
    id: 'tama',
    nameEn: 'Tama, Tachikawa, Hachioji & Machida',
    shortNameEn: 'Tama / West Suburbs',
    tagline: 'Bouldering gyms across Tachikawa, Hachioji, Machida, Chofu, Fuchu and Kokubunji',
    title: 'Tama Area Bouldering Gyms (Tachikawa, Hachioji, Machida) — Live Hours & Fees',
    description: 'Bouldering gyms in the Tama area of western Tokyo, including Tachikawa, Hachioji, Machida, Chofu, Fuchu, Nishi-Kokubunji, Higashimurayama and Akishima, with live JST hours and official fees.',
    lead: 'This page lists the bouldering gyms we track in the Tama area of western Tokyo, from Tachikawa and Hachioji to Machida, Chofu, Fuchu, Nishi-Kokubunji, Higashimurayama, Akishima, Musashimurayama and Keio-Horinouchi.',
    stationHubs: 'Tachikawa, Hachioji, Machida, Nishi-Chofu, Nishi-Kokubunji',
    vibeBadge: 'Western Tokyo Suburbs',
  },
  {
    id: 'kanagawa-saitama',
    nameEn: 'Yokohama, Kawasaki, Saitama & Chiba',
    shortNameEn: 'Yokohama / Suburbs',
    tagline: 'Bouldering and rope gyms in Kanagawa, Saitama and Chiba around Tokyo',
    title: 'Yokohama, Kawasaki, Saitama & Chiba Climbing Gyms — Live Hours & Fees',
    description: 'Climbing gyms in Yokohama, Kawasaki, Sagamihara, Atsugi, Saitama (Omiya, Kawaguchi, Urawa, Koshigaya, Kawagoe) and Chiba (Funabashi, Kashiwa, Matsudo, Tsudanuma) with live JST hours and official fees.',
    lead: 'This page lists the climbing gyms we track around Tokyo in Kanagawa, Saitama and Chiba, including PUMP1 Kawaguchi, PUMP2 Kawasaki and B-PUMP Yokohama. Some of them also have lead, top-rope or auto-belay walls; the list below shows which ones say so on their official pages.',
    stationHubs: 'Yokohama, Kawasaki, Omiya, Kawagoe, Funabashi, Kashiwa',
    vibeBadge: 'Kanagawa, Saitama & Chiba',
  },
] as const;

export const EN_AREA_GUIDES: readonly EnAreaGuide[] = RAW_EN_AREA_GUIDES.map((g) =>
  EnAreaGuideSchema.parse(g),
);

const EN_AREA_BY_ID = new Map(EN_AREA_GUIDES.map((g) => [g.id, g]));

export function getEnAreaById(id: string): EnAreaGuide | undefined {
  return EN_AREA_BY_ID.get(id as AreaId);
}

export function buildEnAreaFaqJsonLd(faqs: readonly { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
