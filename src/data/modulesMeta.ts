import { ModuleId, ModuleMeta } from '../types/saberpro';

export const MODULES_META: ModuleMeta[] = [
  {
    id: 'lectura-critica',
    name: 'Lectura Crítica',
    shortName: 'Lectura Crítica',
    category: 'generica',
    description:
      'Evalúa tu capacidad para comprender textos cotidianos y académicos no especializados, articular sus partes y reflexionar críticamente sobre su validez e intención.',
    officialQuestionCount: 35,
    officialMinutes: 60,
    accentColor: '#1D4ED8',
    icon: 'BookOpen',
    afirmaciones: [
      {
        id: 'lc-local',
        label: 'Identifica y entiende los contenidos locales que conforman un texto.',
        shortLabel: 'Contenidos locales',
        description:
          'Reconocer significados de palabras, expresiones, frases clave y datos explícitos dentro de un párrafo o elemento gráfico.',
      },
      {
        id: 'lc-global',
        label: 'Comprende cómo se articulan las partes de un texto para darle un sentido global.',
        shortLabel: 'Sentido global',
        description:
          'Relacionar argumentos, párrafos, tesis, conectores, títulos e imágenes para reconstruir la estructura y propósito global.',
      },
      {
        id: 'lc-critica',
        label: 'Reflexiona a partir de un texto y evalúa su contenido.',
        shortLabel: 'Evaluación crítica',
        description:
          'Identificar supuestos implícitos, estrategias retóricas, posturas del autor, falacias, inferencias válidas y relaciones con otros contextos.',
      },
    ],
  },
  {
    id: 'razonamiento-cuantitativo',
    name: 'Razonamiento Cuantitativo',
    shortName: 'Cuantitativo',
    category: 'generica',
    description:
      'Mide tus habilidades para interpretar datos en tablas o gráficas, plantear estrategias matemáticas y validar argumentos cuantitativos en contextos reales.',
    officialQuestionCount: 35,
    officialMinutes: 65,
    accentColor: '#0F766E',
    icon: 'Calculator',
    afirmaciones: [
      {
        id: 'rc-interpretacion',
        label: 'Comprende y transforma la información cuantitativa y esquemática presentada en distintos formatos.',
        shortLabel: 'Interpretación',
        description:
          'Leer y convertir información entre tablas, gráficas de barras/líneas, porcentajes, tasas y expresiones algebraicas.',
      },
      {
        id: 'rc-formulacion',
        label: 'Frente a un problema que involucre información cuantitativa, plantea e implementa estrategias que lleven a soluciones adecuadas.',
        shortLabel: 'Formulación y ejecución',
        description:
          'Diseñar y ejecutar operaciones de proporcionalidad, probabilidad, estadística, geometría o finanzas básicas para resolver un problema.',
      },
      {
        id: 'rc-argumentacion',
        label: 'Valida procedimientos y estrategias matemáticas utilizadas para dar solución a problemas.',
        shortLabel: 'Argumentación',
        description:
          'Evaluar si una conclusión, afirmación o procedimiento matemático es correcto, suficiente o contiene un error lógico.',
      },
    ],
  },
  {
    id: 'competencias-ciudadanas',
    name: 'Competencias Ciudadanas',
    shortName: 'Ciudadanas',
    category: 'generica',
    description:
      'Evalúa conocimientos constitucionales de Colombia, análisis de discursos públicos, reconocimiento de múltiples perspectivas y pensamiento sistémico.',
    officialQuestionCount: 35,
    officialMinutes: 55,
    accentColor: '#7C3AED',
    icon: 'Scale',
    afirmaciones: [
      {
        id: 'cc-constitucion',
        label: 'Comprende la Constitución Política de Colombia, sus principios fundamentales, derechos, deberes y organización del Estado.',
        shortLabel: 'Constitución y Estado',
        description:
          'Distinguir ramas del poder público, órganos de control, derechos fundamentales y mecanismos de protección (tutela, acción popular, plebiscito).',
      },
      {
        id: 'cc-argumentacion',
        label: 'Analiza y evalúa la pertinencia y solidez de enunciados o discursos.',
        shortLabel: 'Solidez de argumentos',
        description:
          'Detectar prejuicios, generalizaciones apresuradas, contradicciones y evidencias válidas en debates públicos.',
      },
      {
        id: 'cc-multiperspectiva',
        label: 'Reconoce y analiza la existencia de diferentes perspectivas en situaciones en donde interactúan diferentes partes.',
        shortLabel: 'Multiperspectivismo',
        description:
          'Comprender los intereses, derechos y valores en tensión entre distintos actores sociales, económicos o institucionales.',
      },
      {
        id: 'cc-sistemico',
        label: 'Comprende que los problemas y sus soluciones involucran distintas dimensiones y reconoce relaciones entre estas.',
        shortLabel: 'Pensamiento sistémico',
        description:
          'Anticipar efectos secundarios positivos o negativos de una política o decisión en dimensiones sociales, económicas, políticas y ambientales.',
      },
    ],
  },
  {
    id: 'comunicacion-escrita',
    name: 'Comunicación Escrita',
    shortName: 'Com. Escrita',
    category: 'generica',
    description:
      'Prueba abierta de redacción de un texto argumentativo frente a una situación problema contemporánea. Aquí cuentas con taller guiado y rúbrica oficial.',
    officialQuestionCount: 1,
    officialMinutes: 40,
    isOpenEnded: true,
    accentColor: '#B45309',
    icon: 'PenLine',
    afirmaciones: [
      {
        id: 'ce-planteamiento',
        label: 'Planteamiento que se hace en el texto.',
        shortLabel: 'Planteamiento',
        description:
          'Claridad de la postura frente a la pregunta, pertinencia de los argumentos, desarrollo consistente y consideración de matices.',
      },
      {
        id: 'ce-organizacion',
        label: 'Organización del texto.',
        shortLabel: 'Organización',
        description:
          'Estructura coherente (introducción, desarrollo, cierre), progresión temática clara, división en párrafos y uso adecuado de conectores.',
      },
      {
        id: 'ce-expresion',
        label: 'Forma de expresión.',
        shortLabel: 'Expresión',
        description:
          'Precisión léxica, registro formal académico, correcta puntuación, ortografía y fluidez sintáctica.',
      },
    ],
  },
  {
    id: 'ingles',
    name: 'Inglés (MCER A1–B2)',
    shortName: 'Inglés',
    category: 'generica',
    description:
      'Módulo de 7 partes progresivas alineado con el Marco Común Europeo (-A1 a B2). Entrena vocabulario, avisos, diálogos, gramática y lectura.',
    officialQuestionCount: 55,
    officialMinutes: 60,
    editionNote: 'Estructura 7 partes · Ref. 2024',
    accentColor: '#0369A1',
    icon: 'Languages',
    afirmaciones: [
      {
        id: 'en-p1',
        label: 'Parte 1: Conocimiento lexical (relacionar descripciones con palabras).',
        shortLabel: 'Parte 1 · Léxico',
        description: 'Relacionar 5 definiciones cortas con un banco de 8 palabras (sobran 3).',
      },
      {
        id: 'en-p2',
        label: 'Parte 2: Conocimiento pragmático (avisos y letreros).',
        shortLabel: 'Parte 2 · Avisos',
        description: 'Identificar dónde aparece un aviso cotidiano o cuál es su propósito comunicativo.',
      },
      {
        id: 'en-p3',
        label: 'Parte 3: Conocimiento comunicativo (conversaciones cortas).',
        shortLabel: 'Parte 3 · Diálogos',
        description: 'Seleccionar la respuesta o réplica más natural en interacciones breves.',
      },
      {
        id: 'en-p4',
        label: 'Parte 4: Conocimiento gramatical (texto cloze básico).',
        shortLabel: 'Parte 4 · Gramática',
        description: 'Completar espacios en un texto corto con la forma gramatical correcta.',
      },
      {
        id: 'en-p5',
        label: 'Parte 5: Comprensión de lectura literal.',
        shortLabel: 'Parte 5 · Lectura literal',
        description: 'Ubicar información explícita y detalles concretos en textos informativos.',
      },
      {
        id: 'en-p6',
        label: 'Parte 6: Comprensión de lectura inferencial.',
        shortLabel: 'Parte 6 · Inferencial',
        description: 'Deducir intención, tono, postura del autor e ideas implícitas en textos complejos.',
      },
      {
        id: 'en-p7',
        label: 'Parte 7: Conocimiento lexical y gramatical avanzado (cloze extenso).',
        shortLabel: 'Parte 7 · Cloze B1–B2',
        description: 'Elegir la palabra precisa según contexto semántico, conectores y gramática avanzada.',
      },
    ],
  },
  {
    id: 'diseno-software',
    name: 'Diseño de Software',
    shortName: 'Diseño de SW',
    category: 'especifica',
    description:
      'Módulo clave de Ingeniería de Sistemas. Evalúa requerimientos, modelado UML, arquitectura, patrones de diseño, pruebas y criterios de calidad.',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Específica central · Ing. de Sistemas',
    accentColor: '#4338CA',
    icon: 'Cpu',
    afirmaciones: [
      {
        id: 'ds-problema',
        label: 'Identifica y formula un problema de diseño a partir del análisis de una situación contextualizada, basado en información que puede ser incompleta, sobrante o incierta.',
        shortLabel: 'Formulación del problema',
        description:
          'Extraer requerimientos funcionales y no funcionales, detectar ambigüedades, actores, restricciones y alcance real del sistema.',
      },
      {
        id: 'ds-alternativas',
        label: 'Analiza alternativas de solución y selecciona la más adecuada teniendo en cuenta criterios técnicos, económicos, financieros, sociales, éticos y ambientales.',
        shortLabel: 'Análisis de alternativas',
        description:
          'Comparar arquitecturas, patrones de diseño, bases de datos, trade-offs de escalabilidad, mantenibilidad, costo y seguridad.',
      },
      {
        id: 'ds-especificacion',
        label: 'Aplica conocimientos de matemáticas, ciencias y tecnología de ingeniería para especificar de forma detallada un producto tecnológico.',
        shortLabel: 'Especificación técnica',
        description:
          'Interpretar y validar diagramas UML (clases, casos de uso), modelos entidad-relación, contratos de API, principios SOLID y estrategias de prueba.',
      },
    ],
  },
  {
    id: 'formulacion-proyectos',
    name: 'Formulación de Proyectos de Ingeniería',
    shortName: 'Formulación Proy.',
    category: 'especifica',
    description:
      'Módulo transversal de ingenierías sobre ética profesional, análisis del entorno normativo/ambiental/social y estructuración metodológica de proyectos.',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Específica transversal · Ingeniería',
    accentColor: '#047857',
    icon: 'ClipboardList',
    afirmaciones: [
      {
        id: 'fp-etica',
        label: 'Reconoce su papel y responsabilidad disciplinar, social y ética como ingeniero en un contexto de desempeño profesional.',
        shortLabel: 'Ética y responsabilidad',
        description:
          'Aplicar el Código de Ética Profesional (Ley 842 de 2003), protección de datos, seguridad, transparencia y bienestar público.',
      },
      {
        id: 'fp-entorno',
        label: 'Reconoce e identifica condiciones políticas, legislativas, socioeconómicas, técnicas y ambientales del entorno relevantes para caracterizar proyectos.',
        shortLabel: 'Análisis del entorno',
        description:
          'Evaluar stakeholders, normativa vigente, licencias ambientales, restricciones presupuestales y viabilidad social.',
      },
      {
        id: 'fp-metodologia',
        label: 'Formula y evalúa el proyecto apoyándose en un marco metodológico pertinente, a partir de consideraciones del entorno y análisis de alternativas.',
        shortLabel: 'Marco metodológico',
        description:
          'Construir árboles de problemas/objetivos, marco lógico, indicadores medibles (KPIs), alcance y selección multicriterio.',
      },
    ],
  },
  {
    id: 'gestion-proyectos',
    name: 'Formulación, Evaluación y Gestión de Proyectos',
    shortName: 'Gestión Proyectos',
    category: 'especifica',
    description:
      'Evalúa el ciclo completo del proyecto: estructuración, evaluación financiera (flujo de caja, VAN/VPN, TIR, B/C), cronograma (CPM), riesgos y ejecución.',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Ref. marco actualizado 2026',
    accentColor: '#C2410C',
    icon: 'TrendingUp',
    afirmaciones: [
      {
        id: 'gp-formular',
        label: 'Formular un proyecto.',
        shortLabel: 'Formulación',
        description:
          'Definir problema, alcance, EDT/WBS, estudios de mercado/técnicos/legales y estimación inicial de recursos y costos.',
      },
      {
        id: 'gp-evaluar',
        label: 'Evaluar un proyecto.',
        shortLabel: 'Evaluación',
        description:
          'Interpretar flujos de caja, tasa de oportunidad, VPN/VAN, TIR, relación Beneficio/Costo, periodo de recuperación y sensibilidad.',
      },
      {
        id: 'gp-ejecutar',
        label: 'Ejecutar y gestionar un proyecto.',
        shortLabel: 'Ejecución y gestión',
        description:
          'Controlar cronogramas (ruta crítica CPM), holguras, valor ganado (SPI/CPI), riesgos, cambios de alcance y gestión de interesados.',
      },
    ],
  },
  {
    id: 'pensamiento-cientifico',
    name: 'Pensamiento Científico',
    shortName: 'Pens. Científico',
    category: 'especifica',
    description:
      'Evalúa razonamiento científico y cuantitativo: lectura de evidencia experimental, formulación de hipótesis, uso de modelos y evaluación de conclusiones.',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Ref. marco actualizado 2026',
    accentColor: '#0E7490',
    icon: 'FlaskConical',
    afirmaciones: [
      {
        id: 'pc-informacion',
        label: 'Adquirir e interpretar información para abordar y entender una situación problema.',
        shortLabel: 'Interpretación de datos',
        description:
          'Extraer tendencias, correlaciones, incertidumbres, unidades y variables relevantes desde tablas y gráficas experimentales.',
      },
      {
        id: 'pc-hipotesis',
        label: 'Plantear preguntas y proponer explicaciones o conjeturas que puedan ser abordadas con rigor científico.',
        shortLabel: 'Hipótesis rigurosas',
        description:
          'Formular hipótesis comprobables/falsables y distinguir entre correlación y causalidad.',
      },
      {
        id: 'pc-modelos',
        label: 'Comprender, comparar, utilizar o proponer modelos que permiten describir, explicar y predecir fenómenos o sistemas.',
        shortLabel: 'Modelos y predicción',
        description:
          'Relacionar ecuaciones, modelos estadísticos o leyes físicas/computacionales con el comportamiento real de un sistema.',
      },
      {
        id: 'pc-estrategias',
        label: 'Establecer estrategias adecuadas para abordar y resolver problemas.',
        shortLabel: 'Diseño experimental',
        description:
          'Definir variables controladas, independientes y dependientes, grupos de control, muestreo y protocolos de medición.',
      },
      {
        id: 'pc-conclusiones',
        label: 'Analizar críticamente los resultados y derivar conclusiones.',
        shortLabel: 'Conclusiones críticas',
        description:
          'Determinar si la evidencia experimental apoya o refuta una hipótesis y detectar sesgos, errores sistemáticos o limitaciones.',
      },
    ],
  },
  {
    id: 'gestion-organizaciones',
    name: 'Gestión de Organizaciones',
    shortName: 'Organizaciones',
    category: 'especifica',
    description:
      'Evalúa la toma de decisiones administrativas, planeación estratégica, gestión del talento humano, procesos, calidad y lectura de indicadores (KPIs).',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Admin · Negocios · Industrial',
    accentColor: '#0F766E',
    icon: 'Building2',
    afirmaciones: [
      {
        id: 'go-estrategia',
        label: 'Analiza el entorno competitivo y formula estrategias organizacionales coherentes con los recursos y objetivos.',
        shortLabel: 'Estrategia y entorno',
        description:
          'Interpretar análisis DOFA, cinco fuerzas, cadena de valor, ventaja competitiva y alineación estratégica.',
      },
      {
        id: 'go-talento',
        label: 'Gestiona la estructura organizacional, liderazgo, cultura y talento humano para el cumplimiento de metas.',
        shortLabel: 'Estructura y talento',
        description:
          'Evaluar esquemas organizacionales, motivación, clima laboral, comunicación interna y resolución de conflictos.',
      },
      {
        id: 'go-procesos',
        label: 'Optimiza procesos, operaciones, cadena de suministro y gestión de calidad mediante indicadores.',
        shortLabel: 'Procesos y calidad',
        description:
          'Analizar cuellos de botella, inventario, ciclo PHVA, mejora continua e indicadores de desempeño operativo (KPIs).',
      },
    ],
  },
  {
    id: 'gestion-financiera',
    name: 'Gestión Financiera y Análisis Económico',
    shortName: 'Finanzas y Econ.',
    category: 'especifica',
    description:
      'Mide la comprensión de oferta y demanda, políticas macroeconómicas, estados financieros, razones de liquidez/rentabilidad e inversión.',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Economía · Contaduría · Admin',
    accentColor: '#15803D',
    icon: 'Landmark',
    afirmaciones: [
      {
        id: 'gf-economia',
        label: 'Comprende dinámicas de mercado, elasticidad, oferta y demanda e impactos de variables macroeconómicas.',
        shortLabel: 'Análisis económico',
        description:
          'Interpretar desplazamientos de curvas, inflación, tasa de interés, tipo de cambio y fallos de mercado.',
      },
      {
        id: 'gf-estados',
        label: 'Interpreta estados financieros y razones contables para diagnosticar la salud de una organización.',
        shortLabel: 'Estados e indicadores',
        description:
          'Calcular y evaluar liquidez corriente, endeudamiento, punto de equilibrio, margen neto y capital de trabajo.',
      },
      {
        id: 'gf-decisiones',
        label: 'Evalúa alternativas de inversión, riesgo, costo de capital y financiación en el tiempo.',
        shortLabel: 'Inversión y financiación',
        description:
          'Comparar costo de deuda vs. patrimonio, apalancamiento, diversificación de riesgo y estructura de capital.',
      },
    ],
  },
  {
    id: 'comunicacion-juridica',
    name: 'Comunicación Jurídica y Gestión del Conflicto',
    shortName: 'Jurídica / MASC',
    category: 'especifica',
    description:
      'Evalúa interpretación de normas, solidez de argumentos jurídicos, principios constitucionales, debido proceso y mecanismos alternativos de solución de conflictos.',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Derecho · Ciencias Políticas',
    accentColor: '#6D28D9',
    icon: 'Gavel',
    afirmaciones: [
      {
        id: 'cj-interpretacion',
        label: 'Interpreta normas jurídicas y construye argumentos consistentes considerando hechos y fuentes del derecho.',
        shortLabel: 'Argumentación normativa',
        description:
          'Distinguir ratio decidendi y obiter dicta, jerarquía normativa, antinomias e interpretación literal/teleológica.',
      },
      {
        id: 'cj-masc',
        label: 'Identifica y aplica mecanismos alternativos de solución de conflictos (MASC) según la naturaleza del caso.',
        shortLabel: 'Gestión de conflictos',
        description:
          'Diferenciar conciliación, mediación, arbitraje, transacción y amigable composición en disputas civiles o comunitarias.',
      },
      {
        id: 'cj-proceso',
        label: 'Reconoce garantías constitucionales, debido proceso, legalidad y competencias institucionales.',
        shortLabel: 'Debido proceso y garantías',
        description:
          'Evaluar presunción de inocencia, juez natural, derecho de defensa, non bis in idem y proporcionalidad.',
      },
    ],
  },
  {
    id: 'atencion-salud',
    name: 'Atención en Salud y Promoción/Prevención',
    shortName: 'Salud y PyP',
    category: 'especifica',
    description:
      'Enfocado en promoción de la salud, niveles de prevención, determinantes sociales, indicadores epidemiológicos y bioética clínica.',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Medicina · Enfermería · Psicología',
    accentColor: '#BE123C',
    icon: 'HeartPulse',
    afirmaciones: [
      {
        id: 'as-pyp',
        label: 'Distingue y selecciona estrategias de promoción de la salud y prevención primaria, secundaria y terciaria.',
        shortLabel: 'Promoción y prevención',
        description:
          'Aplicar vacunación, estilos de vida saludables, tamizaje temprano y rehabilitación según la historia natural de la enfermedad.',
      },
      {
        id: 'as-epidemiologia',
        label: 'Interpreta determinantes sociales en salud e indicadores epidemiológicos básicos en poblaciones.',
        shortLabel: 'Epidemiología y determinantes',
        description:
          'Diferenciar incidencia vs. prevalencia, factores de riesgo, inequidad en salud y sensibilidad/especificidad.',
      },
      {
        id: 'as-bioetica',
        label: 'Aplica principios de bioética clínica, consentimiento informado y seguridad del paciente en la atención.',
        shortLabel: 'Bioética y atención',
        description:
          'Integrar autonomía, beneficencia, no maleficencia, justicia, confidencialidad y trabajo interdisciplinario.',
      },
    ],
  },
  {
    id: 'ensenar-formar-evaluar',
    name: 'Enseñar, Formar y Evaluar',
    shortName: 'Educación',
    category: 'especifica',
    description:
      'Núcleo común de Licenciaturas y Educación: planeación didáctica (enseñar), inclusión y convivencia (formar) y evaluación formativa (evaluar).',
    officialQuestionCount: 40,
    officialMinutes: 75,
    editionNote: 'Licenciaturas · Pedagogía',
    accentColor: '#A16207',
    icon: 'GraduationCap',
    afirmaciones: [
      {
        id: 'ef-ensenar',
        label: 'Diseña estrategias didácticas y secuencias de aprendizaje coherentes con los objetivos y contextos estudiantiles.',
        shortLabel: 'Enseñar (didáctica)',
        description:
          'Alinear propósitos, metodologías activas, saberes previos, mediaciones TIC y Diseño Universal de Aprendizaje (DUA).',
      },
      {
        id: 'ef-formar',
        label: 'Promueve la formación integral, la inclusión, el respeto a la diversidad y la convivencia pacífica.',
        shortLabel: 'Formar (inclusión)',
        description:
          'Atender necesidades educativas diversas, resolver conflictos escolares formativamente y asumir el rol ético docente.',
      },
      {
        id: 'ef-evaluar',
        label: 'Utiliza la evaluación diagnóstica, formativa y sumativa con criterios claros para retroalimentar el aprendizaje.',
        shortLabel: 'Evaluar (formativa)',
        description:
          'Construir rúbricas, fomentar autoevaluación/coevaluación y usar los resultados para reajustar la enseñanza.',
      },
    ],
  },
];

export const MODULE_MAP: Record<ModuleId, ModuleMeta> = Object.fromEntries(
  MODULES_META.map((m) => [m.id, m])
) as Record<ModuleId, ModuleMeta>;

export const GENERIC_MODULES = MODULES_META.filter((m) => m.category === 'generica');
export const SPECIFIC_MODULES = MODULES_META.filter((m) => m.category === 'especifica');

export function getAfirmacionShortLabel(moduleId: ModuleId, afirmacionId: string): string {
  const mod = MODULE_MAP[moduleId];
  const found = mod?.afirmaciones.find((a) => a.id === afirmacionId);
  return found?.shortLabel ?? afirmacionId;
}

export function getAfirmacionLabel(moduleId: ModuleId, afirmacionId: string): string {
  const mod = MODULE_MAP[moduleId];
  const found = mod?.afirmaciones.find((a) => a.id === afirmacionId);
  return found?.label ?? afirmacionId;
}
