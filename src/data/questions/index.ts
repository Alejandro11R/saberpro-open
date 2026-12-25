import { EnglishPart, ModuleId, Question } from '../../types/saberpro';
import { COMPETENCIAS_CIUDADANAS_QUESTIONS } from './competenciasCiudadanas';
import { DISENO_SOFTWARE_QUESTIONS } from './disenoSoftware';
import { FORMULACION_PROYECTOS_QUESTIONS } from './formulacionProyectos';
import { GESTION_PROYECTOS_QUESTIONS } from './gestionProyectos';
import { INGLES_QUESTIONS } from './ingles';
import { LECTURA_CRITICA_QUESTIONS } from './lecturaCritica';
import { PENSAMIENTO_CIENTIFICO_QUESTIONS } from './pensamientoCientifico';
import { RAZONAMIENTO_CUANTITATIVO_QUESTIONS } from './razonamientoCuantitativo';

export const ALL_QUESTIONS: Question[] = [
  ...LECTURA_CRITICA_QUESTIONS,
  ...RAZONAMIENTO_CUANTITATIVO_QUESTIONS,
  ...COMPETENCIAS_CIUDADANAS_QUESTIONS,
  ...INGLES_QUESTIONS,
  ...DISENO_SOFTWARE_QUESTIONS,
  ...FORMULACION_PROYECTOS_QUESTIONS,
  ...GESTION_PROYECTOS_QUESTIONS,
  ...PENSAMIENTO_CIENTIFICO_QUESTIONS,
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsByModule(moduleId: ModuleId): Question[] {
  return ALL_QUESTIONS.filter((q) => q.moduleId === moduleId);
}

export function getQuestionsByAfirmacion(moduleId: ModuleId, afirmacionId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.moduleId === moduleId && q.afirmacionId === afirmacionId);
}

export function getEnglishQuestionsByPart(part: EnglishPart): Question[] {
  return INGLES_QUESTIONS.filter((q) => q.englishPart === part);
}

export function getDiagnosticQuestions(): Question[] {
  return [
    LECTURA_CRITICA_QUESTIONS[0],
    LECTURA_CRITICA_QUESTIONS[6],
    LECTURA_CRITICA_QUESTIONS[17],
    RAZONAMIENTO_CUANTITATIVO_QUESTIONS[0],
    RAZONAMIENTO_CUANTITATIVO_QUESTIONS[1],
    RAZONAMIENTO_CUANTITATIVO_QUESTIONS[6],
    COMPETENCIAS_CIUDADANAS_QUESTIONS[0],
    COMPETENCIAS_CIUDADANAS_QUESTIONS[4],
    COMPETENCIAS_CIUDADANAS_QUESTIONS[8],
    INGLES_QUESTIONS[0], // Part 1
    INGLES_QUESTIONS[6], // Part 2
    INGLES_QUESTIONS[12], // Part 3
    INGLES_QUESTIONS[16], // Part 4
    INGLES_QUESTIONS[26], // Part 6
    DISENO_SOFTWARE_QUESTIONS[1],
    DISENO_SOFTWARE_QUESTIONS[3],
    GESTION_PROYECTOS_QUESTIONS[0],
    PENSAMIENTO_CIENTIFICO_QUESTIONS[3],
  ];
}
