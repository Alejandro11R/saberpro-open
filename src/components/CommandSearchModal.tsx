import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  HelpCircle,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { SearchCategory, searchConcepts } from '../lib/searchIndex';

interface CommandSearchModalProps {
  onClose: () => void;
}

const CATEGORY_META: Record<SearchCategory, { label: string; icon: typeof Search }> = {
  atajo: { label: 'Acceso rápido', icon: Compass },
  modulo: { label: 'Módulo', icon: BookOpen },
  guia: { label: 'Guía', icon: Sparkles },
  flashcard: { label: 'Flashcard', icon: Layers },
  pregunta: { label: 'Pregunta', icon: HelpCircle },
};

export function CommandSearchModal({ onClose }: CommandSearchModalProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => searchConcepts(query, 20), [query]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-idx="${activeIndex}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const handleSelect = (to: string) => {
    navigate(to);
    onClose();
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => (results.length > 0 ? (i + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => (results.length > 0 ? (i - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        handleSelect(results[activeIndex].to);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [results, activeIndex, onClose]);

  return (
    <div
      data-modal-open="true"
      className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-start justify-center pt-4 sm:pt-[10vh] px-3 sm:px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Buscador global de SaberPro Open"
        className="w-full max-w-2xl rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-[#FAF8F5] dark:bg-[#181715] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#1C1B19]">
          <Search className="w-4 h-4 text-[#57534E] dark:text-[#A39E96] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busca módulos, fórmulas, tutela, VAN, UML, although…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#78716C] dark:placeholder:text-[#78716C]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[11px] font-mono px-1.5 py-0.5 rounded border border-[#DFD9CE] dark:border-[#2B2926] text-[#57534E] dark:text-[#A39E96] hover:text-[#181614] dark:hover:text-[#F4F1EA] cursor-pointer"
            >
              Limpiar
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="p-1 rounded-md text-[#57534E] dark:text-[#A39E96] hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div ref={listRef} className="max-h-[68dvh] sm:max-h-[58vh] overflow-y-auto p-2 space-y-1">
          {results.length === 0 ? (
            <div className="py-12 px-4 text-center space-y-1">
              <p className="text-sm font-semibold">Sin resultados para “{query}”</p>
              <p className="text-xs text-[#57534E] dark:text-[#A39E96]">
                Prueba con palabras clave como <span className="font-mono">tutela</span>,{' '}
                <span className="font-mono">VAN</span>, <span className="font-mono">UML</span>,{' '}
                <span className="font-mono">porcentaje</span> o{' '}
                <span className="font-mono">although</span>.
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const meta = CATEGORY_META[item.category];
              const Icon = meta.icon;
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-idx={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item.to)}
                  className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1C1917] text-[#F8F6F1] dark:bg-[#F4F1EA] dark:text-[#11100F]'
                      : 'hover:bg-black/[0.04] dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? 'opacity-90' : 'text-[#57534E] dark:text-[#A39E96]'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold truncate">{item.title}</span>
                    </div>
                    <div
                      className={`text-xs truncate mt-0.5 ${
                        active ? 'opacity-75' : 'text-[#57534E] dark:text-[#A39E96]'
                      }`}
                    >
                      {item.subtitle}
                    </div>
                  </div>
                  <span
                    className={`hidden sm:inline-flex shrink-0 px-2 py-0.5 rounded text-[10.5px] font-mono font-medium border ${
                      active
                        ? 'border-current/25 opacity-90'
                        : 'border-[#DFD9CE] dark:border-[#2B2926] text-[#57534E] dark:text-[#A39E96]'
                    }`}
                  >
                    {item.badge}
                  </span>
                  <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${active ? 'opacity-100' : 'opacity-30'}`} />
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#DFD9CE] dark:border-[#2B2926] bg-white/80 dark:bg-[#1C1B19] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#57534E] dark:text-[#A39E96]">
          <span className="hidden sm:inline">↑↓ navegar · Enter abrir · Esc cerrar</span>
          <span>14 módulos · guías · 60 flashcards · 232 preguntas</span>
        </div>
      </div>
    </div>
  );
}
