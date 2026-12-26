import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Download,
  FileSpreadsheet,
  FileText,
  Flame,
  Image as ImageIcon,
  Printer,
  Target,
  TrendingUp,
} from 'lucide-react';
import { trackEvent } from '../components/AnalyticsTracker';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import {
  buildProgressSummary,
  generateCsvReport,
  generateMarkdownReport,
  generateShareCardPng,
} from '../lib/reportExporters';
import { formatDuration } from '../lib/scoring';
import { downloadTextFile } from '../lib/storage';

export function ProgressReportPage() {
  const {
    progress,
    examDate,
    setExamDate,
    daysUntilExam,
    dailyGoal,
    setDailyGoal,
    todayQuestionsCount,
    last7Days,
    getExportJson,
  } = useProgress();
  const [toast, setToast] = useState<string | null>(null);
  const [pngBusy, setPngBusy] = useState(false);

  const summary = useMemo(() => buildProgressSummary(progress), [progress]);
  const maxDayTotal = Math.max(...last7Days.map((d) => d.total), dailyGoal, 1);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handlePrintPdf = () => {
    trackEvent('report_exported', { format: 'pdf' });
    window.print();
  };

  const handleExportCsv = () => {
    trackEvent('report_exported', { format: 'csv' });
    const date = new Date().toISOString().slice(0, 10);
    downloadTextFile(
      `saberpro-open-reporte-${date}.csv`,
      generateCsvReport(summary, progress.examHistory),
      'text/csv;charset=utf-8'
    );
    notify('Reporte CSV descargado (listo para Excel o Google Sheets).');
  };

  const handleExportMd = () => {
    trackEvent('report_exported', { format: 'md' });
    const date = new Date().toISOString().slice(0, 10);
    downloadTextFile(
      `saberpro-open-reporte-${date}.md`,
      generateMarkdownReport(summary, progress.examHistory),
      'text/markdown;charset=utf-8'
    );
    notify('Reporte Markdown (.md) descargado para Notion / Obsidian.');
  };

  const handleExportJson = () => {
    trackEvent('report_exported', { format: 'json' });
    const date = new Date().toISOString().slice(0, 10);
    downloadTextFile(`saberpro-open-progreso-${date}.json`, getExportJson());
    notify('Respaldo JSON descargado.');
  };

  const handleExportPng = async () => {
    trackEvent('report_exported', { format: 'png' });
    setPngBusy(true);
    try {
      const blob = await generateShareCardPng(summary);
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `saberpro-open-resumen-${new Date().toISOString().slice(0, 10)}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      notify('Tarjeta PNG generada para compartir.');
    } finally {
      setPngBusy(false);
    }
  };

  const historyReversed = [...progress.examHistory].reverse().slice(-10);

  return (
    <div className="space-y-6">
      {/* Header + Multi-format Export */}
      <div className="print-clean-card rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 sm:p-7 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src="./logo.png"
              alt="SaberPro Open"
              className="w-12 h-12 rounded-2xl object-cover shadow-xs"
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Mi Progreso y Reportes
              </h1>
              <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                {summary.careerName} · Generado el{' '}
                {new Date(summary.generatedAt).toLocaleDateString('es-CO')}
              </p>
            </div>
          </div>

          <div className="no-print flex flex-wrap gap-2">
            <button
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Guardar PDF
            </button>
            <button
              disabled={pngBusy}
              onClick={handleExportPng}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] disabled:opacity-60 text-white text-xs font-semibold cursor-pointer"
            >
              <ImageIcon className="w-3.5 h-3.5" />
              {pngBusy ? 'Creando…' : 'Tarjeta PNG'}
            </button>
            <button
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] hover:border-[#1D4ED8] text-xs font-semibold cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              Excel (.csv)
            </button>
            <button
              onClick={handleExportMd}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] hover:border-[#1D4ED8] text-xs font-semibold cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Markdown (.md)
            </button>
            <button
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] hover:border-[#1D4ED8] text-xs font-semibold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Respaldo (.json)
            </button>
          </div>
        </div>

        {toast && (
          <div className="no-print text-xs font-semibold text-[#047857] dark:text-emerald-300 bg-[#047857]/10 border border-[#047857]/25 rounded-xl px-3.5 py-2">
            {toast}
          </div>
        )}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="print-clean-card rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-3.5 sm:p-5 space-y-1 min-w-0">
          <div className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E]">
            Puntaje global estimado
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#1D4ED8] dark:text-[#93C5FD]">
            {summary.globalEstimatedScore ?? '—'}
            <span className="text-xs sm:text-sm font-normal text-[#57534E]"> /300</span>
          </div>
          <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">{summary.globalLevelLabel}</div>
        </div>

        <div className="print-clean-card rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-3.5 sm:p-5 space-y-1 min-w-0">
          <div className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E]">
            Inglés (MCER estimado)
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#0369A1] dark:text-sky-300">
            {summary.englishCEFR ?? '—'}
          </div>
          <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">
            Flashcards: {summary.flashcardsMastered}/60
          </div>
        </div>

        <div className="print-clean-card rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-3.5 sm:p-5 space-y-1 min-w-0">
          <div className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E] flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-[#B45309]" />
            Racha actual
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-[#B45309] dark:text-amber-400">
            {summary.currentStreak}
            <span className="text-xs sm:text-sm font-normal text-[#57534E]"> día(s)</span>
          </div>
          <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">
            Hoy: {todayQuestionsCount}/{dailyGoal} preguntas
          </div>
        </div>

        <div className="print-clean-card rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-3.5 sm:p-5 space-y-1 min-w-0">
          <div className="text-xs font-medium text-[#57534E] dark:text-[#A8A29E]">
            Cobertura del banco
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold font-mono">
            {summary.totalAnswered}
            <span className="text-xs sm:text-sm font-normal text-[#57534E]"> /{summary.totalBankQuestions}</span>
          </div>
          <div className="text-xs text-[#57534E] dark:text-[#A8A29E]">
            {summary.essaysCount} ensayo(s) · {summary.errorQueueCount} error(es)
          </div>
        </div>
      </div>

      {/* Countdown + 7-day activity */}
      <div className="grid lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 print-clean-card rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 space-y-4">
          <div className="flex items-center gap-2 font-bold text-sm">
            <Calendar className="w-4 h-4 text-[#1D4ED8]" />
            <span>Cuenta regresiva y meta diaria</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 no-print">
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#57534E] dark:text-[#A8A29E]">Fecha de tu Saber Pro</span>
              <input
                type="date"
                value={examDate ?? ''}
                onChange={(e) => setExamDate(e.target.value || null)}
                className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs font-mono"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-semibold text-[#57534E] dark:text-[#A8A29E]">Meta diaria (preguntas)</span>
              <select
                value={dailyGoal}
                onChange={(e) => setDailyGoal(Number(e.target.value))}
                className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs font-mono"
              >
                {[5, 10, 15, 20, 30].map((n) => (
                  <option key={n} value={n}>
                    {n} preguntas / día
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs">
              <Target className="w-4 h-4 text-[#047857]" />
              <span>
                {daysUntilExam === null
                  ? 'Elige la fecha para activar el contador.'
                  : daysUntilExam > 0
                    ? `Faltan ${daysUntilExam} día(s) para tu examen.`
                    : daysUntilExam === 0
                      ? '¡Tu examen es hoy! Mucho éxito.'
                      : 'La fecha registrada ya pasó.'}
              </span>
            </div>
            {daysUntilExam !== null && daysUntilExam > 0 && (
              <span className="font-mono font-extrabold text-lg text-[#1D4ED8] dark:text-[#93C5FD]">
                -{daysUntilExam}d
              </span>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 print-clean-card rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-sm">Actividad de los últimos 7 días</span>
            <span className="text-[11px] font-mono text-[#57534E] dark:text-[#A8A29E]">
              Preguntas + flashcards + ensayos
            </span>
          </div>
          <div className="grid grid-cols-7 gap-2 items-end h-32 pt-4">
            {last7Days.map((d) => {
              const hPct = Math.round((d.total / maxDayTotal) * 100);
              return (
                <div key={d.dateKey} className="flex flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[10px] font-mono text-[#57534E] dark:text-[#A8A29E]">
                    {d.total > 0 ? d.total : ''}
                  </span>
                  <div className="w-full max-w-[36px] flex-1 bg-[#E7E2DA]/60 dark:bg-[#2E2C29]/60 rounded-lg overflow-hidden flex items-end">
                    <div
                      className={`w-full rounded-lg transition-all ${
                        d.isToday ? 'bg-[#1D4ED8]' : d.total > 0 ? 'bg-[#047857]' : 'bg-transparent'
                      }`}
                      style={{ height: `${d.total > 0 ? Math.max(12, hPct) : 0}%` }}
                    />
                  </div>
                  <span
                    className={`text-[11px] font-mono font-bold ${
                      d.isToday ? 'text-[#1D4ED8] dark:text-[#93C5FD]' : 'text-[#57534E] dark:text-[#A8A29E]'
                    }`}
                  >
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Exam evolution SVG chart */}
      <section className="print-clean-card rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-bold text-base">
            <TrendingUp className="w-4 h-4 text-[#1D4ED8]" />
            <span>Evolución de simulacros y diagnósticos</span>
          </div>
          <span className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
            {progress.examHistory.length} sesión(es) registrada(s)
          </span>
        </div>

        {historyReversed.length === 0 ? (
          <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#161513] border border-dashed border-[#E7E2DA] dark:border-[#2E2C29] p-6 text-center space-y-2">
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
              Aún no has completado ningún diagnóstico o simulacro cronometrado.
            </p>
            <div className="no-print flex justify-center gap-2 pt-1">
              <Link
                to="/diagnostico"
                className="px-4 py-2 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold"
              >
                Hacer diagnóstico
              </Link>
              <Link
                to="/simulacro"
                className="px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-xs font-semibold"
              >
                Ir a Simulacro
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <svg viewBox="0 0 600 180" className="w-full h-auto">
              {[0, 100, 200, 300].map((v) => {
                const y = 148 - (v / 300) * 124;
                return (
                  <g key={v}>
                    <line
                      x1={42}
                      x2={580}
                      y1={y}
                      y2={y}
                      className="stroke-[#E7E2DA] dark:stroke-[#2E2C29]"
                      strokeDasharray={v === 0 ? undefined : '4 4'}
                    />
                    <text
                      x={34}
                      y={y + 4}
                      textAnchor="end"
                      className="fill-[#57534E] dark:fill-[#A8A29E] text-[10px] font-mono"
                    >
                      {v}
                    </text>
                  </g>
                );
              })}

              {historyReversed.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth={2.5}
                  points={historyReversed
                    .map((h, i) => {
                      const x = 42 + (i * (538)) / (historyReversed.length - 1);
                      const score = h.globalEstimatedScore ?? 0;
                      const y = 148 - (score / 300) * 124;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                />
              )}

              {historyReversed.map((h, i) => {
                const x =
                  historyReversed.length > 1 ? 42 + (i * 538) / (historyReversed.length - 1) : 310;
                const score = h.globalEstimatedScore ?? 0;
                const y = 148 - (score / 300) * 124;
                return (
                  <g key={h.id}>
                    <circle cx={x} cy={y} r={5} fill="#1D4ED8" />
                    <text
                      x={x}
                      y={y - 9}
                      textAnchor="middle"
                      className="fill-[#1C1917] dark:fill-[#F5F2EB] text-[10px] font-mono font-bold"
                    >
                      {score}
                    </text>
                    <text
                      x={x}
                      y={168}
                      textAnchor="middle"
                      className="fill-[#57534E] dark:fill-[#A8A29E] text-[9.5px] font-mono"
                    >
                      {new Date(h.createdAt).toLocaleDateString('es-CO', {
                        day: '2-digit',
                        month: '2-digit',
                      })}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#E7E2DA] dark:border-[#2E2C29] text-[#57534E] dark:text-[#A8A29E]">
                    <th className="text-left py-2 pr-3">Fecha</th>
                    <th className="text-left py-2 pr-3">Modo</th>
                    <th className="text-center py-2 px-3">Aciertos</th>
                    <th className="text-center py-2 px-3">Tiempo</th>
                    <th className="text-right py-2 pl-3">Global Est.</th>
                  </tr>
                </thead>
                <tbody>
                  {progress.examHistory.slice(0, 10).map((h) => (
                    <tr key={h.id} className="border-b last:border-b-0 border-[#E7E2DA]/60 dark:border-[#2E2C29]/60">
                      <td className="py-2 pr-3 font-mono">
                        {new Date(h.createdAt).toLocaleDateString('es-CO')}
                      </td>
                      <td className="py-2 pr-3 capitalize font-semibold">{h.mode}</td>
                      <td className="py-2 px-3 text-center font-mono">
                        {h.totalCorrect}/{h.totalQuestions}
                      </td>
                      <td className="py-2 px-3 text-center font-mono">
                        {formatDuration(h.durationSeconds)}
                      </td>
                      <td className="py-2 pl-3 text-right font-mono font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
                        {h.globalEstimatedScore ?? '—'} / 300
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* Complete Modules Table */}
      <section className="print-clean-card rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-4 overflow-hidden">
        <h2 className="font-bold text-base">Detalle completo por módulo (14)</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#E7E2DA] dark:border-[#2E2C29] text-xs uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
                <th className="text-left py-2.5 pr-3">Módulo</th>
                <th className="text-left py-2.5 px-3">Tipo</th>
                <th className="text-center py-2.5 px-3">Progreso</th>
                <th className="text-center py-2.5 px-3">% Acierto</th>
                <th className="text-right py-2.5 pl-3">Puntaje / Nivel</th>
              </tr>
            </thead>
            <tbody>
              {summary.modules.map((m) => (
                <tr
                  key={m.moduleId}
                  className="border-b last:border-b-0 border-[#E7E2DA]/70 dark:border-[#2E2C29]/70"
                >
                  <td className="py-2.5 pr-3 font-semibold">{m.name}</td>
                  <td className="py-2.5 px-3 text-xs text-[#57534E] dark:text-[#A8A29E]">
                    {m.category === 'generica' ? 'Genérica' : 'Específica'}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-xs">
                    {m.answered}/{m.totalBank}
                  </td>
                  <td className="py-2.5 px-3 text-center font-mono text-xs">
                    {m.answered > 0 ? `${m.accuracyPercent}%` : '—'}
                  </td>
                  <td className="py-2.5 pl-3 text-right">
                    {m.estimatedScore !== null ? (
                      <ScoreBadge score={m.estimatedScore} isEnglish={m.moduleId === 'ingles'} />
                    ) : (
                      <span className="text-xs text-[#57534E] dark:text-[#A8A29E]">Sin iniciar</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {summary.weakestAfirmaciones.length > 0 && (
        <section className="print-clean-card rounded-2xl border border-[#BE123C]/25 bg-[#BE123C]/[0.04] dark:bg-rose-950/20 p-6 space-y-3">
          <h2 className="font-bold text-base text-[#BE123C] dark:text-rose-300">
            Afirmaciones prioritarias para reforzar
          </h2>
          <div className="space-y-2">
            {summary.weakestAfirmaciones.map((w) => (
              <div
                key={`${w.moduleId}-${w.afirmacionId}`}
                className="flex flex-wrap items-center justify-between gap-2 text-sm rounded-xl bg-white dark:bg-[#1C1B19] border border-[#E7E2DA] dark:border-[#2E2C29] px-4 py-2.5"
              >
                <span>
                  <strong>{w.moduleName}</strong> · {w.label}
                </span>
                <span className="font-mono text-xs font-bold text-[#BE123C] dark:text-rose-300">
                  {w.correct}/{w.answered} ({w.accuracyPercent}%)
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
