import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Compass } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import { CAREER_MAP } from '../data/careers';
import { MODULE_MAP } from '../data/modulesMeta';
import { getDiagnosticQuestions } from '../data/questions';
import { calculateGlobalScore, calculateModuleScore, formatDuration } from '../lib/scoring';
import { ExamModuleResult, ModuleId, OptionKey } from '../types/saberpro';

export function DiagnosticPage() {
  const { careerId, activeSpecificModules, progress, recordAnswer, toggleFlag, saveExamSession } =
    useProgress();
  const questions = useMemo(
    () => getDiagnosticQuestions(activeSpecificModules),
    [activeSpecificModules]
  );
  const activeCareer = CAREER_MAP[careerId] ?? CAREER_MAP['solo-genericas'];
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [finished, setFinished] = useState(false);

  const finalize = () => {
    if (finished) return;
    const byModule: Record<string, { correct: number; total: number }> = {};
    let totalCorrect = 0;
    for (const q of questions) {
      if (!byModule[q.moduleId]) byModule[q.moduleId] = { correct: 0, total: 0 };
      byModule[q.moduleId].total += 1;
      const ans = answers[q.id];
      const ok = ans === q.correctKey;
      if (ok) {
        totalCorrect += 1;
        byModule[q.moduleId].correct += 1;
      }
      if (ans) recordAnswer(q.id, ans, ok);
    }

    const moduleResults: ExamModuleResult[] = Object.entries(byModule).map(([m, v]) => ({
      moduleId: m as ModuleId,
      correct: v.correct,
      total: v.total,
      estimatedScore: calculateModuleScore(v.correct, v.total),
    }));

    const genericScores = moduleResults
      .filter((r) => MODULE_MAP[r.moduleId].category === 'generica')
      .map((r) => r.estimatedScore);

    saveExamSession({
      id: `diag-${Date.now()}`,
      mode: 'diagnostico',
      createdAt: new Date().toISOString(),
      durationSeconds: 25 * 60 - secondsLeft,
      selectedSpecifics: activeSpecificModules,
      totalCorrect,
      totalQuestions: questions.length,
      globalEstimatedScore: calculateGlobalScore(genericScores),
      moduleResults,
      answers,
    });
    setFinished(true);
  };

  useEffect(() => {
    if (!started || finished) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [started, finished]);

  useEffect(() => {
    if (started && !finished && secondsLeft === 0) {
      finalize();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, started, finished]);

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-8 space-y-5 shadow-xs">
        <div className="w-12 h-12 rounded-2xl bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD] flex items-center justify-center">
          <Compass className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Test Diagnóstico Inicial
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
            Responde <strong>18 preguntas balanceadas</strong> en <strong>25 minutos</strong> adaptadas a tu perfil actual:{' '}
            <strong>{activeCareer.name}</strong>
            {activeSpecificModules.length > 0
              ? ` (incluye preguntas de ${activeSpecificModules.map((id) => MODULE_MAP[id].shortName).join(', ')}).`
              : ' (enfocado 100% en las 5 competencias genéricas).'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => setStarted(true)}
            className="px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold cursor-pointer"
          >
            Comenzar diagnóstico
          </button>
          <Link
            to="/"
            className="px-6 py-3 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-sm font-semibold"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  if (finished) {
    const byModule: Record<string, { correct: number; total: number }> = {};
    for (const q of questions) {
      if (!byModule[q.moduleId]) byModule[q.moduleId] = { correct: 0, total: 0 };
      byModule[q.moduleId].total += 1;
      if (answers[q.id] === q.correctKey) byModule[q.moduleId].correct += 1;
    }
    const rows = Object.entries(byModule)
      .map(([m, v]) => ({
        moduleId: m as ModuleId,
        ...v,
        score: calculateModuleScore(v.correct, v.total),
      }))
      .sort((a, b) => a.score - b.score);

    const global = calculateGlobalScore(
      rows.filter((r) => MODULE_MAP[r.moduleId].category === 'generica').map((r) => r.score)
    );

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-[#047857] mx-auto" />
          <h1 className="text-2xl font-extrabold">Tu diagnóstico está listo</h1>
          <div className="text-4xl font-extrabold font-mono text-[#1D4ED8] dark:text-[#93C5FD]">
            {global ?? 0} <span className="text-base text-[#57534E]">/ 300 estimado</span>
          </div>
          <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
            Módulos ordenados de mayor a menor prioridad de estudio:
          </p>
        </div>

        <div className="space-y-3">
          {rows.map((r) => {
            const mod = MODULE_MAP[r.moduleId];
            return (
              <div
                key={r.moduleId}
                className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="font-bold text-sm">{mod.name}</div>
                  <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                    {r.correct}/{r.total} aciertos
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <ScoreBadge score={r.score} isEnglish={r.moduleId === 'ingles'} />
                  <Link
                    to={r.moduleId === 'ingles' ? '/ingles' : `/modulo/${r.moduleId}`}
                    className="px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] text-white text-xs font-semibold"
                  >
                    Estudiar
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const current = questions[index];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-bold">Diagnóstico Inicial · {MODULE_MAP[current.moduleId].shortName}</div>
          <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
            Pregunta {index + 1} de {questions.length} · Respondidas: {Object.keys(answers).length}
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] font-mono text-sm font-bold">
          <Clock className="w-4 h-4 text-[#1D4ED8]" />
          {formatDuration(secondsLeft)}
        </div>
      </div>

      <QuestionCard
        question={current}
        selectedKey={answers[current.id] ?? null}
        onSelect={(key) => setAnswers((prev) => ({ ...prev, [current.id]: key }))}
        mode="exam"
        isFlagged={Boolean(progress.questions[current.id]?.flagged)}
        onToggleFlag={() => toggleFlag(current.id)}
        onNext={() => {
          if (index < questions.length - 1) setIndex((i) => i + 1);
        }}
      />

      <div className="flex items-center justify-between pt-2">
        <button
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] text-sm font-semibold disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Anterior
        </button>

        {index < questions.length - 1 ? (
          <button
            onClick={() => setIndex((i) => i + 1)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold cursor-pointer"
          >
            Siguiente
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={finalize}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold cursor-pointer"
          >
            Finalizar y ver plan
            <CheckCircle2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
