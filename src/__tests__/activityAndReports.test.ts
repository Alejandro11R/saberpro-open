import { describe, expect, it } from 'vitest';
import {
  bumpDailyActivity,
  calculateCurrentStreak,
  getDaysUntilExam,
  getLast7DaysActivity,
  getLocalDateKey,
} from '../lib/activity';
import {
  buildProgressSummary,
  generateCsvReport,
  generateMarkdownReport,
} from '../lib/reportExporters';
import { createDefaultProgress, importProgressJson } from '../lib/storage';

describe('Activity, streaks, countdown and report exporters', () => {
  it('computes consecutive streaks with grace for today=0', () => {
    const today = new Date(2026, 11, 25); // 2026-12-25
    const yesterday = new Date(2026, 11, 24);
    const twoDaysAgo = new Date(2026, 11, 23);

    const map = {
      [getLocalDateKey(twoDaysAgo)]: { questions: 5, flashcards: 0, essays: 0 },
      [getLocalDateKey(yesterday)]: { questions: 3, flashcards: 2, essays: 0 },
    };

    expect(calculateCurrentStreak(map, today)).toBe(2);

    const withToday = bumpDailyActivity(map, 'questions', 4, today);
    expect(calculateCurrentStreak(withToday, today)).toBe(3);

    const seven = getLast7DaysActivity(withToday, today);
    expect(seven).toHaveLength(7);
    expect(seven[6].isToday).toBe(true);
    expect(seven[6].questions).toBe(4);
  });

  it('computes days until exam accurately', () => {
    const today = new Date(2026, 11, 25);
    expect(getDaysUntilExam('2026-12-30', today)).toBe(5);
    expect(getDaysUntilExam('2026-12-25', today)).toBe(0);
    expect(getDaysUntilExam(null, today)).toBeNull();
  });

  it('generates UTF-8 BOM CSV and Markdown reports', () => {
    const progress = createDefaultProgress();
    progress.careerId = 'ing-sistemas';
    progress.questions['lc-01'] = {
      attempts: 1,
      correct: 1,
      lastAnswerKey: 'B',
      lastWasCorrect: true,
      consecutiveCorrect: 1,
      inErrorQueue: false,
      mastered: true,
      flagged: false,
      updatedAt: '2026-12-25T10:00:00Z',
    };
    const summary = buildProgressSummary(progress);
    const csv = generateCsvReport(summary, []);
    expect(csv.startsWith('\uFEFF')).toBe(true);
    expect(csv).toContain('Lectura Crítica');
    expect(csv).toContain('Ingeniería de Sistemas');

    const md = generateMarkdownReport(summary, []);
    expect(md).toContain('# Reporte de Progreso — SaberPro Open');
    expect(md).toContain('| Lectura Crítica |');
  });

  it('keeps backwards compatibility with old v1 backups lacking v3 fields', () => {
    const legacy = JSON.stringify({
      version: 1,
      theme: 'dark',
      questions: {},
      flashcardsMastered: ['fc-01'],
      examHistory: [],
      essays: [],
    });
    const res = importProgressJson(legacy);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.fontScale).toBe('normal');
      expect(res.data.dailyGoal).toBe(10);
      expect(res.data.careerId).toBe('solo-genericas');
      expect(res.data.dailyActivity).toEqual({});
    }
  });
});
