import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Calculator,
  ClipboardList,
  Compass,
  Cpu,
  FlaskConical,
  Languages,
  PenLine,
  Scale,
  Sparkles,
  Timer,
  TrendingUp,
} from 'lucide-react';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import {
  GENERIC_MODULES,
  getAfirmacionShortLabel,
  MODULE_MAP,
  SPECIFIC_MODULES,
} from '../data/modulesMeta';
import { ALL_QUESTIONS } from '../data/questions';
import { ModuleMeta } from '../types/saberpro';

const ICON_MAP: Record<string, typeof BookOpen> = {
  BookOpen,
  Calculator,
  Scale,
  PenLine,
  Languages,
  Cpu,
  ClipboardList,
  TrendingUp,
  FlaskConical,
};

function ModuleCard({ mod }: { mod: ModuleMeta }) {
  const { getModuleStats } = useProgress();
  const stats = getModuleStats(mod.id);
  const Icon = ICON_MAP[mod.icon] ?? BookOpen;
  const isEnglish = mod.id === 'ingles';
  const isEssay = mod.id === 'comunicacion-escrita';

  const primaryHref = isEssay ? '/ensayo' : isEnglish ? '/ingles' : `/modulo/${mod.id}`;
  const practiceHref = isEssay ? '/ensayo' : `/practica/${mod.id}`;
  const coveragePct =
    stats.totalQuestions > 0 ? Math.round((stats.answered / stats.totalQuestions) * 100) : 0;

  return (
    <div className="group rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 flex flex-col justify-between gap-4 hover:border-[#1D4ED8]/50 transition-all shadow-xs">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: mod.accentColor }}
          >
            <Icon className="w-5 h-5" />
          </div>
          {stats.estimatedScore !== null ? (
            <ScoreBadge score={stats.estimatedScore} isEnglish={isEnglish} />
          ) : (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-[#E7E2DA] dark:border-[#2E2C29] text-[#57534E] dark:text-[#A8A29E]">
              Sin iniciar
            </span>
          )}
        </div>

        <div>
          <h3 className="font-bold text-base tracking-tight">{mod.name}</h3>
          {mod.editionNote && (
            <p className="text-[11px] font-medium text-[#1D4ED8] dark:text-[#93C5FD] mt-0.5">
              {mod.editionNote}
            </p>
          )}
          <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A8A29E] mt-1.5 line-clamp-2">
            {mod.description}
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57534E] dark:text-[#A8A29E]">
            <span>
              {isEssay
                ? `${stats.answered} ensayo(s) guardado(s)`
                : `${stats.answered}/${stats.totalQuestions} preguntas`}
            </span>
            <span>{isEssay ? `${mod.officialMinutes} min` : `${coveragePct}% visto`}</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#E7E2DA] dark:bg-[#2E2C29] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${coveragePct}%`, backgroundColor: mod.accentColor }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <Link
          to={primaryHref}
          className="flex-1 text-center px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap border border-[#E7E2DA] dark:border-[#2E2C29] hover:border-[#1D4ED8]/60 transition-colors"
        >
          {isEssay ? 'Abrir taller' : isEnglish ? 'Ruta A1–B2' : 'Guía y mapa'}
        </Link>
        <Link
          to={practiceHref}
          className="flex-1 text-center px-2.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap bg-[#1D4ED8] hover:bg-[#1E40AF] text-white transition-colors"
        >
          {isEssay ? 'Escribir' : 'Practicar'}
        </Link>
      </div>
    </div>
  );
}

export function DashboardPage() {
  const {
    globalEstimatedScore,
    totalAnsweredQuestions,
    overallMasteryPercent,
    errorQueueIds,
    weakestSuggestion,
    progress,
  } = useProgress();

  const weakestMod = weakestSuggestion ? MODULE_MAP[weakestSuggestion.moduleId] : null;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD]">
              <Sparkles className="w-3.5 h-3.5" />
              Preparación gratuita · Ingeniería de Sistemas (Colombia)
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Domina el Saber Pro sin pagar cursos ni registrarte.
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
              Entrena los <strong>5 módulos genéricos</strong> y los{' '}
              <strong>4 específicos de Ingeniería de Sistemas</strong> con{' '}
              <span className="font-mono font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                {ALL_QUESTIONS.length}
              </span>{' '}
              preguntas 100% originales, ruta guiada de Inglés A1–B2, 60 flashcards, simulacros
              cronometrados y taller de ensayo argumentativo.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/diagnostico"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <Compass className="w-4 h-4" />
                Hacer diagnóstico rápido (25 min)
              </Link>
              <Link
                to="/simulacro"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] hover:border-[#1D4ED8] text-sm font-semibold transition-colors"
              >
                <Timer className="w-4 h-4" />
                Simulacro real cronometrado
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 lg:w-72 shrink-0">
            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] p-4">
              <div className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E]">
                Puntaje global estimado
              </div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold font-mono text-[#1D4ED8] dark:text-[#93C5FD]">
                  {globalEstimatedScore ?? '—'}
                </span>
                <span className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">/ 300</span>
              </div>
              <p className="text-[11px] text-[#57534E] dark:text-[#A8A29E] mt-1">
                {globalEstimatedScore !== null
                  ? 'Promedio orientativo de módulos genéricos practicados.'
                  : 'Responde un diagnóstico o quiz para calcularlo.'}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] p-4">
              <div className="flex items-center justify-between text-xs font-medium text-[#57534E] dark:text-[#A8A29E]">
                <span>Banco dominado</span>
                <span className="font-mono font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                  {overallMasteryPercent}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#E7E2DA] dark:bg-[#2E2C29] mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#047857] transition-all"
                  style={{ width: `${overallMasteryPercent}%` }}
                />
              </div>
              <p className="text-[11px] text-[#57534E] dark:text-[#A8A29E] mt-1.5 font-mono">
                {totalAnsweredQuestions}/{ALL_QUESTIONS.length} respondidas · {progress.flashcardsMastered.length}/60 flashcards
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] p-4">
              <div className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E]">
                Qué repasar hoy
              </div>
              {errorQueueIds.length > 0 ? (
                <Link
                  to="/errores"
                  className="mt-1.5 flex items-center justify-between gap-2 text-sm font-bold text-[#BE123C] dark:text-rose-300 hover:underline"
                >
                  <span className="flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    {errorQueueIds.length} error(es) pendiente(s)
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : weakestSuggestion && weakestMod ? (
                <Link
                  to={`/practica/${weakestSuggestion.moduleId}?afirmacion=${weakestSuggestion.afirmacionId}`}
                  className="mt-1.5 flex items-center justify-between gap-2 text-xs font-bold text-[#1D4ED8] dark:text-[#93C5FD] hover:underline"
                >
                  <span>
                    Reforzar {weakestMod.shortName}:{' '}
                    {getAfirmacionShortLabel(weakestSuggestion.moduleId, weakestSuggestion.afirmacionId)} (
                    {Math.round(weakestSuggestion.accuracy * 100)}%)
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              ) : (
                <Link
                  to="/ingles"
                  className="mt-1.5 flex items-center justify-between gap-2 text-xs font-bold text-[#0369A1] dark:text-sky-300 hover:underline"
                >
                  <span>Empieza por la Ruta de Inglés A1–B2</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Generic Modules */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Competencias Genéricas (5)</h2>
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
              Obligatorias para todas las carreras. Definen tu Puntaje Global de 0 a 300 (4h 20m en examen real).
            </p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GENERIC_MODULES.map((m) => (
            <ModuleCard key={m.id} mod={m} />
          ))}
        </div>
      </section>

      {/* Specific Modules */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            Módulos Específicos — Ingeniería de Sistemas (4)
          </h2>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
            Según la combinatoria que inscriba tu universidad, presentarás de 1 a 3 módulos (+1h 15m cada uno).
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SPECIFIC_MODULES.map((m) => (
            <ModuleCard key={m.id} mod={m} />
          ))}
        </div>
      </section>
    </div>
  );
}
