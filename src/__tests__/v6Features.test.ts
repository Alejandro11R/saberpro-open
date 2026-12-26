import { describe, expect, it } from 'vitest';
import { trackEvent } from '../components/AnalyticsTracker';
import { escapeIcsText, generateStudyPlan, generateStudyPlanIcs } from '../lib/studyPlan';

describe('v6Features — studyPlan', () => {
  it('genera 8 semanas por defecto sin fecha de examen e inicia con diagnóstico', () => {
    const plan = generateStudyPlan({
      examDate: null,
      careerName: 'Ing. Sistemas',
      activeSpecifics: ['diseno-software'],
      moduleScores: {},
      daysPerWeek: 4,
      studyHour: 19,
      referenceDate: new Date(2026, 11, 25, 12, 0, 0),
    });

    expect(plan.totalWeeks).toBe(8);
    expect(plan.weeks[0].sessions.length).toBe(4);
    expect(plan.weeks[0].sessions[0].moduleId).toBe('diagnostico');
    expect(plan.examDateIso).toBeNull();
  });

  it('prioriza el módulo genérico con puntaje más bajo e incluye específicos de la carrera', () => {
    const plan = generateStudyPlan({
      examDate: null,
      careerName: 'Ing. Sistemas',
      activeSpecifics: ['diseno-software', 'gestion-proyectos'],
      moduleScores: {
        'lectura-critica': 220,
        'razonamiento-cuantitativo': 210,
        'competencias-ciudadanas': 215,
        'comunicacion-escrita': 200,
        ingles: 85,
      },
      daysPerWeek: 5,
      studyHour: 19,
      referenceDate: new Date(2026, 11, 25, 12, 0, 0),
    });

    // Segunda sesión de la semana 1 debe ser inglés (puntaje más bajo: 85)
    expect(plan.weeks[0].sessions[1].moduleId).toBe('ingles');
    const allIds = plan.weeks.flatMap((w) => w.sessions.map((s) => s.moduleId));
    expect(allIds).toContain('diseno-software');
    expect(allIds).toContain('gestion-proyectos');
  });

  it('ajusta semanas según fecha futura y nunca agenda sesiones después del examen', () => {
    const examDate = '2027-02-01';
    const plan = generateStudyPlan({
      examDate,
      careerName: 'Solo Genéricas',
      activeSpecifics: [],
      moduleScores: {},
      daysPerWeek: 3,
      studyHour: 18,
      referenceDate: new Date(2026, 11, 25, 12, 0, 0),
    });

    expect(plan.examDateIso).toBe(examDate);
    expect(plan.totalWeeks).toBeGreaterThanOrEqual(2);
    expect(plan.totalWeeks).toBeLessThanOrEqual(6);
    for (const w of plan.weeks) {
      for (const s of w.sessions) {
        expect(s.dateIso < examDate).toBe(true);
      }
    }
  });
});

describe('v6Features — ICS export', () => {
  it('escapa caracteres especiales según RFC 5545', () => {
    expect(escapeIcsText('A, B; C\nD\\E')).toBe('A\\, B\\; C\\nD\\\\E');
  });

  it('genera un archivo .ics válido con alarmas, URLs y fecha del examen', () => {
    const plan = generateStudyPlan({
      examDate: '2027-05-23',
      careerName: 'Ing. Sistemas',
      activeSpecifics: ['diseno-software'],
      moduleScores: {},
      daysPerWeek: 3,
      studyHour: 19,
      referenceDate: new Date(2027, 2, 1, 12, 0, 0),
    });

    const ics = generateStudyPlanIcs(plan);
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true);
    expect(ics.endsWith('END:VCALENDAR\r\n')).toBe(true);
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain('BEGIN:VALARM');
    expect(ics).toContain('TRIGGER:-PT30M');
    expect(ics).toContain('https://alejandro11r.github.io/saberpro-open/#/diagnostico');
    expect(ics).toContain('DTSTART;VALUE=DATE:20270523');
    expect(ics).toContain('Examen ICFES Saber Pro');
  });
});

describe('v6Features — trackEvent', () => {
  it('no lanza errores en entorno Node sin window.umami', () => {
    expect(() => trackEvent('career_selected', { career: 'ing-sistemas' })).not.toThrow();
  });
});
