import { MODULE_MAP } from '../data/modulesMeta';
import { ModuleId } from '../types/saberpro';

export interface StudySessionItem {
  id: string;
  dateIso: string;
  dayLabel: string;
  moduleId: ModuleId | 'diagnostico' | 'simulacro' | 'errores';
  title: string;
  focus: string;
  route: string;
  durationMinutes: number;
}

export interface StudyWeek {
  weekNumber: number;
  phase: 'Base y diagnóstico' | 'Profundización' | 'Simulacros y cierre';
  startDateIso: string;
  endDateIso: string;
  sessions: StudySessionItem[];
}

export interface StudyPlan {
  generatedAtIso: string;
  examDateIso: string | null;
  careerName: string;
  daysPerWeek: 3 | 4 | 5;
  studyHour: number;
  totalWeeks: number;
  totalSessions: number;
  weeks: StudyWeek[];
}

const GENERIC_ORDER: ModuleId[] = [
  'lectura-critica',
  'razonamiento-cuantitativo',
  'competencias-ciudadanas',
  'ingles',
  'comunicacion-escrita',
];

const WEEKDAYS_BY_COUNT: Record<3 | 4 | 5, number[]> = {
  3: [1, 3, 6], // Lun, Mié, Sáb
  4: [1, 2, 4, 6], // Lun, Mar, Jue, Sáb
  5: [1, 2, 3, 4, 6], // Lun, Mar, Mié, Jue, Sáb
};

const DAY_NAMES_ES = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MONTH_NAMES_ES = [
  'ene',
  'feb',
  'mar',
  'abr',
  'may',
  'jun',
  'jul',
  'ago',
  'sep',
  'oct',
  'nov',
  'dic',
];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function toIsoDate(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseIsoDateLocal(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]) - 1;
  const day = Number(m[3]);
  const d = new Date(year, month, day, 12, 0, 0, 0);
  if (d.getFullYear() !== year || d.getMonth() !== month || d.getDate() !== day) return null;
  return d;
}

function formatDayLabel(d: Date): string {
  return `${DAY_NAMES_ES[d.getDay()]} ${d.getDate()} ${MONTH_NAMES_ES[d.getMonth()]}`;
}

function getMondayOnOrAfter(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  const day = d.getDay();
  const offset = day === 0 ? 1 : day === 1 ? 0 : 8 - day;
  d.setDate(d.getDate() + offset);
  return d;
}

function moduleRoute(moduleId: ModuleId): string {
  if (moduleId === 'ingles') return '/ingles';
  if (moduleId === 'comunicacion-escrita') return '/ensayo';
  return `/modulo/${moduleId}`;
}

function moduleFocus(moduleId: ModuleId, score: number | null | undefined): string {
  const priorityHint =
    score === null || score === undefined
      ? 'Módulo sin diagnóstico aún'
      : score < 150
        ? `Prioridad alta (est. ${score}/300)`
        : `Consolidar nivel (est. ${score}/300)`;

  if (moduleId === 'ingles') {
    return `${priorityHint} · Ruta A1–B2, flashcards con audio y práctica por partes.`;
  }
  if (moduleId === 'comunicacion-escrita') {
    return `${priorityHint} · Redacta 1 ensayo (40 min) y evalúalo con la rúbrica oficial.`;
  }
  return `${priorityHint} · Repasa la guía de estudio y resuelve 10–15 preguntas.`;
}

export function generateStudyPlan(params: {
  examDate: string | null;
  careerName: string;
  activeSpecifics: ModuleId[];
  moduleScores: Partial<Record<ModuleId, number | null>>;
  daysPerWeek: 3 | 4 | 5;
  studyHour: number;
  referenceDate?: Date;
}): StudyPlan {
  const ref = params.referenceDate
    ? new Date(
        params.referenceDate.getFullYear(),
        params.referenceDate.getMonth(),
        params.referenceDate.getDate(),
        12,
        0,
        0,
        0
      )
    : (() => {
        const now = new Date();
        return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0, 0);
      })();

  const tomorrow = new Date(ref);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const parsedExam = params.examDate ? parseIsoDateLocal(params.examDate) : null;
  const hasFutureExam = Boolean(parsedExam && parsedExam.getTime() > tomorrow.getTime());

  let totalWeeks = 8;
  let planStartMonday = getMondayOnOrAfter(tomorrow);

  if (hasFutureExam && parsedExam) {
    const daysUntil = Math.floor((parsedExam.getTime() - ref.getTime()) / (24 * 60 * 60 * 1000));
    totalWeeks = Math.max(2, Math.min(12, Math.floor(daysUntil / 7)));
    if (daysUntil > 12 * 7) {
      // Planificar las 12 semanas previas al examen
      const targetStart = new Date(parsedExam);
      targetStart.setDate(targetStart.getDate() - totalWeeks * 7);
      const candidate = getMondayOnOrAfter(targetStart);
      planStartMonday = candidate.getTime() >= tomorrow.getTime() ? candidate : getMondayOnOrAfter(tomorrow);
    } else {
      const candidate = new Date(tomorrow);
      // Ajustar al lunes si todavía deja espacio suficiente antes del examen
      const monday = getMondayOnOrAfter(tomorrow);
      const weeksFromMonday = Math.floor(
        (parsedExam.getTime() - monday.getTime()) / (7 * 24 * 60 * 60 * 1000)
      );
      if (weeksFromMonday >= 2) {
        planStartMonday = monday;
        totalWeeks = Math.max(2, Math.min(12, weeksFromMonday));
      } else {
        planStartMonday = candidate;
      }
    }
  }

  // Priorizar módulos genéricos con menor puntaje estimado (null → 120 para estudiar pronto)
  const prioritizedGenerics = [...GENERIC_ORDER].sort((a, b) => {
    const sa = params.moduleScores[a] ?? 120;
    const sb = params.moduleScores[b] ?? 120;
    return sa - sb;
  });

  const validSpecifics = params.activeSpecifics.filter((id) => Boolean(MODULE_MAP[id]));

  // Cola de rotación para semanas intermedias: intercala genéricos prioritarios con específicos
  const rotationQueue: ModuleId[] = [];
  const maxLen = Math.max(prioritizedGenerics.length, validSpecifics.length);
  for (let i = 0; i < maxLen; i++) {
    if (prioritizedGenerics[i]) rotationQueue.push(prioritizedGenerics[i]);
    if (validSpecifics[i]) rotationQueue.push(validSpecifics[i]);
  }
  // Asegurar que las primeras dos genéricas más débiles aparezcan con mayor frecuencia
  const weakestTwo = prioritizedGenerics.slice(0, 2);
  const fullPool: ModuleId[] = [...prioritizedGenerics, ...validSpecifics, ...weakestTwo];

  const weekdays = WEEKDAYS_BY_COUNT[params.daysPerWeek];
  const weeks: StudyWeek[] = [];
  let rotationCursor = 0;
  let totalSessions = 0;

  for (let w = 0; w < totalWeeks; w++) {
    const weekNumber = w + 1;
    const phase: StudyWeek['phase'] =
      weekNumber === 1
        ? 'Base y diagnóstico'
        : weekNumber >= totalWeeks - 1 && totalWeeks >= 4
          ? 'Simulacros y cierre'
          : weekNumber === totalWeeks
            ? 'Simulacros y cierre'
            : 'Profundización';

    const weekStart = new Date(planStartMonday);
    weekStart.setDate(weekStart.getDate() + w * 7);

    const sessions: StudySessionItem[] = [];
    for (let sIdx = 0; sIdx < weekdays.length; sIdx++) {
      const targetWeekday = weekdays[sIdx];
      const sessionDate = new Date(weekStart);
      const mondayOffset = targetWeekday - 1;
      sessionDate.setDate(weekStart.getDate() + mondayOffset);

      // Si el examen está fijado y la fecha se pasa o cae el mismo día, retroceder al día anterior
      if (hasFutureExam && parsedExam && sessionDate.getTime() >= parsedExam.getTime()) {
        const clamped = new Date(parsedExam);
        clamped.setDate(clamped.getDate() - 1);
        if (clamped.getTime() < ref.getTime()) continue;
        sessionDate.setTime(clamped.getTime());
      }

      const dateIso = toIsoDate(sessionDate);
      const dayLabel = formatDayLabel(sessionDate);
      const id = `w${weekNumber}-s${sIdx + 1}`;

      let item: StudySessionItem;

      if (weekNumber === 1 && sIdx === 0) {
        item = {
          id,
          dateIso,
          dayLabel,
          moduleId: 'diagnostico',
          title: 'Diagnóstico rápido (25 min)',
          focus: 'Identifica tus puntajes base y define qué módulos priorizar esta semana.',
          route: '/diagnostico',
          durationMinutes: 45,
        };
      } else if (phase === 'Simulacros y cierre' && sIdx === weekdays.length - 1) {
        item = {
          id,
          dateIso,
          dayLabel,
          moduleId: 'simulacro',
          title:
            weekNumber === totalWeeks
              ? 'Simulacro final cronometrado'
              : 'Simulacro real cronometrado',
          focus: 'Entrena ritmo y resistencia sin retroalimentación inmediata.',
          route: '/simulacro',
          durationMinutes: 60,
        };
      } else if (phase === 'Simulacros y cierre' && sIdx === 0) {
        item = {
          id,
          dateIso,
          dayLabel,
          moduleId: 'errores',
          title: 'Repaso de cola de errores',
          focus: 'Corrige preguntas falladas hasta lograr 2 aciertos seguidos en cada una.',
          route: '/errores',
          durationMinutes: 45,
        };
      } else if (phase === 'Base y diagnóstico') {
        const modId = prioritizedGenerics[(sIdx - 1) % prioritizedGenerics.length];
        const mod = MODULE_MAP[modId];
        item = {
          id,
          dateIso,
          dayLabel,
          moduleId: modId,
          title: mod.shortName,
          focus: moduleFocus(modId, params.moduleScores[modId]),
          route: moduleRoute(modId),
          durationMinutes: 45,
        };
      } else {
        const source = rotationQueue.length > 0 ? fullPool : prioritizedGenerics;
        const modId = source[rotationCursor % source.length];
        rotationCursor += 1;
        const mod = MODULE_MAP[modId];
        item = {
          id,
          dateIso,
          dayLabel,
          moduleId: modId,
          title: mod.shortName,
          focus: moduleFocus(modId, params.moduleScores[modId]),
          route: moduleRoute(modId),
          durationMinutes: modId === 'comunicacion-escrita' ? 60 : 45,
        };
      }

      sessions.push(item);
      totalSessions += 1;
    }

    if (sessions.length > 0) {
      weeks.push({
        weekNumber,
        phase,
        startDateIso: sessions[0].dateIso,
        endDateIso: sessions[sessions.length - 1].dateIso,
        sessions,
      });
    }
  }

  return {
    generatedAtIso: toIsoDate(ref),
    examDateIso: hasFutureExam && parsedExam ? toIsoDate(parsedExam) : null,
    careerName: params.careerName,
    daysPerWeek: params.daysPerWeek,
    studyHour: params.studyHour,
    totalWeeks: weeks.length,
    totalSessions,
    weeks,
  };
}

export function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

function formatIcsDateCompact(iso: string): string {
  return iso.replace(/-/g, '');
}

function formatIcsTimestampUtc(date: Date): string {
  return (
    `${date.getUTCFullYear()}${pad2(date.getUTCMonth() + 1)}${pad2(date.getUTCDate())}` +
    `T${pad2(date.getUTCHours())}${pad2(date.getUTCMinutes())}${pad2(date.getUTCSeconds())}Z`
  );
}

export function generateStudyPlanIcs(
  plan: StudyPlan,
  baseUrl = 'https://alejandro11r.github.io/saberpro-open/'
): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const dtStamp = formatIcsTimestampUtc(new Date());

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SaberPro Open//Plan de Estudio//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(`Plan Saber Pro — ${plan.careerName}`)}`,
  ];

  for (const week of plan.weeks) {
    for (const session of week.sessions) {
      const compactDate = formatIcsDateCompact(session.dateIso);
      const startHour = Math.max(0, Math.min(23, Math.floor(plan.studyHour)));
      const totalEndMinutes = startHour * 60 + session.durationMinutes;
      const endHour = Math.min(23, Math.floor(totalEndMinutes / 60));
      const endMin = totalEndMinutes >= 24 * 60 ? 59 : totalEndMinutes % 60;

      const fullUrl = `${normalizedBase}#${session.route}`;
      const description = `${session.focus}\n\nSemana ${week.weekNumber} (${week.phase})\nAbrir módulo: ${fullUrl}`;

      lines.push(
        'BEGIN:VEVENT',
        `UID:saberpro-${session.id}-${compactDate}@saberpro-open`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART:${compactDate}T${pad2(startHour)}0000`,
        `DTEND:${compactDate}T${pad2(endHour)}${pad2(endMin)}00`,
        `SUMMARY:${escapeIcsText(`Saber Pro · ${session.title}`)}`,
        `DESCRIPTION:${escapeIcsText(description)}`,
        `URL:${fullUrl}`,
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        'TRIGGER:-PT30M',
        'DESCRIPTION:Sesión Saber Pro en 30 min',
        'END:VALARM',
        'END:VEVENT'
      );
    }
  }

  if (plan.examDateIso) {
    const examDate = parseIsoDateLocal(plan.examDateIso);
    if (examDate) {
      const nextDay = new Date(examDate);
      nextDay.setDate(nextDay.getDate() + 1);
      lines.push(
        'BEGIN:VEVENT',
        `UID:saberpro-exam-day-${formatIcsDateCompact(plan.examDateIso)}@saberpro-open`,
        `DTSTAMP:${dtStamp}`,
        `DTSTART;VALUE=DATE:${formatIcsDateCompact(plan.examDateIso)}`,
        `DTEND;VALUE=DATE:${formatIcsDateCompact(toIsoDate(nextDay))}`,
        `SUMMARY:${escapeIcsText('Examen ICFES Saber Pro')}`,
        `DESCRIPTION:${escapeIcsText('Día del examen Saber Pro. Verifica tu citación y documento en PRISMA (prisma.icfes.gov.co).')}`,
        'BEGIN:VALARM',
        'ACTION:DISPLAY',
        'TRIGGER:-P1D',
        'DESCRIPTION:Mañana presentas el examen Saber Pro',
        'END:VALARM',
        'END:VEVENT'
      );
    }
  }

  lines.push('END:VCALENDAR', '');
  return lines.join('\r\n');
}
