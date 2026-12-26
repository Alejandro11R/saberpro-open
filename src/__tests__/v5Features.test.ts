import { describe, expect, it } from 'vitest';
import { buildSafeAnalyticsPath } from '../components/AnalyticsTracker';
import { evaluateSafeExpression } from '../lib/safeCalc';
import { normalizeSearchText, searchConcepts } from '../lib/searchIndex';
import { cleanTextForSpeech, isSpeechSupported, speakEnglish, stopSpeech } from '../lib/speech';

describe('v5Features — searchIndex', () => {
  it('normaliza mayúsculas y tildes correctamente', () => {
    expect(normalizeSearchText('Constitución Política')).toBe('constitucion politica');
    expect(normalizeSearchText('  Razón   de Liquidez  ')).toBe('razon   de liquidez');
  });

  it('devuelve accesos rápidos cuando la consulta está vacía', () => {
    const res = searchConcepts('');
    expect(res.length).toBeGreaterThanOrEqual(4);
    expect(res.some((r) => r.category === 'atajo')).toBe(true);
  });

  it('encuentra resultados relevantes para tutela, VAN, UML, although y razonamiento', () => {
    const tutela = searchConcepts('tutela');
    expect(tutela.length).toBeGreaterThan(0);

    const van = searchConcepts('VAN');
    expect(van.length).toBeGreaterThan(0);

    const uml = searchConcepts('UML');
    expect(uml.length).toBeGreaterThan(0);

    const although = searchConcepts('although');
    expect(although.length).toBeGreaterThan(0);
    expect(
      although.some((r) => r.to.startsWith('/ingles?tab=flashcards&card='))
    ).toBe(true);

    const rc = searchConcepts('razonamiento');
    expect(rc.some((r) => r.id === 'mod-razonamiento-cuantitativo')).toBe(true);
  });
});

describe('v5Features — safeCalc', () => {
  it('evalúa operaciones aritméticas, precedencia, potencias, decimales y porcentajes', () => {
    expect(evaluateSafeExpression('2 + 3 * 4')).toMatchObject({ ok: true, value: 14, formatted: '14' });
    expect(evaluateSafeExpression('(180 - 120) / 120 * 100')).toMatchObject({
      ok: true,
      value: 50,
      formatted: '50',
    });
    expect(evaluateSafeExpression('2 ^ 3')).toMatchObject({ ok: true, value: 8, formatted: '8' });
    expect(evaluateSafeExpression('-5 + 12')).toMatchObject({ ok: true, value: 7, formatted: '7' });
    expect(evaluateSafeExpression('15% * 240')).toMatchObject({ ok: true, value: 36, formatted: '36' });
    expect(evaluateSafeExpression('1,5 * 2')).toMatchObject({ ok: true, value: 3, formatted: '3' });
  });

  it('rechaza de forma segura divisiones por cero, código y paréntesis rotos', () => {
    expect(evaluateSafeExpression('10 / 0').ok).toBe(false);
    expect(evaluateSafeExpression('process.exit(1)').ok).toBe(false);
    expect(evaluateSafeExpression('alert(1)').ok).toBe(false);
    expect(evaluateSafeExpression('(2 + 3').ok).toBe(false);
    expect(evaluateSafeExpression('').ok).toBe(false);
  });
});

describe('v5Features — speech', () => {
  it('se comporta de forma segura en entorno Node sin window.speechSynthesis', () => {
    expect(isSpeechSupported()).toBe(false);
    expect(speakEnglish('Hello world')).toBe(false);
    expect(() => stopSpeech()).not.toThrow();
    expect(cleanTextForSpeech('The   [1]  is open.')).toBe('The blank is open.');
  });
});

describe('v5Features — analytics path', () => {
  it('normaliza rutas del HashRouter sin exponer parámetros de consulta', () => {
    expect(buildSafeAnalyticsPath('/')).toBe('/saberpro-open/');
    expect(buildSafeAnalyticsPath('/ingles')).toBe('/saberpro-open/ingles');
    expect(buildSafeAnalyticsPath('/practica/lectura-critica?ids=lc-1,lc-2')).toBe(
      '/saberpro-open/practica/lectura-critica'
    );
    expect(buildSafeAnalyticsPath('reto?c=secreto')).toBe('/saberpro-open/reto');
  });
});
