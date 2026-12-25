# SaberPro Open

> Plataforma web **gratuita, abierta (MIT) y sin registro** para preparar las pruebas **ICFES Saber Pro** de **todas las carreras universitarias en Colombia**.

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
- **Ruta Especial de Inglés (`-A1` → `B2`):** las 7 partes exactas del Saber Pro (incluyendo banco compartido `A–H` en Parte 1, avisos en Parte 2, diálogos en Parte 3 y *cloze* resaltado en Partes 4 y 7), 6 lecciones de gramática y **60 flashcards** en 5 mazos.
- **Simulacro Real:** Express (`45 min`), Solo Genéricas (`4h 20m`) y Genéricas + Específicas (`+1h 15m` por cada módulo seleccionado, de 1 a 3), con puntaje estimado `0–300` y desglose por afirmación.
- **Taller de Comunicación Escrita:** 8 casos originales, cronómetro de `40 min`, analizador local de palabras/párrafos/conectores, rúbrica interactiva ICFES y exportación a `.md`.
- **Cola de Errores (repetición espaciada simple):** toda pregunta fallada vuelve hasta acertarla 2 veces seguidas.
- **Privacidad total:** todo vive en `localStorage` con respaldo **Exportar / Importar `.json`** y tema claro/oscuro.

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
