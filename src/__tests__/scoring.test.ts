import { describe, expect, it } from 'vitest';
import {
  calculateGlobalScore,
  calculateModuleScore,
  formatDuration,
  getEnglishCEFR,
  getPerformanceLevel,
} from '../lib/scoring';

describe('Scoring helpers', () => {
  it('maps accuracy ratios proportionally to 0–300', () => {
    expect(calculateModuleScore(0, 10)).toBe(0);
    expect(calculateModuleScore(5, 10)).toBe(150);
    expect(calculateModuleScore(10, 10)).toBe(300);
    expect(calculateModuleScore(0, 0)).toBe(0);
  });

  it('classifies performance levels 1–4 accurately', () => {
    expect(getPerformanceLevel(100)).toBe(1);
    expect(getPerformanceLevel(125)).toBe(1);
    expect(getPerformanceLevel(140)).toBe(2);
    expect(getPerformanceLevel(170)).toBe(3);
    expect(getPerformanceLevel(220)).toBe(4);
  });

  it('classifies English CEFR bands accurately', () => {
    expect(getEnglishCEFR(90)).toBe('-A1');
    expect(getEnglishCEFR(130)).toBe('A1');
    expect(getEnglishCEFR(160)).toBe('A2');
    expect(getEnglishCEFR(190)).toBe('B1');
    expect(getEnglishCEFR(240)).toBe('B2');
  });

  it('calculates global arithmetic average and formats durations', () => {
    expect(calculateGlobalScore([])).toBeNull();
    expect(calculateGlobalScore([150, 180, 210])).toBe(180);
    expect(formatDuration(95)).toBe('01:35');
    expect(formatDuration(4 * 3600 + 20 * 60)).toBe('04:20:00');
  });
});
