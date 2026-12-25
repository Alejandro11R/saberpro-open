import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Map,
  PlayCircle,
  RotateCw,
} from 'lucide-react';
import { ScoreBadge } from '../components/ScoreBadge';
import { useProgress } from '../context/ProgressContext';
import {
  ENGLISH_FLASHCARDS,
  ENGLISH_GRAMMAR_LESSONS,
  ENGLISH_PART_GUIDES,
  FLASHCARD_DECK_LABELS,
} from '../data/guides/englishRoute';
import { getEnglishQuestionsByPart } from '../data/questions';
import { getEnglishCEFR, getEnglishCEFRDescription } from '../lib/scoring';
import { EnglishFlashcard } from '../types/saberpro';

export function EnglishRoutePage() {
  const { progress, getModuleStats, toggleFlashcardMastered } = useProgress();
  const [tab, setTab] = useState<'mapa' | 'gramatica' | 'flashcards'>('mapa');
  const [deckFilter, setDeckFilter] = useState<'all' | EnglishFlashcard['deck']>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const stats = getModuleStats('ingles');
  const cefr = stats.estimatedScore !== null ? getEnglishCEFR(stats.estimatedScore) : null;

  const filteredCards =
    deckFilter === 'all'
      ? ENGLISH_FLASHCARDS
      : ENGLISH_FLASHCARDS.filter((c) => c.deck === deckFilter);
  const activeCard = filteredCards[cardIndex] ?? filteredCards[0];
  const isMastered = activeCard ? progress.flashcardsMastered.includes(activeCard.id) : false;

  const handleSelectDeck = (d: 'all' | EnglishFlashcard['deck']) => {
    setDeckFilter(d);
    setCardIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-[#0369A1]/10 text-[#0369A1] dark:text-sky-300">
            Ruta especial para retomar · MCER -A1 → B2
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Inglés Saber Pro: las 7 partes paso a paso
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
            Ideal si ya viste inglés antes y estás retomando. Domina primero las partes rápidas (1, 2 y 3) para asegurar puntos y luego sube hacia lectura inferencial y conectores B1–B2.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] p-4 lg:w-80 shrink-0 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
              Nivel estimado actual
            </span>
            {stats.estimatedScore !== null && (
              <ScoreBadge score={stats.estimatedScore} isEnglish />
            )}
          </div>
          <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A8A29E]">
            {cefr
              ? getEnglishCEFRDescription(cefr)
              : 'Practica cualquiera de las 7 partes para obtener tu nivel MCER estimado.'}
          </p>
          <div className="pt-1 flex items-center justify-between text-xs font-mono">
            <span>Flashcards: {progress.flashcardsMastered.length}/60</span>
            <Link to="/practica/ingles" className="text-[#1D4ED8] dark:text-[#93C5FD] font-sans font-semibold hover:underline">
              Practicar las 35 →
            </Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E7E2DA] dark:border-[#2E2C29] pb-2">
        {[
          { id: 'mapa', label: 'Mapa de 7 Partes', icon: Map },
          { id: 'gramatica', label: 'Guía de Gramática (6)', icon: BookOpen },
          { id: 'flashcards', label: 'Flashcards (60)', icon: Layers },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0369A1] text-white'
                  : 'text-[#57534E] dark:text-[#A8A29E] hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'mapa' && (
        <div className="grid md:grid-cols-2 gap-4">
          {ENGLISH_PART_GUIDES.map((g) => {
            const qs = getEnglishQuestionsByPart(g.part);
            const answered = qs.filter((q) => (progress.questions[q.id]?.attempts ?? 0) > 0).length;
            const correct = qs.filter((q) => progress.questions[q.id]?.lastWasCorrect).length;
            const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;

            return (
              <div
                key={g.part}
                className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#0369A1]/10 text-[#0369A1] dark:text-sky-300">
                      Parte {g.part} · {g.cefrRange}
                    </span>
                    <span className="text-[11px] font-mono text-[#57534E] dark:text-[#A8A29E]">
                      ~{g.officialCount} ítems en examen real
                    </span>
                  </div>
                  <div>
                    <h3 className="font-bold text-base">{g.title}</h3>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1 leading-relaxed">
                      {g.skillTested}
                    </p>
                  </div>
                  <ul className="space-y-1.5 text-xs leading-relaxed">
                    {g.strategies.map((s, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#0369A1] dark:text-sky-400 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#E7E2DA]/70 dark:border-[#2E2C29]/70 flex items-center justify-between gap-3">
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-[#57534E] dark:text-[#A8A29E]">
                      <span>{answered}/{qs.length} practicadas</span>
                      <span>{answered > 0 ? `${pct}%` : '—'}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#E7E2DA] dark:bg-[#2E2C29] overflow-hidden">
                      <div className="h-full bg-[#0369A1] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <Link
                    to={`/practica/ingles?parte=${g.part}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0369A1] hover:bg-[#075985] text-white text-xs font-semibold shrink-0"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    Practicar
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'gramatica' && (
        <div className="space-y-4">
          {ENGLISH_GRAMMAR_LESSONS.map((lesson) => (
            <section
              key={lesson.id}
              className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg font-bold">{lesson.title}</h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#0369A1]/10 text-[#0369A1] dark:text-sky-300">
                  Nivel base {lesson.level}
                </span>
              </div>
              <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">{lesson.summary}</p>
              <div className="grid md:grid-cols-2 gap-3">
                {lesson.rules.map((r, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] p-4 space-y-1.5"
                  >
                    <div className="text-xs font-mono font-bold text-[#0369A1] dark:text-sky-300">
                      {r.pattern}
                    </div>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                      {r.usage}
                    </p>
                    <p className="text-sm font-serif italic pt-1 border-t border-[#E7E2DA]/60 dark:border-[#2E2C29]/60">
                      “{r.example}”
                    </p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-[#BE123C]/8 dark:bg-rose-950/25 border border-[#BE123C]/20 p-3.5 space-y-1">
                <div className="text-xs font-bold text-[#BE123C] dark:text-rose-300">
                  Errores típicos a evitar:
                </div>
                <ul className="space-y-1 text-xs text-[#881337] dark:text-rose-200">
                  {lesson.commonMistakes.map((m, mi) => (
                    <li key={mi}>• {m}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === 'flashcards' && activeCard && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => handleSelectDeck('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                deckFilter === 'all'
                  ? 'bg-[#0369A1] text-white border-[#0369A1]'
                  : 'border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19]'
              }`}
            >
              Todas (60)
            </button>
            {(Object.keys(FLASHCARD_DECK_LABELS) as EnglishFlashcard['deck'][]).map((d) => (
              <button
                key={d}
                onClick={() => handleSelectDeck(d)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                  deckFilter === d
                    ? 'bg-[#0369A1] text-white border-[#0369A1]'
                    : 'border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19]'
                }`}
              >
                {FLASHCARD_DECK_LABELS[d]}
              </button>
            ))}
          </div>

          <div
            onClick={() => setFlipped((v) => !v)}
            className="perspective-1000 cursor-pointer select-none"
          >
            <div
              className={`relative min-h-[260px] w-full transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="backface-hidden absolute inset-0 rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-8 flex flex-col items-center justify-center text-center shadow-sm space-y-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#0369A1]/10 text-[#0369A1] dark:text-sky-300">
                    {FLASHCARD_DECK_LABELS[activeCard.deck]}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-black/5 dark:bg-white/10">
                    {activeCard.level}
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {activeCard.front}
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-[#57534E] dark:text-[#A8A29E] pt-2">
                  <RotateCw className="w-3.5 h-3.5" />
                  Toca para ver significado, ejemplo y tip
                </div>
              </div>

              {/* Back */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-3xl border border-[#0369A1]/40 bg-[#F0F9FF] dark:bg-[#16222E] p-8 flex flex-col items-center justify-center text-center shadow-sm space-y-3">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0369A1] dark:text-sky-300">
                  {activeCard.translation}
                </div>
                <p className="text-sm sm:text-base font-serif italic max-w-lg">
                  “{activeCard.example}”
                </p>
                <div className="rounded-xl bg-white/80 dark:bg-black/25 px-4 py-2 text-xs text-[#57534E] dark:text-[#D6D3D1] max-w-md">
                  <strong>Tip:</strong> {activeCard.tip}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] text-sm font-semibold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </button>

            <button
              onClick={() => toggleFlashcardMastered(activeCard.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                isMastered
                  ? 'bg-[#047857] text-white'
                  : 'border border-[#047857] text-[#047857] dark:text-emerald-300 hover:bg-[#047857]/10'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isMastered ? 'Dominada ✓' : 'Marcar como dominada'}
            </button>

            <button
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i + 1) % filteredCards.length);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] text-sm font-semibold cursor-pointer"
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="text-center text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
            Tarjeta {cardIndex + 1} de {filteredCards.length}
          </div>
        </div>
      )}
    </div>
  );
}
