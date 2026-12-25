import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import { getAfirmacionShortLabel, MODULE_MAP } from '../data/modulesMeta';
import {
  getEnglishQuestionsByPart,
  getQuestionsByAfirmacion,
  getQuestionsByModule,
  QUESTION_MAP,
} from '../data/questions';
import { calculateModuleScore } from '../lib/scoring';
import { EnglishPart, ModuleId, OptionKey } from '../types/saberpro';

export function PracticeRunnerPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [searchParams] = useSearchParams();
  const afirmacionFilter = searchParams.get('afirmacion');
  const partFilter = searchParams.get('parte');
  const reviewIdsParam = searchParams.get('ids');

  const { progress, recordAnswer, toggleFlag } = useProgress();

  const questions = useMemo(() => {
    if (reviewIdsParam) {
      return reviewIdsParam
        .split(',')
        .map((id) => QUESTION_MAP[id])
        .filter((q): q is NonNullable<typeof q> => Boolean(q));
    }
    if (moduleId === 'ingles' && partFilter) {
      const p = Number(partFilter) as EnglishPart;
      return getEnglishQuestionsByPart(p);
    }
    if (moduleId && afirmacionFilter) {
      return getQuestionsByAfirmacion(moduleId as ModuleId, afirmacionFilter);
    }
    if (moduleId) {
      return getQuestionsByModule(moduleId as ModuleId);
    }
    return [];
  }, [moduleId, afirmacionFilter, partFilter, reviewIdsParam]);

  const [index, setIndex] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, OptionKey>>({});
  const [finished, setFinished] = useState(false);
  const [focusMode, setFocusMode] = useState(false);

  useEffect(() => {
    setIndex(0);
    setSessionAnswers({});
    setFinished(false);
  }, [moduleId, afirmacionFilter, partFilter, reviewIdsParam]);

  const mod = moduleId ? MODULE_MAP[moduleId as ModuleId] : undefined;
  const current = questions[index];

  const backHref = reviewIdsParam
    ? '/errores'
    : moduleId === 'ingles'
      ? '/ingles'
      : mod
        ? `/modulo/${mod.id}`
        : '/';

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-8 text-center space-y-3">
        <h1 className="text-xl font-bold">No hay preguntas para este filtro</h1>
        <Link to={backHref} className="inline-block text-sm font-semibold text-[#1D4ED8] hover:underline">
          Volver
        </Link>
      </div>
    );
  }

  const handleSelect = (key: OptionKey) => {
    if (!current || sessionAnswers[current.id]) return;
    setSessionAnswers((prev) => ({ ...prev, [current.id]: key }));
    recordAnswer(current.id, key, key === current.correctKey);
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setIndex(0);
    setSessionAnswers({});
    setFinished(false);
  };

  const correctCount = questions.filter((q) => sessionAnswers[q.id] === q.correctKey).length;
  const estScore = calculateModuleScore(correctCount, questions.length);

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-8 text-center space-y-5 shadow-xs">
        <CheckCircle2 className="w-12 h-12 text-[#047857] dark:text-emerald-400 mx-auto" />
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold">Sesión completada</h1>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
            {mod?.name ?? 'Repaso de errores'}
            {afirmacionFilter && mod ? ` · ${getAfirmacionShortLabel(mod.id, afirmacionFilter)}` : ''}
            {partFilter ? ` · Parte ${partFilter}` : ''}
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 py-2">
          <div className="text-4xl font-extrabold font-mono">
            {correctCount} / {questions.length}
          </div>
          <ScoreBadge score={estScore} isEnglish={moduleId === 'ingles'} />
          <p className="text-xs text-[#57534E] dark:text-[#A8A29E] max-w-md mt-1">
            Las preguntas que fallaste quedaron guardadas automáticamente en tu cola de <strong>Mis Errores</strong> para reforzarlas hasta acertarlas 2 veces seguidas.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-sm font-semibold hover:border-[#1D4ED8] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Reintentar sesión
          </button>
          <Link
            to={backHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold"
          >
            Volver al módulo
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={focusMode ? 'fixed inset-0 z-50 overflow-y-auto bg-[#FAF8F5] dark:bg-[#121110] p-4 sm:p-6 space-y-5' : 'space-y-5'}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to={backHref}
            className="p-2 rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] hover:border-[#1D4ED8]"
            aria-label="Volver"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="text-sm font-bold">
              {reviewIdsParam ? 'Repaso de errores y marcadas' : mod?.name ?? 'Práctica'}
              {partFilter ? ` · Parte ${partFilter}` : ''}
            </div>
            <div className="text-xs text-[#57534E] dark:text-[#A8A29E] font-mono">
              Pregunta {index + 1} de {questions.length} · Aciertos en esta sesión: {correctCount}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setFocusMode((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] text-xs font-semibold hover:border-[#1D4ED8] cursor-pointer"
            title="Alternar modo enfoque"
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{focusMode ? 'Salir enfoque' : 'Modo enfoque'}</span>
          </button>
          <div className="w-28 sm:w-44 h-2 rounded-full bg-[#E7E2DA] dark:bg-[#2E2C29] overflow-hidden">
            <div
              className="h-full bg-[#1D4ED8] transition-all"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <QuestionCard
        question={current}
        selectedKey={sessionAnswers[current.id] ?? null}
        onSelect={handleSelect}
        mode="practice"
        isFlagged={Boolean(progress.questions[current.id]?.flagged)}
        onToggleFlag={() => toggleFlag(current.id)}
        onNext={handleNext}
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

        <button
          onClick={handleNext}
          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold cursor-pointer"
        >
          {index < questions.length - 1 ? 'Siguiente pregunta' : 'Ver resumen'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
