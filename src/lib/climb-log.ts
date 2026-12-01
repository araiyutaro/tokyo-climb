import { diffDaysBetweenDateStr } from './schedule';

export const CLIMB_GRADES = [
  '8級',
  '7級',
  '6級',
  '5級',
  '4級',
  '3級',
  '2級',
  '1級',
  '初段',
  '二段+',
] as const;

export type ClimbGrade = (typeof CLIMB_GRADES)[number];

const GRADE_RANK: Record<ClimbGrade, number> = Object.fromEntries(
  CLIMB_GRADES.map((g, idx) => [g, idx]),
) as Record<ClimbGrade, number>;

export interface ClimbVisit {
  id: string;
  gymId: string;
  date: string; // YYYY-MM-DD
  note?: string;
  maxGrade?: ClimbGrade;
  createdAt: string;
}

export interface GymVisitSummary {
  count: number;
  lastDate: string;
  daysAgo: number;
}

export interface ClimbStats {
  totalVisits: number;
  thisMonthCount: number;
  uniqueGymsCount: number;
  byGym: Record<string, GymVisitSummary>;
  topGyms: Array<{ gymId: string; count: number }>;
  highestGrade: ClimbGrade | null;
  gradeCounts: Array<{ grade: ClimbGrade; count: number }>;
  streakWeeks: number;
}

export const CLIMB_LOG_STORAGE_KEY = 'tokyo-climb:visits:v1';

export function addClimbVisit(
  visits: ClimbVisit[],
  gymId: string,
  date: string,
  note?: string,
  maxGrade?: ClimbGrade,
  now: Date = new Date(),
): ClimbVisit[] {
  const trimmedNote = note?.trim() || undefined;
  const existingIdx = visits.findIndex((v) => v.gymId === gymId && v.date === date);

  let next: ClimbVisit[];
  if (existingIdx >= 0) {
    next = visits.map((v, i) =>
      i === existingIdx
        ? {
            ...v,
            note: trimmedNote ?? v.note,
            maxGrade: maxGrade ?? v.maxGrade,
          }
        : v,
    );
  } else {
    const newVisit: ClimbVisit = {
      id: `visit-${gymId}-${date}-${Math.random().toString(36).slice(2, 7)}`,
      gymId,
      date,
      note: trimmedNote,
      maxGrade,
      createdAt: now.toISOString(),
    };
    next = [newVisit, ...visits];
  }

  return next.sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return b.createdAt.localeCompare(a.createdAt);
  });
}

export function removeClimbVisit(visits: ClimbVisit[], visitId: string): ClimbVisit[] {
  return visits.filter((v) => v.id !== visitId);
}

export function hasVisitedOnDate(
  visits: ClimbVisit[],
  gymId: string,
  date: string,
): boolean {
  return visits.some((v) => v.gymId === gymId && v.date === date);
}

/** Mon-Sun ISO-like integer week index from YYYY-MM-DD */
function getMondayWeekIndex(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  const epochDays = Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
  // 1970-01-01 was Thursday (offset +3 aligns Monday to divisible-by-7 boundary)
  return Math.floor((epochDays + 3) / 7);
}

export function computeClimbStats(visits: ClimbVisit[], todayStr: string): ClimbStats {
  const monthPrefix = todayStr.slice(0, 7); // YYYY-MM
  let thisMonthCount = 0;
  const byGym: Record<string, GymVisitSummary> = {};
  const gradeMap = new Map<ClimbGrade, number>();
  const visitedWeeks = new Set<number>();
  let highestGrade: ClimbGrade | null = null;

  for (const v of visits) {
    if (v.date.startsWith(monthPrefix)) {
      thisMonthCount += 1;
    }
    if (/^\d{4}-\d{2}-\d{2}$/.test(v.date)) {
      visitedWeeks.add(getMondayWeekIndex(v.date));
    }
    if (v.maxGrade && v.maxGrade in GRADE_RANK) {
      gradeMap.set(v.maxGrade, (gradeMap.get(v.maxGrade) ?? 0) + 1);
      if (highestGrade === null || GRADE_RANK[v.maxGrade] > GRADE_RANK[highestGrade]) {
        highestGrade = v.maxGrade;
      }
    }
    const existing = byGym[v.gymId];
    if (!existing) {
      byGym[v.gymId] = {
        count: 1,
        lastDate: v.date,
        daysAgo: Math.max(0, diffDaysBetweenDateStr(todayStr, v.date)),
      };
    } else {
      const latestDate = v.date > existing.lastDate ? v.date : existing.lastDate;
      byGym[v.gymId] = {
        count: existing.count + 1,
        lastDate: latestDate,
        daysAgo: Math.max(0, diffDaysBetweenDateStr(todayStr, latestDate)),
      };
    }
  }

  const topGyms = Object.entries(byGym)
    .map(([gymId, info]) => ({ gymId, count: info.count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const gradeCounts = Array.from(gradeMap.entries())
    .map(([grade, count]) => ({ grade, count }))
    .sort((a, b) => GRADE_RANK[b.grade] - GRADE_RANK[a.grade]);

  let streakWeeks = 0;
  if (visitedWeeks.size > 0 && /^\d{4}-\d{2}-\d{2}$/.test(todayStr)) {
    const todayWeek = getMondayWeekIndex(todayStr);
    let cursor = visitedWeeks.has(todayWeek)
      ? todayWeek
      : visitedWeeks.has(todayWeek - 1)
        ? todayWeek - 1
        : -1;
    while (cursor >= 0 && visitedWeeks.has(cursor)) {
      streakWeeks += 1;
      cursor -= 1;
    }
  }

  return {
    totalVisits: visits.length,
    thisMonthCount,
    uniqueGymsCount: Object.keys(byGym).length,
    byGym,
    topGyms,
    highestGrade,
    gradeCounts,
    streakWeeks,
  };
}
