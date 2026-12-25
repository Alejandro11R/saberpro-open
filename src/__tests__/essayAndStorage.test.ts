import { describe, expect, it } from 'vitest';
import { analyzeEssay, calculateRubricTotal } from '../lib/essayAnalyzer';
import {
  createDefaultProgress,
  exportProgressJson,
  importProgressJson,
} from '../lib/storage';

describe('Essay analyzer and progress backup', () => {
  it('counts words, paragraphs, and detects argument connectors', () => {
    const text = `En primer lugar, considero que la inteligencia artificial debe integrarse en las aulas universitarias con reglas claras.

Sin embargo, algunos docentes temen que el plagio aumente debido a la facilidad de generar textos automáticos.

En conclusión, evaluar mediante sustentaciones y verificación de fuentes resulta mucho más formativo.`;

    const res = analyzeEssay(text);
    expect(res.paragraphCount).toBe(3);
    expect(res.wordCount).toBeGreaterThan(40);
    expect(res.totalConnectorsFound).toBeGreaterThanOrEqual(4);
    expect(res.connectorCategories.find((c) => c.category === 'contraste')?.found).toContain('sin embargo');
    expect(res.connectorCategories.find((c) => c.category === 'cierre')?.found).toContain('en conclusión');
  });

  it('calculates rubric summary score', () => {
    const empty = calculateRubricTotal({});
    expect(empty.completed).toBe(0);
    const full = calculateRubricTotal({ planteamiento: 4, organizacion: 3, expresion: 3 });
    expect(full.completed).toBe(3);
    expect(full.estimatedScore300).toBeGreaterThan(200);
  });

  it('exports and validates imported JSON backups', () => {
    const base = createDefaultProgress();
    base.flashcardsMastered.push('fc-01');
    const json = exportProgressJson(base);
    const ok = importProgressJson(json);
    expect(ok.ok).toBe(true);
    if (ok.ok) expect(ok.data.flashcardsMastered).toEqual(['fc-01']);

    expect(importProgressJson('{invalid').ok).toBe(false);
    expect(importProgressJson('{"version": 99}').ok).toBe(false);
  });
});
