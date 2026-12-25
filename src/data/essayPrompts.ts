import { EssayPrompt, RubricCriterion } from '../types/saberpro';

export const ESSAY_PROMPTS: EssayPrompt[] = [
  {
    id: 'essay-1',
    title: 'Inteligencia artificial en la evaluación universitaria',
    category: 'Tecnología y Educación',
    situation:
      'En varias universidades colombianas se debate si se debe prohibir el uso de herramientas de inteligencia artificial generativa en trabajos escritos y exámenes, o si deben integrarse como parte obligatoria de la evaluación académica.',
    guidingQuestion:
      '¿Considera que las universidades deberían prohibir o integrar formalmente la inteligencia artificial generativa en sus procesos de evaluación? Argumente su postura.',
    suggestedAngles: {
      forAngle: 'Integrarla con rúbricas de pensamiento crítico, verificación de fuentes y sustentación oral prepara al egresado para la industria real.',
      againstAngle: 'Sin controles claros puede erosionar el desarrollo de habilidades fundamentales de lectura, escritura y autonomía intelectual.',
    },
  },
  {
    id: 'essay-2',
    title: 'Trabajo remoto obligatorio vs. presencialidad en el sector tecnológico',
    category: 'Sociedad y Trabajo',
    situation:
      'Tras años de modalidad remota e híbrida, algunas empresas tecnológicas han exigido el retorno total a las oficinas argumentando mayor innovación y cohesión, mientras otros equipos sostienen que la productividad y la calidad de vida son superiores trabajando desde casa.',
    guidingQuestion:
      '¿Qué modalidad laboral —remota, híbrida o presencial— resulta más conveniente para el desarrollo profesional y organizacional a largo plazo? Sustente su posición.',
    suggestedAngles: {
      forAngle: 'El modelo remoto/híbrido amplía el acceso a talento regional, reduce costos de transporte y favorece la conciliación familiar.',
      againstAngle: 'La presencialidad facilita mentoría espontánea a juniors, resolución ágil de conflictos y construcción de cultura organizacional.',
    },
  },
  {
    id: 'essay-3',
    title: 'Regulación de algoritmos de recomendación en redes sociales',
    category: 'Ética Digital y Democracia',
    situation:
      'Estudios recientes señalan que los algoritmos diseñados para maximizar el tiempo de permanencia en plataformas digitales suelen amplificar contenidos polarizantes o desinformación. Algunos proponen que el Estado regule su transparencia; otros advierten riesgos de censura.',
    guidingQuestion:
      '¿Debe el Estado regular los algoritmos de recomendación de las plataformas digitales para proteger el debate público? Justifique su punto de vista.',
    suggestedAngles: {
      forAngle: 'Auditorías algorítmicas independientes y derecho a desactivar la personalización protegen la democracia y la salud mental.',
      againstAngle: 'Una regulación estatal mal diseñada podría restringir la libertad de expresión o frenar la innovación tecnológica local.',
    },
  },
  {
    id: 'essay-4',
    title: 'Obligatoriedad de los datos abiertos en la gestión pública',
    category: 'Estado y Tecnología',
    situation:
      'Colombia cuenta con iniciativas de gobierno digital y datos abiertos para fomentar la transparencia. No obstante, varias entidades alegan costos elevados, riesgos de ciberseguridad y baja capacidad técnica para publicar información en tiempo real.',
    guidingQuestion:
      '¿Deben priorizarse los datos abiertos en tiempo real en todas las entidades públicas pese a los costos y riesgos técnicos asociados? Argumente su respuesta.',
    suggestedAngles: {
      forAngle: 'La transparencia activa permite veeduría ciudadana, previene corrupción y habilita soluciones cívicas desarrolladas por universidades y startups.',
      againstAngle: 'Publicar datos sin anonimización ni estándares de calidad puede exponer datos personales sensibles y generar desinformación.',
    },
  },
  {
    id: 'essay-5',
    title: '¿La educación superior debería enfocarse solo en competencias laborales?',
    category: 'Educación',
    situation:
      'Ante el rápido avance tecnológico y el desempleo juvenil, algunos sectores sugieren recortar asignaturas de humanidades, ética e investigación básica en las carreras técnicas para concentrar el tiempo en habilidades prácticas demandadas por el mercado.',
    guidingQuestion:
      '¿Cree usted que las universidades deben reducir la formación humanística para priorizar exclusivamente las competencias técnicas del mercado laboral? Explique su postura.',
    suggestedAngles: {
      forAngle: 'La formación integral permite evaluar impactos éticos, sociales y legales de la tecnología, además de mejorar la comunicación y el liderazgo.',
      againstAngle: 'Currículos más ágiles y enfocados en práctica facilitan la inserción laboral temprana y reducen costos y deserción estudiantil.',
    },
  },
  {
    id: 'essay-6',
    title: 'Energías renovables y minería de transición en países en desarrollo',
    category: 'Ambiente y Economía',
    situation:
      'La transición energética global exige minerales como litio, cobre y níquel, cuya extracción suele generar fuertes impactos ambientales y sociales en comunidades locales. Al mismo tiempo, posponer la transición agrava el cambio climático.',
    guidingQuestion:
      '¿Cómo debería priorizarse la relación entre explotación de minerales estratégicos y protección ambiental en países como Colombia? Defienda una tesis clara.',
    suggestedAngles: {
      forAngle: 'Solo con licenciamiento riguroso, consulta previa vinculante y valor agregado local es viable equilibrar economía y sostenibilidad.',
      againstAngle: 'Autorizar extracción acelerada sin capacidad estatal de fiscalización traslada costos irreversibles a las comunidades y ecosistemas.',
    },
  },
  {
    id: 'essay-7',
    title: 'Cobro por congestión y restricción al vehículo particular en ciudades intermedias',
    category: 'Ciudad y Movilidad',
    situation:
      'El crecimiento del parque automotor ha incrementado los tiempos de viaje y la contaminación en muchas ciudades colombianas. Se discute implementar cobros por congestión antes de que los sistemas de transporte público estén completamente modernizados.',
    guidingQuestion:
      '¿Resulta justo y eficaz aplicar cobros por congestión vehicular aunque el transporte público aún presente deficiencias? Argumente su postura.',
    suggestedAngles: {
      forAngle: 'Los recursos recaudados pueden destinarse exclusivamente a mejorar rutas y buses, desincentivando el uso ineficiente del espacio vial.',
      againstAngle: 'Sin alternativas seguras y dignas de transporte masivo, la medida afecta desproporcionadamente a trabajadores con menores ingresos.',
    },
  },
  {
    id: 'essay-8',
    title: 'Reconocimiento facial en espacios públicos para combatir la inseguridad',
    category: 'Seguridad y Derechos',
    situation:
      'Algunas alcaldías analizan instalar cámaras con reconocimiento facial automático en estaciones de transporte y parques para identificar personas con órdenes judiciales. Defensores resaltan su eficacia; críticos advierten vigilancia masiva y sesgos algorítmicos.',
    guidingQuestion:
      '¿Es aceptable sacrificar parte de la privacidad en espacios públicos implementando reconocimiento facial en nombre de la seguridad ciudadana? Sustente su respuesta.',
    suggestedAngles: {
      forAngle: 'La protección de los derechos fundamentales exige límites estrictos, supervisión judicial y prohibición de vigilancia masiva indiscriminada.',
      againstAngle: 'En contextos críticos de criminalidad, herramientas tecnológicas bien auditadas podrían acelerar investigaciones y proteger vidas.',
    },
  },
];

export const ESSAY_RUBRIC: RubricCriterion[] = [
  {
    id: 'planteamiento',
    title: '1. Planteamiento que se hace en el texto',
    description:
      'Evalúa si respondes directamente la pregunta, sostienes una tesis clara y la sustentas con argumentos coherentes, ejemplos y matices.',
    levels: [
      {
        level: 1,
        label: 'Nivel 1 · Inicial',
        descriptor:
          'No se identifica una postura clara, se desvía del tema o solo enumera opiniones sueltas sin justificación.',
      },
      {
        level: 2,
        label: 'Nivel 2 · Básico',
        descriptor:
          'Presenta una postura comprensible, pero los argumentos son generales, repetitivos o poco desarrollados.',
      },
      {
        level: 3,
        label: 'Nivel 3 · Satisfactorio',
        descriptor:
          'Formula una tesis clara y la desarrolla con al menos dos argumentos pertinentes y ejemplos concretos.',
      },
      {
        level: 4,
        label: 'Nivel 4 · Avanzado',
        descriptor:
          'Tesis sólida y matizada; articula argumentos rigurosos, reconoce un contraargumento y lo refuta o integra con coherencia.',
      },
    ],
  },
  {
    id: 'organizacion',
    title: '2. Organización del texto',
    description:
      'Evalúa la progresión lógica de ideas, la división en párrafos y el uso estratégico de conectores.',
    levels: [
      {
        level: 1,
        label: 'Nivel 1 · Inicial',
        descriptor:
          'Un solo bloque de texto o párrafos desconectados; saltos bruscos de tema sin introducción ni cierre.',
      },
      {
        level: 2,
        label: 'Nivel 2 · Básico',
        descriptor:
          'Se intuye un inicio y un final, pero los párrafos mezclan ideas o repiten conectores básicos ("y", "pero").',
      },
      {
        level: 3,
        label: 'Nivel 3 · Satisfactorio',
        descriptor:
          'Estructura clara (introducción, desarrollo, conclusión), una idea principal por párrafo y conectores variados.',
      },
      {
        level: 4,
        label: 'Nivel 4 · Avanzado',
        descriptor:
          'Arquitectura argumentativa impecable; cada párrafo avanza la tesis con transiciones naturales y cierre contundente.',
      },
    ],
  },
  {
    id: 'expresion',
    title: '3. Forma de expresión',
    description:
      'Evalúa precisión de vocabulario, tono formal académico, sintaxis, puntuación y ortografía.',
    levels: [
      {
        level: 1,
        label: 'Nivel 1 · Inicial',
        descriptor:
          'Errores frecuentes de ortografía, puntuación o redacción que dificultan comprender el mensaje.',
      },
      {
        level: 2,
        label: 'Nivel 2 · Básico',
        descriptor:
          'Se entiende la idea general, aunque aparecen coloquialismos, oraciones demasiado largas o fallas de concordancia.',
      },
      {
        level: 3,
        label: 'Nivel 3 · Satisfactorio',
        descriptor:
          'Registro formal adecuado, oraciones claras, buena puntuación y errores menores que no afectan la lectura.',
      },
      {
        level: 4,
        label: 'Nivel 4 · Avanzado',
        descriptor:
          'Prosa precisa, fluida y variada; dominio notable de vocabulario académico, signos de puntuación y ortografía.',
      },
    ],
  },
];

export const ESSAY_CONNECTOR_BANK = [
  { group: 'Introducir tesis', items: ['En el contexto actual,', 'Frente a este debate, sostengo que', 'Considero fundamental analizar'] },
  { group: 'Añadir argumentos', items: ['En primer lugar,', 'Asimismo,', 'Sumado a lo anterior,', 'Por otro lado,'] },
  { group: 'Contraargumentar', items: ['Sin embargo,', 'No obstante,', 'Aunque algunos afirman que', 'A pesar de ello,'] },
  { group: 'Causa y efecto', items: ['Por consiguiente,', 'Dado que', 'En consecuencia,', 'Esto implica que'] },
  { group: 'Concluir', items: ['En conclusión,', 'En síntesis,', 'En definitiva,', 'Para concluir,'] },
];
