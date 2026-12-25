import { OptionKey, Question, QuestionOption } from '../types/saberpro';

const ORDERED_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export function seededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s += 0x6d2b79f5;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleArray<T>(items: T[], seed?: number): T[] {
  const rng = seed !== undefined ? seededRng(seed) : Math.random;
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function hasPositionalReference(options: QuestionOption[]): boolean {
  const pattern = /\b(todas las anteriores|ninguna de las anteriores|[A-D]\s+y\s+[A-D]|opci[oó]n\s+[A-D])\b/i;
  return options.some((o) => pattern.test(o.text));
}

/**
 * Mezcla las opciones de una pregunta remapeando de forma exacta `correctKey`
 * y `distractorNotes`. Respeta siempre el banco compartido A–H de Inglés Parte 1
 * y evita mezclar opciones con referencias cruzadas ("A y B", "Todas las anteriores").
 */
export function shuffleQuestionOptions(question: Question, seed?: number): Question {
  if (question.englishPart === 1 && question.sharedWordBank) {
    return question;
  }
  if (question.options.length > 4 || hasPositionalReference(question.options)) {
    return question;
  }

  const tagged = question.options.map((opt) => ({
    oldKey: opt.key,
    text: opt.text,
    isCorrect: opt.key === question.correctKey,
    distractorNote: question.distractorNotes[opt.key],
  }));

  const mixed = shuffleArray(tagged, seed);
  const newOptions: QuestionOption[] = [];
  let newCorrectKey: OptionKey = question.correctKey;
  const newDistractorNotes: Partial<Record<OptionKey, string>> = {};

  mixed.forEach((item, idx) => {
    const nextKey = ORDERED_KEYS[idx];
    newOptions.push({ key: nextKey, text: item.text });
    if (item.isCorrect) newCorrectKey = nextKey;
    if (item.distractorNote) newDistractorNotes[nextKey] = item.distractorNote;
  });

  return {
    ...question,
    options: newOptions,
    correctKey: newCorrectKey,
    distractorNotes: newDistractorNotes,
  };
}

export function stringToSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
