import { UserProgress } from '../types/saberpro';

export const STORAGE_KEY = 'saberpro-sistemas:progress:v1';

export function createDefaultProgress(): UserProgress {
  return {
    version: 1,
    theme: 'light',
    careerId: 'solo-genericas',
    customSpecifics: [],
    fontScale: 'normal',
    examDate: null,
    dailyGoal: 10,
    dailyActivity: {},
    questions: {},
    flashcardsMastered: [],
    examHistory: [],
    essays: [],
  };
}

function hydrateProgress(parsed: UserProgress): UserProgress {
  return {
    ...createDefaultProgress(),
    ...parsed,
    careerId: parsed.careerId ?? 'solo-genericas',
    customSpecifics: Array.isArray(parsed.customSpecifics) ? parsed.customSpecifics : [],
    fontScale:
      parsed.fontScale === 'large' || parsed.fontScale === 'xlarge' ? parsed.fontScale : 'normal',
    examDate: typeof parsed.examDate === 'string' ? parsed.examDate : null,
    dailyGoal:
      typeof parsed.dailyGoal === 'number' && parsed.dailyGoal > 0 ? parsed.dailyGoal : 10,
    dailyActivity:
      parsed.dailyActivity && typeof parsed.dailyActivity === 'object' && !Array.isArray(parsed.dailyActivity)
        ? parsed.dailyActivity
        : {},
  };
}

export function isValidUserProgress(data: unknown): data is UserProgress {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Record<string, unknown>;
  if (obj.version !== 1) return false;
  if (obj.theme !== 'light' && obj.theme !== 'dark') return false;
  if (!obj.questions || typeof obj.questions !== 'object' || Array.isArray(obj.questions)) return false;
  if (!Array.isArray(obj.flashcardsMastered)) return false;
  if (!Array.isArray(obj.examHistory)) return false;
  if (!Array.isArray(obj.essays)) return false;
  return true;
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed: unknown = JSON.parse(raw);
    if (isValidUserProgress(parsed)) {
      return hydrateProgress(parsed);
    }
    return createDefaultProgress();
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function exportProgressJson(progress: UserProgress): string {
  return JSON.stringify(progress, null, 2);
}

export function importProgressJson(raw: string): { ok: true; data: UserProgress } | { ok: false; error: string } {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isValidUserProgress(parsed)) {
      return {
        ok: false,
        error: 'El archivo no tiene el formato válido de respaldo de SaberPro Open (v1).',
      };
    }
    return { ok: true, data: hydrateProgress(parsed) };
  } catch {
    return {
      ok: false,
      error: 'No se pudo leer el JSON. Verifica que el archivo no esté dañado.',
    };
  }
}

export function downloadTextFile(filename: string, content: string, mimeType = 'application/json'): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
