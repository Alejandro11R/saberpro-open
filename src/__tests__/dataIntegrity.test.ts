import { describe, expect, it } from 'vitest';
import { CAREER_PROFILES } from '../data/careers';
import { ESSAY_PROMPTS, ESSAY_RUBRIC } from '../data/essayPrompts';
import { ALL_GUIDES_MAP } from '../data/guides';
import {
  ENGLISH_FLASHCARDS,
  ENGLISH_GRAMMAR_LESSONS,
  ENGLISH_PART_GUIDES,
} from '../data/guides/englishRoute';
import { MODULE_MAP, MODULES_META } from '../data/modulesMeta';
import { ALL_QUESTIONS, getEnglishQuestionsByPart } from '../data/questions';
import { EnglishPart } from '../types/saberpro';

describe('Data integrity of SaberPro Open banks', () => {
  it('defines all 14 Saber Pro modules (5 generic + 9 specific)', () => {
    expect(MODULES_META).toHaveLength(14);
    expect(MODULES_META.filter((m) => m.category === 'generica')).toHaveLength(5);
    expect(MODULES_META.filter((m) => m.category === 'especifica')).toHaveLength(9);
  });

  it('defines 8 valid career profiles referencing existing modules', () => {
    expect(CAREER_PROFILES).toHaveLength(8);
    for (const c of CAREER_PROFILES) {
      for (const modId of c.specificModules) {
        expect(MODULE_MAP[modId], `Career ${c.id} references unknown module ${modId}`).toBeDefined();
      }
    }
  });

  it('provides a study guide for every non-English module', () => {
    for (const mod of MODULES_META) {
      if (mod.id === 'ingles') continue;
      expect(ALL_GUIDES_MAP[mod.id], `Missing study guide for ${mod.id}`).toBeDefined();
    }
  });

  it('contains at least 230 original questions with unique IDs', () => {
    expect(ALL_QUESTIONS.length).toBeGreaterThanOrEqual(230);
    const ids = new Set(ALL_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(ALL_QUESTIONS.length);
  });

  it('validates every question has valid module, afirmación, options, key, hint, and explanation', () => {
    for (const q of ALL_QUESTIONS) {
      const mod = MODULE_MAP[q.moduleId];
      expect(mod, `Missing module for ${q.id}`).toBeDefined();

      const validAf = mod.afirmaciones.map((a) => a.id);
      expect(validAf, `Invalid afirmacionId ${q.afirmacionId} on ${q.id}`).toContain(q.afirmacionId);

      expect(q.options.length, `Too few options on ${q.id}`).toBeGreaterThanOrEqual(3);
      const optionKeys = q.options.map((o) => o.key);
      expect(new Set(optionKeys).size, `Duplicate option keys on ${q.id}`).toBe(optionKeys.length);
      expect(optionKeys, `correctKey ${q.correctKey} missing from options on ${q.id}`).toContain(q.correctKey);

      expect(q.prompt.trim().length, `Empty prompt on ${q.id}`).toBeGreaterThan(10);
      expect(q.hint.trim().length, `Empty hint on ${q.id}`).toBeGreaterThan(5);
      expect(q.explanation.trim().length, `Empty explanation on ${q.id}`).toBeGreaterThan(10);
    }
  });

  it('covers all 7 English Saber Pro parts with 5 items each (Part 1 uses 8 options A-H)', () => {
    expect(ENGLISH_PART_GUIDES).toHaveLength(7);
    expect(ENGLISH_GRAMMAR_LESSONS).toHaveLength(6);
    for (const part of [1, 2, 3, 4, 5, 6, 7] as EnglishPart[]) {
      const qs = getEnglishQuestionsByPart(part);
      expect(qs, `Expected 5 questions for English Part ${part}`).toHaveLength(5);
      if (part === 1) {
        for (const q of qs) {
          expect(q.options).toHaveLength(8);
          expect(q.sharedWordBank).toHaveLength(8);
        }
      }
    }
  });

  it('contains 60 unique flashcards and 8 essay prompts with 3 rubric criteria', () => {
    expect(ENGLISH_FLASHCARDS).toHaveLength(60);
    expect(new Set(ENGLISH_FLASHCARDS.map((f) => f.id)).size).toBe(60);
    expect(ESSAY_PROMPTS).toHaveLength(8);
    expect(ESSAY_RUBRIC).toHaveLength(3);
    for (const c of ESSAY_RUBRIC) {
      expect(c.levels).toHaveLength(4);
    }
  });
});
