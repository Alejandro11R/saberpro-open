import { OptionKey, QuestionProgress } from '../types/saberpro';

export const MASTERY_STREAK_REQUIRED = 2;

export function createEmptyQuestionProgress(): QuestionProgress {
  return {
    attempts: 0,
    correct: 0,
    lastAnswerKey: null,
    lastWasCorrect: false,
    consecutiveCorrect: 0,
    inErrorQueue: false,
    mastered: false,
    flagged: false,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Registra un intento sobre una pregunta con lógica de repetición espaciada simple:
 * - Si falla: entra a la cola de errores, reinicia racha y deja de estar dominada.
 * - Si acierta y estaba en la cola de errores: suma racha; al alcanzar 2 aciertos
 *   consecutivos sale de la cola y pasa a dominada.
 */
export function recordQuestionAttempt(
  prev: QuestionProgress | undefined,
  selectedKey: OptionKey,
  isCorrect: boolean,
  nowIso: string = new Date().toISOString()
): QuestionProgress {
  const base = prev ?? createEmptyQuestionProgress();
  const attempts = base.attempts + 1;
  const correct = base.correct + (isCorrect ? 1 : 0);

  if (!isCorrect) {
    return {
      ...base,
      attempts,
      correct,
      lastAnswerKey: selectedKey,
      lastWasCorrect: false,
      consecutiveCorrect: 0,
      inErrorQueue: true,
      mastered: false,
      updatedAt: nowIso,
    };
  }

  const nextStreak = base.consecutiveCorrect + 1;
  const shouldClearError = base.inErrorQueue && nextStreak >= MASTERY_STREAK_REQUIRED;
  const stillInQueue = base.inErrorQueue && !shouldClearError;
  const mastered = base.inErrorQueue ? shouldClearError : nextStreak >= 1;

  return {
    ...base,
    attempts,
    correct,
    lastAnswerKey: selectedKey,
    lastWasCorrect: true,
    consecutiveCorrect: nextStreak,
    inErrorQueue: stillInQueue,
    mastered,
    updatedAt: nowIso,
  };
}

export function toggleQuestionFlag(
  prev: QuestionProgress | undefined,
  nowIso: string = new Date().toISOString()
): QuestionProgress {
  const base = prev ?? createEmptyQuestionProgress();
  return {
    ...base,
    flagged: !base.flagged,
    updatedAt: nowIso,
  };
}

export function getErrorQueueIds(questions: Record<string, QuestionProgress>): string[] {
  return Object.entries(questions)
    .filter(([, p]) => p.inErrorQueue)
    .map(([id]) => id);
}

export function getFlaggedIds(questions: Record<string, QuestionProgress>): string[] {
  return Object.entries(questions)
    .filter(([, p]) => p.flagged)
    .map(([id]) => id);
}
