import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Building2,
  Calculator,
  Calendar,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Compass,
  Cpu,
  ExternalLink,
  Flame,
  FlaskConical,
  Gavel,
  GitPullRequest,
  GraduationCap,
  HeartPulse,
  Landmark,
  Languages,
  PenLine,
  Scale,
  Sparkles,
  Swords,
  Timer,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import { CAREER_MAP, CAREER_PROFILES } from '../data/careers';
import {
  GENERIC_MODULES,
  getAfirmacionShortLabel,
  MODULE_MAP,
  MODULES_META,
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
  Building2,
  Landmark,
  Gavel,
  HeartPulse,
  GraduationCap,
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
    careerId,
    customSpecifics,
    activeSpecificModules,
    setCareerProfile,
    toggleCustomSpecific,
    globalEstimatedScore,
    totalAnsweredQuestions,
    overallMasteryPercent,
    errorQueueIds,
    weakestSuggestion,
    currentStreak,
    todayQuestionsCount,
    dailyGoal,
    daysUntilExam,
    examDate,
    setExamDate,
    progress,
  } = useProgress();

  const [showAllSpecifics, setShowAllSpecifics] = useState(activeSpecificModules.length === 0);
  const activeCareer = CAREER_MAP[careerId] ?? CAREER_MAP['solo-genericas'];
  const weakestMod = weakestSuggestion ? MODULE_MAP[weakestSuggestion.moduleId] : null;
  const activeSpecificMetas = activeSpecificModules
    .map((id) => MODULE_MAP[id])
    .filter((m): m is ModuleMeta => Boolean(m));

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD]">
              <Sparkles className="w-3.5 h-3.5" />
              Open Source (MIT) · Todas las carreras en Colombia
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Prepara el Saber Pro gratis, sin registro y para tu carrera.
            </h1>
            <p className="text-sm sm:text-base text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
              Entrena los <strong>5 módulos genéricos obligatorios</strong> y explora{' '}
              <strong>{SPECIFIC_MODULES.length} módulos específicos</strong> por área con{' '}
              <span className="font-mono font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
                {ALL_QUESTIONS.length}
              </span>{' '}
              preguntas 100% originales, ruta guiada de Inglés A1–B2, 60 flashcards, simulacros
              cronometrados y taller de ensayo.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/diagnostico"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold shadow-sm transition-colors"
              >
                <Compass className="w-4 h-4" />
                Diagnóstico rápido (25 min)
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
                <span>Banco dominado ({MODULES_META.length} mód.)</span>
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

      {/* Compact Streak / Daily Goal / Countdown strip */}
      <section className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-5 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[#B45309]/12 text-[#B45309] dark:text-amber-400 flex items-center justify-center">
              <Flame className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <div className="text-[11px] text-[#57534E] dark:text-[#A8A29E]">Racha actual</div>
              <div className="font-mono font-bold">{currentStreak} día(s)</div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 min-w-[190px]">
            <div className="flex-1 space-y-1">
              <div className="flex justify-between text-[11px] text-[#57534E] dark:text-[#A8A29E]">
                <span>Meta de hoy</span>
                <span className="font-mono font-bold text-[#1C1917] dark:text-[#F5F2EB]">
                  {todayQuestionsCount}/{dailyGoal}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-[#E7E2DA] dark:bg-[#2E2C29] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#047857] transition-all"
                  style={{ width: `${Math.min(100, Math.round((todayQuestionsCount / Math.max(1, dailyGoal)) * 100))}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD] flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </span>
            <div className="leading-tight">
              <div className="text-[11px] text-[#57534E] dark:text-[#A8A29E]">Fecha Saber Pro</div>
              <div className="font-mono font-bold text-xs sm:text-sm">
                {daysUntilExam === null
                  ? 'Sin definir'
                  : daysUntilExam > 0
                    ? `Faltan ${daysUntilExam} día(s)`
                    : daysUntilExam === 0
                      ? '¡Es hoy!'
                      : 'Fecha pasada'}
              </div>
            </div>
          </div>
        </div>

        <Link
          to="/progreso"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] hover:border-[#1D4ED8] text-xs font-semibold whitespace-nowrap shrink-0"
        >
          Ver reporte y exportar (PDF / PNG / CSV)
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>

      {/* Anchored 2027 Calendar, Challenge & Builder strip */}
      <section className="grid md:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
              <Calendar className="w-4 h-4" />
              <span>Calendario Saber Pro 2027</span>
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
              Preinscripción 2027-1 abierta hasta el <strong>12 feb</strong>. Fija tu fecha en 1 clic:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                onClick={() => setExamDate('2027-05-23')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer transition-colors ${
                  examDate === '2027-05-23'
                    ? 'bg-[#047857] text-white border-[#047857]'
                    : 'bg-[#FAF8F5] dark:bg-[#161513] border-[#E7E2DA] dark:border-[#2E2C29] hover:border-[#1D4ED8]'
                }`}
              >
                {examDate === '2027-05-23' ? '✓ 23 may 2027' : 'Fijar 23 may'}
              </button>
              <button
                onClick={() => setExamDate('2027-10-10')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer transition-colors ${
                  examDate === '2027-10-10'
                    ? 'bg-[#047857] text-white border-[#047857]'
                    : 'bg-[#FAF8F5] dark:bg-[#161513] border-[#E7E2DA] dark:border-[#2E2C29] hover:border-[#1D4ED8]'
                }`}
              >
                {examDate === '2027-10-10' ? '✓ 10 oct 2027' : 'Fijar 10 oct'}
              </button>
            </div>
          </div>
          <Link
            to="/calendario"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:underline"
          >
            Calendario, checklist y calculadora
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#6D28D9] dark:text-violet-300">
              <Swords className="w-4 h-4" />
              <span>Reto grupal y Express 5 min</span>
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
              Compite con tus compañeros por enlace sin cuentas o haz un repaso rápido con opciones mezcladas.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/reto"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-xs font-semibold"
            >
              <Swords className="w-3.5 h-3.5" />
              Reto por enlace
            </Link>
            <Link
              to="/practica/express?shuffle=1&limit=5"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] hover:border-[#1D4ED8] text-xs font-semibold"
            >
              <Zap className="w-3.5 h-3.5 text-[#B45309]" />
              Express 5 min
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#047857] dark:text-emerald-300">
              <GitPullRequest className="w-4 h-4" />
              <span>Aporta sin saber programar</span>
            </div>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
              Redacta una pregunta original de tu carrera con vista previa en vivo y envíala a la comunidad MIT.
            </p>
          </div>
          <Link
            to="/contribuir"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] dark:text-emerald-300 hover:underline"
          >
            Abrir Creador Visual de Preguntas
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Career selector */}
      <section className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold tracking-tight">Elige tu carrera o área</h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
              Adapta tus módulos específicos recomendados, el diagnóstico rápido y el simulacro real.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
            Activo: {activeCareer.shortName}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {CAREER_PROFILES.map((c) => {
            const active = careerId === c.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setCareerProfile(c.id);
                  if (c.specificModules.length > 0) setShowAllSpecifics(false);
                  else setShowAllSpecifics(true);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8] shadow-xs'
                    : 'bg-[#FAF8F5] dark:bg-[#161513] border-[#E7E2DA] dark:border-[#2E2C29] hover:border-[#1D4ED8]/60'
                }`}
              >
                <span>{c.shortName}</span>
                {c.specificModules.length > 0 && (
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full ${
                      active ? 'bg-white/20 text-white' : 'bg-black/5 dark:bg-white/10'
                    }`}
                  >
                    +{c.specificModules.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{activeCareer.description}</p>

        {careerId === 'personalizado' && (
          <div className="pt-2 border-t border-[#E7E2DA] dark:border-[#2E2C29] space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">Selecciona hasta 3 módulos específicos:</span>
              <span className="font-mono text-[#1D4ED8] dark:text-[#93C5FD]">
                {customSpecifics.length}/3 elegidos
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SPECIFIC_MODULES.map((m) => {
                const picked = customSpecifics.includes(m.id);
                const disabled = !picked && customSpecifics.length >= 3;
                return (
                  <button
                    key={m.id}
                    disabled={disabled}
                    onClick={() => toggleCustomSpecific(m.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer disabled:opacity-40 transition-colors ${
                      picked
                        ? 'bg-[#047857] text-white border-[#047857]'
                        : 'bg-[#FAF8F5] dark:bg-[#161513] border-[#E7E2DA] dark:border-[#2E2C29]'
                    }`}
                  >
                    {m.shortName}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Generic Modules */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">
            Competencias Genéricas (5 — Todas las carreras)
          </h2>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
            Obligatorias para todos los pregrados. Definen el 100% de tu Puntaje Global de 0 a 300 (4h 20m en examen real).
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GENERIC_MODULES.map((m) => (
            <ModuleCard key={m.id} mod={m} />
          ))}
        </div>
      </section>

      {/* Active Career Specific Modules */}
      {activeSpecificMetas.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Específicos recomendados — {activeCareer.shortName} ({activeSpecificMetas.length})
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
              Módulos alineados con tu área de conocimiento (+1h 15m cada uno en el examen real).
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeSpecificMetas.map((m) => (
              <ModuleCard key={m.id} mod={m} />
            ))}
          </div>
        </section>
      )}

      {/* All Specific Modules explorer */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight">
              Catálogo de Módulos Específicos ({SPECIFIC_MODULES.length})
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
              Ingeniería, Administración, Economía, Contaduría, Derecho, Salud y Educación.
            </p>
          </div>
          {activeSpecificMetas.length > 0 && (
            <button
              onClick={() => setShowAllSpecifics((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] text-xs font-semibold cursor-pointer hover:border-[#1D4ED8]/60"
            >
              {showAllSpecifics ? (
                <>
                  Ocultar catálogo completo <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Ver los {SPECIFIC_MODULES.length} módulos <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>

        {(showAllSpecifics || activeSpecificMetas.length === 0) && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SPECIFIC_MODULES.map((m) => (
              <ModuleCard key={m.id} mod={m} />
            ))}
          </div>
        )}
      </section>

      {/* Open Source CTA */}
      <section className="rounded-3xl border border-[#1D4ED8]/25 bg-[#1D4ED8]/[0.05] dark:bg-[#1D4ED8]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
            <GitPullRequest className="w-5 h-5" />
            <span>¿Falta tu carrera o quieres sumar más preguntas?</span>
          </div>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#D6D3D1]">
            SaberPro Open es código abierto bajo <strong>Licencia MIT</strong>. Cualquier estudiante o docente puede aportar preguntas originales o módulos nuevos mediante Pull Request.
          </p>
        </div>
        <a
          href="https://github.com/Alejandro11R/saberpro-open/blob/main/CONTRIBUTING.md"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-semibold shrink-0"
        >
          Cómo contribuir
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
}
