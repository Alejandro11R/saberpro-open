import { StudyGuide } from '../../types/saberpro';

export const ESPECIFICAS_GUIDES: StudyGuide[] = [
  {
    moduleId: 'diseno-software',
    overview:
      'Es el módulo específico central para Ingeniería de Sistemas. Evalúa cómo conviertes necesidades ambiguas de negocio en soluciones de software bien especificadas, comparas alternativas arquitectónicas con criterio técnico/ético/económico y lees notación estándar (UML, ER, APIs).',
    examFormat: 'Aprox. 40 preguntas basadas en estudios de caso · +1h 15m adicionales al examen genérico.',
    timeBudgetTip: 'En casi todos los casos sobra información o falta un detalle: subraya primero las restricciones duras (presupuesto, tiempo, latencia, concurrencia, privacidad).',
    sections: [
      {
        title: '1. Requerimientos funcionales vs. no funcionales',
        summary: 'Diferencia clave en la afirmación de formulación del problema:',
        table: {
          headers: ['Tipo', 'Qué describe', 'Ejemplo medible'],
          rows: [
            ['Funcional (RF)', 'Qué debe HACER el sistema (acciones, reglas de negocio).', 'El usuario puede generar un recibo en PDF con código QR.'],
            ['No funcional (RNF)', 'CÓMO debe comportarse (atributos de calidad).', 'El 95% de consultas debe responder en < 300 ms con 1.000 usuarios concurrentes.'],
            ['Restricción', 'Límite impuesto al proyecto o entorno.', 'Debe desplegarse en servidores Linux locales y cumplir Ley 1581 de datos.'],
          ],
        },
        bullets: [],
      },
      {
        title: '2. Diagramas UML esenciales en Saber Pro',
        summary: 'Aprende a leer flechas y símbolos de un vistazo:',
        bullets: [
          'Herencia (extensión): línea sólida con triángulo hueco vacío apuntando hacia la superclase (PedidoEspecializado —▷ Pedido).',
          'Implementación de interfaz: línea punteada con triángulo hueco vacío apuntando a la interfaz (PagoTarjeta - - -▷ MetodoPago).',
          'Composición (rombo relleno ◆): relación todo–parte fuerte; si se destruye el todo (Factura), sus partes (DetalleFactura) dejan de existir.',
          'Agregación (rombo vacío ◇): relación todo–parte débil; las partes (Estudiante) pueden existir sin el todo (Curso).',
          'Casos de uso «include» vs. «extend»: «include» es obligatorio siempre (Autenticar); «extend» es opcional bajo una condición (Aplicar cupón).',
        ],
      },
      {
        title: '3. Arquitectura, patrones de diseño y principios SOLID',
        summary: 'Criterios frecuentes al seleccionar la mejor alternativa técnica:',
        bullets: [
          'Patrones creacionales: Factory (delegar creación de objetos), Singleton (una única instancia controlada), Builder (construir objetos complejos paso a paso).',
          'Patrones estructurales: Adapter (hacer compatibles dos interfaces distintas), Facade (simplificar un subsistema complejo), Decorator (añadir comportamiento dinámicamente).',
          'Patrones de comportamiento: Strategy (intercambiar algoritmos en tiempo de ejecución), Observer (notificar cambios a múltiples suscriptores), State (cambiar comportamiento según estado).',
          'Principios SOLID: Responsabilidad Única (SRP), Abierto/Cerrado (OCP), Sustitución de Liskov (LSP), Segregación de Interfaces (ISP), Inversión de Dependencias (DIP).',
          'Seguridad y datos: contraseñas SIEMPRE con hash lento y sal (bcrypt/Argon2), consultas parametrizadas contra SQL Injection, mínimo privilegio y HTTPS/TLS.',
          'Monolito modular vs. Microservicios: un equipo pequeño con dominio estable suele sufrir sobrecosto operativo con microservicios prematuros.',
        ],
        tip: 'En preguntas de "elija la mejor alternativa", el ICFES premia la solución PROPORCIONAL al contexto: ni sobreingeniería cara ni atajos inseguros.',
      },
    ],
    commonTraps: [
      {
        trap: 'Elegir microservicios, Kafka y Kubernetes para un sistema sencillo de 50 usuarios.',
        howToAvoid: 'Verifica siempre tamaño del equipo, presupuesto y volumen real de tráfico antes de elegir una arquitectura compleja.',
      },
      {
        trap: 'Confundir composición (◆) con agregación (◇) o invertir la flecha de herencia.',
        howToAvoid: 'Recuerda: el rombo SIEMPRE va pegado al "todo", y el triángulo de herencia apunta al "padre".',
      },
      {
        trap: 'Validar datos o permisos solo en el frontend (navegador).',
        howToAvoid: 'Toda regla de seguridad, autorización y validación crítica debe ejecutarse en el backend/servidor.',
      },
    ],
  },
  {
    moduleId: 'formulacion-proyectos',
    overview:
      'Módulo transversal a las ingenierías. Mide si actúas con responsabilidad ética y social (Ley 842 de 2003 en Colombia), reconoces variables del entorno (normativas, ambientales, económicas) y aplicas marcos metodológicos rigurosos.',
    examFormat: 'Aprox. 40 preguntas de selección múltiple (A–D) · +1h 15m adicionales.',
    timeBudgetTip: 'Pregúntate siempre: "¿qué opción prioriza la seguridad pública, la legalidad y la sostenibilidad antes que la ganancia rápida o la presión de un jefe?".',
    sections: [
      {
        title: '1. Ética profesional en ingeniería (Ley 842 de 2003)',
        summary: 'Principios no negociables evaluados en estudios de caso:',
        bullets: [
          'Primacía del interés público: la vida, salud y seguridad de las personas prevalecen sobre intereses comerciales o plazos de entrega.',
          'Competencia idónea: un ingeniero no debe firmar ni asumir diseños para los cuales no tiene formación o experiencia verificable.',
          'Conflicto de intereses: declarar oportunamente vínculos familiares o económicos con proveedores o licitantes y abstenerse de decidir.',
          'Confidencialidad y propiedad intelectual: respetar licencias de software, patentes, autoría técnica y datos personales (Ley 1581 de 2012).',
        ],
      },
      {
        title: '2. Análisis del entorno (PESTEL) y stakeholders',
        summary: 'Antes de escribir una línea de código o construir obra, revisa el contexto completo:',
        bullets: [
          'Político / Legal: regulación sectorial, permisos municipales, habeas data, normas de accesibilidad.',
          'Económico / Financiero: inflación, tasa de cambio, capacidad de pago del usuario, costos de operación y mantenimiento (OPEX).',
          'Social / Cultural: brecha digital, alfabetización tecnológica, aceptación comunitaria, impactos en el empleo local.',
          'Ambiental: consumo energético, disposición de residuos electrónicos (RAEE), huella hídrica y de carbono.',
        ],
      },
      {
        title: '3. Marco lógico: del problema a los indicadores',
        summary: 'La cadena de formulación debe ser estrictamente coherente:',
        bullets: [
          'Árbol de problemas: causas en la raíz → problema central en el tronco → efectos en las ramas.',
          'Árbol de objetivos: transforma causas en medios y el problema en un objetivo general medible.',
          'No confundas problema con ausencia de una solución ("falta comprar una app" está mal formulado; "altos tiempos de espera y pérdida de citas" está bien formulado).',
          'Indicadores SMART: Específicos, Medibles, Alcanzables, Relevantes y con Temporalidad definida.',
        ],
      },
    ],
    commonTraps: [
      {
        trap: 'Aceptar un atajo inseguro "mientras tanto" porque el gerente presionó.',
        howToAvoid: 'La respuesta ética correcta documenta técnicamente el riesgo, propone mitigación y escala formalmente sin ocultar fallas.',
      },
      {
        trap: 'Formular el objetivo general como "Desarrollar un software" sin vincularlo al problema que resuelve.',
        howToAvoid: 'Un proyecto busca generar un cambio verificable en un problema real, no solo entregar un artefacto aislado.',
      },
    ],
  },
  {
    moduleId: 'gestion-proyectos',
    overview:
      'Evalúa el ciclo de vida completo de un proyecto con énfasis actualizado (referente 2026): Formulación, Evaluación financiera/económica (flujo de caja, VAN/VPN, TIR, B/C, financiación) y Ejecución/Gestión (cronograma CPM, riesgos, valor ganado y alcance).',
    examFormat: 'Aprox. 40 preguntas con tablas financieras y diagramas de red · +1h 15m adicionales.',
    timeBudgetTip: 'En tablas de flujo de caja, verifica primero el signo de la inversión inicial (t = 0) y la tasa de oportunidad antes de calcular.',
    sections: [
      {
        title: '1. Criterios de evaluación financiera',
        summary: 'Reglas de decisión que debes dominar sin dudar:',
        table: {
          headers: ['Indicador', 'Criterio de aceptación', 'Qué mide realmente'],
          rows: [
            ['VAN / VPN', 'VAN > 0 (aceptable); = 0 (indiferente); < 0 (rechazar)', 'Riqueza neta adicional en pesos de hoy tras cubrir la tasa de oportunidad.'],
            ['TIR', 'TIR > Tasa de oportunidad (TMAR)', 'Rentabilidad porcentual intrínseca del proyecto.'],
            ['Relación B/C', 'B/C > 1', 'Cuántos pesos de beneficio presente se obtienen por cada peso invertido/costeado.'],
            ['Payback (PRI)', 'Menor al horizonte definido por el inversionista', 'Tiempo necesario para recuperar la inversión inicial (ignora flujos posteriores).'],
          ],
        },
        bullets: [],
        formulaBox: [
          {
            label: 'Flujo de caja neto',
            expression: 'FCN_t = Ingresos_t - Costos_t - Inversiones_t',
          },
          {
            label: 'Valor Actual Neto (VAN)',
            expression: 'VAN = -I₀ + Σ [ FCN_t / (1 + r)^t ]',
            note: 'Si la tasa de oportunidad (r) sube, el VAN baja.',
          },
          {
            label: 'Valor Ganado (EVM) — Control de ejecución',
            expression: 'SPI = EV / PV   |   CPI = EV / AC',
            note: 'SPI < 1: atrasado en cronograma. CPI < 1: sobrecosto (gastando más de lo planeado).',
          },
        ],
      },
      {
        title: '2. Ruta crítica (CPM) y holguras',
        summary: 'En un diagrama de red de actividades:',
        bullets: [
          'La ruta crítica es la secuencia de actividades MÁS LARGA desde el inicio hasta el fin.',
          'Determina la duración mínima total del proyecto.',
          'Toda actividad en la ruta crítica tiene holgura = 0: si se atrasa 1 día, todo el proyecto se atrasa 1 día.',
          'Si necesitas acelerar el proyecto (crashing), solo sirve reducir actividades que están EN la ruta crítica (y revisar si aparece una nueva ruta crítica).',
        ],
      },
      {
        title: '3. Gestión de riesgos y fuentes de financiación',
        summary: 'Respuestas clásicas de gestión en la fase de ejecución:',
        bullets: [
          'Riesgos negativos: Evitar (cambiar plan), Mitigar (reducir probabilidad/impacto), Transferir (seguros/contratos), Aceptar (reserva de contingencia).',
          'Financiación largo plazo vs. corto plazo: proyectos de infraestructura con flujos positivos después de 8–10 años requieren fuentes de largo plazo (bonos, entidades multilaterales o banca de desarrollo), no créditos comerciales de corto plazo.',
          'Gestión del cambio: todo cambio de alcance debe evaluarse por su impacto en la triple restricción (alcance, tiempo, costo) y aprobarse formalmente antes de ejecutarse.',
        ],
      },
    ],
    commonTraps: [
      {
        trap: 'Elegir la ruta más corta en un diagrama CPM creyendo que es la ruta crítica.',
        howToAvoid: 'La ruta crítica SIEMPRE es la de mayor duración acumulada.',
      },
      {
        trap: 'Concluir que un proyecto es rentable solo porque la suma total de flujos sin descontar es positiva.',
        howToAvoid: 'Siempre compara los flujos descontados contra la tasa de oportunidad (VAN/VPN y TIR).',
      },
    ],
  },
  {
    moduleId: 'pensamiento-cientifico',
    overview:
      'Evalúa la capacidad para pensar como científico e investigador: leer datos experimentales con rigor, plantear hipótesis falsables, usar modelos para predecir fenómenos, diseñar experimentos controlados y derivar conclusiones sin caer en sesgos ni confundir correlación con causalidad.',
    examFormat: 'Aprox. 40 preguntas interdisciplinares (física, biología, química, ciencias de la Tierra, matemáticas y estadística) · Ref. 2026.',
    timeBudgetTip: 'Revisa SIEMPRE las unidades de los ejes y qué variable cambió vs. cuál permaneció constante.',
    sections: [
      {
        title: '1. Diseño experimental: las 3 variables',
        summary: 'Clave para responder las preguntas de "establecer estrategias":',
        bullets: [
          'Variable independiente: la que el investigador manipula deliberadamente (ej. dosis, temperatura, algoritmo).',
          'Variable dependiente: la que se mide como resultado (ej. tasa de crecimiento, tiempo de respuesta).',
          'Variables controladas: las que deben mantenerse CONSTANTES para que la comparación sea justa.',
          'Grupo de control: recibe exactamente las mismas condiciones excepto el tratamiento evaluado; sirve como línea base.',
        ],
      },
      {
        title: '2. Correlación vs. causalidad y error experimental',
        summary: 'Dos principios críticos para evaluar conclusiones:',
        bullets: [
          'Que dos variables suban juntas (correlación positiva) NO demuestra que una cause la otra; puede existir una tercera variable confusora.',
          'Error aleatorio: dispersión impredecible entre réplicas; se reduce aumentando el tamaño de muestra y repitiendo mediciones.',
          'Error sistemático (sesgo): desviación constante en la misma dirección (ej. báscula mal calibrada); NO se corrige con más réplicas, sino calibrando el instrumento o mejorando el método.',
          'Hipótesis falsable: debe poder ponerse a prueba y potencialmente ser refutada por una observación o experimento.',
        ],
      },
      {
        title: '3. Lectura rápida de modelos y gráficas',
        summary: 'Cómo identificar tendencias sin perder tiempo:',
        bullets: [
          'Pendiente constante → relación lineal (y = mx + b).',
          'Crecimiento acelerado en proporción al tamaño actual → exponencial.',
          'Curva que crece y luego se aplana hacia un tope → saturación / modelo logístico.',
          'Relación inversa (si X sube, Y baja) → pendiente negativa o y = k/x.',
        ],
        tip: 'Si una conclusión habla de un rango mucho mayor al medido en el experimento, revisa si se trata de una extrapolación no justificada.',
      },
    ],
    commonTraps: [
      {
        trap: 'Cambiar dos variables al mismo tiempo en un experimento y atribuir el resultado a una sola.',
        howToAvoid: 'Solo una variable independiente debe variar entre el grupo experimental y el control.',
      },
      {
        trap: 'Aceptar una conclusión que va más allá de los datos observados en la tabla.',
        howToAvoid: 'Compara cada palabra de la conclusión con los valores mínimos y máximos reales de la gráfica o tabla.',
      },
    ],
  },
];
