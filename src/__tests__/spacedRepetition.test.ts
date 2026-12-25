import { describe, expect, it } from 'vitest';
import {
  getErrorQueueIds,
  recordQuestionAttempt,
  toggleQuestionFlag,
} from '../lib/spacedRepetition';

describe('Spaced repetition error queue', () => {
  it('adds failed question to queue and clears it after 2 consecutive correct answers', () => {
    const fail = recordQuestionAttempt(undefined, 'A', false, '2026-01-01T00:00:00Z');
    expect(fail.inErrorQueue).toBe(true);
    expect(fail.mastered).toBe(false);
    expect(fail.consecutiveCorrect).toBe(0);

    const hit1 = recordQuestionAttempt(fail, 'B', true, '2026-01-02T00:00:00Z');
    expect(hit1.inErrorQueue).toBe(true);
    expect(hit1.mastered).toBe(false);
    expect(hit1.consecutiveCorrect).toBe(1);

    const hit2 = recordQuestionAttempt(hit1, 'B', true, '2026-01-03T00:00:00Z');
    expect(hit2.inErrorQueue).toBe(false);
    expect(hit2.mastered).toBe(true);
    expect(hit2.consecutiveCorrect).toBe(2);
  });

  it('resets streak if a review attempt fails again', () => {
    const fail = recordQuestionAttempt(undefined, 'A', false);
    const hit1 = recordQuestionAttempt(fail, 'B', true);
    const failAgain = recordQuestionAttempt(hit1, 'C', false);
    expect(failAgain.inErrorQueue).toBe(true);
    expect(failAgain.consecutiveCorrect).toBe(0);
    expect(failAgain.attempts).toBe(3);
  });

  it('toggles flag and lists error queue IDs', () => {
    const flagged = toggleQuestionFlag(undefined);
    expect(flagged.flagged).toBe(true);
    expect(toggleQuestionFlag(flagged).flagged).toBe(false);

    const queue = getErrorQueueIds({
      q1: recordQuestionAttempt(undefined, 'A', false),
      q2: recordQuestionAttempt(undefined, 'B', true),
    });
    expect(queue).toEqual(['q1']);
  });
});
