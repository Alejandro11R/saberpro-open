import { StudyGuide } from '../../types/saberpro';

export const AREAS_GUIDES: StudyGuide[] = [
  {
    moduleId: 'gestion-organizaciones',
    overview:
      'Evalúa cómo diagnosticas una empresa u organización real, interpretas su entorno competitivo, alineas estructura y talento humano y mejoras procesos usando indicadores de gestión (KPIs) y calidad.',
    examFormat: 'Aprox. 40 preguntas basadas en casos empresariales e indicadores · +1h 15m adicionales.',
    timeBudgetTip: 'Identifica primero qué falla realmente en el caso: ¿estrategia/mercado (externo), estructura/personas (interno) o cuello de botella operativo (proceso)?',
    sections: [
      {
        title: '1. Diagnóstico estratégico (DOFA y entorno)',
        summary: 'No confundas variables internas controlables con factores externos del mercado:',
        table: {
          headers: ['Factor', 'Ámbito', 'Ejemplo típico'],
          rows: [
            ['Fortaleza (F)', 'Interno positivo', 'Marca reconocida, equipo técnico calificado, baja deuda.'],
            ['Debilidad (D)', 'Interno negativo', 'Alta rotación, falta de procesos documentados, retrasos.'],
            ['Oportunidad (O)', 'Externo positivo', 'Crecimiento del comercio digital, nuevo tratado comercial.'],
            ['Amenaza (A)', 'Externo negativo', 'Entrada de competidor con menores precios, nueva regulación.'],
          ],
        },
        bullets: [],
      },
      {
        title: '2. Estructura, liderazgo y talento humano',
        summary: 'Claves para resolver dilemas de coordinación y clima laboral:',
        bullets: [
          'Estructura funcional vs. matricial: la funcional agrupa por especialidad (eficiente pero genera silos); la matricial cruza áreas por proyecto (flexible pero exige claridad de autoridad).',
          'Motivación y retención: salario justo evita insatisfacción, pero el reconocimiento, autonomía, plan de carrera y retroalimentación sostienen el compromiso.',
          'Gestión del cambio: imponer cambios operativos sin comunicar el propósito ni capacitar genera resistencia y errores.',
        ],
      },
      {
        title: '3. Procesos, calidad e indicadores (KPIs)',
        summary: 'Decisiones orientadas a mejora continua:',
        bullets: [
          'Ciclo PHVA: Planear → Hacer → Verificar → Actuar (mejora continua iterativa).',
          'Cuello de botella: la capacidad total de una línea o servicio la limita SIEMPRE la etapa más lenta.',
          'KPI eficaz: mide un resultado clave (no solo "horas conectado"), tiene línea base, meta y responsable.',
        ],
        tip: 'En preguntas de "qué acción priorizar", busca la que ataca la causa raíz del problema operativo con datos, no solo síntomas temporales.',
      },
    ],
    commonTraps: [
      {
        trap: 'Clasificar "baja demanda económica del país" como debilidad interna.',
        howToAvoid: 'Si la empresa no lo controla directamente, es Amenaza u Oportunidad (externo).',
      },
      {
        trap: 'Resolver alta rotación solo con multas o vigilancia más estricta.',
        howToAvoid: 'Revisa primero liderazgo, carga laboral, compensación competitiva y oportunidades de crecimiento.',
      },
    ],
  },
  {
    moduleId: 'gestion-financiera',
    overview:
      'Evalúa comprensión de mercados (oferta, demanda, elasticidad), variables macroeconómicas (inflación, tasas de interés, tasa de cambio) y análisis financiero empresarial (liquidez, endeudamiento, punto de equilibrio y rentabilidad).',
    examFormat: 'Aprox. 40 preguntas con tablas contables y gráficas económicas · +1h 15m adicionales.',
    timeBudgetTip: 'Revisa siempre si un cambio afecta la *cantidad demandada* (movimiento sobre la curva por precio) o la *demanda* (desplazamiento por ingreso, gustos o sustitutos).',
    sections: [
      {
        title: '1. Razones financieras clave',
        summary: 'Fórmulas indispensables para diagnosticar estados financieros:',
        formulaBox: [
          {
            label: 'Liquidez corriente',
            expression: 'Activo Corriente / Pasivo Corriente',
            note: 'Mayor a 1 indica capacidad para cubrir deudas de corto plazo.',
          },
          {
            label: 'Nivel de endeudamiento',
            expression: 'Pasivo Total / Activo Total',
            note: 'Mide qué porcentaje de los activos está financiado con deuda.',
          },
          {
            label: 'Margen neto',
            expression: 'Utilidad Neta / Ventas Totales',
          },
          {
            label: 'Punto de equilibrio (unidades)',
            expression: 'Costos Fijos / (Precio unit. − Costo variable unit.)',
          },
        ],
        bullets: [],
      },
      {
        title: '2. Oferta, demanda y elasticidad',
        summary: 'Cómo interpretar movimientos en gráficas de mercado:',
        bullets: [
          'Si sube el precio de un bien sustituto (ej. té vs. café), la demanda del otro bien aumenta (se desplaza a la derecha).',
          'Si sube el costo de un insumo clave (ej. fertilizantes), la oferta disminuye (se desplaza a la izquierda) → sube el precio de equilibrio y baja la cantidad.',
          'Demanda inelástica (medicamentos esenciales, agua): aunque suba el precio, la cantidad comprada baja muy poco.',
        ],
      },
      {
        title: '3. Decisiones macroeconómicas y de financiación',
        summary: 'Efectos típicos sobre empresas y hogares:',
        bullets: [
          'Devaluación del peso (dólar más caro): beneficia a exportadores e encarece insumos importados y deuda en dólares.',
          'Aumento de tasas del banco central: encarece créditos, tiende a frenar consumo/inversión y ayuda a contener la inflación.',
          'Diversificación: combinar activos con baja correlación reduce el riesgo no sistemático del portafolio.',
        ],
      },
    ],
    commonTraps: [
      {
        trap: 'Confundir utilidad contable con disponibilidad de efectivo (liquidez).',
        howToAvoid: 'Una empresa puede mostrar utilidades y aun así no tener caja si vende todo a crédito.',
      },
      {
        trap: 'Creer que un precio mínimo por encima del equilibrio elimina el desempleo o los excedentes.',
        howToAvoid: 'Un piso de precio por encima del equilibrio genera exceso de oferta (excedente).',
      },
    ],
  },
  {
    moduleId: 'comunicacion-juridica',
    overview:
      'Evalúa la lectura rigurosa de textos normativos y jurisprudenciales, la construcción de argumentos jurídicos sólidos, el respeto al debido proceso y la selección adecuada de mecanismos alternativos de solución de conflictos (MASC).',
    examFormat: 'Aprox. 40 preguntas basadas en casos normativos y disputas · +1h 15m adicionales.',
    timeBudgetTip: 'Lee el supuesto de hecho completo y verifica la condición exacta de la norma ("salvo que", "cuando", "podrá", "deberá") antes de concluir.',
    sections: [
      {
        title: '1. Mecanismos Alternativos de Solución de Conflictos (MASC)',
        summary: 'Diferencia clave en Derecho colombiano:',
        table: {
          headers: ['Mecanismo', 'Tercero interviniente', 'Resultado y fuerza'],
          rows: [
            ['Conciliación', 'Conciliador propone fórmulas de arreglo', 'Acta de conciliación: hace tránsito a cosa juzgada y presta mérito ejecutivo.'],
            ['Mediación', 'Mediador facilita diálogo sin imponer decisión', 'Acuerdo voluntario construido directamente por las partes.'],
            ['Arbitraje', 'Árbitro(s) deciden el conflicto (función jurisdiccional)', 'Laudo arbitral vinculante equivalente a una sentencia judicial.'],
            ['Transacción', 'Sin tercero obligatorio (contrato directo)', 'Las partes hacen concesiones mutuas para terminar o evitar litigio.'],
          ],
        },
        bullets: [],
      },
      {
        title: '2. Interpretación y jerarquía normativa',
        summary: 'Principios esenciales para resolver antinomias y casos:',
        bullets: [
          'Jerarquía: la Constitución prevalece sobre leyes, y las leyes prevalecen sobre decretos reglamentarios u ordenanzas.',
          'Ratio decidendi vs. obiter dicta: la *ratio* es la razón jurídica indispensable que sustenta el fallo (obligatoria como precedente); el *obiter* son comentarios accesorios.',
          'Interpretación literal, sistemática y teleológica: cuando el sentido literal genera un absurdo o vulnera derechos, se analiza el fin protector de la norma.',
        ],
      },
      {
        title: '3. Debido proceso (Art. 29 Constitución)',
        summary: 'Garantías que nunca pueden omitirse en procesos judiciales o administrativos:',
        bullets: [
          'Legalidad y tipicidad: nadie puede ser juzgado sino conforme a leyes preexistentes al acto imputado.',
          'Derecho de defensa y contradicción: oportunidad real de ser oído, presentar pruebas y controvertir las del contrario.',
          'Presunción de inocencia y *non bis in idem*: nadie puede ser sancionado dos veces por el mismo hecho.',
        ],
        tip: 'No respondas según tu simpatía por una parte; elige la opción que respeta estrictamente el supuesto normativo y las garantías procesales.',
      },
    ],
    commonTraps: [
      {
        trap: 'Confundir arbitraje (decisión impuesta por un tercero) con conciliación (acuerdo voluntario).',
        howToAvoid: 'Si un tercero resuelve obligatoriamente mediante laudo, es arbitraje.',
      },
      {
        trap: 'Validar una prueba obtenida violando derechos fundamentales porque "demuestra la verdad".',
        howToAvoid: 'La prueba obtenida con violación del debido proceso es nula de pleno derecho.',
      },
    ],
  },
  {
    moduleId: 'atencion-salud',
    overview:
      'Evalúa la capacidad de aplicar promoción de la salud y prevención de la enfermedad, interpretar determinantes sociales e indicadores epidemiológicos básicos y tomar decisiones ajustadas a la bioética y seguridad del paciente.',
    examFormat: 'Aprox. 40 preguntas de casos clínicos, comunitarios y epidemiológicos · +1h 15m adicionales.',
    timeBudgetTip: 'En prevención, ubícate siempre en la línea temporal de la enfermedad: ¿aún no existe (primaria), ya inició sin síntomas (secundaria) o ya causó secuelas (terciaria)?',
    sections: [
      {
        title: '1. Niveles de prevención en salud pública',
        summary: 'Tabla indispensable para clasificar intervenciones:',
        table: {
          headers: ['Nivel', 'Momento', 'Ejemplos claros'],
          rows: [
            ['Primaria', 'Antes de la enfermedad (población sana)', 'Vacunación, agua potable, educación en actividad física, condón.'],
            ['Secundaria', 'Detección temprana y tratamiento oportuno', 'Tamizaje (mamografía, citología, glucosa), diagnóstico precoz.'],
            ['Terciaria', 'Enfermedad instalada / secuelas', 'Rehabilitación física, control de complicaciones en diabetes.'],
          ],
        },
        bullets: [],
      },
      {
        title: '2. Indicadores epidemiológicos básicos',
        summary: 'Distingue qué mide cada indicador en una población:',
        bullets: [
          'Incidencia: casos NUEVOS que aparecen en un periodo determinado (mide riesgo de enfermar).',
          'Prevalencia: casos TOTALES (nuevos + antiguos) existentes en un momento dado (mide carga de enfermedad).',
          'Sensibilidad: capacidad de una prueba para detectar correctamente a los ENFERMOS (bajos falsos negativos).',
          'Especificidad: capacidad de identificar correctamente a los SANOS (bajos falsos positivos).',
          'Determinantes sociales: condiciones de vida, ingresos, vivienda, educación, entorno laboral y acceso a servicios explican gran parte de las inequidades en salud.',
        ],
      },
      {
        title: '3. Principios de bioética clínica',
        summary: 'Marco para resolver dilemas con pacientes y familias:',
        bullets: [
          'Autonomía: derecho del paciente competente a decidir libremente tras recibir información comprensible (consentimiento informado).',
          'Beneficencia: actuar buscando el mayor bien posible para el paciente.',
          'No maleficencia: evitar causar daño innecesario (*primum non nocere*).',
          'Justicia: distribución equitativa de recursos escasos sin discriminación.',
        ],
      },
    ],
    commonTraps: [
      {
        trap: 'Clasificar una campaña de detección temprana (tamizaje) como prevención primaria.',
        howToAvoid: 'El tamizaje busca detectar una enfermedad que ya comenzó → siempre es prevención secundaria.',
      },
      {
        trap: 'Realizar un procedimiento invasivo no urgente sin consentimiento informado por "saber más que el paciente".',
        howToAvoid: 'Salvo urgencia vital con incapacidad de decidir, el consentimiento informado es obligatorio.',
      },
    ],
  },
  {
    moduleId: 'ensenar-formar-evaluar',
    overview:
      'Módulo núcleo común de Licenciaturas y Educación. Evalúa planeación didáctica (enseñar), construcción de ambientes inclusivos y éticos (formar) y evaluación orientada a retroalimentar y mejorar aprendizajes (evaluar).',
    examFormat: 'Aprox. 40 preguntas de casos de aula y gestión escolar · +1h 15m adicionales.',
    timeBudgetTip: 'Pregúntate siempre: "¿esta acción pone al estudiante como protagonista activo del aprendizaje y respeta su diversidad?".',
    sections: [
      {
        title: '1. Enseñar: coherencia didáctica y DUA',
        summary: 'Una buena clase alinea objetivo, actividad y evaluación:',
        bullets: [
          'Activar saberes previos permite conectar el nuevo concepto con experiencias reales del estudiante (aprendizaje significativo).',
          'Diseño Universal de Aprendizaje (DUA): ofrecer múltiples formas de representar la información, expresar lo aprendido e involucrarse.',
          'Las TIC son valiosas cuando transforman la participación y el análisis, no solo cuando reemplazan el tablero por diapositivas pasivas.',
        ],
      },
      {
        title: '2. Formar: inclusión, diversidad y convivencia',
        summary: 'El aula como espacio democrático y seguro:',
        bullets: [
          'Inclusión real: adaptar apoyos y barreras del entorno para que todos participen; no es "bajar el nivel" ni segregar en una esquina.',
          'Mediación formativa de conflictos: dialogar sobre intereses, reparar el daño y pactar acuerdos, evitando castigos humillantes.',
          'Trabajo corresponsable con familias y comunidad para acompañar procesos socioemocionales.',
        ],
      },
      {
        title: '3. Evaluar: tipos y retroalimentación efectiva',
        summary: 'Evaluar sirve para aprender, no únicamente para poner una nota:',
        table: {
          headers: ['Tipo', 'Cuándo y para qué'],
          rows: [
            ['Diagnóstica', 'Al inicio: identifica saberes previos, vacíos e intereses para ajustar la planeación.'],
            ['Formativa', 'Durante el proceso: retroalimenta oportunamente sin limitarse a calificar.'],
            ['Sumativa', 'Al cierre: valora el nivel alcanzado frente a criterios explícitos y rúbricas.'],
          ],
        },
        bullets: [],
        tip: 'Una buena retroalimentación explica qué logró el estudiante, qué falta por mejorar y qué paso concreto puede dar ahora.',
      },
    ],
    commonTraps: [
      {
        trap: 'Usar la nota o un examen sorpresa como castigo disciplinario.',
        howToAvoid: 'La evaluación académica mide aprendizajes, nunca sirve para disciplinar conductas.',
      },
      {
        trap: 'Creer que "tratar a todos exactamente igual" garantiza equidad ante barreras distintas.',
        howToAvoid: 'La equidad educativa ofrece apoyos ajustados a cada necesidad para lograr oportunidades reales.',
      },
    ],
  },
];
