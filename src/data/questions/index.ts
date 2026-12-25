import { EnglishPart, ModuleId, Question } from '../../types/saberpro';
import { ATENCION_SALUD_QUESTIONS } from './atencionSalud';
import { COMPETENCIAS_CIUDADANAS_QUESTIONS } from './competenciasCiudadanas';
import { COMUNICACION_JURIDICA_QUESTIONS } from './comunicacionJuridica';
import { DISENO_SOFTWARE_QUESTIONS } from './disenoSoftware';
import { ENSENAR_FORMAR_EVALUAR_QUESTIONS } from './ensenarFormarEvaluar';
import { FORMULACION_PROYECTOS_QUESTIONS } from './formulacionProyectos';
import { GESTION_FINANCIERA_QUESTIONS } from './gestionFinanciera';
import { GESTION_ORGANIZACIONES_QUESTIONS } from './gestionOrganizaciones';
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
  ...GESTION_ORGANIZACIONES_QUESTIONS,
  ...GESTION_FINANCIERA_QUESTIONS,
  ...COMUNICACION_JURIDICA_QUESTIONS,
  ...ATENCION_SALUD_QUESTIONS,
  ...ENSENAR_FORMAR_EVALUAR_QUESTIONS,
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

/**
 * Arma un diagnóstico balanceado de 18 preguntas adaptado a la carrera elegida:
 * - Si tiene módulos específicos activos: 14 genéricas + 4 distribuidas entre sus específicos.
 * - Si es "Solo Genéricas": 18 genéricas balanceadas.
 */
export function getDiagnosticQuestions(specificIds: ModuleId[] = []): Question[] {
  const genericBase: Question[] = [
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
  ];

  const validSpecifics = specificIds.filter((id) => getQuestionsByModule(id).length > 0);
  if (validSpecifics.length === 0) {
    return [
      ...genericBase,
      LECTURA_CRITICA_QUESTIONS[10],
      RAZONAMIENTO_CUANTITATIVO_QUESTIONS[10],
      COMPETENCIAS_CIUDADANAS_QUESTIONS[14],
      INGLES_QUESTIONS[31], // Part 7
    ];
  }

  const extras: Question[] = [];
  let round = 0;
  while (extras.length < 4) {
    let added = false;
    for (const id of validSpecifics) {
      if (extras.length >= 4) break;
      const pool = getQuestionsByModule(id);
      if (round < pool.length) {
        extras.push(pool[round]);
        added = true;
      }
    }
    if (!added) break;
    round += 1;
  }

  return [...genericBase, ...extras];
}
