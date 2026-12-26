import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  History,
  Maximize2,
  Minimize2,
  Timer,
} from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import {
  getAfirmacionShortLabel,
  MODULE_MAP,
  SPECIFIC_MODULES,
} from '../data/modulesMeta';
import { getQuestionsByModule } from '../data/questions';
import {
  calculateGlobalScore,
  calculateModuleScore,
  formatDuration,
  GENERIC_EXAM_MODULE_IDS,
} from '../lib/scoring';
import {
  ExamModuleResult,
  ExamSessionRecord,
  ModuleId,
  OptionKey,
  Question,
} from '../types/saberpro';

type SimMode = 'express' | 'genericas' | 'completo';

function buildExamQuestions(mode: SimMode, selectedSpecifics: ModuleId[]): Question[] {
  if (mode === 'express') {
    const pick = [
      ...getQuestionsByModule('lectura-critica').slice(0, 6),
      ...getQuestionsByModule('razonamiento-cuantitativo').slice(0, 6),
      ...getQuestionsByModule('competencias-ciudadanas').slice(0, 6),
      ...getQuestionsByModule('ingles').slice(0, 6),
      ...getQuestionsByModule('diseno-software').slice(0, 6),
    ];
    return pick;
  }

  const base = GENERIC_EXAM_MODULE_IDS.flatMap((id) => getQuestionsByModule(id));
  if (mode === 'genericas') return base;
  const spec = selectedSpecifics.flatMap((id) => getQuestionsByModule(id));
  return [...base, ...spec];
}

function getDurationSeconds(mode: SimMode, specificCount: number): number {
  if (mode === 'express') return 45 * 60;
  // Oficial ICFES: 4h 20m genéricas + 1h 15m por cada módulo específico (máx 3)
  const base = (4 * 60 + 20) * 60;
  return mode === 'completo' ? base + specificCount * 75 * 60 : base;
}

export function SimulatorPage() {
  const { activeSpecificModules, progress, recordAnswer, toggleFlag, saveExamSession } = useProgress();
  const [phase, setPhase] = useState<'config' | 'running' | 'result'>('config');
  const [mode, setMode] = useState<SimMode>('genericas');
  const [selectedSpecifics, setSelectedSpecifics] = useState<ModuleId[]>(() =>
    activeSpecificModules.length > 0 ? activeSpecificModules.slice(0, 3) : ['diseno-software']
  );
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [lastRecord, setLastRecord] = useState<ExamSessionRecord | null>(null);
  const [reviewMode, setReviewMode] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [paletteExpanded, setPaletteExpanded] = useState(false);

  const toggleSpecific = (id: ModuleId) => {
    setSelectedSpecifics((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const startExam = () => {
    const qs = buildExamQuestions(mode, selectedSpecifics);
    const dur = getDurationSeconds(mode, selectedSpecifics.length);
    setQuestions(qs);
    setAnswers({});
    setIndex(0);
    setTotalDuration(dur);
    setSecondsLeft(dur);
    setConfirmSubmit(false);
    setReviewMode(false);
    setPhase('running');
  };

  const finishExam = () => {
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

    const record: ExamSessionRecord = {
      id: `sim-${Date.now()}`,
      mode,
      createdAt: new Date().toISOString(),
      durationSeconds: Math.max(1, totalDuration - secondsLeft),
      selectedSpecifics: mode === 'completo' ? selectedSpecifics : [],
      totalCorrect,
      totalQuestions: questions.length,
      globalEstimatedScore: calculateGlobalScore(genericScores),
      moduleResults,
      answers,
    };

    saveExamSession(record);
    setLastRecord(record);
    setConfirmSubmit(false);
    setPhase('result');
  };

  useEffect(() => {
    if (phase !== 'running') return;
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
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) {
      finishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  if (phase === 'config') {
    const previewCount = buildExamQuestions(mode, selectedSpecifics).length;
    const previewSec = getDurationSeconds(mode, selectedSpecifics.length);

    return (
      <div className="space-y-8">
        <div className="space-y-2 max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Simulacro Real Saber Pro
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
            Sin pistas ni retroalimentación hasta entregar, igual que en la prueba real. Configura tu combinatoria según el programa y los módulos específicos que inscribe tu universidad.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              id: 'express' as const,
              title: 'Simulacro Express',
              time: '45 min',
              desc: '30 preguntas variadas (genéricas + un módulo específico) ideal para sesiones cortas entre semana.',
            },
            {
              id: 'genericas' as const,
              title: 'Solo Genéricas (Oficial)',
              time: '4h 20m',
              desc: 'Los 4 módulos de opción múltiple genéricos (89 preguntas disponibles). Tiempo oficial del bloque genérico.',
            },
            {
              id: 'completo' as const,
              title: 'Genéricas + Específicas',
              time: `4h 20m + ${selectedSpecifics.length} × 1h 15m`,
              desc: 'Suma entre 1 y 3 módulos específicos de cualquiera de las áreas disponibles con el tiempo reglamentario adicional.',
            },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => setMode(opt.id)}
              className={`text-left rounded-2xl border p-5 space-y-2 transition-all cursor-pointer ${
                mode === opt.id
                  ? 'border-[#1D4ED8] bg-[#1D4ED8]/[0.05] dark:bg-[#1D4ED8]/15 ring-1 ring-[#1D4ED8]/30'
                  : 'border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] hover:border-[#1D4ED8]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-base">{opt.title}</span>
                <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10">
                  {opt.time}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A8A29E]">{opt.desc}</p>
            </button>
          ))}
        </div>

        {mode === 'completo' && (
          <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-bold text-base">Selecciona tus módulos específicos (1 a 3)</h2>
                <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                  Cada módulo suma +1h 15m al tiempo oficial del simulacro.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                {selectedSpecifics.length}/3 seleccionados
              </span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {SPECIFIC_MODULES.map((m) => {
                const checked = selectedSpecifics.includes(m.id);
                const disabled = !checked && selectedSpecifics.length >= 3;
                return (
                  <button
                    key={m.id}
                    disabled={disabled}
                    onClick={() => toggleSpecific(m.id)}
                    className={`text-left rounded-xl border p-4 space-y-1 transition-all cursor-pointer disabled:opacity-45 ${
                      checked
                        ? 'border-[#1D4ED8] bg-[#1D4ED8]/10 dark:bg-[#1D4ED8]/20'
                        : 'border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513]'
                    }`}
                  >
                    <div className="text-sm font-bold">{m.name}</div>
                    <div className="text-[11px] font-mono text-[#57534E] dark:text-[#A8A29E]">
                      {getQuestionsByModule(m.id).length} preguntas · +1h 15m
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 text-sm">
            <span className="inline-flex items-center gap-1.5 font-mono font-semibold">
              <Timer className="w-4 h-4 text-[#1D4ED8]" />
              {formatDuration(previewSec)}
            </span>
            <span className="font-mono font-semibold">{previewCount} preguntas</span>
            <span className="text-xs text-[#57534E] dark:text-[#A8A29E]">
              (Recuerda practicar también el ensayo en Taller Ensayo)
            </span>
          </div>
          <button
            disabled={mode === 'completo' && selectedSpecifics.length === 0}
            onClick={startExam}
            className="px-6 py-3 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-40 text-white text-sm font-semibold cursor-pointer"
          >
            Iniciar simulacro
          </button>
        </div>

        {progress.examHistory.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <History className="w-4 h-4 text-[#57534E]" />
              Historial de simulacros
            </h2>
            <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513]">
                    <th className="text-left px-4 py-2.5 text-xs font-semibold">Fecha</th>
                    <th className="text-left px-4 py-2.5 text-xs font-semibold">Modo</th>
                    <th className="text-center px-4 py-2.5 text-xs font-semibold">Aciertos</th>
                    <th className="text-center px-4 py-2.5 text-xs font-semibold">Tiempo</th>
                    <th className="text-right px-4 py-2.5 text-xs font-semibold">Global est.</th>
                  </tr>
                </thead>
                <tbody>
                  {progress.examHistory.slice(0, 8).map((h) => (
                    <tr key={h.id} className="border-b last:border-b-0 border-[#E7E2DA]/70 dark:border-[#2E2C29]/70">
                      <td className="px-4 py-2.5 text-xs font-mono">
                        {new Date(h.createdAt).toLocaleDateString('es-CO')}
                      </td>
                      <td className="px-4 py-2.5 capitalize text-xs font-semibold">{h.mode}</td>
                      <td className="px-4 py-2.5 text-center font-mono text-xs">
                        {h.totalCorrect}/{h.totalQuestions}
                      </td>
                      <td className="px-4 py-2.5 text-center font-mono text-xs">
                        {formatDuration(h.durationSeconds)}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
                        {h.globalEstimatedScore ?? '—'} / 300
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (phase === 'result' && lastRecord) {
    // Weakness breakdown by afirmacion
    const afMap: Record<string, { moduleId: ModuleId; afId: string; correct: number; total: number }> = {};
    for (const q of questions) {
      const k = `${q.moduleId}::${q.afirmacionId}`;
      if (!afMap[k]) afMap[k] = { moduleId: q.moduleId, afId: q.afirmacionId, correct: 0, total: 0 };
      afMap[k].total += 1;
      if (answers[q.id] === q.correctKey) afMap[k].correct += 1;
    }

    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4" />
              Simulacro finalizado y guardado en tu historial
            </div>
            <h1 className="text-3xl font-extrabold">
              {lastRecord.totalCorrect} / {lastRecord.totalQuestions} aciertos
            </h1>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
              Duración: {formatDuration(lastRecord.durationSeconds)} · Estimación orientativa en escala 0–300 (el ICFES real aplica calibración psicométrica TRI).
            </p>
          </div>

          <div className="text-center md:text-right">
            <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">Puntaje global estimado</div>
            <div className="text-5xl font-extrabold font-mono text-[#1D4ED8] dark:text-[#93C5FD]">
              {lastRecord.globalEstimatedScore ?? '—'}
            </div>
            <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">/ 300 puntos</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {lastRecord.moduleResults.map((r) => (
            <div
              key={r.moduleId}
              className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 space-y-2"
            >
              <div className="font-bold text-sm">{MODULE_MAP[r.moduleId].name}</div>
              <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                {r.correct} / {r.total} ({Math.round((r.correct / r.total) * 100)}%)
              </div>
              <ScoreBadge score={r.estimatedScore} isEnglish={r.moduleId === 'ingles'} />
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-4">
          <h2 className="font-bold text-lg">Desglose por afirmación ICFES</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {Object.values(afMap)
              .sort((a, b) => a.correct / a.total - b.correct / b.total)
              .map((row) => {
                const pct = Math.round((row.correct / row.total) * 100);
                return (
                  <div key={`${row.moduleId}-${row.afId}`} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">
                        {MODULE_MAP[row.moduleId].shortName} ·{' '}
                        {getAfirmacionShortLabel(row.moduleId, row.afId)}
                      </span>
                      <span className="font-mono">
                        {row.correct}/{row.total} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#E7E2DA] dark:bg-[#2E2C29] overflow-hidden">
                      <div
                        className={`h-full ${
                          pct >= 75 ? 'bg-[#047857]' : pct >= 50 ? 'bg-[#B45309]' : 'bg-[#BE123C]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setReviewMode((v) => !v)}
            className="px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold cursor-pointer"
          >
            {reviewMode ? 'Ocultar revisión pregunta a pregunta' : 'Revisar respuestas y explicaciones'}
          </button>
          <button
            onClick={() => setPhase('config')}
            className="px-5 py-2.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-sm font-semibold cursor-pointer"
          >
            Configurar nuevo simulacro
          </button>
        </div>

        {reviewMode && (
          <div className="space-y-6 pt-2">
            {questions.map((q, i) => (
              <div key={q.id} className="space-y-2">
                <div className="text-xs font-mono font-bold text-[#57534E] dark:text-[#A8A29E]">
                  Pregunta #{i + 1} · {MODULE_MAP[q.moduleId].shortName}
                </div>
                <QuestionCard
                  question={q}
                  selectedKey={answers[q.id] ?? null}
                  onSelect={() => {}}
                  mode="review"
                  isFlagged={Boolean(progress.questions[q.id]?.flagged)}
                  onToggleFlag={() => toggleFlag(q.id)}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const current = questions[index];
  const answeredCount = Object.keys(answers).length;
  const lowTime = secondsLeft < 300;

  return (
    <div className={focusMode ? 'fixed inset-0 z-50 overflow-y-auto bg-[#FAF8F5] dark:bg-[#121110] p-4 sm:p-6 space-y-5' : 'space-y-5'}>
      <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-bold">
            {MODULE_MAP[current.moduleId].name}
          </div>
          <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
            Pregunta {index + 1}/{questions.length} · Respondidas: {answeredCount}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setFocusMode((v) => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] text-xs font-semibold hover:border-[#1D4ED8] cursor-pointer"
            title="Alternar modo enfoque"
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{focusMode ? 'Salir' : 'Enfoque'}</span>
          </button>
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-xl border font-mono text-xs sm:text-sm font-bold ${
              lowTime
                ? 'border-[#BE123C] bg-[#BE123C]/10 text-[#BE123C]'
                : 'border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513]'
            }`}
          >
            <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            {formatDuration(secondsLeft)}
          </div>
          <button
            onClick={() => setConfirmSubmit(true)}
            className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs sm:text-sm font-semibold cursor-pointer ml-auto sm:ml-0"
          >
            <span className="sm:hidden">Entregar</span>
            <span className="hidden sm:inline">Entregar examen</span>
          </button>
        </div>
      </div>

      {/* Question palette (single horizontal scroll row on mobile, expandable) */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between md:hidden text-[11px] font-mono text-[#57534E] dark:text-[#A39E96]">
          <span>Desliza para saltar de pregunta</span>
          <button
            type="button"
            onClick={() => setPaletteExpanded((v) => !v)}
            className="font-sans font-semibold text-[#1D4ED8] dark:text-[#93C5FD] cursor-pointer"
          >
            {paletteExpanded ? 'Compactar' : 'Ver todas'}
          </button>
        </div>
        <div
          className={`flex gap-1.5 ${
            paletteExpanded
              ? 'flex-wrap'
              : 'flex-nowrap overflow-x-auto pb-1.5 -mx-1 px-1 md:flex-wrap md:overflow-visible md:pb-0 md:mx-0 md:px-0'
          }`}
        >
          {questions.map((q, i) => {
            const isCurr = i === index;
            const isAns = Boolean(answers[q.id]);
            const isFlag = Boolean(progress.questions[q.id]?.flagged);
            return (
              <button
                key={q.id}
                onClick={() => setIndex(i)}
                className={`relative shrink-0 w-8 h-8 rounded-lg text-[11px] font-mono font-bold border transition-colors cursor-pointer ${
                  isCurr
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : isAns
                      ? 'bg-[#047857]/15 text-[#047857] dark:text-emerald-300 border-[#047857]/40'
                      : 'bg-white dark:bg-[#1C1B19] border-[#E7E2DA] dark:border-[#2E2C29] text-[#57534E]'
                }`}
                title={`Ir a pregunta ${i + 1}`}
              >
                {i + 1}
                {isFlag && (
                  <Flag className="w-2.5 h-2.5 text-[#B45309] absolute -top-1 -right-1" fill="currentColor" />
                )}
              </button>
            );
          })}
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
          onClick={() => {
            if (index < questions.length - 1) setIndex((i) => i + 1);
            else setConfirmSubmit(true);
          }}
          className="inline-flex items-center justify-center flex-1 sm:flex-none gap-1.5 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold cursor-pointer"
        >
          {index < questions.length - 1 ? 'Siguiente' : 'Entregar'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {confirmSubmit && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-[#B45309] font-bold">
              <AlertTriangle className="w-5 h-5" />
              <span>¿Confirmar entrega del simulacro?</span>
            </div>
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
              Has respondido <strong>{answeredCount}</strong> de <strong>{questions.length}</strong> preguntas.
              {answeredCount < questions.length &&
                ` Las ${questions.length - answeredCount} sin responder se contarán como incorrectas.`}
            </p>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setConfirmSubmit(false)}
                className="px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-sm font-semibold cursor-pointer"
              >
                Seguir respondiendo
              </button>
              <button
                onClick={finishExam}
                className="px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold cursor-pointer"
              >
                Sí, entregar ahora
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
