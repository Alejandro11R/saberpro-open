# Cómo contribuir a SaberPro Open

¡Gracias por ayudar a que cualquier estudiante universitario en Colombia pueda preparar el **Saber Pro** gratis y sin barreras!

## Regla de oro (derechos de autor)

- **Nunca copies ni transcribas preguntas, textos, gráficas o tablas** de cuadernillos oficiales del ICFES ni de cursos comerciales.
- Todo el contenido debe ser **100% original**, redactado por la comunidad, alineado a las competencias y afirmaciones públicas del examen.
- No uses logotipos ni marcas registradas del ICFES.

## Qué puedes aportar

1. **Más preguntas originales** para cualquiera de los 14 módulos existentes (`src/data/questions/*.ts`).
2. **Un módulo específico nuevo** para otra carrera (por ejemplo: Arquitectura, Psicología Clínica, Veterinaria, Comunicación Social, Diseño Gráfico, etc.).
3. **Mejoras en guías de estudio**, explicaciones, diagramas SVG o corrección de errores.

## Cómo agregar preguntas

1. Haz *fork* del repositorio y crea una rama:
   ```bash
   git checkout -b feat/preguntas-tu-carrera
   ```
2. Abre el archivo del módulo en `src/data/questions/<modulo>.ts` y añade objetos con este esquema:
   ```ts
   {
     id: 'go-16', // ID único con el prefijo del módulo
     moduleId: 'gestion-organizaciones',
     afirmacionId: 'go-estrategia', // debe existir en src/data/modulesMeta.ts
     difficulty: 2, // 1 = básico, 2 = medio, 3 = alto
     contextTitle: 'Título corto del caso',
     prompt: 'Enunciado claro de la pregunta...',
     options: [
       { key: 'A', text: 'Opción A' },
       { key: 'B', text: 'Opción B' },
       { key: 'C', text: 'Opción C' },
       { key: 'D', text: 'Opción D' },
     ],
     correctKey: 'B',
     hint: 'Pista breve sin regalar la respuesta.',
     explanation: 'Explicación clara de por qué B es correcta.',
     distractorNotes: {
       A: 'Por qué se descarta A.',
       C: 'Por qué se descarta C.',
       D: 'Por qué se descarta D.',
     },
   }
   ```
3. Valida todo localmente antes de abrir el Pull Request:
   ```bash
   npm install
   npm run typecheck
   npm test
   npm run build
   ```
   El test automático (`src/__tests__/dataIntegrity.test.ts`) revisa que no haya IDs duplicados, que cada `afirmacionId` sea válida y que todas las preguntas tengan pista, explicación y clave correcta.

## Cómo proponer un módulo de otra carrera

1. Agrega el `ModuleId` en `src/types/saberpro.ts`.
2. Define sus metadatos y afirmaciones en `src/data/modulesMeta.ts`.
3. Crea su guía en `src/data/guides/areasGuides.ts` y su banco de preguntas (idealmente 12–15+ preguntas originales) en `src/data/questions/<nuevoModulo>.ts`.
4. Regístralo en `src/data/questions/index.ts` y añade o actualiza el perfil en `src/data/careers.ts`.
5. Abre un Pull Request explicando qué carrera/NBC cubre el módulo.

## Licencia

Al contribuir aceptas que tus aportes se publiquen bajo la [Licencia MIT](LICENSE).
