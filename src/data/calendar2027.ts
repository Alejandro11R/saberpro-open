export const LAST_VERIFIED_DATE = '2026-12-25';

export interface CalendarMilestone {
  label: string;
  dateRange: string;
  note?: string;
  highlight?: boolean;
}

export interface CalendarCycle {
  id: '2027-1' | '2027-2';
  name: string;
  badge: string;
  examIsoDate: string;
  examDisplayDate: string;
  statusNote: string;
  milestones: CalendarMilestone[];
}

export const CALENDAR_2027_CYCLES: CalendarCycle[] = [
  {
    id: '2027-1',
    name: 'Convocatoria 2027-1 (Primer Semestre)',
    badge: 'Preinscripción abierta',
    examIsoDate: '2027-05-23',
    examDisplayDate: 'Domingo 23 de mayo de 2027',
    statusNote:
      'Consulta ya con la coordinación de tu programa si tu universidad te preinscribe en esta cohorte.',
    milestones: [
      {
        label: 'Preinscripción por las universidades (IES)',
        dateRange: '7 dic 2026 – 12 feb 2027',
        note: 'Paso obligatorio: tu institución debe cargarte primero en PRISMA.',
      },
      {
        label: 'Registro y pago ordinario en PRISMA',
        dateRange: '12 ene – 12 feb 2027',
        note: 'Tarifas diferenciadas según rango socioeconómico.',
      },
      {
        label: 'Registro y pago extraordinario',
        dateRange: '15 feb – 26 feb 2027',
        note: 'Aplica recargo sobre la tarifa ordinaria.',
      },
      {
        label: 'Publicación de citaciones',
        dateRange: '7 may 2027',
        note: 'Verifica ciudad, sede, salón y hora exacta.',
      },
      {
        label: 'Aplicación del examen',
        dateRange: 'Domingo 23 de mayo de 2027',
        highlight: true,
        note: 'Modalidad electrónica en sitio (computador).',
      },
      {
        label: 'Certificados y resultados individuales',
        dateRange: '27 ago 2027',
      },
    ],
  },
  {
    id: '2027-2',
    name: 'Convocatoria 2027-2 (Segundo Semestre)',
    badge: 'Próxima cohorte',
    examIsoDate: '2027-10-10',
    examDisplayDate: 'Domingo 10 de octubre de 2027',
    statusNote:
      'Ideal si cumples el 75% de créditos durante el primer semestre de 2027.',
    milestones: [
      {
        label: 'Preinscripción por las universidades (IES)',
        dateRange: '11 may – 4 jun 2027',
        note: 'Verifica tu combinatoria de módulos específicos con tu facultad.',
      },
      {
        label: 'Registro y pago ordinario en PRISMA',
        dateRange: '1 jun – 2 jul 2027',
      },
      {
        label: 'Aplicación del examen',
        dateRange: 'Domingo 10 de octubre de 2027',
        highlight: true,
        note: 'Modalidad electrónica en sitio (computador).',
      },
    ],
  },
];

export interface KeyFact {
  title: string;
  body: string;
}

export const KEY_FACTS_2027: KeyFact[] = [
  {
    title: 'Regla del 75% de créditos',
    body: 'Para inscribirte debes haber aprobado al menos el 75% de los créditos de tu plan de estudios y contar con el aval previo de tu universidad (IES).',
  },
  {
    title: 'Modalidad electrónica en sitio',
    body: 'La aplicación masiva se realiza en computador en centros autorizados por el ICFES. Practicar en pantalla con el simulador y Modo Enfoque te prepara para ese formato.',
  },
  {
    title: 'Tarifas diferenciadas',
    body: 'El ICFES aplica rangos tarifarios según condiciones socioeconómicas para facilitar el acceso. Revisa el valor exacto al generar tu recibo en PRISMA.',
  },
  {
    title: 'Incentivos por alto puntaje',
    body: 'Distinción "Mejores Saber Pro" (MinEducación), líneas/becas de posgrado con ICETEX y beneficios internos de cada universidad (descuentos en posgrado o exoneración de derechos de grado).',
  },
];

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export const EXAM_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'chk-credits',
    label: 'Confirmar que cumplo ≥ 75% de créditos aprobados',
    detail: 'Revisa tu historial académico antes de iniciar el periodo de preinscripción.',
  },
  {
    id: 'chk-ies',
    label: 'Validar mi preinscripción y combinatoria en la universidad',
    detail: 'Pregunta a coordinación qué módulos específicos inscribieron para tu código SNIES.',
  },
  {
    id: 'chk-prisma',
    label: 'Completar registro y pago en PRISMA dentro de fechas ordinarias',
    detail: 'Evita recargos extraordinarios guardando el comprobante de pago.',
  },
  {
    id: 'chk-citation',
    label: 'Descargar mi citación y ubicar la sede con anticipación',
    detail: 'Revisa ruta de transporte y sal con al menos 45 min de margen.',
  },
  {
    id: 'chk-id',
    label: 'Llevar documento de identidad físico original',
    detail: 'Cédula original, contraseña válida o pasaporte según indique la citación.',
  },
  {
    id: 'chk-rest',
    label: 'Dormir bien la noche anterior e hidratarte con moderación',
    detail: 'Son entre 4h 20m (solo genéricas) y ~8h (con 3 específicos); la resistencia pesa mucho.',
  },
  {
    id: 'chk-strategy',
    label: 'Aplicar estrategia de manejo de fatiga (horas 3–5)',
    detail: 'Lee primero la pregunta en textos largos, marca las dudosas y no te quedes bloqueado > 2.5 min.',
  },
  {
    id: 'chk-essay',
    label: 'Reservar 40 min completos para Comunicación Escrita',
    detail: 'Planea tesis + 2 argumentos + contraargumento + cierre en los primeros 5 min.',
  },
];
