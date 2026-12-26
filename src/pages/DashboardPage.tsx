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
    <article className="group rounded-xl border border-[#E5E0D8] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-5 flex flex-col justify-between gap-4 hover:border-[#C8C0B4] dark:hover:border-[#3F3B36] hover:shadow-[0_6px_18px_-10px_rgba(24,22,20,0.14)] transition-all">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 min-h-[22px]">
          <span className="text-[11px] font-medium text-[#78716C] dark:text-[#A39E96]">
            {mod.category === 'generica'
              ? `Genérica · ${mod.officialQuestionCount} preg.`
              : `Específica · ${mod.officialMinutes} min`}
          </span>
          {stats.estimatedScore !== null ? (
            <ScoreBadge score={stats.estimatedScore} isEnglish={isEnglish} />
          ) : (
            <span className="text-[11px] font-medium text-[#A8A29E] dark:text-[#78716C]">
              Sin iniciar
            </span>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-start gap-2.5">
            <span className="w-8 h-8 rounded-lg bg-[#F3F0EA] dark:bg-[#24221F] text-[#3F3B36] dark:text-[#D6D1C9] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4" />
            </span>
            <div className="min-w-0 pt-0.5">
              <h3 className="font-sans text-[16px] font-semibold tracking-[-0.015em] leading-snug text-[#181614] dark:text-[#F4F1EA]">
                {mod.name}
              </h3>
              {mod.editionNote && (
                <p className="text-[11px] font-medium text-[#1D4ED8] dark:text-[#93C5FD] mt-0.5">
                  {mod.editionNote}
                </p>
              )}
            </div>
          </div>
          <p className="text-[12.5px] leading-relaxed text-[#57534E] dark:text-[#A39E96] line-clamp-2 pt-0.5">
            {mod.description}
          </p>
        </div>

        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#57534E] dark:text-[#A39E96]">
            <span>
              {isEssay
                ? `${stats.answered} ensayo(s)`
                : `${stats.answered}/${stats.totalQuestions} preg.`}
            </span>
            <span>{isEssay ? `${mod.officialMinutes} min` : `${coveragePct}%`}</span>
          </div>
          <div className="h-1 rounded-full bg-[#ECE7DD] dark:bg-[#2B2926] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] transition-all duration-300"
              style={{ width: `${coveragePct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#ECE7DD] dark:border-[#262421]">
        <Link
          to={primaryHref}
          className="text-xs font-medium text-[#57534E] dark:text-[#A39E96] hover:text-[#181614] dark:hover:text-[#F4F1EA] underline-offset-4 hover:underline whitespace-nowrap"
        >
          {isEssay ? 'Abrir taller' : isEnglish ? 'Ruta A1–B2' : 'Guía y mapa'}
        </Link>
        <Link
          to={practiceHref}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap bg-[#181614] text-[#F8F6F1] hover:bg-[#1D4ED8] dark:bg-[#F4F1EA] dark:text-[#11100F] dark:hover:bg-[#93C5FD] transition-colors"
        >
          {isEssay ? 'Escribir' : 'Practicar'}
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </article>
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

  const dailyGoalPct = Math.min(100, Math.round((todayQuestionsCount / Math.max(1, dailyGoal)) * 100));

  return (
    <div className="space-y-10">
      {/* Editorial Masthead */}
      <section className="grid lg:grid-cols-12 gap-8 pb-9 border-b border-[#DFD9CE] dark:border-[#2B2926] items-start">
        <div className="lg:col-span-7 space-y-5 pt-1">
          <div className="text-xs font-medium text-[#57534E] dark:text-[#A39E96]">
            Saber Pro Colombia · Todas las carreras · Código abierto MIT
          </div>
          <h1 className="font-sans text-3xl sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.12] text-[#181614] dark:text-[#F4F1EA]">
            Prepara el Saber Pro gratis, a tu ritmo y para tu carrera.
          </h1>
          <p className="text-[15px] sm:text-base text-[#57534E] dark:text-[#A39E96] leading-relaxed max-w-2xl">
            Cuaderno de práctica abierto con los{' '}
            <strong className="text-[#181614] dark:text-[#F4F1EA]">5 módulos genéricos</strong> y{' '}
            <strong className="text-[#181614] dark:text-[#F4F1EA]">
              {SPECIFIC_MODULES.length} específicos
            </strong>{' '}
            por área: <span className="font-mono font-medium text-[#181614] dark:text-[#F4F1EA]">{ALL_QUESTIONS.length}</span>{' '}
            preguntas originales, inglés A1–B2 con audio de pronunciación, simulacros cronometrados y
            taller de ensayo.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 pt-1">
            <Link
              to="/diagnostico"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#181614] dark:bg-[#F4F1EA] text-[#F8F6F1] dark:text-[#11100F] hover:bg-[#1D4ED8] dark:hover:bg-[#93C5FD] text-sm font-semibold transition-colors"
            >
              <Compass className="w-4 h-4" />
              Diagnóstico rápido (25 min)
            </Link>
            <Link
              to="/simulacro"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] hover:border-[#181614]/40 dark:hover:border-[#F4F1EA]/30 text-sm font-semibold transition-colors"
            >
              <Timer className="w-4 h-4" />
              Simulacro cronometrado
            </Link>
          </div>
          <p className="hidden sm:block text-xs font-mono text-[#78716C] dark:text-[#78716C]">
            Tip: presiona <kbd className="px-1.5 py-0.5 rounded border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] text-[#181614] dark:text-[#F4F1EA]">Ctrl+K</kbd> para buscar cualquier tema, fórmula o palabra en inglés.
          </p>
        </div>

        {/* Single unified editorial status ledger */}
        <aside className="lg:col-span-5 rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] divide-y divide-[#DFD9CE] dark:divide-[#2B2926]">
          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#57534E] dark:text-[#A39E96]">
                  Puntaje global estimado
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="font-mono text-3xl font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
                    {globalEstimatedScore ?? '—'}
                  </span>
                  <span className="font-mono text-xs text-[#57534E] dark:text-[#A39E96]">/ 300</span>
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#57534E] dark:text-[#A39E96]">
                  Dominio total
                </div>
                <div className="font-mono text-xl font-bold mt-1">{overallMasteryPercent}%</div>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 rounded-full bg-[#ECE7DD] dark:bg-[#2B2926] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#047857] transition-all"
                  style={{ width: `${overallMasteryPercent}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] font-mono text-[#57534E] dark:text-[#A39E96]">
                <span>{totalAnsweredQuestions}/{ALL_QUESTIONS.length} preguntas ({MODULES_META.length} mód.)</span>
                <span>{progress.flashcardsMastered.length}/60 flashcards</span>
              </div>
            </div>
          </div>

          <div className="p-4 sm:px-5 sm:py-4 space-y-1">
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#57534E] dark:text-[#A39E96]">
              Siguiente paso sugerido
            </div>
            {errorQueueIds.length > 0 ? (
              <Link
                to="/errores"
                className="flex items-center justify-between gap-2 text-sm font-semibold text-[#BE123C] dark:text-rose-300 hover:underline pt-0.5"
              >
                <span className="flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  Repasar {errorQueueIds.length} error(es) pendiente(s)
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            ) : weakestSuggestion && weakestMod ? (
              <Link
                to={`/practica/${weakestSuggestion.moduleId}?afirmacion=${weakestSuggestion.afirmacionId}`}
                className="flex items-center justify-between gap-2 text-sm font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:underline pt-0.5"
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
                className="flex items-center justify-between gap-2 text-sm font-semibold text-[#0369A1] dark:text-sky-300 hover:underline pt-0.5"
              >
                <span>Retomar la Ruta de Inglés A1–B2</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            )}
          </div>

          <div className="p-4 sm:px-5 sm:py-4 space-y-3">
            <div className="grid grid-cols-3 gap-3 text-left">
              <div>
                <div className="text-[10.5px] font-mono uppercase text-[#57534E] dark:text-[#A39E96] flex items-center gap-1">
                  <Flame className="w-3 h-3 text-[#B45309] dark:text-amber-400" />
                  Racha
                </div>
                <div className="font-mono text-sm font-bold mt-0.5">{currentStreak} d.</div>
              </div>
              <div>
                <div className="text-[10.5px] font-mono uppercase text-[#57534E] dark:text-[#A39E96]">
                  Meta hoy
                </div>
                <div className="font-mono text-sm font-bold mt-0.5">
                  {todayQuestionsCount}/{dailyGoal}
                </div>
                <div className="h-1 rounded-full bg-[#ECE7DD] dark:bg-[#2B2926] overflow-hidden mt-1">
                  <div
                    className="h-full bg-[#047857] rounded-full transition-all"
                    style={{ width: `${dailyGoalPct}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="text-[10.5px] font-mono uppercase text-[#57534E] dark:text-[#A39E96]">
                  Examen
                </div>
                <div className="font-mono text-sm font-bold mt-0.5">
                  {daysUntilExam === null
                    ? '—'
                    : daysUntilExam > 0
                      ? `${daysUntilExam} d.`
                      : daysUntilExam === 0
                        ? 'Hoy'
                        : 'Pasada'}
                </div>
              </div>
            </div>
            <Link
              to="/progreso"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#181614] dark:text-[#F4F1EA] hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors"
            >
              Ver reporte y exportar (PDF / PNG / CSV / MD)
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </aside>
      </section>

      {/* Hairline Utility Index (no 3 boxy cards) */}
      <section className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DFD9CE] dark:divide-[#2B2926] border-b border-[#DFD9CE] dark:border-[#2B2926] pb-8">
        <div className="py-4 md:py-0 md:pr-7 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#181614] dark:text-[#F4F1EA]">
            <Calendar className="w-3.5 h-3.5 text-[#57534E] dark:text-[#A39E96]" />
            <span>Calendario 2027</span>
          </div>
          <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A39E96]">
            Preinscripción 2027-1 hasta el <strong className="text-[#181614] dark:text-[#F4F1EA]">12 feb</strong>. Fija tu fecha objetivo:
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setExamDate('2027-05-23')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold border cursor-pointer transition-colors ${
                examDate === '2027-05-23'
                  ? 'bg-[#181614] text-[#F8F6F1] border-[#181614] dark:bg-[#F4F1EA] dark:text-[#11100F] dark:border-[#F4F1EA]'
                  : 'bg-white dark:bg-[#191816] border-[#DFD9CE] dark:border-[#2B2926] hover:border-[#181614]/40'
              }`}
            >
              {examDate === '2027-05-23' ? '✓ 23 may 2027' : '23 may 2027'}
            </button>
            <button
              onClick={() => setExamDate('2027-10-10')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold border cursor-pointer transition-colors ${
                examDate === '2027-10-10'
                  ? 'bg-[#181614] text-[#F8F6F1] border-[#181614] dark:bg-[#F4F1EA] dark:text-[#11100F] dark:border-[#F4F1EA]'
                  : 'bg-white dark:bg-[#191816] border-[#DFD9CE] dark:border-[#2B2926] hover:border-[#181614]/40'
              }`}
            >
              {examDate === '2027-10-10' ? '✓ 10 oct 2027' : '10 oct 2027'}
            </button>
          </div>
          <Link
            to="/calendario"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#181614] dark:text-[#F4F1EA] hover:text-[#1D4ED8] dark:hover:text-[#93C5FD]"
          >
            Fechas, plan semanal (.ics) y calculadora
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="py-4 md:py-0 md:px-7 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#181614] dark:text-[#F4F1EA]">
            <Swords className="w-3.5 h-3.5 text-[#57534E] dark:text-[#A39E96]" />
            <span>Práctica rápida</span>
          </div>
          <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A39E96]">
            Reta a tus compañeros por enlace sin cuentas o repasa 5 preguntas al azar con opciones mezcladas.
          </p>
          <div className="flex flex-wrap gap-2 pt-0.5">
            <Link
              to="/reto"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#181614] dark:bg-[#F4F1EA] text-[#F8F6F1] dark:text-[#11100F] hover:bg-[#1D4ED8] dark:hover:bg-[#93C5FD] text-xs font-semibold transition-colors"
            >
              <Swords className="w-3.5 h-3.5" />
              Reto por enlace
            </Link>
            <Link
              to="/practica/express?shuffle=1&limit=5"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] hover:border-[#181614]/40 text-xs font-semibold transition-colors"
            >
              <Zap className="w-3.5 h-3.5 text-[#57534E] dark:text-[#A39E96]" />
              Express 5 min
            </Link>
          </div>
        </div>

        <div className="py-4 md:py-0 md:pl-7 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#181614] dark:text-[#F4F1EA]">
            <GitPullRequest className="w-3.5 h-3.5 text-[#57534E] dark:text-[#A39E96]" />
            <span>Comunidad abierta</span>
          </div>
          <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A39E96]">
            ¿Quieres aportar preguntas originales de tu carrera sin tocar código? Usa el editor visual guiado.
          </p>
          <Link
            to="/contribuir"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#181614] dark:text-[#F4F1EA] hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] pt-1"
          >
            Abrir Creador Visual de Preguntas
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </section>

      {/* Career Selector (clean unboxed typographic band) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-sans text-xl font-bold tracking-[-0.02em]">
              Adapta el plan a tu carrera
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A39E96]">
              Filtra módulos específicos recomendados para el diagnóstico y el simulacro.
            </p>
          </div>
          <span className="font-mono text-xs text-[#57534E] dark:text-[#A39E96]">
            Perfil activo: <strong className="text-[#181614] dark:text-[#F4F1EA]">{activeCareer.shortName}</strong>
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
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#181614] text-[#F8F6F1] border-[#181614] dark:bg-[#F4F1EA] dark:text-[#11100F] dark:border-[#F4F1EA] font-semibold'
                    : 'bg-white dark:bg-[#191816] border-[#DFD9CE] dark:border-[#2B2926] hover:border-[#181614]/40 dark:hover:border-[#F4F1EA]/30'
                }`}
              >
                <span>{c.shortName}</span>
                {c.specificModules.length > 0 && (
                  <span
                    className={`text-[10px] font-mono px-1 py-0.2 rounded ${
                      active ? 'opacity-80' : 'text-[#57534E] dark:text-[#A39E96]'
                    }`}
                  >
                    +{c.specificModules.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#57534E] dark:text-[#A39E96]">{activeCareer.description}</p>

        {careerId === 'personalizado' && (
          <div className="pt-3 border-t border-[#DFD9CE] dark:border-[#2B2926] space-y-2.5">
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
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border cursor-pointer disabled:opacity-40 transition-colors ${
                      picked
                        ? 'bg-[#047857] text-white border-[#047857]'
                        : 'bg-white dark:bg-[#191816] border-[#DFD9CE] dark:border-[#2B2926]'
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#DFD9CE] dark:border-[#2B2926]">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-[-0.025em]">
              Competencias Genéricas
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#A39E96]">
              Obligatorias para todos los pregrados · 100% del puntaje global (0–300, 4h 20m reales).
            </p>
          </div>
          <span className="font-mono text-xs text-[#57534E] dark:text-[#A39E96]">5 módulos</span>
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
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2 border-b border-[#DFD9CE] dark:border-[#2B2926]">
            <div>
              <h2 className="font-sans text-2xl font-bold tracking-[-0.025em]">
                Específicos — {activeCareer.shortName}
              </h2>
              <p className="text-sm text-[#57534E] dark:text-[#A39E96]">
                Alineados con tu área de formación (+1h 15m cada uno en el examen real).
              </p>
            </div>
            <span className="font-mono text-xs text-[#57534E] dark:text-[#A39E96]">
              {activeSpecificMetas.length} recomendado(s)
            </span>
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
        <div className="flex flex-wrap items-end justify-between gap-3 pb-2 border-b border-[#DFD9CE] dark:border-[#2B2926]">
          <div>
            <h2 className="font-sans text-2xl font-bold tracking-[-0.025em]">
              Catálogo de Módulos Específicos
            </h2>
            <p className="text-sm text-[#57534E] dark:text-[#A39E96]">
              Ingeniería, Administración, Economía, Contaduría, Derecho, Salud y Educación.
            </p>
          </div>
          {activeSpecificMetas.length > 0 && (
            <button
              onClick={() => setShowAllSpecifics((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] text-xs font-semibold cursor-pointer hover:border-[#181614]/40"
            >
              {showAllSpecifics ? (
                <>
                  Ocultar catálogo <ChevronUp className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  Explorar los {SPECIFIC_MODULES.length} módulos <ChevronDown className="w-3.5 h-3.5" />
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

      {/* Open Source Colophon */}
      <section className="border-t border-[#DFD9CE] dark:border-[#2B2926] pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2 font-sans text-lg font-bold tracking-[-0.02em]">
            <GitPullRequest className="w-4 h-4 text-[#57534E] dark:text-[#A39E96]" />
            <span>¿Falta tu carrera o quieres sumar nuevas preguntas?</span>
          </div>
          <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A39E96]">
            SaberPro Open se mantiene bajo <strong>Licencia MIT</strong>. Cualquier estudiante o
            docente puede aportar preguntas originales mediante Pull Request.
          </p>
        </div>
        <a
          href="https://github.com/Alejandro11R/saberpro-open/blob/main/CONTRIBUTING.md"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] hover:border-[#1D4ED8] text-xs sm:text-sm font-semibold shrink-0 transition-colors"
        >
          Cómo contribuir
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>
    </div>
  );
}
