import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Pause,
  Play,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import { ESSAY_CONNECTOR_BANK, ESSAY_PROMPTS, ESSAY_RUBRIC } from '../data/essayPrompts';
import { analyzeEssay, calculateRubricTotal } from '../lib/essayAnalyzer';
import { formatDuration } from '../lib/scoring';
import { downloadTextFile } from '../lib/storage';
import { RubricCriterion } from '../types/saberpro';

const TARGET_SECONDS = 40 * 60;

export function EssayWorkshopPage() {
  const { progress, saveEssay, deleteEssay } = useProgress();
  const [promptId, setPromptId] = useState(ESSAY_PROMPTS[0].id);
  const [content, setContent] = useState('');
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [rubricScores, setRubricScores] = useState<
    Partial<Record<RubricCriterion['id'], 1 | 2 | 3 | 4>>
  >({});
  const [savedToast, setSavedToast] = useState(false);
  const [editingEssayId, setEditingEssayId] = useState<string | null>(null);

  const activePrompt = ESSAY_PROMPTS.find((p) => p.id === promptId) ?? ESSAY_PROMPTS[0];
  const analysis = useMemo(() => analyzeEssay(content), [content]);
  const rubricSummary = useMemo(() => calculateRubricTotal(rubricScores), [rubricScores]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const remaining = Math.max(0, TARGET_SECONDS - elapsedSeconds);

  const handleSave = () => {
    if (!content.trim()) return;
    const id = editingEssayId ?? `essay-${Date.now()}`;
    saveEssay({
      id,
      promptId: activePrompt.id,
      title: activePrompt.title,
      content,
      wordCount: analysis.wordCount,
      paragraphCount: analysis.paragraphCount,
      elapsedSeconds,
      rubricScores,
      updatedAt: new Date().toISOString(),
    });
    setEditingEssayId(id);
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2500);
  };

  const handleExportMd = () => {
    const md = [
      `# ${activePrompt.title}`,
      '',
      `**Pregunta guía:** ${activePrompt.guidingQuestion}`,
      `**Palabras:** ${analysis.wordCount} | **Párrafos:** ${analysis.paragraphCount} | **Tiempo:** ${formatDuration(elapsedSeconds)}`,
      rubricSummary.completed > 0
        ? `**Autoevaluación rúbrica:** Nivel promedio ${rubricSummary.average}/4 (~${rubricSummary.estimatedScore300}/300)`
        : '',
      '',
      '---',
      '',
      content,
    ]
      .filter((l) => l !== undefined)
      .join('\n');
    downloadTextFile(`ensayo-${activePrompt.id}.md`, md, 'text/markdown');
  };

  const handleLoadEssay = (id: string) => {
    const entry = progress.essays.find((e) => e.id === id);
    if (!entry) return;
    setPromptId(entry.promptId);
    setContent(entry.content);
    setElapsedSeconds(entry.elapsedSeconds);
    setRubricScores(entry.rubricScores);
    setEditingEssayId(entry.id);
    setRunning(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#B45309]/12 text-[#B45309] dark:text-amber-300">
            Comunicación Escrita · Rúbrica oficial
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            Taller de Ensayo Argumentativo
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
            Practica en condiciones reales (40 min), recibe métricas locales en vivo y autoevalúate con los 3 criterios del ICFES.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] font-mono text-sm font-bold">
            <Clock className="w-4 h-4 text-[#B45309]" />
            <span className={remaining < 300 ? 'text-[#BE123C]' : ''}>{formatDuration(remaining)}</span>
          </div>
          <button
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {running ? 'Pausar' : 'Iniciar reloj'}
          </button>
          <button
            onClick={() => {
              setRunning(false);
              setElapsedSeconds(0);
            }}
            className="p-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] cursor-pointer"
            title="Reiniciar cronómetro"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Prompt selector */}
      <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label htmlFor="prompt-select" className="text-xs font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
            Situación problema ({ESSAY_PROMPTS.length} casos originales)
          </label>
          <select
            id="prompt-select"
            value={promptId}
            onChange={(e) => {
              setPromptId(e.target.value);
              setEditingEssayId(null);
            }}
            className="w-full sm:w-auto max-w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-1.5 text-sm font-medium"
          >
            {ESSAY_PROMPTS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.category} — {p.title}
              </option>
            ))}
          </select>
        </div>

        <p className="text-sm font-serif leading-relaxed">{activePrompt.situation}</p>
        <div className="rounded-xl bg-[#B45309]/8 dark:bg-amber-950/25 border border-[#B45309]/25 p-3.5 text-sm font-semibold text-[#78350F] dark:text-amber-200">
          {activePrompt.guidingQuestion}
        </div>
        <details className="text-xs text-[#57534E] dark:text-[#A8A29E]">
          <summary className="cursor-pointer font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
            Ver ángulos sugeridos para planear tu tesis
          </summary>
          <div className="grid sm:grid-cols-2 gap-3 mt-2">
            <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29]">
              <strong>A favor / enfoque 1:</strong> {activePrompt.suggestedAngles.forAngle}
            </div>
            <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29]">
              <strong>En contra / enfoque 2:</strong> {activePrompt.suggestedAngles.againstAngle}
            </div>
          </div>
        </details>
      </div>

      {/* Editor + Live stats */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Escribe aquí tu texto argumentativo. Separa cada párrafo con una línea en blanco (Enter doble) para que el analizador mida tu estructura correctamente..."
            rows={11}
            className="w-full sm:min-h-[380px] rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 sm:p-6 font-serif text-[16px] leading-8 focus:outline-none focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 resize-y"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              disabled={!content.trim()}
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-40 text-white text-sm font-semibold cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Guardar borrador
            </button>
            <button
              disabled={!content.trim()}
              onClick={handleExportMd}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] disabled:opacity-40 text-sm font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Exportar .md
            </button>
            {savedToast && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4" />
                Ensayo guardado localmente
              </span>
            )}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 space-y-4">
            <h2 className="font-bold text-sm">Análisis automático en vivo</h2>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#161513] p-2.5">
                <div className="font-mono font-extrabold text-lg">{analysis.wordCount}</div>
                <div className="text-[10px] text-[#57534E] dark:text-[#A8A29E]">Palabras</div>
              </div>
              <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#161513] p-2.5">
                <div className="font-mono font-extrabold text-lg">{analysis.paragraphCount}</div>
                <div className="text-[10px] text-[#57534E] dark:text-[#A8A29E]">Párrafos</div>
              </div>
              <div className="rounded-xl bg-[#FAF8F5] dark:bg-[#161513] p-2.5">
                <div className="font-mono font-extrabold text-lg">{analysis.totalConnectorsFound}</div>
                <div className="text-[10px] text-[#57534E] dark:text-[#A8A29E]">Conectores</div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="font-semibold text-[#57534E] dark:text-[#A8A29E]">
                Meta sugerida: 320–550 palabras · 4–5 párrafos
              </div>
              {analysis.connectorCategories.map((c) => (
                <div key={c.category} className="flex items-center justify-between gap-2">
                  <span className="truncate">{c.label}</span>
                  <span
                    className={`font-mono font-bold px-2 py-0.5 rounded-full text-[11px] ${
                      c.found.length > 0
                        ? 'bg-[#047857]/12 text-[#047857] dark:text-emerald-300'
                        : 'bg-black/5 dark:bg-white/10 text-[#57534E]'
                    }`}
                  >
                    {c.found.length}
                  </span>
                </div>
              ))}
            </div>

            {analysis.suggestions.length > 0 && (
              <div className="rounded-xl bg-[#B45309]/8 border border-[#B45309]/20 p-3 space-y-1 text-xs text-[#78350F] dark:text-amber-200">
                <div className="font-bold">Sugerencias de mejora:</div>
                {analysis.suggestions.map((s, i) => (
                  <p key={i}>• {s}</p>
                ))}
              </div>
            )}
          </div>

          <details className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4">
            <summary className="text-sm font-bold cursor-pointer">Banco rápido de conectores</summary>
            <div className="space-y-2.5 mt-3 text-xs">
              {ESSAY_CONNECTOR_BANK.map((g) => (
                <div key={g.group}>
                  <div className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">{g.group}</div>
                  <div className="text-[#57534E] dark:text-[#A8A29E]">{g.items.join(' · ')}</div>
                </div>
              ))}
            </div>
          </details>
        </aside>
      </div>

      {/* Interactive Rubric */}
      <section className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Autoevaluación con la Rúbrica Oficial ICFES</h2>
            <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
              Marca el nivel que mejor describe tu texto en cada una de las 3 dimensiones.
            </p>
          </div>
          {rubricSummary.completed > 0 && (
            <ScoreBadge score={rubricSummary.estimatedScore300} />
          )}
        </div>

        <div className="space-y-5">
          {ESSAY_RUBRIC.map((crit) => (
            <div key={crit.id} className="space-y-2">
              <div>
                <h3 className="font-bold text-sm">{crit.title}</h3>
                <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{crit.description}</p>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {crit.levels.map((lv) => {
                  const selected = rubricScores[crit.id] === lv.level;
                  return (
                    <button
                      key={lv.level}
                      onClick={() =>
                        setRubricScores((prev) => ({ ...prev, [crit.id]: lv.level }))
                      }
                      className={`text-left rounded-xl border p-3.5 space-y-1 transition-all cursor-pointer ${
                        selected
                          ? 'border-[#1D4ED8] bg-[#1D4ED8]/10 dark:bg-[#1D4ED8]/20 ring-1 ring-[#1D4ED8]/30'
                          : 'border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] hover:border-[#1D4ED8]/50'
                      }`}
                    >
                      <div className="text-xs font-bold text-[#1D4ED8] dark:text-[#93C5FD]">
                        {lv.label}
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-[#57534E] dark:text-[#D6D3D1]">
                        {lv.descriptor}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {progress.essays.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold">Ensayos guardados ({progress.essays.length})</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {progress.essays.map((e) => (
              <div
                key={e.id}
                className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-bold line-clamp-1">{e.title}</div>
                  <div className="text-[11px] font-mono text-[#57534E] dark:text-[#A8A29E] mt-1">
                    {e.wordCount} palabras · {e.paragraphCount} párrafos ·{' '}
                    {new Date(e.updatedAt).toLocaleDateString('es-CO')}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleLoadEssay(e.id)}
                    className="text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:underline cursor-pointer"
                  >
                    Cargar y editar
                  </button>
                  <button
                    onClick={() => deleteEssay(e.id)}
                    className="p-1.5 rounded-lg text-[#BE123C] hover:bg-[#BE123C]/10 cursor-pointer"
                    aria-label="Eliminar ensayo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
