import { z } from 'zod';

export const AREA_OPTIONS = [
  { id: 'shinjuku-shibuya', label: '新宿・渋谷' },
  { id: 'ikebukuro-north', label: '池袋・城北・練馬' },
  { id: 'akiba-east', label: '秋葉原・城東' },
  { id: 'minato-shinagawa', label: '港区・品川' },
  { id: 'chuo-west', label: '中央線・杉並・西東京' },
  { id: 'tama', label: '多摩・調布・府中・立川・八王子' },
  { id: 'kanagawa-saitama', label: '神奈川・埼玉・千葉（近郊）' },
] as const;

export const AreaIdSchema = z.enum([
  'shinjuku-shibuya',
  'ikebukuro-north',
  'akiba-east',
  'minato-shinagawa',
  'chuo-west',
  'tama',
  'kanagawa-saitama',
]);

export type AreaId = z.infer<typeof AreaIdSchema>;

export const DayKeySchema = z.enum([
  'mon',
  'tue',
  'wed',
  'thu',
  'fri',
  'sat',
  'sun',
  'holiday',
]);

export type DayKey = z.infer<typeof DayKeySchema>;

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const OPEN_TIME_REGEX = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const CLOSE_TIME_REGEX = /^(?:[01]\d|2\d|30):[0-5]\d$/;

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

export const TimeRangeSchema = z
  .object({
    open: z.string().regex(OPEN_TIME_REGEX, 'open must be HH:MM (00:00-23:59)'),
    close: z.string().regex(CLOSE_TIME_REGEX, 'close must be HH:MM (00:01-30:00)'),
  })
  .refine((val) => toMinutes(val.close) > toMinutes(val.open), {
    message: 'close time must be later than open time',
  });

export type TimeRange = z.infer<typeof TimeRangeSchema>;

export const WeeklyHoursSchema = z.object({
  mon: TimeRangeSchema.nullable(),
  tue: TimeRangeSchema.nullable(),
  wed: TimeRangeSchema.nullable(),
  thu: TimeRangeSchema.nullable(),
  fri: TimeRangeSchema.nullable(),
  sat: TimeRangeSchema.nullable(),
  sun: TimeRangeSchema.nullable(),
  holiday: TimeRangeSchema.nullable(),
});

export type WeeklyHours = z.infer<typeof WeeklyHoursSchema>;

export const GymLinksSchema = z.object({
  website: z.string().url(),
  scheduleUrl: z.string().url().optional(),
  instagram: z.string().url().optional(),
  x: z.string().url().optional(),
  googleMaps: z.string().url().optional(),
});

export const CollectorConfigSchema = z.object({
  adapter: z.enum([
    'wordpress-rss',
    'wordpress-rest',
    'html-news',
    'noborock-calendar',
    'google-calendar-ics',
    'calendar-image',
    'manual-only',
  ]),
  feedUrl: z.string().url().optional(),
  storeKeyword: z.string().optional(),
});

export const LastHoldChangeBaselineSchema = z.object({
  date: z.string().regex(DATE_REGEX, 'date must be YYYY-MM-DD'),
  summary: z.string().min(1).optional(),
  type: z.enum(['hold_change_full', 'hold_change_partial']).optional(),
  sourceUrl: z.string().url().optional(),
});

export const CoordinatesSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

export const OFFICIAL_CHECK_ITEMS = ['address', 'access', 'hours', 'url', 'yearEnd'] as const;

/** 公式サイトと照合した記録。確認していない項目を確認済みに見せないため、項目単位で持つ。 */
export const OfficialCheckSchema = z.object({
  item: z.enum(OFFICIAL_CHECK_ITEMS),
  checkedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  sourceUrls: z.array(z.string().url()).min(1),
});

export type OfficialCheck = z.infer<typeof OfficialCheckSchema>;

const IsoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

/** 公式に告知された閉店（最終営業日・告知日・告知の原文と出典）。 */
export const ClosingNoticeSchema = z.object({
  lastOpenDate: IsoDateSchema,
  announcedAt: IsoDateSchema,
  quote: z.string().min(10),
  sourceUrl: z.string().url(),
  extraLinks: z.array(z.object({ label: z.string().min(1), url: z.string().url() })).optional(),
  checkedAt: IsoDateSchema,
});

export type ClosingNotice = z.infer<typeof ClosingNoticeSchema>;

export const GYM_PRICE_AUDIENCES = ['adult', 'student', 'highschool', 'junior', 'kids', 'senior'] as const;
export const GYM_PRICE_PLANS = [
  'day',
  'weekdayDay',
  'weekendDay',
  'evening',
  'morning',
  'hours1',
  'hours2',
  'hours3',
  'month',
] as const;
export const GYM_DISCIPLINES = ['boulder', 'lead', 'toprope', 'autobelay', 'speed'] as const;

const YenSchema = z.number().int().min(0);

export const GymPriceSchema = z.object({
  audience: z.enum(GYM_PRICE_AUDIENCES),
  plan: z.enum(GYM_PRICE_PLANS),
  amountYen: YenSchema,
  /** 公式サイトの表記。日本語ページではこれをそのまま見出しに使う。 */
  labelJa: z.string().min(1),
  /**
   * 英語ページの見出し。audience / plan は並べ替え用の目安で、男女別や時間制の料金を
   * 正確に表せないため、英語ではこの欄がある行だけを表示する。
   */
  labelEn: z.string().min(1).optional(),
});

/**
 * 公式サイトで確認した料金・設備。確認できなかった項目は持たない（推測で埋めない）。
 * 営業時間などのマスタ（gyms.json）と分けて、確認日と出典をこの記録ごとに持つ。
 */
export const GymFactsSchema = z.object({
  gymId: z.string().min(1),
  checkedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  sourceUrls: z.array(z.string().url()).min(1),
  registrationFeeYen: YenSchema.optional(),
  prices: z.array(GymPriceSchema).max(8),
  rentalShoesYen: YenSchema.optional(),
  rentalChalkYen: YenSchema.optional(),
  firstTimePack: z
    .object({ amountYen: YenSchema, labelJa: z.string().min(1), includesJa: z.string().min(1).optional() })
    .optional(),
  taxIncluded: z.boolean().optional(),
  disciplines: z.array(z.enum(GYM_DISCIPLINES)).min(1).optional(),
  kids: z.object({ allowed: z.boolean(), conditionJa: z.string().min(1).optional() }).optional(),
  shower: z.boolean().optional(),
  lockerRoom: z.boolean().optional(),
  parking: z.boolean().optional(),
  notes: z.string().min(1).optional(),
});

export type GymPrice = z.infer<typeof GymPriceSchema>;
export type GymFacts = z.infer<typeof GymFactsSchema>;

export const GymFactsFileSchema = z.object({
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  facts: z.array(GymFactsSchema),
});

/**
 * ジムの紹介文。各文は公式サイトの記載から書き起こし、出典と確認日をこの記録ごとに持つ。
 * 公式で裏づけの取れない評価（混雑・難易度の印象など）は書かない。
 */
export const GymProfileSchema = z.object({
  gymId: z.string().min(1),
  checkedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  sourceUrls: z.array(z.string().url()).min(1),
  summary: z.string().min(1),
  wallHighlights: z.array(z.string().min(1)).length(3),
  bestFor: z.string().min(1).optional(),
  visitTips: z.array(z.string().min(1)).min(1).max(3).optional(),
  resetPattern: z.string().min(1).optional(),
});

export type GymProfile = z.infer<typeof GymProfileSchema>;

export const GymProfilesFileSchema = z.object({
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  profiles: z.array(GymProfileSchema),
});

export const GymSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  shortName: z.string().optional(),
  chain: z.string().optional(),
  area: AreaIdSchema,
  prefecture: z.enum(['東京都', '神奈川県', '埼玉県', '千葉県']),
  address: z.string().min(1),
  nearestStation: z.string().min(1),
  coordinates: CoordinatesSchema.optional(),
  regularHours: WeeklyHoursSchema,
  memberHoursNote: z.string().optional(),
  is24HoursForMembers: z.boolean().optional(),
  notes: z.string().optional(),
  lastHoldChange: LastHoldChangeBaselineSchema.optional(),
  links: GymLinksSchema,
  collector: CollectorConfigSchema.optional(),
  officialChecks: z.array(OfficialCheckSchema).optional(),
  closingNotice: ClosingNoticeSchema.optional(),
});

export type Gym = z.infer<typeof GymSchema>;

export const ScheduleEventTypeSchema = z.enum([
  'closed',
  'hold_change_full',
  'hold_change_partial',
  'hours_change',
  'event',
]);

export type ScheduleEventType = z.infer<typeof ScheduleEventTypeSchema>;

export const EventSourceSchema = z.object({
  url: z.string().url(),
  label: z.string().min(1),
  confidence: z.enum(['verified', 'auto', 'ai_extracted']),
  fetchedAt: z.string().min(1),
});

export const ScheduleEventSchema = z
  .object({
    id: z.string().min(1),
    gymId: z.string().min(1),
    type: ScheduleEventTypeSchema,
    title: z.string().min(1),
    description: z.string().optional(),
    startDate: z.string().regex(DATE_REGEX, 'startDate must be YYYY-MM-DD'),
    endDate: z.string().regex(DATE_REGEX, 'endDate must be YYYY-MM-DD'),
    specialHours: TimeRangeSchema.optional(),
    affectedAreas: z.array(z.string()).optional(),
    source: EventSourceSchema,
  })
  .refine((val) => val.endDate >= val.startDate, {
    message: 'endDate must be on or after startDate',
  })
  .refine((val) => val.type !== 'hours_change' || Boolean(val.specialHours), {
    message: 'specialHours is required when type is hours_change',
  });

export type ScheduleEvent = z.infer<typeof ScheduleEventSchema>;

export const GymsFileSchema = z.object({
  updatedAt: z.string().min(1),
  gyms: z.array(GymSchema),
});

export const CollectorRunMetaSchema = z.object({
  gymId: z.string(),
  status: z.enum(['ok', 'error', 'skipped']),
  eventsFound: z.number().int().nonnegative(),
  checkedAt: z.string(),
  message: z.string().optional(),
});

export type CollectorRunMeta = z.infer<typeof CollectorRunMetaSchema>;

export const EventsFileSchema = z.object({
  updatedAt: z.string().min(1),
  events: z.array(ScheduleEventSchema),
  syncStatus: z.array(CollectorRunMetaSchema).optional(),
});
