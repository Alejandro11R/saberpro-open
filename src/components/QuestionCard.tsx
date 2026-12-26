import { ReactNode, useEffect, useState } from 'react';
import { CheckCircle2, Flag, HelpCircle, Lightbulb, XCircle } from 'lucide-react';
import { getAfirmacionShortLabel } from '../data/modulesMeta';
import { OptionKey, Question } from '../types/saberpro';
import { SpeakButton } from './SpeakButton';
import { VisualBlockRenderer } from './VisualBlockRenderer';

interface QuestionCardProps {
  question: Question;
  selectedKey: OptionKey | null;
  onSelect: (key: OptionKey) => void;
  mode: 'practice' | 'exam' | 'review';
  isFlagged: boolean;
  onToggleFlag: () => void;
  onNext?: () => void;
}

function renderPassageWithBlanks(passage: string, activeBlank?: number): ReactNode {
  if (!activeBlank) {
    return passage.split('\n\n').map((para, idx) => (
      <p key={idx} className="leading-7 text-[15.5px] font-serif text-[#181614] dark:text-[#EAE6DF]">
        {para}
      </p>
    ));
  }

  const parts = passage.split(/(\[\d+\])/g);
  return (
    <p className="leading-8 text-[15.5px] font-serif text-[#181614] dark:text-[#EAE6DF]">
      {parts.map((part, i) => {
        const match = part.match(/^\[(\d+)\]$/);
        if (!match) return <span key={i}>{part}</span>;
        const num = Number(match[1]);
        const isActive = num === activeBlank;
        return (
          <span
            key={i}
            className={`inline-flex items-center justify-center px-2 py-0.5 mx-0.5 rounded font-mono text-xs font-bold align-middle ${
              isActive
                ? 'bg-[#1D4ED8] text-white ring-2 ring-[#1D4ED8]/30'
                : 'bg-[#ECE7DD] dark:bg-[#2B2926] text-[#57534E] dark:text-[#A39E96]'
            }`}
          >
            [{num}]
          </span>
        );
      })}
    </p>
  );
}

export function QuestionCard({
  question,
  selectedKey,
  onSelect,
  mode,
  isFlagged,
  onToggleFlag,
  onNext,
}: QuestionCardProps) {
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setShowHint(false);
  }, [question.id]);

  const showFeedback = mode === 'review' || (mode === 'practice' && selectedKey !== null);
  const hasLeftPane = Boolean(question.passage || question.visual || question.sharedWordBank);
  const isPart1 = question.englishPart === 1 && Boolean(question.sharedWordBank);
  const enableEnglishAudio = question.moduleId === 'ingles' && mode !== 'exam';

  // Keyboard shortcuts (paused when modifiers pressed or modal/drawer open)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('[data-modal-open="true"]')) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const upper = e.key.toUpperCase();
      const validKeys = question.options.map((o) => o.key);

      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        onToggleFlag();
        return;
      }

      if (mode !== 'review' && !(mode === 'practice' && selectedKey !== null)) {
        if (validKeys.includes(upper as OptionKey)) {
          e.preventDefault();
          onSelect(upper as OptionKey);
          return;
        }
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < question.options.length) {
          e.preventDefault();
          onSelect(question.options[idx].key);
          return;
        }
      }

      if (e.key === 'Enter' && onNext && (mode === 'exam' || selectedKey !== null)) {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [question, mode, selectedKey, onSelect, onToggleFlag, onNext]);

  return (
    <div
      className={`grid gap-6 ${hasLeftPane ? 'lg:grid-cols-12 items-start' : 'max-w-3xl mx-auto'}`}
    >
      {hasLeftPane && (
        <div className="lg:col-span-6 min-w-0 space-y-4 lg:sticky lg:top-24">
          <div className="rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-4 sm:p-6 space-y-4 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ECE7DD] dark:border-[#262421]">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8] dark:text-[#93C5FD]">
                {question.contextTitle ?? 'Contexto de la pregunta'}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {question.cefrLevel && (
                  <span className="px-2 py-0.5 rounded text-[10.5px] font-mono font-semibold border border-[#0369A1]/25 bg-[#0369A1]/8 text-[#0369A1] dark:text-sky-300">
                    MCER {question.cefrLevel}
                  </span>
                )}
                {enableEnglishAudio && question.passage && (
                  <>
                    <SpeakButton
                      compact
                      text={question.passage}
                      label="Escuchar"
                      title="Escuchar texto en inglés"
                    />
                    <SpeakButton
                      compact
                      text={question.passage}
                      rate={0.75}
                      label="0.75x"
                      title="Escuchar texto más despacio"
                    />
                  </>
                )}
              </div>
            </div>

            {question.passage && (
              <div className="space-y-3">{renderPassageWithBlanks(question.passage, question.activeBlankNumber)}</div>
            )}

            {question.visual && (
              <VisualBlockRenderer
                visual={question.visual}
                showEnglishAudio={enableEnglishAudio}
              />
            )}

            {isPart1 && question.sharedWordBank && (
              <div className="space-y-2.5">
                <p className="text-xs text-[#57534E] dark:text-[#A39E96]">
                  Banco compartido de palabras (A–H). Sobran 3 opciones:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {question.sharedWordBank.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-[#F8F6F1] dark:bg-[#141311] text-sm"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="w-6 h-6 rounded bg-[#181614]/8 dark:bg-white/10 text-[#181614] dark:text-[#F4F1EA] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                          {item.key}
                        </span>
                        <span className="font-medium truncate">{item.text}</span>
                      </div>
                      {enableEnglishAudio && (
                        <SpeakButton
                          compact
                          text={item.text}
                          title={`Pronunciar ${item.text}`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className={`${hasLeftPane ? 'lg:col-span-6' : ''} min-w-0 space-y-4`}>
        <div className="rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-4 sm:p-6 space-y-5">
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#ECE7DD] dark:border-[#262421]">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#57534E] dark:text-[#A39E96]">
              <span className="font-semibold uppercase tracking-wide text-[#181614] dark:text-[#F4F1EA]">
                {getAfirmacionShortLabel(question.moduleId, question.afirmacionId)}
              </span>
              <span className="opacity-40">·</span>
              <span>
                Nivel {question.difficulty === 1 ? 'Básico' : question.difficulty === 2 ? 'Medio' : 'Alto'}
              </span>
            </div>
            <button
              onClick={onToggleFlag}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors cursor-pointer shrink-0 ${
                isFlagged
                  ? 'border-[#B45309] bg-[#B45309]/10 text-[#B45309] dark:text-amber-300'
                  : 'border-[#DFD9CE] dark:border-[#2B2926] text-[#57534E] dark:text-[#A39E96] hover:border-[#B45309]/60'
              }`}
              title="Marcar para repasar (Tecla F)"
            >
              <Flag className="w-3.5 h-3.5" fill={isFlagged ? 'currentColor' : 'none'} />
              <span className="hidden sm:inline">{isFlagged ? 'Marcada' : 'Marcar'}</span>
            </button>
          </div>

          <h2 className="font-sans text-[17px] sm:text-[18.5px] font-semibold leading-snug tracking-[-0.01em] text-[#181614] dark:text-[#F4F1EA]">
            {question.prompt}
          </h2>

          <div className={isPart1 ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5' : 'space-y-2'}>
            {question.options.map((opt) => {
              const isSelected = selectedKey === opt.key;
              const isCorrect = question.correctKey === opt.key;

              let btnClass =
                'border-[#DFD9CE] dark:border-[#2B2926] bg-[#FAF8F5]/70 dark:bg-[#141311] hover:border-[#181614]/45 dark:hover:border-[#F4F1EA]/35';
              if (showFeedback) {
                if (isCorrect) {
                  btnClass =
                    'border-[#047857] bg-[#047857]/8 dark:bg-emerald-500/12 text-[#064E3B] dark:text-emerald-200';
                } else if (isSelected && !isCorrect) {
                  btnClass =
                    'border-[#BE123C] bg-[#BE123C]/8 dark:bg-rose-500/12 text-[#881337] dark:text-rose-200';
                } else {
                  btnClass = 'border-[#DFD9CE]/60 dark:border-[#2B2926]/60 opacity-60';
                }
              } else if (isSelected) {
                btnClass =
                  'border-[#1D4ED8] bg-[#1D4ED8]/8 dark:bg-blue-500/18 ring-1 ring-[#1D4ED8]/25';
              }

              const disabled = mode === 'review' || (mode === 'practice' && selectedKey !== null);

              return (
                <button
                  key={opt.key}
                  disabled={disabled}
                  onClick={() => onSelect(opt.key)}
                  className={`w-full text-left flex items-start gap-3 p-3.5 rounded-lg border transition-all ${btnClass} ${
                    disabled ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`w-6.5 h-6.5 rounded shrink-0 font-mono text-xs font-bold flex items-center justify-center border ${
                      showFeedback && isCorrect
                        ? 'bg-[#047857] text-white border-[#047857]'
                        : showFeedback && isSelected && !isCorrect
                          ? 'bg-[#BE123C] text-white border-[#BE123C]'
                          : isSelected
                            ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                            : 'bg-white dark:bg-[#191816] border-[#DFD9CE] dark:border-[#2B2926]'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="flex-1 text-sm leading-relaxed pt-0.5">{opt.text}</span>
                  {showFeedback && isCorrect && (
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#047857] dark:text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {showFeedback && isSelected && !isCorrect && (
                    <XCircle className="w-4.5 h-4.5 text-[#BE123C] dark:text-rose-400 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {mode === 'practice' && selectedKey === null && (
            <div className="pt-1">
              <button
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-amber-400 hover:underline cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {showHint ? 'Ocultar pista' : 'Ver una pista antes de responder'}
              </button>
              {showHint && (
                <div className="mt-2 rounded-lg border border-[#B45309]/30 bg-[#B45309]/6 px-3.5 py-2.5 text-xs text-[#78350F] dark:text-amber-200 leading-relaxed">
                  {question.hint}
                </div>
              )}
            </div>
          )}

          {showFeedback && (
            <div
              className={`rounded-lg border bg-[#FAF8F5] dark:bg-[#141311] p-4 space-y-3 ${
                selectedKey === question.correctKey
                  ? 'border-[#047857]/35'
                  : 'border-[#BE123C]/35'
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {selectedKey === question.correctKey ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#047857] dark:text-emerald-400" />
                    <span className="text-[#047857] dark:text-emerald-300">
                      ¡Correcto! La clave es {question.correctKey}.
                    </span>
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-4 h-4 text-[#BE123C] dark:text-rose-400" />
                    <span className="text-[#BE123C] dark:text-rose-300">
                      {selectedKey ? `Elegiste ${selectedKey}. ` : ''}La respuesta correcta es {question.correctKey}.
                    </span>
                  </>
                )}
              </div>

              <p className="text-sm leading-relaxed text-[#181614] dark:text-[#EAE6DF]">
                {question.explanation}
              </p>

              {Object.keys(question.distractorNotes).length > 0 && (
                <div className="pt-2 border-t border-[#DFD9CE] dark:border-[#2B2926] space-y-1.5">
                  <div className="text-[10.5px] font-mono font-semibold uppercase tracking-wider text-[#57534E] dark:text-[#A39E96]">
                    ¿Por qué se descartan las otras opciones?
                  </div>
                  <ul className="space-y-1 text-xs text-[#57534E] dark:text-[#A39E96]">
                    {Object.entries(question.distractorNotes).map(([k, note]) => (
                      <li key={k} className="leading-relaxed">
                        <span className="font-mono font-bold text-[#181614] dark:text-[#F4F1EA] mr-1.5">
                          {k}:
                        </span>
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="hidden sm:flex text-[11px] font-mono text-[#57534E] dark:text-[#A39E96] flex-wrap gap-3 pt-1">
            <span>
              Atajos: <kbd className="px-1 rounded bg-black/5 dark:bg-white/10">A–{isPart1 ? 'H' : 'D'}</kbd> responder
            </span>
            <span>
              <kbd className="px-1 rounded bg-black/5 dark:bg-white/10">F</kbd> marcar
            </span>
            {onNext && (
              <span>
                <kbd className="px-1 rounded bg-black/5 dark:bg-white/10">Enter</kbd> siguiente
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
