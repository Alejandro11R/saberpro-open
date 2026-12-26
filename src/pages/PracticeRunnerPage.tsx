import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Maximize2,
  Minimize2,
  NotebookPen,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ScoreBadge } from '../components/ScoreBadge';
import { ScratchpadDrawer } from '../components/ScratchpadDrawer';
import { useProgress } from '../context/ProgressContext';
import { getAfirmacionShortLabel, MODULE_MAP } from '../data/modulesMeta';
import {
  ALL_QUESTIONS,
  getEnglishQuestionsByPart,
  getQuestionsByAfirmacion,
  getQuestionsByModule,
  QUESTION_MAP,
} from '../data/questions';
import { calculateModuleScore } from '../lib/scoring';
import { shuffleArray, shuffleQuestionOptions, stringToSeed } from '../lib/shuffle';
import { EnglishPart, ModuleId, OptionKey } from '../types/saberpro';

export function PracticeRunnerPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [searchParams] = useSearchParams();
  const afirmacionFilter = searchParams.get('afirmacion');
  const partFilter = searchParams.get('parte');
  const reviewIdsParam = searchParams.get('ids');
  const limitParam = Number(searchParams.get('limit') || 0);
  const initialShuffle = searchParams.get('shuffle') === '1';

  const { activeSpecificModules, progress, recordAnswer, toggleFlag } = useProgress();
  const [shuffleEnabled, setShuffleEnabled] = useState(initialShuffle);
  const [shuffleSeed, setShuffleSeed] = useState(() => Date.now());

  const baseQuestions = useMemo(() => {
    if (reviewIdsParam) {
      return reviewIdsParam
        .split(',')
        .map((id) => QUESTION_MAP[id])
        .filter((q): q is NonNullable<typeof q> => Boolean(q));
    }
    if (moduleId === 'express') {
      const allowed = new Set<string>([
        'lectura-critica',
        'razonamiento-cuantitativo',
        'competencias-ciudadanas',
        'ingles',
        ...activeSpecificModules,
      ]);
      const pool = ALL_QUESTIONS.filter((q) => allowed.has(q.moduleId));
      return shuffleArray(pool, shuffleSeed).slice(0, limitParam > 0 ? limitParam : 5);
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
  }, [moduleId, afirmacionFilter, partFilter, reviewIdsParam, activeSpecificModules, limitParam, shuffleSeed]);

  const questions = useMemo(() => {
    if (!shuffleEnabled || moduleId === 'express') {
      return shuffleEnabled
        ? baseQuestions.map((q) => shuffleQuestionOptions(q, shuffleSeed + stringToSeed(q.id)))
        : baseQuestions;
    }
    const reordered = shuffleArray(baseQuestions, shuffleSeed);
    return reordered.map((q) => shuffleQuestionOptions(q, shuffleSeed + stringToSeed(q.id)));
  }, [baseQuestions, shuffleEnabled, shuffleSeed, moduleId]);

  const [index, setIndex] = useState(0);
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, OptionKey>>({});
  const [finished, setFinished] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [scratchpadOpen, setScratchpadOpen] = useState(false);

  useEffect(() => {
    setIndex(0);
    setSessionAnswers({});
    setFinished(false);
  }, [moduleId, afirmacionFilter, partFilter, reviewIdsParam, shuffleSeed, shuffleEnabled]);

  const mod =
    moduleId && moduleId !== 'express' && moduleId !== 'repaso'
      ? MODULE_MAP[moduleId as ModuleId]
      : undefined;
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
    if (shuffleEnabled) setShuffleSeed(Date.now());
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
            {moduleId === 'express' ? 'Reto Express' : mod?.name ?? 'Repaso de errores'}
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
            Las preguntas que fallaste quedaron guardadas automáticamente en tu cola de <strong>Errores</strong> para reforzarlas hasta acertarlas 2 veces seguidas.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-sm font-semibold hover:border-[#1D4ED8] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {shuffleEnabled ? 'Nueva mezcla' : 'Reintentar sesión'}
          </button>
          <Link
            to={backHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold"
          >
            Volver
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
              {moduleId === 'express'
                ? 'Reto Express 5 min'
                : reviewIdsParam
                  ? 'Repaso de errores y marcadas'
                  : mod?.name ?? 'Práctica'}
              {partFilter ? ` · Parte ${partFilter}` : ''}
            </div>
            <div className="text-xs text-[#57534E] dark:text-[#A8A29E] font-mono">
              Pregunta {index + 1} de {questions.length} · Aciertos: {correctCount}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setScratchpadOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
              scratchpadOpen
                ? 'border-[#181614] bg-[#181614] text-[#F8F6F1] dark:border-[#F4F1EA] dark:bg-[#F4F1EA] dark:text-[#11100F]'
                : 'border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] hover:border-[#181614]/40'
            }`}
            title="Abrir bloc de apuntes y calculadora rápida"
          >
            <NotebookPen className="w-3.5 h-3.5" />
            <span>Apuntes</span>
          </button>
          <button
            onClick={() => {
              if (!shuffleEnabled) setShuffleSeed(Date.now());
              setShuffleEnabled((v) => !v);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
              shuffleEnabled
                ? 'border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD]'
                : 'border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19]'
            }`}
            title="Mezclar orden de preguntas y opciones A–D"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>{shuffleEnabled ? 'Mezcla ON' : 'Mezclar'}</span>
          </button>
          <button
            onClick={() => setFocusMode((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] text-xs font-semibold hover:border-[#1D4ED8] cursor-pointer"
            title="Alternar modo enfoque"
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{focusMode ? 'Salir enfoque' : 'Modo enfoque'}</span>
          </button>
          <div className="w-full sm:w-32 h-2 rounded-full bg-[#E7E2DA] dark:bg-[#2E2C29] overflow-hidden">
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

      <div className="flex items-center justify-between gap-3 pt-2">
        <button
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center justify-center flex-1 sm:flex-none gap-1.5 px-4 py-2.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] text-sm font-semibold disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Anterior
        </button>

        <button
          onClick={handleNext}
          className="inline-flex items-center justify-center flex-1 sm:flex-none gap-1.5 px-5 py-2.5 rounded-lg bg-[#181614] dark:bg-[#F4F1EA] text-[#F8F6F1] dark:text-[#11100F] hover:bg-[#1D4ED8] dark:hover:bg-[#93C5FD] text-sm font-semibold cursor-pointer transition-colors"
        >
          {index < questions.length - 1 ? 'Siguiente' : 'Ver resumen'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <ScratchpadDrawer
        open={scratchpadOpen}
        onClose={() => setScratchpadOpen(false)}
        moduleName={mod?.name}
      />
    </div>
  );
}
