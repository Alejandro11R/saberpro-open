import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  Info,
  SlidersHorizontal,
  Square,
  Target,
} from 'lucide-react';
import { trackEvent } from '../components/AnalyticsTracker';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import {
  CALENDAR_2027_CYCLES,
  EXAM_CHECKLIST_ITEMS,
  KEY_FACTS_2027,
  LAST_VERIFIED_DATE,
} from '../data/calendar2027';
import { CAREER_MAP } from '../data/careers';
import {
  calculateGlobalScore,
  getEnglishCEFR,
  getPerformanceLevel,
  getPerformanceLevelLabel,
} from '../lib/scoring';
import { downloadTextFile } from '../lib/storage';
import { generateStudyPlan, generateStudyPlanIcs } from '../lib/studyPlan';
import { ModuleId } from '../types/saberpro';

const CHECKLIST_STORAGE_KEY = 'saberpro-open:exam-checklist:v1';
const PLAN_DONE_STORAGE_KEY = 'saberpro-open:study-plan-done:v1';

const CALC_MODULES: { id: ModuleId; label: string; short: string; color: string }[] = [
  { id: 'lectura-critica', label: 'Lectura Crítica', short: 'Lectura Crítica', color: '#1D4ED8' },
  {
    id: 'razonamiento-cuantitativo',
    label: 'Razonamiento Cuantitativo',
    short: 'Cuantitativo',
    color: '#0F766E',
  },
  {
    id: 'competencias-ciudadanas',
    label: 'Competencias Ciudadanas',
    short: 'Ciudadanas',
    color: '#7C3AED',
  },
  {
    id: 'comunicacion-escrita',
    label: 'Comunicación Escrita',
    short: 'Com. Escrita',
    color: '#B45309',
  },
  { id: 'ingles', label: 'Inglés (MCER)', short: 'Inglés', color: '#0369A1' },
];

export function CalendarGuidePage() {
  const {
    careerId,
    activeSpecificModules,
    examDate,
    setExamDate,
    daysUntilExam,
    getModuleStats,
  } = useProgress();
  const [searchParams] = useSearchParams();
  const activeCareer = CAREER_MAP[careerId] ?? CAREER_MAP['solo-genericas'];

  const [daysPerWeek, setDaysPerWeek] = useState<3 | 4 | 5>(4);
  const [studyHour, setStudyHour] = useState<number>(19);
  const [showAllWeeks, setShowAllWeeks] = useState(false);
  const [icsToast, setIcsToast] = useState<string | null>(null);
  const [doneSessionIds, setDoneSessionIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(PLAN_DONE_STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (searchParams.get('focus') === 'plan' || searchParams.get('tab') === 'plan') {
      const timer = window.setTimeout(() => {
        document.getElementById('plan-semanal')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [searchParams]);

  const toggleSessionDone = (id: string) => {
    setDoneSessionIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(PLAN_DONE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const moduleScores = useMemo<Partial<Record<ModuleId, number | null>>>(
    () => ({
      'lectura-critica': getModuleStats('lectura-critica').estimatedScore,
      'razonamiento-cuantitativo': getModuleStats('razonamiento-cuantitativo').estimatedScore,
      'competencias-ciudadanas': getModuleStats('competencias-ciudadanas').estimatedScore,
      'comunicacion-escrita': getModuleStats('comunicacion-escrita').estimatedScore,
      ingles: getModuleStats('ingles').estimatedScore,
    }),
    [getModuleStats]
  );

  const studyPlan = useMemo(
    () =>
      generateStudyPlan({
        examDate,
        careerName: activeCareer.shortName,
        activeSpecifics: activeSpecificModules,
        moduleScores,
        daysPerWeek,
        studyHour,
      }),
    [examDate, activeCareer.shortName, activeSpecificModules, moduleScores, daysPerWeek, studyHour]
  );

  const handleDownloadIcs = () => {
    const ics = generateStudyPlanIcs(studyPlan);
    downloadTextFile('plan-estudio-saberpro.ics', ics, 'text/calendar;charset=utf-8');
    trackEvent('study_plan_ics_exported', { weeks: studyPlan.totalWeeks, daysPerWeek });
    setIcsToast(
      `Calendario descargado (${studyPlan.totalSessions} sesiones). Ábrelo o impórtalo en Google Calendar, Apple Calendar u Outlook.`
    );
    window.setTimeout(() => setIcsToast(null), 5000);
  };

  const [scores, setScores] = useState<Record<string, number>>({
    'lectura-critica': 160,
    'razonamiento-cuantitativo': 155,
    'competencias-ciudadanas': 165,
    'comunicacion-escrita': 150,
    ingles: 145,
  });

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const loadMyCurrentScores = () => {
    const next: Record<string, number> = { ...scores };
    for (const m of CALC_MODULES) {
      const est = getModuleStats(m.id).estimatedScore;
      if (est !== null) next[m.id] = est;
    }
    setScores(next);
  };

  const calcResult = useMemo(() => {
    const vals = CALC_MODULES.map((m) => scores[m.id] ?? 150);
    const global = calculateGlobalScore(vals) ?? 0;
    const lowest = [...CALC_MODULES].sort((a, b) => (scores[a.id] ?? 0) - (scores[b.id] ?? 0))[0];
    const boosted = Math.min(300, (scores[lowest.id] ?? 0) + 25);
    const deltaGlobal =
      Math.round((vals.reduce((a, b) => a + b, 0) + (boosted - (scores[lowest.id] ?? 0))) / 5) -
      global;
    return { global, level: getPerformanceLevel(global), lowest, boosted, deltaGlobal };
  }, [scores]);

  return (
    <div className="space-y-8">
      <div className="space-y-2 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD]">
          <Calendar className="w-3.5 h-3.5" />
          Calendario Colombia 2027 · Última verificación: {LAST_VERIFIED_DATE}
        </span>
        <h1 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
          Calendario Saber Pro 2027, Plan Semanal y Calculadora
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
          Fija tu convocatoria oficial en 1 clic para activar la cuenta regresiva en toda la app, revisa el checklist del día del examen y simula cómo impacta cada módulo en tu Puntaje Global.
        </p>
      </div>

      {/* Calendar Cards */}
      <section className="grid lg:grid-cols-2 gap-5">
        {CALENDAR_2027_CYCLES.map((cycle) => {
          const isSelected = examDate === cycle.examIsoDate;
          return (
            <div
              key={cycle.id}
              className={`rounded-3xl border p-6 space-y-5 transition-all bg-white dark:bg-[#1C1B19] ${
                isSelected
                  ? 'border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20'
                  : 'border-[#E7E2DA] dark:border-[#2E2C29]'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <span
                    className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                      cycle.id === '2027-1'
                        ? 'bg-[#B45309]/12 text-[#B45309] dark:text-amber-300'
                        : 'bg-[#0369A1]/10 text-[#0369A1] dark:text-sky-300'
                    }`}
                  >
                    {cycle.badge}
                  </span>
                  <h2 className="font-sans text-lg font-bold tracking-[-0.015em]">{cycle.name}</h2>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{cycle.statusNote}</p>
                </div>

                <button
                  onClick={() => setExamDate(cycle.examIsoDate)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-[#047857] text-white'
                      : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Fijada
                    </>
                  ) : (
                    <>
                      <Target className="w-3.5 h-3.5" />
                      Fijar {cycle.id === '2027-1' ? '23 may' : '10 oct'}
                    </>
                  )}
                </button>
              </div>

              <ol className="space-y-2.5">
                {cycle.milestones.map((m, i) => (
                  <li
                    key={i}
                    className={`rounded-xl px-3.5 py-2.5 border text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                      m.highlight
                        ? 'border-[#1D4ED8]/40 bg-[#1D4ED8]/[0.06] dark:bg-[#1D4ED8]/15'
                        : 'border-[#E7E2DA]/70 dark:border-[#2E2C29]/70 bg-[#FAF8F5] dark:bg-[#161513]'
                    }`}
                  >
                    <div>
                      <div className={`font-semibold ${m.highlight ? 'text-[#1D4ED8] dark:text-[#93C5FD]' : ''}`}>
                        {m.label}
                      </div>
                      {m.note && (
                        <div className="text-[11px] text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                          {m.note}
                        </div>
                      )}
                    </div>
                    <span className="font-mono font-bold whitespace-nowrap shrink-0 text-[#1C1917] dark:text-[#F5F2EB]">
                      {m.dateRange}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </section>

      <div className="rounded-2xl border border-[#B45309]/25 bg-[#B45309]/[0.06] dark:bg-amber-950/20 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#78350F] dark:text-amber-200">
        <span className="flex items-start gap-2">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Las fechas pueden ajustarse por resolución oficial del ICFES. Verifica siempre tu citación exacta en PRISMA y con la oficina de Saber Pro de tu universidad.
          </span>
        </span>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://prisma.icfes.gov.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold underline"
          >
            PRISMA <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://www.icfes.gov.co/evaluaciones-icfes/saber-pro/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold underline"
          >
            ICFES Saber Pro <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Weekly Personalized Study Plan + .ics Export */}
      <section
        id="plan-semanal"
        className="scroll-mt-24 rounded-2xl border border-[#E5E0D8] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-5 sm:p-7 space-y-5"
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-[#57534E] dark:text-[#A39E96]">
              <CalendarPlus className="w-4 h-4" />
              <span>Exportable a Google Calendar, Apple Calendar y Outlook</span>
            </div>
            <h2 className="font-sans text-xl font-bold tracking-[-0.02em]">
              Plan de estudio semanal personalizado
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A39E96] leading-relaxed">
              Armado para <strong>{activeCareer.shortName}</strong> en{' '}
              <span className="font-mono font-semibold text-[#181614] dark:text-[#F4F1EA]">
                {studyPlan.totalWeeks} semanas
              </span>{' '}
              ({studyPlan.totalSessions} sesiones con recordatorio 30 min antes). Prioriza tus
              módulos con menor puntaje estimado
              {studyPlan.examDateIso ? ` antes del ${studyPlan.examDateIso}.` : '.'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#181614] dark:bg-[#F4F1EA] text-[#F8F6F1] dark:text-[#11100F] hover:bg-[#1D4ED8] dark:hover:bg-[#93C5FD] text-xs sm:text-sm font-semibold shrink-0 cursor-pointer transition-colors"
          >
            <CalendarPlus className="w-4 h-4" />
            Descargar calendario (.ics)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1 pb-2 border-b border-[#ECE7DD] dark:border-[#262421]">
          <div className="flex items-center gap-2 text-xs">
            <span className="font-medium text-[#57534E] dark:text-[#A39E96]">Ritmo:</span>
            <div className="flex gap-1">
              {([3, 4, 5] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDaysPerWeek(d)}
                  className={`px-2.5 py-1 rounded-md font-mono text-xs font-semibold border cursor-pointer transition-colors ${
                    daysPerWeek === d
                      ? 'bg-[#181614] text-[#F8F6F1] border-[#181614] dark:bg-[#F4F1EA] dark:text-[#11100F] dark:border-[#F4F1EA]'
                      : 'bg-[#F8F6F1] dark:bg-[#141311] border-[#DFD9CE] dark:border-[#2B2926]'
                  }`}
                >
                  {d} d/sem
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs">
            <span className="font-medium text-[#57534E] dark:text-[#A39E96]">Hora:</span>
            <select
              value={studyHour}
              onChange={(e) => setStudyHour(Number(e.target.value))}
              className="rounded-md border border-[#DFD9CE] dark:border-[#2B2926] bg-[#F8F6F1] dark:bg-[#141311] px-2.5 py-1 font-mono text-xs font-semibold"
            >
              <option value={7}>07:00</option>
              <option value={15}>15:00</option>
              <option value={19}>19:00</option>
              <option value={21}>21:00</option>
            </select>
          </label>

          <span className="text-[11px] font-mono text-[#78716C] sm:ml-auto">
            Completadas: {doneSessionIds.filter((id) => studyPlan.weeks.some((w) => w.sessions.some((s) => s.id === id))).length}/{studyPlan.totalSessions}
          </span>
        </div>

        {icsToast && (
          <div className="rounded-lg border border-[#047857]/25 bg-[#047857]/8 px-3.5 py-2.5 text-xs font-medium text-[#047857] dark:text-emerald-300">
            {icsToast}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4">
          {(showAllWeeks ? studyPlan.weeks : studyPlan.weeks.slice(0, 4)).map((week) => (
            <div
              key={week.weekNumber}
              className="rounded-xl border border-[#E5E0D8] dark:border-[#2B2926] bg-[#FAF8F5] dark:bg-[#141311] p-4 space-y-3 min-w-0"
            >
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E5E0D8] dark:border-[#2B2926]">
                <div>
                  <div className="font-sans text-sm font-bold">Semana {week.weekNumber}</div>
                  <div className="text-[11px] text-[#57534E] dark:text-[#A39E96]">{week.phase}</div>
                </div>
                <span className="font-mono text-[10.5px] text-[#78716C]">
                  {week.sessions[0]?.dayLabel}
                </span>
              </div>
              <ul className="space-y-2">
                {week.sessions.map((s) => {
                  const done = doneSessionIds.includes(s.id);
                  return (
                    <li
                      key={s.id}
                      className={`rounded-lg border p-2.5 flex items-start gap-2.5 transition-colors ${
                        done
                          ? 'border-[#047857]/30 bg-[#047857]/[0.05] dark:bg-emerald-950/20'
                          : 'border-[#E5E0D8] dark:border-[#2B2926] bg-white dark:bg-[#191816]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleSessionDone(s.id)}
                        aria-label={`Marcar sesión ${s.title}`}
                        className="mt-0.5 shrink-0 cursor-pointer"
                      >
                        {done ? (
                          <CheckSquare className="w-4 h-4 text-[#047857] dark:text-emerald-400" />
                        ) : (
                          <Square className="w-4 h-4 text-[#78716C]" />
                        )}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-2">
                          <span
                            className={`text-xs font-semibold ${
                              done ? 'line-through opacity-70' : ''
                            }`}
                          >
                            {s.title}
                          </span>
                          <span className="font-mono text-[10.5px] text-[#78716C] shrink-0">
                            {s.dayLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#57534E] dark:text-[#A39E96] mt-0.5 line-clamp-2">
                          {s.focus}
                        </p>
                      </div>
                      <Link
                        to={s.route}
                        className="shrink-0 inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:underline pt-0.5"
                      >
                        Ir
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {studyPlan.weeks.length > 4 && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => setShowAllWeeks((v) => !v)}
              className="px-4 py-2 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-[#FAF8F5] dark:bg-[#141311] text-xs font-semibold hover:border-[#181614]/40 cursor-pointer"
            >
              {showAllWeeks
                ? 'Mostrar solo las primeras 4 semanas'
                : `Ver las ${studyPlan.weeks.length} semanas completas`}
            </button>
          </div>
        )}
      </section>

      {/* Global Score Simulator */}
      <section className="rounded-2xl border border-[#E5E0D8] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-sans text-xl font-bold tracking-[-0.02em] flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-[#1D4ED8]" />
              Calculadora de Puntaje Global (0–300)
            </h2>
            <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E] mt-0.5">
              El puntaje global es el promedio aritmético exacto de las 5 competencias genéricas.
            </p>
          </div>
          <button
            onClick={loadMyCurrentScores}
            className="px-3.5 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] hover:border-[#1D4ED8] text-xs font-semibold cursor-pointer"
          >
            Cargar mis puntajes estimados
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            {CALC_MODULES.map((m) => (
              <div key={m.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-semibold">{m.label}</span>
                  <span className="font-mono font-bold" style={{ color: m.color }}>
                    {scores[m.id]} / 300
                    {m.id === 'ingles' && ` · MCER ${getEnglishCEFR(scores[m.id])}`}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={300}
                  step={5}
                  value={scores[m.id]}
                  onChange={(e) =>
                    setScores((prev) => ({ ...prev, [m.id]: Number(e.target.value) }))
                  }
                  className="w-full accent-[#1D4ED8] cursor-pointer"
                  aria-label={`Puntaje esperado en ${m.label}`}
                />
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] p-6 text-center space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
              Puntaje global proyectado
            </div>
            <div className="text-5xl font-extrabold font-mono text-[#1D4ED8] dark:text-[#93C5FD]">
              {calcResult.global}
              <span className="text-base text-[#57534E]"> / 300</span>
            </div>
            <div className="flex justify-center">
              <ScoreBadge score={calcResult.global} />
            </div>
            <div className="text-xs text-[#57534E] dark:text-[#A8A29E] pt-2 border-t border-[#E7E2DA] dark:border-[#2E2C29] leading-relaxed">
              {getPerformanceLevelLabel(calcResult.level)} · Si subes{' '}
              <strong>{calcResult.lowest.short}</strong> a{' '}
              <span className="font-mono font-bold">{calcResult.boosted}</span>, tu global sube{' '}
              <span className="font-mono font-bold text-[#047857] dark:text-emerald-300">
                +{calcResult.deltaGlobal} pts
              </span>
              .
            </div>
            {daysUntilExam !== null && daysUntilExam > 0 && (
              <div className="text-[11px] font-mono text-[#1D4ED8] dark:text-[#93C5FD]">
                Te quedan {daysUntilExam} día(s) hasta tu examen fijado.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Key facts + Checklist */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 space-y-3">
          <h2 className="text-lg font-bold">Datos clave e incentivos</h2>
          {KEY_FACTS_2027.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 space-y-1"
            >
              <div className="text-sm font-bold text-[#1D4ED8] dark:text-[#93C5FD]">{f.title}</div>
              <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A8A29E]">{f.body}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold">Checklist del proceso y día del examen</h2>
            <span className="font-mono text-xs font-bold text-[#047857] dark:text-emerald-300">
              {checkedIds.length}/{EXAM_CHECKLIST_ITEMS.length}
            </span>
          </div>
          <div className="space-y-2">
            {EXAM_CHECKLIST_ITEMS.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#047857]/35 bg-[#047857]/[0.06] dark:bg-emerald-950/20'
                      : 'border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513]'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-4 h-4 text-[#047857] dark:text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-4 h-4 text-[#57534E] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <div className={`text-sm font-semibold ${checked ? 'line-through opacity-75' : ''}`}>
                      {item.label}
                    </div>
                    <div className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
                      {item.detail}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
