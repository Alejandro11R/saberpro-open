import { StudyGuide } from '../../types/saberpro';

export const GENERICAS_GUIDES: StudyGuide[] = [
  {
    moduleId: 'lectura-critica',
    overview:
      'Lectura Crítica no mide cuánto memorizas sobre literatura, sino qué tan bien comprendes textos continuos (artículos de opinión, ensayos, crónicas, filosofía divulgativa) y discontinuos (infografías, caricaturas, tablas, cómics).',
    examFormat: 'Aprox. 35 preguntas de selección múltiple (A–D) · 60 min sugeridos dentro del bloque genérico.',
    timeBudgetTip: 'Lee primero la pregunta (sin las opciones) cuando el texto sea largo; así tu cerebro sabe qué buscar al leer.',
    sections: [
      {
        title: '1. Las tres afirmaciones oficiales que te evalúan',
        summary: 'Cada pregunta del examen apunta a exactamente una de estas tres habilidades:',
        bullets: [
          'Contenidos locales: significado de palabras/frases según el contexto, referentes de pronombres ("esto", "aquello", "su") y datos explícitos.',
          'Articulación global: relación entre párrafos, función de una cita o ejemplo, idea principal, tesis central y propósito comunicativo del texto.',
          'Reflexión y evaluación crítica: identificar supuestos ocultos, tono (irónico, neutral, persuasivo), falacias argumentativas y conclusiones válidas o inválidas.',
        ],
      },
      {
        title: '2. Tipos de texto y cómo leer cada uno',
        summary: 'El examen combina formatos distintos; adapta tu estrategia:',
        table: {
          headers: ['Tipo de texto', 'Qué buscar primero', 'Pregunta típica'],
          rows: [
            ['Argumentativo (columna / ensayo)', 'Tesis, premisas, contraargumentos y tono del autor.', '¿Cuál afirmación debilita/apoya al autor?'],
            ['Expositivo / científico', 'Definiciones, relaciones causa–efecto y alcance real de los datos.', 'Según el párrafo 2, ¿qué explica X?'],
            ['Literario / narrativo', 'Voz narrativa, metáforas, tensiones entre personajes y cambio de perspectiva.', '¿Qué simboliza o sugiere la expresión...?'],
            ['Discontinuo (caricatura / infografía)', 'Contraste entre imagen y texto, ironía, ejes, fuente y notas al pie.', '¿Cuál es la intención crítica de la viñeta?'],
          ],
        },
        bullets: [],
      },
      {
        title: '3. Estrategia de descarte de distractores',
        summary: 'Los distractores del ICFES casi siempre repiten palabras del texto para engañar. Descarta con estos 4 filtros:',
        bullets: [
          'Absolutos sin respaldo: desconfía de opciones con "siempre", "nunca", "únicamente", "todos", "demuestra definitivamente", salvo que el texto lo diga explícitamente.',
          'Verdad externa no textual: una opción puede ser cierta en la vida real, pero si no se desprende del texto, es incorrecta.',
          'Inversión o exageración: cambia causa por efecto o generaliza un caso particular a toda la población.',
          'Alcance parcial: describe correctamente un solo párrafo cuando la pregunta pide la idea global de todo el texto.',
        ],
        tip: 'Cuando dudes entre dos opciones, vuelve al texto y señala la frase exacta que respalda cada una. Gana la que requiere menos suposiciones inventadas.',
      },
    ],
    commonTraps: [
      {
        trap: 'Confundir lo que el autor critica con lo que el autor defiende.',
        howToAvoid: 'Identifica marcadores de distancia como "algunos sostienen", "suele pensarse", "sin embargo", "en cambio".',
      },
      {
        trap: 'Interpretar una caricatura literalmente sin captar la ironía.',
        howToAvoid: 'Pregunta: ¿qué contradicción hay entre lo que dice el personaje y lo que muestra el dibujo?',
      },
      {
        trap: 'Responder de memoria después de leer rápido el primer párrafo.',
        howToAvoid: 'Muchas tesis reales aparecen al final de la introducción o incluso en el último párrafo.',
      },
    ],
  },
  {
    moduleId: 'razonamiento-cuantitativo',
    overview:
      'No es un examen de cálculo avanzado ni de integrales: evalúa matemática aplicada cotidiana e interpretativa (porcentajes, proporciones, estadística descriptiva, probabilidad básica, geometría plana/sólidos y lectura de gráficas).',
    examFormat: 'Aprox. 35 preguntas de selección múltiple (A–D) · No se permite calculadora.',
    timeBudgetTip: 'Redondea para estimar rápido cuando las opciones estén separadas; haz el cálculo exacto solo si dos opciones están muy cerca.',
    sections: [
      {
        title: '1. Fórmulas de bolsillo que más salen',
        summary: 'Dominar estas relaciones te ahorra la mitad del tiempo en el examen:',
        formulaBox: [
          {
            label: 'Variación porcentual',
            expression: '((Final - Inicial) / Inicial) × 100%',
            note: 'El denominador SIEMPRE es el valor inicial de referencia.',
          },
          {
            label: 'Probabilidad clásica y complemento',
            expression: 'P(A) = Casos favorables / Totales   |   P(no A) = 1 - P(A)',
          },
          {
            label: 'Promedio ponderado',
            expression: 'Σ(valor_i × peso_i) / Σ(peso_i)',
            note: 'Nunca promedies dos porcentajes directamente si sus poblaciones tienen tamaños distintos.',
          },
          {
            label: 'Velocidad media / trabajo',
            expression: 'v = d / t   |   Tasa combinada: 1/t_total = 1/t_A + 1/t_B',
          },
          {
            label: 'Áreas y volúmenes frecuentes',
            expression: 'Círculo: πr² · Cilindro: πr²h · Triángulo: b·h/2 · Trapecio: (B+b)·h/2',
          },
        ],
        bullets: [],
      },
      {
        title: '2. Las tres competencias evaluadas',
        summary: 'Reconoce qué te piden hacer en cada enunciado:',
        bullets: [
          'Interpretación y representación: traducir una tabla a gráfica, calcular un dato faltante de un gráfico o identificar qué ecuación describe una situación.',
          'Formulación y ejecución: resolver el problema numérico paso a paso (mezclas, descuentos sucesivos, tasas de interés simple/compuesto, combinatoria).',
          'Argumentación: decidir si el procedimiento de una persona es válido, encontrar el paso exacto donde se equivocó o determinar si "con los datos dados se puede o no saber la respuesta".',
        ],
      },
      {
        title: '3. Ojo con la estadística engañosa',
        summary: 'Un clásico de Saber Pro es mostrar gráficas o promedios manipulados:',
        bullets: [
          'Media vs. mediana: la media se dispara con valores extremos (salarios muy altos); la mediana representa mejor el valor típico.',
          'Descuentos sucesivos: un descuento del 20% seguido de otro del 10% NO es 30%; equivale a 0.80 × 0.90 = 0.72 → descuento real del 28%.',
          'Eje vertical truncado: una barra puede parecer el doble de alta que otra simplemente porque el eje Y empieza en 90 en vez de 0.',
          'Unidades mezcladas: revisa siempre si la tabla está en miles, millones, metros, kilómetros, minutos u horas.',
        ],
      },
    ],
    commonTraps: [
      {
        trap: 'Aumentar un precio 25% y luego bajarlo 25% pensando que vuelve al original.',
        howToAvoid: 'Calcula con base 100: 100 → 125 → 125 × 0.75 = 93.75 (pierdes 6.25%).',
      },
      {
        trap: 'Confundir "subió un 10%" con "subió 10 puntos porcentuales".',
        howToAvoid: 'De 20% a 30% sube 10 puntos porcentuales, pero es un aumento relativo del 50%.',
      },
      {
        trap: 'Ignorar cuando una pregunta dice "NO se puede determinar con la información dada".',
        howToAvoid: 'Revisa si falta el tamaño de la población base (N) cuando solo te dan porcentajes.',
      },
    ],
  },
  {
    moduleId: 'competencias-ciudadanas',
    overview:
      'Evalúa cómo comprendes la Constitución Política de Colombia de 1991, el funcionamiento del Estado, los derechos y deberes, la solidez de los argumentos en debates públicos y el análisis de conflictos desde múltiples perspectivas.',
    examFormat: 'Aprox. 35 preguntas de selección múltiple (A–D). No es opinión personal: se responde desde el marco constitucional y el análisis lógico.',
    timeBudgetTip: 'Separa tu emoción personal de la pregunta. Pregúntate siempre: "¿qué principio constitucional o evidencia lógica respalda esta opción?".',
    sections: [
      {
        title: '1. Estructura básica del Estado colombiano',
        summary: 'Mapa mental indispensable para las preguntas de conocimientos constitucionales:',
        table: {
          headers: ['Componente', 'Integrantes principales', 'Función clave'],
          rows: [
            ['Rama Legislativa', 'Congreso (Senado y Cámara de Representantes)', 'Hace leyes, reforma la Constitución y ejerce control político.'],
            ['Rama Ejecutiva', 'Presidencia, ministerios, gobernaciones, alcaldías', 'Ejecuta leyes, administra el presupuesto y dirige políticas públicas.'],
            ['Rama Judicial', 'Corte Constitucional, Corte Suprema, Consejo de Estado, Fiscalía', 'Administra justicia y protege la supremacía constitucional.'],
            ['Órganos de Control', 'Procuraduría, Defensoría, Contraloría', 'Disciplinan funcionarios, defienden derechos y vigilan recursos públicos.'],
          ],
        },
        bullets: [],
      },
      {
        title: '2. Mecanismos de protección de derechos',
        summary: 'Aprende a distinguir cuál mecanismo aplica en cada caso:',
        bullets: [
          'Acción de tutela (Art. 86): protege derechos fundamentales (vida, salud, debido proceso, igualdad, educación) cuando están vulnerados o amenazados; se resuelve en máximo 10 días hábiles.',
          'Derecho de petición (Art. 23): permite solicitar información o respuestas respetuosas a autoridades públicas o particulares con funciones públicas.',
          'Acción popular (Art. 88): protege derechos e intereses colectivos (ambiente sano, espacio público, moralidad administrativa).',
          'Acción de cumplimiento (Art. 87): obliga a una autoridad a cumplir una ley o acto administrativo que ya existe pero está ignorando.',
          'Referendo vs. Plebiscito vs. Consulta popular: referendo aprueba/deroga una norma jurídica; plebiscito respalda/rechaza una decisión del Ejecutivo; consulta popular pregunta sobre un asunto general de trascendencia.',
        ],
      },
      {
        title: '3. Multiperspectivismo y pensamiento sistémico',
        summary: 'La mitad del módulo no pregunta artículos de memoria sino cómo piensas los conflictos:',
        bullets: [
          'Multiperspectivismo: identifica el interés de cada actor (comunidad, empresa, Estado, academia) sin demonizar a ninguno ni imponer juicios morales.',
          'Pensamiento sistémico: toda política pública afecta al menos dos dimensiones a la vez (económica, social, ambiental, cultural, política).',
          'Análisis de discursos: distingue entre una opinión/prejuicio ("siempre han sido así") y un argumento sustentado en hechos verificables.',
        ],
        tip: 'Recuerda: Colombia es un Estado Social de Derecho (Art. 1). Ningún derecho fundamental es absoluto; cuando chocan dos derechos (p. ej. libertad de prensa vs. intimidad), se ponderan caso a caso.',
      },
    ],
    commonTraps: [
      {
        trap: 'Elegir la tutela para resolver conflictos colectivos de medio ambiente.',
        howToAvoid: 'Si afecta a toda una comunidad (río contaminado, parque), piensa primero en Acción Popular.',
      },
      {
        trap: 'Pensar que el Presidente puede cambiar una ley por decreto ordinario o destituir jueces.',
        howToAvoid: 'La separación de poderes es estricta: las leyes las hace el Congreso y la disciplina judicial no depende del Ejecutivo.',
      },
      {
        trap: 'Elegir la opción que "suena más bonita o moralista" pero ignora un efecto secundario obvio.',
        howToAvoid: 'En pensamiento sistémico, busca la opción que describe la tensión real entre dos dimensiones.',
      },
    ],
  },
  {
    moduleId: 'comunicacion-escrita',
    overview:
      'Es la única prueba abierta del Saber Pro. Debes redactar un texto argumentativo original en respuesta a una situación problema. Dos evaluadores califican tres criterios con la rúbrica oficial: Planteamiento, Organización y Forma de expresión.',
    examFormat: '1 texto argumentativo abierto · 40 minutos en simulacro recomendado.',
    timeBudgetTip: 'Divide tus 40 minutos así: 5 min para planear (tesis + 2 argumentos + contraargumento), 28 min para escribir, 7 min para revisar ortografía y puntuación.',
    sections: [
      {
        title: '1. Estructura ganadora de 4–5 párrafos (350 a 500 palabras)',
        summary: 'No necesitas escribir páginas enteras; necesitas claridad, postura firme y progresión lógica:',
        bullets: [
          'Párrafo 1 — Introducción y Tesis (60–80 palabras): contextualiza el problema en 2 frases y cierra el párrafo con una oración clara que indique tu postura.',
          'Párrafo 2 — Argumento principal (90–110 palabras): afirma tu razón más fuerte, explícala y apóyala con un ejemplo concreto o consecuencia verificable.',
          'Párrafo 3 — Segundo argumento o evidencia (90–110 palabras): aporta una dimensión distinta (ética, económica, social o técnica) para no repetir el párrafo anterior.',
          'Párrafo 4 — Contraargumento y matiz (70–90 palabras): reconoce el punto más sólido de quienes piensan distinto ("Sin embargo, algunos señalan que...") y explica por qué tu postura sigue siendo preferible o qué condición la hace viable.',
          'Párrafo 5 — Conclusión (60–80 palabras): sintetiza la idea central con otras palabras y deja una reflexión de cierre.',
        ],
      },
      {
        title: '2. Los 5 errores que más bajan puntaje en Saber Pro',
        summary: 'Evita estos hábitos que los calificadores penalizan con fuerza:',
        bullets: [
          'No tomar postura ("depende, ambos lados tienen razón"): siempre defiende una tesis clara, aunque sea matizada.',
          'Escribir un solo párrafo gigante: bloquea la calificación de Organización.',
          'Párrafos de 2 líneas o formato de lista con viñetas: debe ser prosa continua académica.',
          'Coloquialismos y primera persona excesiva ("yo opino pues que es súper malo"): prefiere "resulta problemático", "es necesario considerar", "se evidencia que".',
          'Falta de puntuación: separa ideas completas con punto seguido; evita unir 5 oraciones únicamente con comas.',
        ],
        tip: 'Usa el Taller de Comunicación Escrita de esta plataforma: tiene cronómetro, contador de conectores en tiempo real y la rúbrica oficial para autoevaluarte.',
      },
    ],
    commonTraps: [
      {
        trap: 'Resumir el enunciado durante medio texto antes de opinar.',
        howToAvoid: 'Parafrasea el contexto en máximo 2 oraciones y ve directo a tu tesis.',
      },
      {
        trap: 'Inventar cifras falsas ("el 87.4% de los colombianos...").',
        howToAvoid: 'Los evaluadores notan estadísticas inventadas; usa ejemplos reales conocidos o razonamientos lógicos sólidos.',
      },
    ],
  },
];
