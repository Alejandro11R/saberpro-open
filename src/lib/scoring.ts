import { CEFRLevel, ModuleId, PerformanceLevel } from '../types/saberpro';

/**
 * Mapeo transparente a la escala estimada 0–300 de Saber Pro.
 * Nota: Es una estimación orientativa basada en porcentaje de acierto;
 * el ICFES real usa modelos psicométricos TRI (Teoría de Respuesta al Ítem).
 */
export function calculateModuleScore(correct: number, total: number): number {
  if (total <= 0) return 0;
  const clamped = Math.max(0, Math.min(correct, total));
  const ratio = clamped / total;
  return Math.round(ratio * 300);
}

export function getPerformanceLevel(score: number): PerformanceLevel {
  if (score <= 125) return 1;
  if (score <= 155) return 2;
  if (score <= 190) return 3;
  return 4;
}

export function getPerformanceLevelLabel(level: PerformanceLevel): string {
  switch (level) {
    case 1:
      return 'Nivel 1 · Inicial';
    case 2:
      return 'Nivel 2 · Básico';
    case 3:
      return 'Nivel 3 · Satisfactorio';
    case 4:
      return 'Nivel 4 · Avanzado';
  }
}

export function getEnglishCEFR(score: number): CEFRLevel {
  if (score < 120) return '-A1';
  if (score <= 145) return 'A1';
  if (score <= 175) return 'A2';
  if (score <= 210) return 'B1';
  return 'B2';
}

export function getEnglishCEFRDescription(level: CEFRLevel): string {
  switch (level) {
    case '-A1':
      return 'Por debajo de A1 — Enfócate primero en Partes 1, 2 y vocabulario esencial.';
    case 'A1':
      return 'Acceso — Reconoces frases básicas y avisos cotidianos simples.';
    case 'A2':
      return 'Plataforma — Comprendes diálogos breves y textos sencillos concretos.';
    case 'B1':
      return 'Umbral — Manejas lectura académica general, conectores y gramática intermedia.';
    case 'B2':
      return 'Avanzado — Comprendes textos complejos, inferencias y vocabulario preciso.';
  }
}

/**
 * Puntaje global Saber Pro: promedio aritmético de los puntajes de
 * los módulos genéricos disponibles (en el examen real son los 5 genéricos).
 */
export function calculateGlobalScore(genericScores: number[]): number | null {
  if (genericScores.length === 0) return null;
  const sum = genericScores.reduce((acc, s) => acc + s, 0);
  return Math.round(sum / genericScores.length);
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  return `${pad(mins)}:${pad(secs)}`;
}

export const GENERIC_EXAM_MODULE_IDS: ModuleId[] = [
  'lectura-critica',
  'razonamiento-cuantitativo',
  'competencias-ciudadanas',
  'ingles',
];
