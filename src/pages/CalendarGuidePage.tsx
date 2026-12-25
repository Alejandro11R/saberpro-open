import { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  Info,
  SlidersHorizontal,
  Square,
  Target,
} from 'lucide-react';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import {
  CALENDAR_2027_CYCLES,
  EXAM_CHECKLIST_ITEMS,
  KEY_FACTS_2027,
  LAST_VERIFIED_DATE,
} from '../data/calendar2027';
import {
  calculateGlobalScore,
  getEnglishCEFR,
  getPerformanceLevel,
  getPerformanceLevelLabel,
} from '../lib/scoring';
import { ModuleId } from '../types/saberpro';

const CHECKLIST_STORAGE_KEY = 'saberpro-open:exam-checklist:v1';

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
  const { examDate, setExamDate, daysUntilExam, getModuleStats } = useProgress();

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
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Calendario Saber Pro 2027, Guía y Calculadora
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
                  <h2 className="text-lg font-extrabold tracking-tight">{cycle.name}</h2>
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

      {/* Global Score Simulator */}
      <section className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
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
