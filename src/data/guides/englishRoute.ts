import { EnglishFlashcard, EnglishGrammarLesson, EnglishPartGuide } from '../../types/saberpro';

export const ENGLISH_PART_GUIDES: EnglishPartGuide[] = [
  {
    part: 1,
    title: 'Conocimiento Lexical — Vocabulario y definiciones',
    cefrRange: 'A1 – A2',
    officialCount: 5,
    skillTested: 'Relacionar 5 descripciones cortas con un banco de 8 palabras (A–H). Sobran 3 distractores.',
    format: '5 definiciones + 8 opciones compartidas (todas del mismo campo semántico: lugares, profesiones, objetos, etc.).',
    strategies: [
      'Lee primero las 8 palabras y tradúcelas mentalmente; elimina mentalmente la que ya usaste.',
      'Identifica palabras clave de categoría: "a person who..." (profesión), "a place where..." (lugar), "you use this to..." (objeto).',
      'Si dudas en una, resuelve las 4 fáciles primero y deja la difícil para el final entre las que quedan.',
    ],
  },
  {
    part: 2,
    title: 'Conocimiento Pragmático — Avisos y letreros',
    cefrRange: 'A1 – A2',
    officialCount: 5,
    skillTested: 'Reconocer dónde aparece un aviso cotidiano (hospital, biblioteca, avión, tienda) o su intención comunicativa.',
    format: '5 letreros cortos + 3 opciones (A, B, C) por cada uno.',
    strategies: [
      'Enfócate en los sustantivos clave del aviso (tickets, luggage, silence, medicine, discount, gate).',
      'No traduzcas palabra por palabra si no entiendes una; deduce el lugar por el contexto visual y la prohibición/instrucción.',
      'Vigila falsos cognados comunes (ej. "library" es biblioteca, NO librería; "exit" es salida, NO éxito).',
    ],
  },
  {
    part: 3,
    title: 'Conocimiento Comunicativo — Conversaciones cortas',
    cefrRange: 'A2 – B1',
    officialCount: 5,
    skillTested: 'Elegir la respuesta más natural y pragmáticamente correcta para completar un diálogo de 2 turnos.',
    format: '1 intervención + 3 posibles respuestas (A, B, C), generalmente todas gramaticalmente correctas pero solo una responde bien.',
    strategies: [
      'Revisa la palabra interrogativa (Who, Where, When, Why, How long, How much, Would you mind...?).',
      'Asegura coincidencia de tiempo verbal y sujeto (si preguntan "Did you...?", responde con pasado, no con futuro).',
      'Fíjate en la función comunicativa: pedir disculpas, aceptar una invitación, hacer un favor, dar una dirección.',
    ],
  },
  {
    part: 4,
    title: 'Conocimiento Gramatical — Cloze corto',
    cefrRange: 'A2 – B1',
    officialCount: 8,
    skillTested: 'Completar espacios en blanco dentro de un texto informativo usando gramática precisa.',
    format: 'Texto continuo con huecos numerados + 3 opciones por hueco (artículos, preposiciones, tiempos verbales, pronombres).',
    strategies: [
      'Lee SIEMPRE la oración completa (antes y después del espacio), no solo la palabra inmediata.',
      'Revisa el sujeto (he/she/it → -s en presente simple), el tiempo del párrafo (past/present/future) y si hay preposición fija (interested IN, good AT, depend ON).',
      'Distingue contables vs. incontables (many/few para contables; much/little para incontables).',
    ],
  },
  {
    part: 5,
    title: 'Comprensión de Lectura Literal',
    cefrRange: 'A2 – B1',
    officialCount: 7,
    skillTested: 'Ubicar información explícita, fechas, causas y hechos directamente mencionados en un texto.',
    format: 'Un texto narrativo o informativo sencillo + preguntas de opción múltiple (A, B, C).',
    strategies: [
      'Usa skimming (lectura rápida del título y primeras frases) para captar el tema general.',
      'Usa scanning para encontrar el dato exacto de la pregunta usando nombres propios, fechas o sinónimos.',
      'La respuesta correcta suele ser una paráfrasis (misma idea con otras palabras), no siempre texto idéntico.',
    ],
  },
  {
    part: 6,
    title: 'Comprensión de Lectura Inferencial',
    cefrRange: 'B1 – B2',
    officialCount: 5,
    skillTested: 'Deducir el propósito del autor, su tono, opiniones implícitas y conclusiones que se desprenden del texto.',
    format: 'Un texto de opinión o artículo más denso + preguntas de opción múltiple (A, B, C, D).',
    strategies: [
      'Distingue hechos (dates, studies, numbers) de opiniones (believe, unfortunately, should, seem).',
      'Para preguntas de "What is the writer trying to do?", busca verbos de intención: persuade, warn, compare, describe, criticize.',
      'Descarta opciones extremas ("always", "never", "the only way") si el autor usa matices ("might", "often", "may").',
    ],
  },
  {
    part: 7,
    title: 'Conocimiento Lexical y Gramatical Avanzado — Cloze extenso',
    cefrRange: 'B1 – B2',
    officialCount: 10,
    skillTested: 'Integrar vocabulario preciso, colocaciones, phrasal verbs, conectores lógicos y gramática avanzada.',
    format: 'Texto extenso con espacios numerados + 4 opciones (A, B, C, D) por espacio.',
    strategies: [
      'Antes de elegir, decide qué función falta: ¿un conector de contraste?, ¿un verbo?, ¿un adjetivo?, ¿una preposición?',
      'Descarta primero por gramática (forma verbal/categoría) y luego decide entre las sobrevivientes por significado.',
      'Memoriza conectores clave (although vs. despite, however vs. therefore, unless, whereas, moreover).',
    ],
  },
];

export const ENGLISH_GRAMMAR_LESSONS: EnglishGrammarLesson[] = [
  {
    id: 'grammar-tenses',
    title: '1. Tiempos verbales esenciales (Presente, Pasado, Futuro y Perfectos)',
    level: 'A2',
    summary:
      'En las Partes 4 y 7 casi siempre aparece al menos un espacio donde debes elegir el tiempo verbal según las pistas temporales del párrafo.',
    rules: [
      {
        pattern: 'Present Simple (do/does + V / V-s)',
        usage: 'Hábitos, rutinas, hechos científicos y horarios fijos. Claves: always, usually, every day, often.',
        example: 'Our server backs up the database every night.',
      },
      {
        pattern: 'Present Continuous (am/is/are + V-ing)',
        usage: 'Acciones ocurriendo ahora o cambios temporales. Claves: now, currently, at the moment.',
        example: 'The team is currently migrating the legacy API.',
      },
      {
        pattern: 'Past Simple (V-ed / irregular)',
        usage: 'Acciones terminadas en un momento específico del pasado. Claves: yesterday, in 2021, last week, ago.',
        example: 'They launched the first prototype two years ago.',
      },
      {
        pattern: 'Present Perfect (have/has + participio)',
        usage: 'Experiencias o acciones que empezaron en el pasado y continúan o tienen efecto hoy. Claves: since, for, already, yet, ever.',
        example: 'She has worked as a backend engineer since 2022.',
      },
    ],
    commonMistakes: [
      'No uses Present Perfect con fechas pasadas cerradas ("in 2020" exige Past Simple: "I graduated in 2020", NO "I have graduated in 2020").',
      'Después de "did" o "doesn\'t", el verbo vuelve a su forma base ("Did you go?", NO "Did you went?").',
    ],
  },
  {
    id: 'grammar-prepositions',
    title: '2. Preposiciones de tiempo, lugar y combinaciones fijas',
    level: 'A2',
    summary:
      'El triángulo IN / ON / AT y las preposiciones fijas (collocations) son preguntas gratuitas si conoces la regla.',
    rules: [
      {
        pattern: 'IN (lo más grande / amplio)',
        usage: 'Años, meses, siglos, estaciones, países, ciudades y espacios cerrados.',
        example: 'in 2026 · in May · in Colombia · in a box · interested in · good? NO, bad AT.',
      },
      {
        pattern: 'ON (intermedio / superficies)',
        usage: 'Días de la semana, fechas completas, superficies, pisos y medios digitales.',
        example: 'on Monday · on July 20th · on the screen · on the desk · depend on.',
      },
      {
        pattern: 'AT (lo más específico / puntual)',
        usage: 'Horas exactas, momentos precisos y puntos concretos.',
        example: 'at 8:30 a.m. · at night · at the bus stop · good at math · look at.',
      },
    ],
    commonMistakes: [
      'Se dice "interested IN", "good AT", "afraid OF", "depend ON", "listen TO", "wait FOR", "arrive AT/IN" (nunca "arrive to").',
      'Se dice "married TO someone", NO "married with someone".',
    ],
  },
  {
    id: 'grammar-connectors',
    title: '3. Conectores lógicos (la llave de las Partes 6 y 7)',
    level: 'B1',
    summary:
      'Saber si un conector va seguido de oración completa (sujeto + verbo) o de sustantivo/gerundio te evita errores típicos.',
    rules: [
      {
        pattern: 'Contraste + oración: although / even though / whereas',
        usage: 'Une dos ideas opuestas con sujeto y verbo propios.',
        example: 'Although the budget was tight, the system passed all tests.',
      },
      {
        pattern: 'Contraste + sustantivo o V-ing: despite / in spite of',
        usage: 'NUNCA lleva sujeto + verbo directo después (salvo "despite the fact that").',
        example: 'Despite the rain, the event started on time.',
      },
      {
        pattern: 'Causa + oración: because / since / as',
        usage: 'Contrasta con "because of + sustantivo".',
        example: 'Because of the latency, users abandoned the checkout.',
      },
      {
        pattern: 'Consecuencia: therefore / consequently / thus / as a result',
        usage: 'Introducen el efecto o conclusión después de un punto o punto y coma.',
        example: 'The battery failed; therefore, we replaced the module.',
      },
    ],
    commonMistakes: [
      'No confundas "However," (sin embargo) con "Moreover," (además) o "Otherwise," (de lo contrario).',
      '"Unless" significa "a menos que" (= if not). No pongas otra negación justo después.',
    ],
  },
  {
    id: 'grammar-modals',
    title: '4. Verbos modales y condicionales (0, 1 y 2)',
    level: 'B1',
    summary:
      'Los modales expresan obligación, consejo, posibilidad o permiso. Nunca llevan "-s" ni "to" después (salvo "have to" y "ought to").',
    rules: [
      {
        pattern: 'Must / Have to vs. Mustn\'t vs. Don\'t have to',
        usage: 'Mustn\'t = prohibido. Don\'t have to = no es necesario (opcional).',
        example: 'You mustn\'t share your password. You don\'t have to print the ticket.',
      },
      {
        pattern: 'Should / Could / Might',
        usage: 'Should = consejo. Could = habilidad pasada o sugerencia. Might = probabilidad baja/media.',
        example: 'You should back up your files; the drive might fail.',
      },
      {
        pattern: '1st Conditional: If + Present, will + V',
        usage: 'Situaciones reales y posibles en el futuro.',
        example: 'If you practice daily, your score will improve.',
      },
      {
        pattern: '2nd Conditional: If + Past, would + V',
        usage: 'Situaciones hipotéticas o imaginarias en el presente.',
        example: 'If I had more time, I would learn Rust this semester.',
      },
    ],
    commonMistakes: [
      'NUNCA escribas "will" dentro de la cláusula con "if" en condicionales reales ("If it rains...", NO "If it will rain...").',
      'En lugar de "can to do", es simplemente "can do".',
    ],
  },
  {
    id: 'grammar-passive',
    title: '5. Voz pasiva y cláusulas relativas (who, which, that, whose)',
    level: 'B1',
    summary:
      'Los textos académicos y tecnológicos de Saber Pro usan voz pasiva todo el tiempo para sonar objetivos.',
    rules: [
      {
        pattern: 'Voz pasiva: Subject + be + past participle (+ by...)',
        usage: 'Cuando importa más la acción o el objeto que quién la realizó.',
        example: 'The report was reviewed by three engineers yesterday.',
      },
      {
        pattern: 'Who / Which / That / Where / Whose',
        usage: 'Who = personas · Which = cosas/animales · Where = lugar · Whose = posesión ("cuyo/a").',
        example: 'The developer whose code broke production fixed it quickly.',
      },
    ],
    commonMistakes: [
      'No confundas "who" (quien) con "whose" (cuyo) ni "who\'s" (who is).',
      'En voz pasiva no olvides el verbo "to be" conjugado en el tiempo correcto ("was built", NO "built").',
    ],
  },
  {
    id: 'grammar-quantifiers',
    title: '6. Comparativos, superlativos y cuantificadores',
    level: 'A2',
    summary:
      'Clave para distinguir opciones muy parecidas en la Parte 4 y en tablas o lecturas.',
    rules: [
      {
        pattern: 'Contables (many, few, a few, several)',
        usage: 'Sustantivos que se pueden contar en plural (users, bugs, books, tickets).',
        example: 'There are only a few seats left on the train.',
      },
      {
        pattern: 'Incontables (much, little, a little, less)',
        usage: 'Sustantivos sin plural (information, advice, water, money, traffic, time).',
        example: 'We don\'t have much information about the outage.',
      },
      {
        pattern: 'Comparativos y superlativos',
        usage: 'Cortos: faster / the fastest. Largos: more reliable / the most reliable. Irregulares: better/best, worse/worst.',
        example: 'This algorithm is more efficient than the previous one.',
      },
    ],
    commonMistakes: [
      '"Information", "advice", "furniture" y "news" son incontables en inglés: NO existen "informations" ni "an advice".',
      'Usa "than" (con A) para comparar, no "then" (que significa "luego/entonces").',
    ],
  },
];

export const ENGLISH_FLASHCARDS: EnglishFlashcard[] = [
  // Mazo 1: Conectores (12)
  { id: 'fc-01', deck: 'conectores', front: 'However', translation: 'Sin embargo', example: 'The app is fast; however, it uses too much memory.', tip: 'Suele ir entre punto y coma y coma.', level: 'A2' },
  { id: 'fc-02', deck: 'conectores', front: 'Although', translation: 'Aunque', example: 'Although it rained, the concert continued.', tip: 'Siempre lleva sujeto + verbo después.', level: 'B1' },
  { id: 'fc-03', deck: 'conectores', front: 'Despite', translation: 'A pesar de', example: 'Despite the cost, they upgraded the servers.', tip: 'Lleva sustantivo o verbo con -ing.', level: 'B1' },
  { id: 'fc-04', deck: 'conectores', front: 'Therefore', translation: 'Por lo tanto', example: 'He missed the bus; therefore, he arrived late.', tip: 'Introduce una conclusión lógica.', level: 'B1' },
  { id: 'fc-05', deck: 'conectores', front: 'Moreover', translation: 'Además', example: 'It is free. Moreover, it works offline.', tip: 'Sinónimo formal de "furthermore" o "besides".', level: 'B2' },
  { id: 'fc-06', deck: 'conectores', front: 'Whereas', translation: 'Mientras que', example: 'SQL uses tables, whereas NoSQL can use documents.', tip: 'Contrasta dos hechos simultáneos.', level: 'B2' },
  { id: 'fc-07', deck: 'conectores', front: 'Unless', translation: 'A menos que', example: 'We cannot deploy unless all tests pass.', tip: 'Ya incluye negación (= if not).', level: 'B1' },
  { id: 'fc-08', deck: 'conectores', front: 'Otherwise', translation: 'De lo contrario', example: 'Save your work; otherwise, you may lose it.', tip: 'Muestra la consecuencia negativa de no hacer algo.', level: 'B1' },
  { id: 'fc-09', deck: 'conectores', front: 'Instead of', translation: 'En lugar de', example: 'Use a hash instead of storing plain passwords.', tip: 'Siempre seguido de sustantivo o -ing.', level: 'A2' },
  { id: 'fc-10', deck: 'conectores', front: 'In order to', translation: 'Con el fin de / Para', example: 'We indexed the column in order to speed up queries.', tip: 'Siempre seguido de verbo en forma base.', level: 'B1' },
  { id: 'fc-11', deck: 'conectores', front: 'Nevertheless', translation: 'No obstante', example: 'The task was complex; nevertheless, she finished early.', tip: 'Más formal que "but" o "however".', level: 'B2' },
  { id: 'fc-12', deck: 'conectores', front: 'As a result', translation: 'Como resultado', example: 'Traffic grew rapidly; as a result, latency increased.', tip: 'Equivale a "consequently".', level: 'B1' },

  // Mazo 2: False Friends (12)
  { id: 'fc-13', deck: 'false-friends', front: 'Actually', translation: 'En realidad / De hecho', example: 'I thought it was hard, but it is actually easy.', tip: '"Actualmente" se dice "currently".', level: 'A2' },
  { id: 'fc-14', deck: 'false-friends', front: 'Library', translation: 'Biblioteca', example: 'Please return the book to the library.', tip: '"Librería" (tienda) es "bookstore".', level: 'A1' },
  { id: 'fc-15', deck: 'false-friends', front: 'Assist', translation: 'Ayudar / Auxiliar', example: 'A nurse assisted the doctor during surgery.', tip: '"Asistir a clase" es "attend".', level: 'B1' },
  { id: 'fc-16', deck: 'false-friends', front: 'Sensible', translation: 'Sensato / Razonable', example: 'Backing up weekly is a sensible decision.', tip: '"Sensible" (emocional) es "sensitive".', level: 'B1' },
  { id: 'fc-17', deck: 'false-friends', front: 'Pretend', translation: 'Fingir / Aparentar', example: 'Do not pretend you understand if you have doubts.', tip: '"Pretender / intentar" es "intend".', level: 'B1' },
  { id: 'fc-18', deck: 'false-friends', front: 'Realize', translation: 'Darse cuenta', example: 'I realized I left the keys at home.', tip: '"Realizar" (hacer) es "carry out" o "make".', level: 'A2' },
  { id: 'fc-19', deck: 'false-friends', front: 'Support', translation: 'Apoyar / Sostener', example: 'The framework supports multiple databases.', tip: '"Soportar" (tolerar) es "stand" o "put up with".', level: 'A2' },
  { id: 'fc-20', deck: 'false-friends', front: 'Notice', translation: 'Notar / Aviso', example: 'Did you notice the sign at the entrance?', tip: '"Noticia" es "news" (incontable).', level: 'A2' },
  { id: 'fc-21', deck: 'false-friends', front: 'Success', translation: 'Éxito', example: 'The migration was a complete success.', tip: '"Suceso" es "event"; "salida" es "exit".', level: 'A2' },
  { id: 'fc-22', deck: 'false-friends', front: 'Fabric', translation: 'Tela / Tejido', example: 'This jacket is made of waterproof fabric.', tip: '"Fábrica" es "factory".', level: 'B1' },
  { id: 'fc-23', deck: 'false-friends', front: 'Argument', translation: 'Discusión / Argumento', example: 'They had an argument about the deadline.', tip: 'Puede ser pelea verbal o razón lógica.', level: 'B1' },
  { id: 'fc-24', deck: 'false-friends', front: 'Eventually', translation: 'Finalmente / Con el tiempo', example: 'Eventually, the team solved the memory leak.', tip: '"Eventualmente" es "occasionally".', level: 'B2' },

  // Mazo 3: Avisos y cotidiano (12)
  { id: 'fc-25', deck: 'avisos-cotidiano', front: 'Out of order', translation: 'Fuera de servicio', example: 'The elevator is out of order today.', tip: 'Clásico de avisos Parte 2 en edificios y estaciones.', level: 'A1' },
  { id: 'fc-26', deck: 'avisos-cotidiano', front: 'Refund', translation: 'Reembolso / Devolución de dinero', example: 'Ask for a refund within 14 days.', tip: 'Aparece en tiendas y aerolíneas.', level: 'A2' },
  { id: 'fc-27', deck: 'avisos-cotidiano', front: 'Luggage / Baggage', translation: 'Equipaje', example: 'Do not leave your luggage unattended.', tip: 'Unattended = sin vigilancia.', level: 'A2' },
  { id: 'fc-28', deck: 'avisos-cotidiano', front: 'Staff only', translation: 'Solo personal autorizado', example: 'Entry behind this counter is for staff only.', tip: 'Staff = empleados (singular colectivo).', level: 'A1' },
  { id: 'fc-29', deck: 'avisos-cotidiano', front: 'Fare', translation: 'Tarifa de transporte', example: 'Exact fare is required on this bus.', tip: 'Precio de pasaje, distinto a "fee" (cuota/honorario).', level: 'B1' },
  { id: 'fc-30', deck: 'avisos-cotidiano', front: 'Receipt', translation: 'Recibo / Comprobante', example: 'Keep your receipt for warranty claims.', tip: 'La letra "p" no se pronuncia.', level: 'A2' },
  { id: 'fc-31', deck: 'avisos-cotidiano', front: 'Delayed', translation: 'Retrasado', example: 'Flight 402 is delayed by one hour.', tip: 'Opuesto de "on time".', level: 'A2' },
  { id: 'fc-32', deck: 'avisos-cotidiano', front: 'Available', translation: 'Disponible', example: 'Free parking is available for guests.', tip: 'Muy frecuente en hoteles y bibliotecas.', level: 'A2' },
  { id: 'fc-33', deck: 'avisos-cotidiano', front: 'Appointment', translation: 'Cita programada', example: 'You need an appointment to see the dentist.', tip: 'Para citas románticas se usa "date".', level: 'A2' },
  { id: 'fc-34', deck: 'avisos-cotidiano', front: 'No trespassing', translation: 'Prohibido el paso / Propiedad privada', example: 'Warning: No trespassing beyond this gate.', tip: 'Trespass = entrar sin autorización.', level: 'B1' },
  { id: 'fc-35', deck: 'avisos-cotidiano', front: 'Queue / Line', translation: 'Fila / Cola', example: 'Please wait in the queue until called.', tip: 'Queue es muy común en inglés británico (ICFES).', level: 'A2' },
  { id: 'fc-36', deck: 'avisos-cotidiano', front: 'Exchange', translation: 'Cambiar (producto o moneda)', example: 'You can exchange sizes at the desk.', tip: 'Exchange rate = tasa de cambio.', level: 'A2' },

  // Mazo 4: Vocabulario académico (12)
  { id: 'fc-37', deck: 'academico', front: 'Evidence', translation: 'Evidencia / Pruebas', example: 'The study found strong evidence of improvement.', tip: 'Es incontable: nunca "evidences".', level: 'B1' },
  { id: 'fc-38', deck: 'academico', front: 'Claim', translation: 'Afirmación / Sostener', example: 'The author claims remote work reduces stress.', tip: 'Verbo clave en preguntas de lectura Parte 6.', level: 'B2' },
  { id: 'fc-39', deck: 'academico', front: 'Trend', translation: 'Tendencia', example: 'There is a growing trend toward solar energy.', tip: 'Útil para interpretar gráficas.', level: 'B1' },
  { id: 'fc-40', deck: 'academico', front: 'Lack of', translation: 'Falta de', example: 'The project failed due to a lack of funding.', tip: 'También verbo: "The report lacks data."', level: 'B1' },
  { id: 'fc-41', deck: 'academico', front: 'Increase / Decrease', translation: 'Aumentar / Disminuir', example: 'Costs decreased after automation.', tip: 'Sinónimos: rise / drop, grow / decline.', level: 'A2' },
  { id: 'fc-42', deck: 'academico', front: 'Reliable', translation: 'Confiable', example: 'We need reliable data before deciding.', tip: 'Reliability = confiabilidad.', level: 'B1' },
  { id: 'fc-43', deck: 'academico', front: 'Purpose', translation: 'Propósito / Finalidad', example: 'The main purpose of the text is to inform.', tip: 'Fijo en preguntas "What is the writer\'s purpose?".', level: 'B1' },
  { id: 'fc-44', deck: 'academico', front: 'Approach', translation: 'Enfoque / Acercarse', example: 'This approach reduces manual errors.', tip: 'Sustantivo muy común en ingeniería.', level: 'B2' },
  { id: 'fc-45', deck: 'academico', front: 'Issue', translation: 'Problema / Asunto', example: 'Accessibility is an important issue in design.', tip: 'No siempre es "tema de revista"; suele significar problema.', level: 'B1' },
  { id: 'fc-46', deck: 'academico', front: 'Achieve', translation: 'Lograr / Alcanzar', example: 'She achieved a B2 level in the exam.', tip: 'Achievement = logro.', level: 'B1' },
  { id: 'fc-47', deck: 'academico', front: 'Likely / Unlikely', translation: 'Probable / Poco probable', example: 'It is likely to rain this afternoon.', tip: 'Estructura: be likely to + infinitivo.', level: 'B1' },
  { id: 'fc-48', deck: 'academico', front: 'Suggest', translation: 'Sugerir / Indicar', example: 'The results suggest a strong link.', tip: 'Usado en inferencias científicas.', level: 'B1' },

  // Mazo 5: Tecnología e Ing. de Sistemas (12)
  { id: 'fc-49', deck: 'tecnologia', front: 'Requirement', translation: 'Requerimiento / Requisito', example: 'Security is a non-functional requirement.', tip: 'Plural frecuente en especificaciones.', level: 'B1' },
  { id: 'fc-50', deck: 'tecnologia', front: 'Constraint', translation: 'Restricción / Limitación', example: 'Budget is our main constraint.', tip: 'También se usa en bases de datos (FK constraint).', level: 'B2' },
  { id: 'fc-51', deck: 'tecnologia', front: 'Deploy', translation: 'Desplegar (poner en producción)', example: 'We deploy updates automatically every Friday.', tip: 'Deployment = despliegue.', level: 'B1' },
  { id: 'fc-52', deck: 'tecnologia', front: 'Outage', translation: 'Interrupción / Caída del servicio', example: 'The outage lasted forty minutes.', tip: 'Más formal que "crash".', level: 'B2' },
  { id: 'fc-53', deck: 'tecnologia', front: 'Maintainable', translation: 'Mantenible', example: 'Clean code makes the project maintainable.', tip: 'Atributo clave de calidad de software.', level: 'B2' },
  { id: 'fc-54', deck: 'tecnologia', front: 'Bottleneck', translation: 'Cuello de botella', example: 'Disk I/O became the main bottleneck.', tip: 'Literalmente "cuello de la botella".', level: 'B2' },
  { id: 'fc-55', deck: 'tecnologia', front: 'Scalable', translation: 'Escalable', example: 'A scalable design handles sudden traffic spikes.', tip: 'Spike = pico repentino.', level: 'B1' },
  { id: 'fc-56', deck: 'tecnologia', front: 'Vulnerability', translation: 'Vulnerabilidad / Brecha', example: 'The patch fixed a critical vulnerability.', tip: 'Patch = parche de seguridad.', level: 'B1' },
  { id: 'fc-57', deck: 'tecnologia', front: 'Trade-off', translation: 'Compromiso / Balance entre ventajas', example: 'Caching offers speed as a trade-off for memory.', tip: 'En arquitectura todo diseño tiene trade-offs.', level: 'B2' },
  { id: 'fc-58', deck: 'tecnologia', front: 'Query', translation: 'Consulta', example: 'Optimize the query before adding hardware.', tip: 'Se usa en SQL, buscadores y APIs.', level: 'A2' },
  { id: 'fc-59', deck: 'tecnologia', front: 'Deadline', translation: 'Fecha límite', example: 'The deadline for the sprint is Tuesday.', tip: 'Meet a deadline = cumplir con el plazo.', level: 'A2' },
  { id: 'fc-60', deck: 'tecnologia', front: 'Backup', translation: 'Copia de seguridad', example: 'Always test your backup before deleting data.', tip: 'Verbo separado: "back up".', level: 'A2' },
];

export const FLASHCARD_DECK_LABELS: Record<EnglishFlashcard['deck'], string> = {
  conectores: 'Conectores clave',
  'false-friends': 'Falsos amigos',
  'avisos-cotidiano': 'Avisos y cotidiano',
  academico: 'Vocabulario académico',
  tecnologia: 'Ingeniería y tecnología',
};
