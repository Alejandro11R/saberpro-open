import { useEffect, useState } from 'react';
import { Calculator, Eraser, NotebookPen, Plus, X } from 'lucide-react';
import { evaluateSafeExpression } from '../lib/safeCalc';

const SCRATCHPAD_STORAGE_KEY = 'saberpro-open:scratchpad:v1';

const KEY_FORMULAS = [
  {
    group: 'Cuantitativo',
    items: [
      { label: 'Variación porcentual', expr: '(Final - Inicial) / Inicial × 100' },
      { label: 'Regla de tres simple', expr: 'x = (b × c) / a' },
      { label: 'Probabilidad clásica', expr: 'P(A) = Casos favorables / Casos totales' },
      { label: 'Promedio ponderado', expr: 'Σ(valor × peso) / Σ(pesos)' },
    ],
  },
  {
    group: 'Finanzas y Proyectos',
    items: [
      { label: 'VAN / VPN', expr: 'Σ [FC_t / (1 + r)^t] − Inversión₀' },
      { label: 'Liquidez corriente', expr: 'Activo corriente / Pasivo corriente' },
      { label: 'Holgura (CPM)', expr: 'Holgura = LS − ES (crítica si = 0)' },
    ],
  },
  {
    group: 'Ciencias e Ingeniería',
    items: [
      { label: 'MRU (velocidad)', expr: 'v = d / t  ·  d = v × t' },
      { label: 'Ley de Ohm', expr: 'V = I × R  ·  P = V × I' },
    ],
  },
  {
    group: 'Inglés (conectores)',
    items: [
      { label: 'Contraste + oración', expr: 'although / even though / however' },
      { label: 'Contraste + sustantivo', expr: 'despite / in spite of + noun / -ing' },
      { label: 'Causa / Efecto', expr: 'because (cláusula) · therefore (resultado)' },
    ],
  },
];

interface ScratchpadDrawerProps {
  open: boolean;
  onClose: () => void;
  moduleName?: string;
}

export function ScratchpadDrawer({ open, onClose, moduleName }: ScratchpadDrawerProps) {
  const [tab, setTab] = useState<'bloc' | 'formulas'>('bloc');
  const [notes, setNotes] = useState(() => {
    try {
      return localStorage.getItem(SCRATCHPAD_STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [expr, setExpr] = useState('');
  const [calcOutput, setCalcOutput] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(SCRATCHPAD_STORAGE_KEY, notes);
    } catch {
      // Sin almacenamiento disponible
    }
  }, [notes]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCalculate = () => {
    const res = evaluateSafeExpression(expr);
    if (res.ok) {
      setCalcOutput({ ok: true, text: res.formatted });
    } else {
      setCalcOutput({ ok: false, text: res.error });
    }
  };

  const handleAppendCalc = () => {
    if (!calcOutput?.ok) return;
    const line = `${expr.trim()} = ${calcOutput.text}`;
    setNotes((prev) => (prev.trim() ? `${prev.trimEnd()}\n${line}\n` : `${line}\n`));
  };

  return (
    <aside
      data-modal-open="true"
      aria-label="Bloc de apuntes y calculadora"
      className="no-print fixed inset-x-0 sm:left-auto sm:right-0 top-16 bottom-0 z-40 w-full sm:w-96 border-l border-[#DFD9CE] dark:border-[#2B2926] bg-[#FAF8F5] dark:bg-[#161513] shadow-xl flex flex-col"
    >
      <div className="px-4 py-3 border-b border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#1C1B19] flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-bold">
            <NotebookPen className="w-4 h-4 text-[#1D4ED8] dark:text-[#93C5FD]" />
            <span>Apuntes de práctica</span>
          </div>
          <p className="text-[11px] font-mono text-[#57534E] dark:text-[#A39E96] truncate">
            {moduleName ? `${moduleName} · no disponible en simulacro` : 'Solo modo práctica'}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar apuntes"
          className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex border-b border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#1C1B19] px-4 gap-4">
        <button
          type="button"
          onClick={() => setTab('bloc')}
          className={`py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
            tab === 'bloc'
              ? 'border-[#1D4ED8] text-[#1D4ED8] dark:text-[#93C5FD]'
              : 'border-transparent text-[#57534E] dark:text-[#A39E96]'
          }`}
        >
          Bloc y cálculo
        </button>
        <button
          type="button"
          onClick={() => setTab('formulas')}
          className={`py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
            tab === 'formulas'
              ? 'border-[#1D4ED8] text-[#1D4ED8] dark:text-[#93C5FD]'
              : 'border-transparent text-[#57534E] dark:text-[#A39E96]'
          }`}
        >
          Fórmulas clave
        </button>
      </div>

      {tab === 'bloc' ? (
        <div className="flex-1 flex flex-col p-4 gap-4 overflow-y-auto">
          <div className="space-y-2">
            <label className="text-[11px] font-mono uppercase tracking-wider text-[#57534E] dark:text-[#A39E96] flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" />
              Calculadora rápida (segura)
            </label>
            <div className="flex gap-1.5">
              <input
                type="text"
                value={expr}
                onChange={(e) => {
                  setExpr(e.target.value);
                  setCalcOutput(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleCalculate();
                  }
                }}
                placeholder="Ej: (180-120)/120*100"
                className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#1C1B19] font-mono text-xs outline-none focus:border-[#1D4ED8]"
              />
              <button
                type="button"
                onClick={handleCalculate}
                className="px-3 py-2 rounded-lg bg-[#1C1917] dark:bg-[#F4F1EA] text-white dark:text-[#11100F] font-mono text-xs font-bold cursor-pointer"
                title="Calcular"
              >
                =
              </button>
            </div>
            {calcOutput && (
              <div
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs font-mono ${
                  calcOutput.ok
                    ? 'border-[#047857]/30 bg-[#047857]/8 text-[#047857] dark:text-emerald-300'
                    : 'border-[#BE123C]/30 bg-[#BE123C]/8 text-[#BE123C] dark:text-rose-300'
                }`}
              >
                <span className="font-bold truncate">
                  {calcOutput.ok ? `Resultado: ${calcOutput.text}` : calcOutput.text}
                </span>
                {calcOutput.ok && (
                  <button
                    type="button"
                    onClick={handleAppendCalc}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-current/30 text-[11px] font-sans font-semibold cursor-pointer shrink-0 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <Plus className="w-3 h-3" />
                    Anotar
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex-1 flex flex-col gap-1.5 min-h-[240px]">
            <div className="flex items-center justify-between">
              <label
                htmlFor="saberpro-scratchpad-notes"
                className="text-[11px] font-mono uppercase tracking-wider text-[#57534E] dark:text-[#A39E96]"
              >
                Borrador local ({notes.length} car.)
              </label>
              <button
                type="button"
                onClick={() => setNotes('')}
                disabled={!notes}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#57534E] dark:text-[#A39E96] hover:text-[#BE123C] disabled:opacity-40 cursor-pointer"
              >
                <Eraser className="w-3 h-3" />
                Limpiar
              </button>
            </div>
            <textarea
              id="saberpro-scratchpad-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Anota descartes, pasos matemáticos, ideas o vocabulario nuevo… Se guarda automáticamente en tu navegador."
              className="flex-1 w-full rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#1C1B19] p-3 font-mono text-xs leading-relaxed outline-none focus:border-[#1D4ED8] resize-none"
            />
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {KEY_FORMULAS.map((group) => (
            <div key={group.group} className="space-y-2">
              <h3 className="text-[11px] font-mono uppercase tracking-wider text-[#57534E] dark:text-[#A39E96]">
                {group.group}
              </h3>
              <div className="rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#1C1B19] divide-y divide-[#DFD9CE]/70 dark:divide-[#2B2926]">
                {group.items.map((item) => (
                  <div key={item.label} className="px-3 py-2.5 space-y-0.5">
                    <div className="text-xs font-semibold">{item.label}</div>
                    <div className="font-mono text-[11.5px] text-[#1D4ED8] dark:text-[#93C5FD]">
                      {item.expr}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}
