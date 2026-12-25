import { describe, expect, it } from 'vitest';
import { CALENDAR_2027_CYCLES } from '../data/calendar2027';
import { INGLES_QUESTIONS } from '../data/questions/ingles';
import { LECTURA_CRITICA_QUESTIONS } from '../data/questions/lecturaCritica';
import { decodeChallenge, encodeChallenge } from '../lib/challengeCodec';
import { shuffleQuestionOptions } from '../lib/shuffle';

describe('SaberPro Open v4 features', () => {
  it('shuffles options while preserving correct answer text and remapping distractor notes', () => {
    const q = LECTURA_CRITICA_QUESTIONS[0];
    const originalCorrectText = q.options.find((o) => o.key === q.correctKey)?.text;
    const shuffled = shuffleQuestionOptions(q, 42);
    const shuffledCorrectText = shuffled.options.find((o) => o.key === shuffled.correctKey)?.text;

    expect(shuffledCorrectText).toBe(originalCorrectText);
    expect(shuffled.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D']);
    expect(Object.keys(shuffled.distractorNotes)).toHaveLength(
      Object.keys(q.distractorNotes).length
    );
  });

  it('does not shuffle English Part 1 shared A–H word bank questions', () => {
    const part1 = INGLES_QUESTIONS[0];
    expect(part1.englishPart).toBe(1);
    const result = shuffleQuestionOptions(part1, 123);
    expect(result).toBe(part1);
  });

  it('round-trips challenge URL payload with Spanish accents and filters invalid IDs', () => {
    const encoded = encodeChallenge({
      v: 1,
      creator: 'Alejo Rodríguez',
      title: 'Reto Diseño y Lectura',
      qids: ['lc-01', 'ds-01', 'no-existe-999'],
      creatorScore: 2,
      creatorTimeSec: 125,
    });
    const decoded = decodeChallenge(encoded);
    expect(decoded).not.toBeNull();
    expect(decoded?.creator).toBe('Alejo Rodríguez');
    expect(decoded?.qids).toEqual(['lc-01', 'ds-01']);
    expect(decodeChallenge('%%%invalid%%%')).toBeNull();
  });

  it('defines valid ISO dates for 2027-1 and 2027-2 cycles', () => {
    expect(CALENDAR_2027_CYCLES.map((c) => c.examIsoDate)).toEqual([
      '2027-05-23',
      '2027-10-10',
    ]);
  });
});
