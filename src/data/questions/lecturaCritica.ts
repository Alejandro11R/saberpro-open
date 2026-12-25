import { Question } from '../../types/saberpro';

const PASSAGE_OPTIMIZACION = `Durante décadas, la cultura productiva equiparó la eficiencia con la eliminación de cualquier margen ocioso. Si una bodega guardaba inventarios de seguridad, se tildaba de costosa; si un hospital mantenía camas disponibles, se consideraba mal administrado; si una empresa tecnológica conservaba servidores de respaldo inactivos, se señalaba como un desperdicio de capital. Esta lógica alcanzó su punto máximo con la globalización de las cadenas de suministro "justo a tiempo".

Sin embargo, las crisis recientes dejaron al descubierto una paradoja: los sistemas extremadamente optimizados para el escenario promedio resultan extraordinariamente frágiles frente a eventos imprevistos. Un solo bloqueo portuario o una falla en un proveedor único basta para paralizar industrias enteras durante semanas. Por el contrario, las organizaciones que conservan redundancias deliberadas —es decir, holguras estratégicas— sobreviven a la turbulencia y se recuperan antes.

Esto no significa renunciar a la eficiencia, sino redefinirla. La verdadera eficiencia de largo plazo no mide únicamente el costo mínimo en días tranquilos, sino la capacidad de continuar operando cuando el entorno cambia abruptamente. En términos prácticos, la resiliencia tiene un precio en épocas de bonanza, pero su ausencia cuesta muchísimo más durante una crisis.`;

const PASSAGE_CIUDAD_DATOS = `En la última década, varias alcaldías han adoptado plataformas de "ciudad inteligente" que recopilan información de cámaras, sensores de ruido y aplicaciones ciudadanas para tomar decisiones sobre movilidad y seguridad. Sus defensores destacan que el análisis de datos reduce tiempos de respuesta y permite asignar el presupuesto donde más se necesita, sustituyendo la improvisación por evidencia objetiva.

No obstante, un informe de urbanistas latinoamericanos advierte que ningún sensor es políticamente neutral. La decisión sobre qué barrios reciben más sensores, qué problemas se etiquetan como urgentes y cómo se definen las métricas de "éxito" responde siempre a prioridades humanas. Por ejemplo, si el algoritmo solo mide la cantidad de reportes recibidos mediante teléfonos inteligentes, las zonas con menor conectividad y mayor población adulta mayor aparecerán como si no tuvieran problemas.

Así, automatizar la gestión urbana sin participación ciudadana corre el riesgo de dar un barniz científico a desigualdades históricas. Los datos no hablan por sí solos: amplifican la voz de quien logra ser medido y silencian a quien queda fuera del registro.`;

const PASSAGE_MEMORIA_PAPEL = `Cada vez que una biblioteca universitaria reemplaza estanterías por salas de cómputo, suele celebrarse el ahorro de espacio y el acceso inmediato a millones de artículos digitales. Es innegable que la búsqueda por palabras clave y la lectura remota han democratizado el conocimiento para estudiantes que antes no podían adquirir libros especializados.

Aun así, conviene mirar con cautela la idea de que lo digital siempre sustituye con ventaja al papel. Diversos estudios en psicología cognitiva sugieren que, al leer textos extensos y argumentativos, el cerebro construye un "mapa espacial" apoyándose en pistas físicas: el grosor de las páginas leídas, la ubicación de un párrafo en la esquina superior izquierda o la posibilidad de volver atrás sin perder el hilo. En pantallas multifunción, en cambio, las notificaciones y el desplazamiento continuo favorecen una lectura más veloz y superficial, ideal para localizar un dato, pero menos eficaz para evaluar matices.

Por ello, el dilema no debería plantearse como una guerra entre nostalgia y progreso. Se trata más bien de elegir el soporte según la tarea: pantalla para rastrear información dispersa y papel —o entornos digitales libres de distracciones— para la lectura profunda.`;

const PASSAGE_SILENCIO_RUIDO = `—No entiendo por qué te empeñas en arreglar un reloj mecánico que atrasa dos minutos por semana —le dijo Sofía a su abuelo—. En el celular la hora es exacta y no hay que darle cuerda.

El abuelo ajustó con calma un engranaje diminuto antes de responder:

—Tienes razón, si lo que uno necesita es no perder el bus. Pero un reloj exacto solo te recuerda lo que falta para la próxima obligación. Este, en cambio, me obliga a detenerme un minuto cada mañana para escuchar cómo avanza. Es una forma distinta de saber que sigo teniendo tiempo.`;

export const LECTURA_CRITICA_QUESTIONS: Question[] = [
  // Texto 1: Optimización y resiliencia (5)
  {
    id: 'lc-01',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-local',
    difficulty: 1,
    contextTitle: 'La paradoja de la eficiencia extrema',
    passage: PASSAGE_OPTIMIZACION,
    prompt: 'En el segundo párrafo, la expresión "holguras estratégicas" se utiliza como sinónimo de:',
    options: [
      { key: 'A', text: 'Gastos innecesarios provocados por la mala gerencia.' },
      { key: 'B', text: 'Redundancias deliberadas diseñadas para absorber imprevistos.' },
      { key: 'C', text: 'Ahorros obtenidos al eliminar inventarios de seguridad.' },
      { key: 'D', text: 'Retrasos inevitables en las cadenas de suministro globales.' },
    ],
    correctKey: 'B',
    hint: 'Observa el guion largo justo después de "redundancias deliberadas".',
    explanation: 'El propio texto aclara la expresión entre rayas: "redundancias deliberadas —es decir, holguras estratégicas—", que sirven para sobrevivir a la turbulencia.',
    distractorNotes: {
      A: 'Es justo la visión tradicional que el texto cuestiona en el primer párrafo.',
      C: 'Describe el extremo opuesto: optimización sin margen.',
      D: 'Los retrasos son la consecuencia de la fragilidad, no la holgura.',
    },
  },
  {
    id: 'lc-02',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-global',
    difficulty: 2,
    contextTitle: 'La paradoja de la eficiencia extrema',
    passage: PASSAGE_OPTIMIZACION,
    prompt: '¿Qué función cumple el primer párrafo dentro de la estructura argumentativa del texto?',
    options: [
      { key: 'A', text: 'Presentar la definición definitiva de eficiencia defendida por el autor.' },
      { key: 'B', text: 'Exponer la concepción tradicional que luego será cuestionada y matizada.' },
      { key: 'C', text: 'Demostrar estadísticamente que la globalización fracasó en todos los sectores.' },
      { key: 'D', text: 'Recomendar el cierre de bodegas y servidores de respaldo.' },
    ],
    correctKey: 'B',
    hint: 'Fíjate en el conector "Sin embargo" que abre el segundo párrafo.',
    explanation: 'El primer párrafo describe cómo se entendía la eficiencia antes ("justo a tiempo", cero margen ocioso) para preparar el contraste introducido en el segundo párrafo y la redefinición del tercero.',
    distractorNotes: {
      A: 'El autor redefine la eficiencia al final, no al principio.',
      C: 'No presenta estadísticas ni afirma un fracaso total de la globalización.',
      D: 'Menciona esa postura solo para describir la cultura productiva previa.',
    },
  },
  {
    id: 'lc-03',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-critica',
    difficulty: 2,
    contextTitle: 'La paradoja de la eficiencia extrema',
    passage: PASSAGE_OPTIMIZACION,
    prompt: 'Según la postura del autor, ¿cuál de las siguientes decisiones refleja mejor la "verdadera eficiencia de largo plazo"?',
    options: [
      { key: 'A', text: 'Depender de un único proveedor internacional porque ofrece el precio más bajo.' },
      { key: 'B', text: 'Mantener capacidad adicional de respuesta aunque implique un costo operativo moderado.' },
      { key: 'C', text: 'Eliminar cualquier indicador de costos para enfocarse únicamente en la velocidad.' },
      { key: 'D', text: 'Evitar por completo la automatización en hospitales y empresas tecnológicas.' },
    ],
    correctKey: 'B',
    hint: 'Relee la última oración del texto.',
    explanation: 'El autor plantea pagar un precio razonable por la resiliencia en tiempos normales para poder seguir operando ante cambios bruscos.',
    distractorNotes: {
      A: 'Es exactamente el ejemplo de fragilidad que critica el párrafo 2.',
      C: 'El texto aclara que no se trata de renunciar a la eficiencia ni a los costos.',
      D: 'Nunca propone abandonar la tecnología o la automatización.',
    },
  },
  {
    id: 'lc-04',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-critica',
    difficulty: 3,
    contextTitle: 'La paradoja de la eficiencia extrema',
    passage: PASSAGE_OPTIMIZACION,
    prompt: '¿Qué supuesto implícito subyace al modelo productivo descrito en el primer párrafo?',
    options: [
      { key: 'A', text: 'Las condiciones del entorno permanecerán lo bastante estables como para operar sin reservas.' },
      { key: 'B', text: 'Los servidores de respaldo consumen más energía que los hospitales.' },
      { key: 'C', text: 'La resiliencia solo es importante en empresas del sector tecnológico.' },
      { key: 'D', text: 'Los bloqueos portuarios ocurren con la misma frecuencia en todos los países.' },
    ],
    correctKey: 'A',
    hint: '¿En qué escenario funciona bien eliminar toda reserva o inventario de seguridad?',
    explanation: 'La lógica de cero holgura solo parece óptima si se asume un escenario promedio constante sin choques ni fallas imprevistas.',
    distractorNotes: {
      B: 'El texto no compara consumos energéticos.',
      C: 'Los ejemplos incluyen bodegas, hospitales y tecnología.',
      D: 'No se afirma nada sobre la frecuencia por país.',
    },
  },
  {
    id: 'lc-05',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-global',
    difficulty: 2,
    contextTitle: 'La paradoja de la eficiencia extrema',
    passage: PASSAGE_OPTIMIZACION,
    prompt: '¿Cuál título expresa de manera más fiel la idea central del texto?',
    options: [
      { key: 'A', text: 'Historia del transporte marítimo moderno' },
      { key: 'B', text: 'Por qué deberíamos abandonar el concepto de eficiencia' },
      { key: 'C', text: 'Más allá del mínimo costo: la resiliencia como nueva eficiencia' },
      { key: 'D', text: 'El fin de la globalización y de las empresas tecnológicas' },
    ],
    correctKey: 'C',
    hint: 'Un buen título abarca la tesis del párrafo final sin exagerar.',
    explanation: 'El texto no pide eliminar la eficiencia sino ampliarla para incluir la capacidad de resistir y recuperarse ante crisis.',
    distractorNotes: {
      A: 'El puerto es solo un ejemplo breve.',
      B: 'Contradice la frase "Esto no significa renunciar a la eficiencia".',
      D: 'Exagera y distorsiona el tema central.',
    },
  },

  // Texto 2: Ciudad inteligente y datos (4)
  {
    id: 'lc-06',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-local',
    difficulty: 1,
    contextTitle: '¿Son neutrales los datos urbanos?',
    passage: PASSAGE_CIUDAD_DATOS,
    prompt: 'De acuerdo con el segundo párrafo, ¿por qué un barrio con menor conectividad podría parecer libre de problemas en un sistema automatizado?',
    options: [
      { key: 'A', text: 'Porque sus habitantes suelen tener menos conflictos de movilidad.' },
      { key: 'B', text: 'Porque el algoritmo solo contabiliza los reportes enviados por teléfonos inteligentes.' },
      { key: 'C', text: 'Porque los sensores de ruido dejan de funcionar cuando hay lluvia.' },
      { key: 'D', text: 'Porque los urbanistas prohibieron instalar cámaras en zonas residenciales.' },
    ],
    correctKey: 'B',
    hint: 'Revisa el ejemplo concreto que comienza con "Por ejemplo, si el algoritmo...".',
    explanation: 'El sesgo de medición surge cuando la métrica depende únicamente de reportes enviados desde dispositivos con conectividad, dejando invisibles a quienes no pueden reportar.',
    distractorNotes: {
      A: 'No hay ninguna afirmación sobre menos conflictos reales.',
      C: 'No se menciona el clima en el texto.',
      D: 'No se menciona ninguna prohibición de cámaras.',
    },
  },
  {
    id: 'lc-07',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-global',
    difficulty: 2,
    contextTitle: '¿Son neutrales los datos urbanos?',
    passage: PASSAGE_CIUDAD_DATOS,
    prompt: 'La expresión "dar un barniz científico a desigualdades históricas" en el último párrafo sugiere que:',
    options: [
      { key: 'A', text: 'La ciencia ha logrado erradicar la pobreza en las ciudades modernas.' },
      { key: 'B', text: 'La apariencia de objetividad técnica puede encubrir decisiones injustas previas.' },
      { key: 'C', text: 'Todos los científicos urbanos carecen de formación estadística.' },
      { key: 'D', text: 'La tecnología solo funciona correctamente si se aplica en ciudades pequeñas.' },
    ],
    correctKey: 'B',
    hint: 'Un barniz cubre la superficie sin cambiar lo que hay debajo.',
    explanation: 'La metáfora indica que los datos y algoritmos pueden recubrir con apariencia neutral e indiscutible sesgos sociales y prioridades políticas preexistentes.',
    distractorNotes: {
      A: 'Es opuesto al argumento del texto.',
      C: 'El texto no descalifica la formación estadística de los científicos.',
      D: 'El tamaño de la ciudad no es tema del texto.',
    },
  },
  {
    id: 'lc-08',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-critica',
    difficulty: 2,
    contextTitle: '¿Son neutrales los datos urbanos?',
    passage: PASSAGE_CIUDAD_DATOS,
    prompt: '¿Qué recomendación sería más coherente con la advertencia central del autor?',
    options: [
      { key: 'A', text: 'Apagar todas las cámaras y volver a asignar presupuestos por azar.' },
      { key: 'B', text: 'Combinar las plataformas de datos con mecanismos presenciales de participación comunitaria.' },
      { key: 'C', text: 'Ocultar las métricas de evaluación para evitar críticas de los ciudadanos.' },
      { key: 'D', text: 'Concentrar todos los sensores exclusivamente en zonas comerciales con alto tráfico digital.' },
    ],
    correctKey: 'B',
    hint: 'Fíjate en qué falta según el párrafo 3: "sin participación ciudadana...".',
    explanation: 'El texto critica el uso de datos *sin participación ciudadana*. Incluir voces de todos los barrios corrige los puntos ciegos de la medición digital.',
    distractorNotes: {
      A: 'Es una falsa dicotomía que rechaza lo útil de los datos.',
      C: 'Empeora la opacidad y la desigualdad.',
      D: 'Profundizaría el sesgo descrito en el párrafo 2.',
    },
  },
  {
    id: 'lc-09',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-critica',
    difficulty: 3,
    contextTitle: '¿Son neutrales los datos urbanos?',
    passage: PASSAGE_CIUDAD_DATOS,
    prompt: 'La frase "Los datos no hablan por sí solos" contradice directamente la afirmación de que:',
    options: [
      { key: 'A', text: 'Los sensores dependen de la electricidad para operar.' },
      { key: 'B', text: 'Los sistemas digitales pueden reducir tiempos de respuesta en emergencias.' },
      { key: 'C', text: 'La recolección automática de datos garantiza por sí misma decisiones totalmente neutras.' },
      { key: 'D', text: 'Los adultos mayores tienen derecho a participar en consultas urbanas.' },
    ],
    correctKey: 'C',
    hint: '¿Qué postura afirma que la evidencia numérica reemplaza toda valoración humana?',
    explanation: 'Al decir que los datos no hablan solos, el autor cuestiona la creencia de que los algoritmos son neutrales y libres de criterios humanos.',
    distractorNotes: {
      A: 'No se discute la energía.',
      B: 'El autor reconoce esa ventaja en el primer párrafo sin negarla.',
      D: 'Es consistente con la crítica del texto, no contradictoria.',
    },
  },

  // Texto 3: Lectura en papel vs pantalla (4)
  {
    id: 'lc-10',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-local',
    difficulty: 1,
    contextTitle: 'Memoria espacial y soportes de lectura',
    passage: PASSAGE_MEMORIA_PAPEL,
    prompt: '¿Qué ventaja específica del formato digital reconoce explícitamente el autor?',
    options: [
      { key: 'A', text: 'Mejora la construcción de mapas espaciales en el cerebro.' },
      { key: 'B', text: 'Facilita la búsqueda por palabras clave y el acceso remoto.' },
      { key: 'C', text: 'Elimina las distracciones al leer textos filosóficos extensos.' },
      { key: 'D', text: 'Aumenta siempre la memoria a largo plazo sobre cualquier tema.' },
    ],
    correctKey: 'B',
    hint: 'Relee la segunda oración del primer párrafo.',
    explanation: 'El primer párrafo afirma explícitamente que la búsqueda por palabras clave y la lectura remota han democratizado el acceso.',
    distractorNotes: {
      A: 'Ese rasgo se atribuye al papel, no a la pantalla.',
      C: 'El texto señala que las pantallas multifunción generan notificaciones.',
      D: 'El texto sostiene lo contrario para la lectura profunda.',
    },
  },
  {
    id: 'lc-11',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-global',
    difficulty: 2,
    contextTitle: 'Memoria espacial y soportes de lectura',
    passage: PASSAGE_MEMORIA_PAPEL,
    prompt: 'En el último párrafo, el conector "Por ello" introduce:',
    options: [
      { key: 'A', text: 'Un nuevo ejemplo de universidad sin biblioteca física.' },
      { key: 'B', text: 'Una conclusión conciliadora basada en las fortalezas distintas de cada soporte.' },
      { key: 'C', text: 'Una refutación completa de los estudios de psicología cognitiva.' },
      { key: 'D', text: 'Una queja por el alto precio de los libros impresos.' },
    ],
    correctKey: 'B',
    hint: 'Observa qué propone el autor sobre elegir el soporte según la tarea.',
    explanation: 'Tras exponer ventajas y limitaciones de ambos formatos, "Por ello" deriva la propuesta pragmática de usar cada medio según el propósito de lectura.',
    distractorNotes: {
      A: 'No aporta ningún caso adicional.',
      C: 'El autor usa esos estudios como respaldo, no los refuta.',
      D: 'Solo mencionó de paso que antes algunos estudiantes no podían comprar libros.',
    },
  },
  {
    id: 'lc-12',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-critica',
    difficulty: 2,
    contextTitle: 'Memoria espacial y soportes de lectura',
    passage: PASSAGE_MEMORIA_PAPEL,
    prompt: '¿Qué tono predomina en la argumentación del autor?',
    options: [
      { key: 'A', text: 'Hostil y alarmista contra la tecnología.' },
      { key: 'B', text: 'Equilibrado y reflexivo.' },
      { key: 'C', text: 'Sarcástico y burlón hacia las bibliotecas.' },
      { key: 'D', text: 'Publicitario a favor de la venta de dispositivos.' },
    ],
    correctKey: 'B',
    hint: 'Fíjate en cómo reconoce méritos en ambos lados antes de concluir.',
    explanation: 'El autor usa expresiones ponderadas ("Es innegable", "Aun así", "no debería plantearse como una guerra") que muestran un tono analítico y equilibrado.',
    distractorNotes: {
      A: 'Exagera: no ataca la tecnología, solo advierte sobre contextos de uso.',
      C: 'No hay ironía ni burla.',
      D: 'No promociona ningún producto comercial.',
    },
  },
  {
    id: 'lc-13',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-critica',
    difficulty: 3,
    contextTitle: 'Memoria espacial y soportes de lectura',
    passage: PASSAGE_MEMORIA_PAPEL,
    prompt: '¿Por qué el autor añade la precisión "o entornos digitales libres de distracciones" al final del texto?',
    options: [
      { key: 'A', text: 'Para mostrar que el problema en pantalla no es únicamente el soporte electrónico, sino también la multitarea y las notificaciones.' },
      { key: 'B', text: 'Para contradecir su afirmación de que la lectura remota democratiza el conocimiento.' },
      { key: 'C', text: 'Porque olvidó que los libros impresos también tienen notificaciones.' },
      { key: 'D', text: 'Para insinuar que los celulares son superiores al papel para leer novelas largas.' },
    ],
    correctKey: 'A',
    hint: 'Contrasta "pantallas multifunción" del párrafo 2 con esa frase del párrafo 3.',
    explanation: 'Ese matiz evita una condena absoluta a lo digital: admite que una pantalla sin notificaciones (como tinta electrónica o modo lectura) atenúa la dispersión.',
    distractorNotes: {
      B: 'No contradice esa idea en absoluto.',
      C: 'Carece de sentido respecto al texto.',
      D: 'No hace esa comparación con novelas ni defiende el celular para lectura larga.',
    },
  },

  // Texto 4: Diálogo literario (2)
  {
    id: 'lc-14',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-local',
    difficulty: 1,
    contextTitle: 'El reloj del abuelo',
    passage: PASSAGE_SILENCIO_RUIDO,
    prompt: '¿Cuál es el criterio principal que Sofía usa para preferir el reloj del celular?',
    options: [
      { key: 'A', text: 'La precisión y la comodidad de no tener que darle cuerda.' },
      { key: 'B', text: 'El sonido relajante de sus engranajes mecánicos.' },
      { key: 'C', text: 'El valor sentimental que le heredó su familia.' },
      { key: 'D', text: 'La posibilidad de reparar el celular con herramientas caseras.' },
    ],
    correctKey: 'A',
    hint: 'Revisa literalmente el primer parlamento de Sofía.',
    explanation: 'Sofía valora dos aspectos funcionales: que la hora sea exacta y que no requiera darle cuerda manualmente.',
    distractorNotes: {
      B: 'Es el abuelo quien valora escuchar cómo avanza el reloj.',
      C: 'No se menciona ningún valor sentimental en el diálogo de Sofía.',
      D: 'Sofía no habla de reparar celulares.',
    },
  },
  {
    id: 'lc-15',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-critica',
    difficulty: 2,
    contextTitle: 'El reloj del abuelo',
    passage: PASSAGE_SILENCIO_RUIDO,
    prompt: '¿Qué contraste simbólico sugiere la respuesta del abuelo?',
    options: [
      { key: 'A', text: 'La diferencia entre el tiempo vivido como prisa y obligación frente al tiempo percibido con pausa y conciencia.' },
      { key: 'B', text: 'La superioridad económica de los relojes antiguos sobre los teléfonos.' },
      { key: 'C', text: 'La necesidad de eliminar todos los horarios en el transporte público.' },
      { key: 'D', text: 'El rechazo absoluto de los adultos mayores hacia la comunicación moderna.' },
    ],
    correctKey: 'A',
    hint: 'Compara "lo que falta para la próxima obligación" con "detenerme un minuto cada mañana".',
    explanation: 'El diálogo opone una relación utilitaria y acelerada con el tiempo (el celular que marca deberes) a una relación contemplativa y consciente.',
    distractorNotes: {
      B: 'No se habla de precios ni de valor monetario.',
      C: 'El bus es una metáfora cotidiana, no una propuesta de transporte.',
      D: 'El abuelo reconoce que Sofía tiene razón para fines prácticos.',
    },
  },

  // Texto 5: Discontinuo — tabla informativa (3)
  {
    id: 'lc-16',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-local',
    difficulty: 1,
    contextTitle: 'Encuesta sobre hábitos de estudio universitario',
    visual: {
      type: 'table',
      title: 'Razón principal reportada para posponer tareas académicas (n = 800)',
      caption: 'Fuente: encuesta ilustrativa elaborada para este simulacro.',
      headers: ['Motivo reportado', '1.er–3.er semestre', '4.º–7.º semestre', '8.º–10.º semestre'],
      rows: [
        ['Distracción en redes/celular', '46%', '34%', '18%'],
        ['Subestimar el tiempo requerido', '22%', '31%', '29%'],
        ['Sobrecarga laboral / prácticas', '8%', '19%', '39%'],
        ['Falta de claridad en la consigna', '24%', '16%', '14%'],
      ],
      align: ['left', 'center', 'center', 'center'],
    },
    prompt: 'Según la tabla, ¿cuál es el motivo principal de postergación que presenta el mayor incremento entre los primeros y los últimos semestres?',
    options: [
      { key: 'A', text: 'Distracción en redes/celular.' },
      { key: 'B', text: 'Subestimar el tiempo requerido.' },
      { key: 'C', text: 'Sobrecarga laboral / prácticas.' },
      { key: 'D', text: 'Falta de claridad en la consigna.' },
    ],
    correctKey: 'C',
    hint: 'Compara la columna "1.er–3.er semestre" con "8.º–10.º semestre".',
    explanation: 'La sobrecarga laboral/prácticas pasa de 8% a 39% (+31 puntos porcentuales), el mayor aumento de toda la tabla.',
    distractorNotes: {
      A: 'Disminuye fuertemente de 46% a 18%.',
      B: 'Solo aumenta 7 puntos porcentuales (22% a 29%).',
      D: 'Disminuye de 24% a 14%.',
    },
  },
  {
    id: 'lc-17',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-global',
    difficulty: 2,
    contextTitle: 'Encuesta sobre hábitos de estudio universitario',
    visual: {
      type: 'table',
      title: 'Razón principal reportada para posponer tareas académicas (n = 800)',
      caption: 'Fuente: encuesta ilustrativa elaborada para este simulacro.',
      headers: ['Motivo reportado', '1.er–3.er semestre', '4.º–7.º semestre', '8.º–10.º semestre'],
      rows: [
        ['Distracción en redes/celular', '46%', '34%', '18%'],
        ['Subestimar el tiempo requerido', '22%', '31%', '29%'],
        ['Sobrecarga laboral / prácticas', '8%', '19%', '39%'],
        ['Falta de claridad en la consigna', '24%', '16%', '14%'],
      ],
      align: ['left', 'center', 'center', 'center'],
    },
    prompt: '¿Qué conclusión general se articula mejor con el conjunto de datos de la tabla?',
    options: [
      { key: 'A', text: 'Los estudiantes de últimos semestres nunca usan redes sociales ni cometen errores de planificación.' },
      { key: 'B', text: 'Las causas de la procrastinación evolucionan desde la distracción y la falta de orientación hacia las exigencias laborales.' },
      { key: 'C', text: 'Todas las universidades deberían eliminar las prácticas profesionales para mejorar las notas.' },
      { key: 'D', text: 'Los profesores de primeros semestres siempre entregan instrucciones impecables.' },
    ],
    correctKey: 'B',
    hint: 'Observa qué filas bajan y qué fila sube a lo largo de la carrera.',
    explanation: 'Al avanzar la carrera bajan redes (46→18%) y confusión en consignas (24→14%), mientras sube la carga laboral/prácticas (8→39%).',
    distractorNotes: {
      A: 'Usa un absoluto falso ("nunca"); aún hay 18% y 29%.',
      C: 'Es una propuesta extrema que no se deduce de la tabla.',
      D: 'Contradice el 24% de falta de claridad en primeros semestres.',
    },
  },
  {
    id: 'lc-18',
    moduleId: 'lectura-critica',
    afirmacionId: 'lc-critica',
    difficulty: 3,
    contextTitle: 'Encuesta sobre hábitos de estudio universitario',
    visual: {
      type: 'table',
      title: 'Razón principal reportada para posponer tareas académicas (n = 800)',
      caption: 'Fuente: encuesta ilustrativa elaborada para este simulacro.',
      headers: ['Motivo reportado', '1.er–3.er semestre', '4.º–7.º semestre', '8.º–10.º semestre'],
      rows: [
        ['Distracción en redes/celular', '46%', '34%', '18%'],
        ['Subestimar el tiempo requerido', '22%', '31%', '29%'],
        ['Sobrecarga laboral / prácticas', '8%', '19%', '39%'],
        ['Falta de claridad en la consigna', '24%', '16%', '14%'],
      ],
      align: ['left', 'center', 'center', 'center'],
    },
    prompt: 'Si una facultad afirma que "la distracción en redes representa exactamente el 32.7% de todos los 800 encuestados" promediando 46%, 34% y 18%, ¿qué información hace falta para validar esa afirmación?',
    options: [
      { key: 'A', text: 'Saber si cada grupo semestral tiene la misma cantidad de estudiantes encuestados.' },
      { key: 'B', text: 'Conocer qué marca de teléfono celular usa la mayoría.' },
      { key: 'C', text: 'Averiguar cuántos profesores respondieron la encuesta.' },
      { key: 'D', text: 'Saber el horario de cierre de la biblioteca los fines de semana.' },
    ],
    correctKey: 'A',
    hint: 'Piensa en cuándo es válido sacar un promedio simple de porcentajes.',
    explanation: 'Solo se pueden promediar porcentajes de forma directa si los tamaños de los tres subgrupos son iguales; de lo contrario se requiere un promedio ponderado.',
    distractorNotes: {
      B: 'No afecta el cálculo estadístico.',
      C: 'La encuesta mide hábitos estudiantiles.',
      D: 'Es irrelevante para validar el promedio de la columna.',
    },
  },
];
