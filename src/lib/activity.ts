import { DailyActivityEntry } from '../types/saberpro';

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getEntryTotal(entry: DailyActivityEntry | undefined): number {
  if (!entry) return 0;
  return (entry.questions ?? 0) + (entry.flashcards ?? 0) + (entry.essays ?? 0);
}

/**
 * Calcula la racha actual de días consecutivos con actividad.
 * Si hoy aún no hay actividad, verifica desde ayer para no romper
 * la racha del estudiante antes de que practique en el día actual.
 */
export function calculateCurrentStreak(
  dailyActivity: Record<string, DailyActivityEntry> | undefined,
  today: Date = new Date()
): number {
  if (!dailyActivity) return 0;

  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayKey = getLocalDateKey(cursor);
  if (getEntryTotal(dailyActivity[todayKey]) === 0) {
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;
  while (true) {
    const key = getLocalDateKey(cursor);
    if (getEntryTotal(dailyActivity[key]) > 0) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

const DAY_LABELS = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];

export interface DayActivityPoint {
  dateKey: string;
  label: string;
  questions: number;
  flashcards: number;
  essays: number;
  total: number;
  isToday: boolean;
}

export function getLast7DaysActivity(
  dailyActivity: Record<string, DailyActivityEntry> | undefined,
  today: Date = new Date()
): DayActivityPoint[] {
  const map = dailyActivity ?? {};
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const result: DayActivityPoint[] = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(todayStart);
    d.setDate(todayStart.getDate() - offset);
    const key = getLocalDateKey(d);
    const entry = map[key] ?? { questions: 0, flashcards: 0, essays: 0 };
    result.push({
      dateKey: key,
      label: DAY_LABELS[d.getDay()],
      questions: entry.questions ?? 0,
      flashcards: entry.flashcards ?? 0,
      essays: entry.essays ?? 0,
      total: getEntryTotal(entry),
      isToday: offset === 0,
    });
  }
  return result;
}

export function getDaysUntilExam(
  examDate: string | null | undefined,
  today: Date = new Date()
): number | null {
  if (!examDate || !/^\d{4}-\d{2}-\d{2}$/.test(examDate)) return null;
  const [y, m, d] = examDate.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const diffMs = target.getTime() - todayStart.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

export function bumpDailyActivity(
  map: Record<string, DailyActivityEntry> | undefined,
  field: keyof DailyActivityEntry,
  delta: number = 1,
  date: Date = new Date()
): Record<string, DailyActivityEntry> {
  const prevMap = map ?? {};
  const key = getLocalDateKey(date);
  const prevEntry = prevMap[key] ?? { questions: 0, flashcards: 0, essays: 0 };
  return {
    ...prevMap,
    [key]: {
      ...prevEntry,
      [field]: Math.max(0, (prevEntry[field] ?? 0) + delta),
    },
  };
}
