import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { trackEvent } from '../components/AnalyticsTracker';
import { CAREER_MAP } from '../data/careers';
import { ALL_QUESTIONS, getQuestionsByModule } from '../data/questions';
import {
  bumpDailyActivity,
  calculateCurrentStreak,
  DayActivityPoint,
  getDaysUntilExam,
  getLast7DaysActivity,
  getLocalDateKey,
} from '../lib/activity';
import {
  calculateGlobalScore,
  calculateModuleScore,
  GENERIC_EXAM_MODULE_IDS,
} from '../lib/scoring';
import {
  getErrorQueueIds,
  getFlaggedIds,
  recordQuestionAttempt,
  toggleQuestionFlag,
} from '../lib/spacedRepetition';
import {
  createDefaultProgress,
  exportProgressJson,
  importProgressJson,
  loadProgress,
  saveProgress,
} from '../lib/storage';
import {
  CareerId,
  EssayEntry,
  ExamSessionRecord,
  FontScale,
  ModuleId,
  OptionKey,
  UserProgress,
} from '../types/saberpro';

interface ModuleStats {
  answered: number;
  correct: number;
  totalQuestions: number;
  accuracyPercent: number;
  estimatedScore: number | null;
}

interface ProgressContextValue {
  progress: UserProgress;
  theme: 'light' | 'dark';
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  cycleFontScale: () => void;
  examDate: string | null;
  setExamDate: (date: string | null) => void;
  daysUntilExam: number | null;
  dailyGoal: number;
  setDailyGoal: (goal: number) => void;
  currentStreak: number;
  todayQuestionsCount: number;
  last7Days: DayActivityPoint[];
  careerId: CareerId;
  customSpecifics: ModuleId[];
  activeSpecificModules: ModuleId[];
  setCareerProfile: (careerId: CareerId) => void;
  toggleCustomSpecific: (moduleId: ModuleId) => void;
  toggleTheme: () => void;
  recordAnswer: (questionId: string, selectedKey: OptionKey, isCorrect: boolean) => void;
  toggleFlag: (questionId: string) => void;
  toggleFlashcardMastered: (cardId: string) => void;
  saveExamSession: (session: ExamSessionRecord) => void;
  saveEssay: (entry: EssayEntry) => void;
  deleteEssay: (essayId: string) => void;
  resetAllProgress: () => void;
  getExportJson: () => string;
  importFromJson: (raw: string) => { ok: true } | { ok: false; error: string };
  getModuleStats: (moduleId: ModuleId) => ModuleStats;
  errorQueueIds: string[];
  flaggedIds: string[];
  globalEstimatedScore: number | null;
  totalAnsweredQuestions: number;
  overallMasteryPercent: number;
  weakestSuggestion: { moduleId: ModuleId; afirmacionId: string; accuracy: number; attempts: number } | null;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [progress.theme]);

  const fontScale: FontScale = progress.fontScale ?? 'normal';

  useEffect(() => {
    document.documentElement.dataset.fontScale = fontScale;
  }, [fontScale]);

  const setFontScale = useCallback((scale: FontScale) => {
    setProgress((prev) => ({ ...prev, fontScale: scale }));
  }, []);

  const cycleFontScale = useCallback(() => {
    setProgress((prev) => {
      const curr = prev.fontScale ?? 'normal';
      const next: FontScale = curr === 'normal' ? 'large' : curr === 'large' ? 'xlarge' : 'normal';
      return { ...prev, fontScale: next };
    });
  }, []);

  const setExamDate = useCallback((examDate: string | null) => {
    setProgress((prev) => ({ ...prev, examDate }));
  }, []);

  const setDailyGoal = useCallback((dailyGoal: number) => {
    setProgress((prev) => ({ ...prev, dailyGoal: Math.max(1, Math.min(100, dailyGoal)) }));
  }, []);

  const toggleTheme = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setCareerProfile = useCallback((careerId: CareerId) => {
    trackEvent('career_selected', { career: careerId });
    setProgress((prev) => ({
      ...prev,
      careerId,
    }));
  }, []);

  const toggleCustomSpecific = useCallback((moduleId: ModuleId) => {
    setProgress((prev) => {
      const current = prev.customSpecifics ?? [];
      if (current.includes(moduleId)) {
        return {
          ...prev,
          careerId: 'personalizado',
          customSpecifics: current.filter((id) => id !== moduleId),
        };
      }
      if (current.length >= 3) return prev;
      return {
        ...prev,
        careerId: 'personalizado',
        customSpecifics: [...current, moduleId],
      };
    });
  }, []);

  const recordAnswer = useCallback((questionId: string, selectedKey: OptionKey, isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      dailyActivity: bumpDailyActivity(prev.dailyActivity, 'questions', 1),
      questions: {
        ...prev.questions,
        [questionId]: recordQuestionAttempt(prev.questions[questionId], selectedKey, isCorrect),
      },
    }));
  }, []);

  const toggleFlag = useCallback((questionId: string) => {
    setProgress((prev) => ({
      ...prev,
      questions: {
        ...prev.questions,
        [questionId]: toggleQuestionFlag(prev.questions[questionId]),
      },
    }));
  }, []);

  const toggleFlashcardMastered = useCallback((cardId: string) => {
    setProgress((prev) => {
      const exists = prev.flashcardsMastered.includes(cardId);
      return {
        ...prev,
        dailyActivity: exists
          ? prev.dailyActivity
          : bumpDailyActivity(prev.dailyActivity, 'flashcards', 1),
        flashcardsMastered: exists
          ? prev.flashcardsMastered.filter((id) => id !== cardId)
          : [...prev.flashcardsMastered, cardId],
      };
    });
  }, []);

  const saveExamSession = useCallback((session: ExamSessionRecord) => {
    trackEvent('exam_completed', { mode: session.mode, questions: session.totalQuestions });
    setProgress((prev) => ({
      ...prev,
      examHistory: [session, ...prev.examHistory].slice(0, 30),
    }));
  }, []);

  const saveEssay = useCallback((entry: EssayEntry) => {
    setProgress((prev) => {
      const existingIdx = prev.essays.findIndex((e) => e.id === entry.id);
      const nextEssays =
        existingIdx >= 0
          ? prev.essays.map((e, i) => (i === existingIdx ? entry : e))
          : [entry, ...prev.essays];
      return {
        ...prev,
        dailyActivity:
          existingIdx >= 0
            ? prev.dailyActivity
            : bumpDailyActivity(prev.dailyActivity, 'essays', 1),
        essays: nextEssays,
      };
    });
  }, []);

  const deleteEssay = useCallback((essayId: string) => {
    setProgress((prev) => ({
      ...prev,
      essays: prev.essays.filter((e) => e.id !== essayId),
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setProgress((prev) => ({
      ...createDefaultProgress(),
      theme: prev.theme,
    }));
  }, []);

  const getExportJson = useCallback(() => exportProgressJson(progress), [progress]);

  const importFromJson = useCallback((raw: string) => {
    const res = importProgressJson(raw);
    if (!res.ok) return res;
    setProgress(res.data);
    return { ok: true as const };
  }, []);

  const getModuleStats = useCallback(
    (moduleId: ModuleId): ModuleStats => {
      if (moduleId === 'comunicacion-escrita') {
        const latestEssay = progress.essays[0];
        let estimatedScore: number | null = null;
        if (latestEssay) {
          const vals = Object.values(latestEssay.rubricScores).filter(
            (v): v is 1 | 2 | 3 | 4 => typeof v === 'number'
          );
          if (vals.length > 0) {
            const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
            estimatedScore = Math.round(((avg - 0.5) / 3.5) * 260 + 40);
          }
        }
        return {
          answered: progress.essays.length,
          correct: progress.essays.length,
          totalQuestions: 8,
          accuracyPercent: progress.essays.length > 0 ? Math.min(100, progress.essays.length * 25) : 0,
          estimatedScore,
        };
      }

      const qs = getQuestionsByModule(moduleId);
      let answered = 0;
      let correctLatest = 0;
      for (const q of qs) {
        const qp = progress.questions[q.id];
        if (qp && qp.attempts > 0) {
          answered += 1;
          if (qp.lastWasCorrect) correctLatest += 1;
        }
      }
      const accuracyPercent = answered > 0 ? Math.round((correctLatest / answered) * 100) : 0;
      const estimatedScore = answered > 0 ? calculateModuleScore(correctLatest, answered) : null;
      return {
        answered,
        correct: correctLatest,
        totalQuestions: qs.length,
        accuracyPercent,
        estimatedScore,
      };
    },
    [progress.essays, progress.questions]
  );

  const derived = useMemo(() => {
    const errorQueueIds = getErrorQueueIds(progress.questions);
    const flaggedIds = getFlaggedIds(progress.questions);

    const genericScores: number[] = [];
    for (const id of GENERIC_EXAM_MODULE_IDS) {
      const s = getModuleStats(id);
      if (s.estimatedScore !== null) genericScores.push(s.estimatedScore);
    }
    const ceScore = getModuleStats('comunicacion-escrita').estimatedScore;
    if (ceScore !== null) genericScores.push(ceScore);

    const globalEstimatedScore = calculateGlobalScore(genericScores);

    const totalAnsweredQuestions = ALL_QUESTIONS.filter(
      (q) => (progress.questions[q.id]?.attempts ?? 0) > 0
    ).length;

    const totalCorrectLatest = ALL_QUESTIONS.filter(
      (q) => progress.questions[q.id]?.lastWasCorrect
    ).length;

    const overallMasteryPercent =
      ALL_QUESTIONS.length > 0 ? Math.round((totalCorrectLatest / ALL_QUESTIONS.length) * 100) : 0;

    // Find weakest afirmación with at least 1 attempt
    const buckets: Record<string, { moduleId: ModuleId; afirmacionId: string; correct: number; total: number }> = {};
    for (const q of ALL_QUESTIONS) {
      const qp = progress.questions[q.id];
      if (!qp || qp.attempts === 0) continue;
      const k = `${q.moduleId}::${q.afirmacionId}`;
      if (!buckets[k]) {
        buckets[k] = { moduleId: q.moduleId, afirmacionId: q.afirmacionId, correct: 0, total: 0 };
      }
      buckets[k].total += 1;
      if (qp.lastWasCorrect) buckets[k].correct += 1;
    }

    let weakestSuggestion: ProgressContextValue['weakestSuggestion'] = null;
    for (const b of Object.values(buckets)) {
      const acc = b.correct / b.total;
      if (acc >= 1) continue;
      if (
        !weakestSuggestion ||
        acc < weakestSuggestion.accuracy ||
        (acc === weakestSuggestion.accuracy && b.total > weakestSuggestion.attempts)
      ) {
        weakestSuggestion = {
          moduleId: b.moduleId,
          afirmacionId: b.afirmacionId,
          accuracy: acc,
          attempts: b.total,
        };
      }
    }

    return {
      errorQueueIds,
      flaggedIds,
      globalEstimatedScore,
      totalAnsweredQuestions,
      overallMasteryPercent,
      weakestSuggestion,
    };
  }, [progress.questions, getModuleStats]);

  const careerId: CareerId = progress.careerId ?? 'solo-genericas';
  const customSpecifics: ModuleId[] = progress.customSpecifics ?? [];
  const activeSpecificModules: ModuleId[] = useMemo(() => {
    if (careerId === 'personalizado') return customSpecifics;
    return CAREER_MAP[careerId]?.specificModules ?? [];
  }, [careerId, customSpecifics]);

  const examDate = progress.examDate ?? null;
  const dailyGoal = progress.dailyGoal ?? 10;
  const daysUntilExam = useMemo(() => getDaysUntilExam(examDate), [examDate]);
  const currentStreak = useMemo(
    () => calculateCurrentStreak(progress.dailyActivity),
    [progress.dailyActivity]
  );
  const last7Days = useMemo(
    () => getLast7DaysActivity(progress.dailyActivity),
    [progress.dailyActivity]
  );
  const todayQuestionsCount = progress.dailyActivity?.[getLocalDateKey()]?.questions ?? 0;

  const value: ProgressContextValue = {
    progress,
    theme: progress.theme,
    fontScale,
    setFontScale,
    cycleFontScale,
    examDate,
    setExamDate,
    daysUntilExam,
    dailyGoal,
    setDailyGoal,
    currentStreak,
    todayQuestionsCount,
    last7Days,
    careerId,
    customSpecifics,
    activeSpecificModules,
    setCareerProfile,
    toggleCustomSpecific,
    toggleTheme,
    recordAnswer,
    toggleFlag,
    toggleFlashcardMastered,
    saveExamSession,
    saveEssay,
    deleteEssay,
    resetAllProgress,
    getExportJson,
    importFromJson,
    getModuleStats,
    ...derived,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
