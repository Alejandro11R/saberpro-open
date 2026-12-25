# SaberPro Sistemas

Plataforma web **gratuita, pública y sin registro** para preparar las pruebas **ICFES Saber Pro** de **Ingeniería de Sistemas** en Colombia.

## ¿Qué incluye?

- **5 Competencias Genéricas:** Lectura Crítica, Razonamiento Cuantitativo, Competencias Ciudadanas, Comunicación Escrita (taller abierto con rúbrica) e Inglés (MCER `-A1` → `B2`).
- **4 Módulos Específicos (Ing. de Sistemas):** Diseño de Software, Formulación de Proyectos de Ingeniería, Formulación/Evaluación/Gestión de Proyectos (ref. 2026) y Pensamiento Científico (ref. 2026).
- **157 preguntas 100% originales** calibradas sobre las afirmaciones oficiales del ICFES, con tablas, gráficas SVG, diagramas UML, arquitectura, red CPM, pistas y explicación de distractores.
- **Ruta Especial de Inglés A1–B2:** las 7 partes exactas del Saber Pro (incluyendo banco compartido A–H en Parte 1, avisos en Parte 2, diálogos en Parte 3 y cloze interactivo en Partes 4 y 7), 6 lecciones de gramática y **60 flashcards** en 5 mazos.
- **Simulacro Real:** Express (45 min), Solo Genéricas (4h 20m) y Completo Ing. de Sistemas (+1h 15m por cada módulo específico seleccionado, de 1 a 3), con puntaje estimado `0–300` y desglose por afirmación.
- **Taller de Comunicación Escrita:** 8 casos originales, cronómetro de 40 min, analizador local de palabras/párrafos/conectores, rúbrica interactiva ICFES y exportación a `.md`.
- **Cola de Errores (repetición espaciada simple):** toda pregunta fallada se repite hasta acertarla 2 veces consecutivas.
- **Privacidad y respaldo:** todo se guarda localmente en `localStorage` con exportación/importación `.json`.

## Correr en local

```bash
npm install
npm run dev
```

## Pruebas y build

```bash
npm run typecheck
npm test
npm run build
```

## Publicar gratis en GitHub Pages

El proyecto ya incluye `base: './'` en `vite.config.ts`, `HashRouter` y el workflow `.github/workflows/deploy.yml`:

1. Crea un repositorio público en GitHub (por ejemplo `saberpro-sistemas`).
2. Sube este proyecto a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: SaberPro Sistemas v1"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/saberpro-sistemas.git
   git push -u origin main
   ```
3. En GitHub ve a **Settings → Pages → Source** y selecciona **GitHub Actions**.
4. Cada push a `main` correrá pruebas, compilará y publicará el sitio automáticamente en `https://TU_USUARIO.github.io/saberpro-sistemas/`.

## Aviso legal y académico

Todo el contenido (preguntas, textos, diagramas, flashcards y guías) es **100% original**, elaborado únicamente con fines educativos gratuitos y sin ánimo de lucro. Este proyecto no está afiliado al ICFES ni reproduce, transforma o redistribuye cuadernillos oficiales ni logotipos registrados. Para descargar los materiales oficiales gratuitos, visita [www.icfes.gov.co](https://www.icfes.gov.co/).
