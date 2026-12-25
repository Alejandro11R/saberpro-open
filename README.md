<p align="center">
  <img src="./public/og-cover.png" alt="SaberPro Open — Preparación gratuita Saber Pro para todas las carreras" width="100%" />
</p>

# SaberPro Open

> Plataforma web **gratuita, abierta (MIT), instalable (PWA) y sin registro** para preparar las pruebas **ICFES Saber Pro** de **todas las carreras universitarias en Colombia**.

[![Live Demo](https://img.shields.io/badge/Sitio_en_vivo-GitHub_Pages-1D4ED8?style=for-the-badge)](https://alejandro11r.github.io/saberpro-open/)
[![License: MIT](https://img.shields.io/badge/Licencia-MIT-047857?style=for-the-badge)](LICENSE)

## Demo en vivo

**[https://alejandro11r.github.io/saberpro-open/](https://alejandro11r.github.io/saberpro-open/)**

## ¿Qué incluye?

- **Selector dinámico de carrera / combinatoria (8 perfiles):**
  - *Todas las carreras (Solo Genéricas)*
  - *Ingeniería de Sistemas y Software*
  - *Otras Ingenierías* (Industrial, Civil, Electrónica, Mecánica, Ambiental…)
  - *Administración, Economía y Contaduría*
  - *Derecho y Ciencias Políticas*
  - *Ciencias de la Salud* (Medicina, Enfermería, Psicología, Odontología…)
  - *Educación y Licenciaturas*
  - *Combinatoria personalizada* (elige de 0 a 3 módulos específicos).
- **14 módulos completos** con guía de estudio y **232 preguntas 100% originales** (tablas, gráficas SVG, diagramas UML, arquitectura, red CPM, pistas y explicación de distractores):
  - **5 Competencias Genéricas:** Lectura Crítica, Razonamiento Cuantitativo, Competencias Ciudadanas, Comunicación Escrita e Inglés (`-A1` → `B2`).
  - **9 Módulos Específicos:** Diseño de Software, Formulación de Proyectos de Ingeniería, Formulación/Evaluación/Gestión de Proyectos, Pensamiento Científico, Gestión de Organizaciones, Gestión Financiera y Análisis Económico, Comunicación Jurídica y Gestión del Conflicto, Atención en Salud y PyP, y Enseñar, Formar y Evaluar.
- **Mi Progreso y Reportes multi-formato (`#/progreso`):**
  - Resumen visual con evolución de simulacros (SVG), actividad de los últimos 7 días, racha diaria, meta diaria y **cuenta regresiva al examen**.
  - Exportación **100% local** en **PDF / Imprimir**, **Tarjeta PNG para compartir**, **Excel (.csv con UTF-8)**, **Markdown (.md)** y **Respaldo (.json)**.
- **Ruta Especial de Inglés (`-A1` → `B2`):** las 7 partes exactas del Saber Pro (banco compartido `A–H` en Parte 1, avisos en Parte 2, diálogos en Parte 3 y *cloze* resaltado en Partes 4 y 7), 6 lecciones de gramática y **60 flashcards** en 5 mazos.
- **Simulacro Real:** Express (`45 min`), Solo Genéricas (`4h 20m`) y Genéricas + Específicas (`+1h 15m` por cada módulo seleccionado, de 1 a 3), con puntaje estimado `0–300` y desglose por afirmación.
- **Taller de Comunicación Escrita:** 8 casos originales, cronómetro de `40 min`, analizador local de palabras/párrafos/conectores, rúbrica interactiva ICFES y exportación a `.md`.
- **Lectura cómoda y offline:** control de tamaño de letra (**`A` / `A+` / `A++`**), **Modo Enfoque** en prácticas y simulacros, modo claro/oscuro y **PWA instalable con soporte offline** (`manifest.webmanifest` + Service Worker).
- **Calendario 2027, Checklist y Calculadora (`#/calendario`):** hitos oficiales de las convocatorias **2027-1 (23 de mayo)** y **2027-2 (10 de octubre)** con botón de 1 clic para fijar tu cuenta regresiva, checklist interactivo del examen y **calculadora de Puntaje Global (`0–300`)**.
- **Reto entre compañeros por enlace (`#/reto`) y Express 5 min:** comparte exactamente las mismas preguntas y tu tiempo en un link (sin servidor) para competir cara a cara por WhatsApp.
- **Mezcla aleatoria inteligente:** activa `Mezclar` en práctica para cambiar el orden de preguntas y opciones (`A–D`) sin memorizar letras.
- **Creador Visual de Preguntas (`#/contribuir`):** redacta preguntas originales sin saber programar, previsualízalas en vivo y envíalas por GitHub Issue.
- **Cola de Errores (repetición espaciada):** toda pregunta fallada vuelve hasta acertarla 2 veces seguidas.

## Contribuir (¿falta tu carrera?)

¡Toda ayuda es bienvenida! Lee [CONTRIBUTING.md](CONTRIBUTING.md) para agregar preguntas originales o módulos nuevos mediante Pull Request.

## Correr en local y probar

```bash
npm install
npm run dev
```

Validación completa:

```bash
npm run typecheck
npm test
npm run build
```

## Licencia y aviso legal

- Código y contenido propio bajo **[Licencia MIT](LICENSE)**.
- Todo el contenido (preguntas, textos, diagramas, flashcards y guías) es **100% original**, elaborado con fines educativos gratuitos y sin ánimo de lucro.
- Este proyecto **no está afiliado al ICFES** ni reproduce, transforma o redistribuye cuadernillos oficiales ni logotipos registrados. Para descargar los materiales oficiales gratuitos, visita [www.icfes.gov.co](https://www.icfes.gov.co/).
