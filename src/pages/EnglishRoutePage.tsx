import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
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
import { SpeakButton } from '../components/SpeakButton';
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

type EnglishTab = 'mapa' | 'gramatica' | 'flashcards';

export function EnglishRoutePage() {
  const { progress, getModuleStats, toggleFlashcardMastered } = useProgress();
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') as EnglishTab | null;
  const cardParam = searchParams.get('card');
  const lessonParam = searchParams.get('lesson');

  const [tab, setTab] = useState<EnglishTab>(() =>
    tabParam && ['mapa', 'gramatica', 'flashcards'].includes(tabParam) ? tabParam : 'mapa'
  );
  const [deckFilter, setDeckFilter] = useState<'all' | EnglishFlashcard['deck']>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (tabParam && ['mapa', 'gramatica', 'flashcards'].includes(tabParam)) {
      setTab(tabParam);
    }
    if (cardParam) {
      const idx = ENGLISH_FLASHCARDS.findIndex((c) => c.id === cardParam);
      if (idx >= 0) {
        setTab('flashcards');
        setDeckFilter('all');
        setCardIndex(idx);
        setFlipped(false);
      }
    }
    if (lessonParam) {
      setTab('gramatica');
      const timer = window.setTimeout(() => {
        document.getElementById(`lesson-${lessonParam}`)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [tabParam, cardParam, lessonParam]);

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
    <div className="space-y-7">
      {/* Editorial Masthead */}
      <section className="grid lg:grid-cols-12 gap-6 pb-7 border-b border-[#DFD9CE] dark:border-[#2B2926] items-start">
        <div className="lg:col-span-8 space-y-2.5">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0369A1] dark:text-sky-300">
            Ruta especial para retomar · MCER -A1 → B2 · Audio incluido
          </div>
          <h1 className="font-sans text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-tight">
            Inglés Saber Pro: las 7 partes paso a paso
          </h1>
          <p className="text-sm sm:text-[15px] text-[#57534E] dark:text-[#A39E96] leading-relaxed max-w-2xl">
            Ideal si ya viste inglés antes y estás retomando. Asegura primero los puntos rápidos (partes 1, 2 y 3), escucha la pronunciación real con un clic y sube hacia lectura inferencial y conectores B1–B2.
          </p>
        </div>

        <aside className="lg:col-span-4 rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#57534E] dark:text-[#A39E96]">
              Nivel estimado
            </span>
            {stats.estimatedScore !== null && (
              <ScoreBadge score={stats.estimatedScore} isEnglish />
            )}
          </div>
          <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A39E96]">
            {cefr
              ? getEnglishCEFRDescription(cefr)
              : 'Practica cualquiera de las 7 partes para obtener tu nivel MCER estimado.'}
          </p>
          <div className="pt-2 border-t border-[#ECE7DD] dark:border-[#262421] flex items-center justify-between text-xs font-mono">
            <span>Flashcards: {progress.flashcardsMastered.length}/60</span>
            <Link
              to="/practica/ingles"
              className="text-[#0369A1] dark:text-sky-300 font-sans font-semibold hover:underline"
            >
              Practicar las 35 →
            </Link>
          </div>
        </aside>
      </section>

      {/* Tabs */}
      <div className="flex flex-nowrap overflow-x-auto gap-5 sm:gap-6 border-b border-[#DFD9CE] dark:border-[#2B2926]">
        {[
          { id: 'mapa', label: 'Mapa de 7 Partes', icon: Map },
          { id: 'gramatica', label: 'Guía de Gramática (6)', icon: BookOpen },
          { id: 'flashcards', label: 'Flashcards con audio (60)', icon: Layers },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as EnglishTab)}
              className={`inline-flex items-center gap-1.5 pb-3 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                active
                  ? 'border-[#0369A1] text-[#181614] dark:border-sky-400 dark:text-[#F4F1EA]'
                  : 'border-transparent text-[#57534E] dark:text-[#A39E96] hover:text-[#181614] dark:hover:text-[#F4F1EA]'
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
              <article
                key={g.part}
                className="rounded-xl border border-[#E5E0D8] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-5 flex flex-col justify-between gap-4 hover:border-[#C8C0B4] dark:hover:border-[#3F3B36] transition-all"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-bold uppercase tracking-wide text-[#0369A1] dark:text-sky-300">
                      Parte {g.part} · {g.cefrRange}
                    </span>
                    <span className="text-[#57534E] dark:text-[#A39E96]">
                      ~{g.officialCount} ítems reales
                    </span>
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-[16.5px] tracking-[-0.015em] leading-snug">{g.title}</h3>
                    <p className="text-xs text-[#57534E] dark:text-[#A39E96] mt-1 leading-relaxed">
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

                <div className="pt-3 border-t border-[#ECE7DD] dark:border-[#262421] flex items-center justify-between gap-3">
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-[#57534E] dark:text-[#A39E96]">
                      <span>{answered}/{qs.length} practicadas</span>
                      <span>{answered > 0 ? `${pct}%` : '—'}</span>
                    </div>
                    <div className="h-1 rounded-full bg-[#ECE7DD] dark:bg-[#2B2926] overflow-hidden">
                      <div className="h-full bg-[#0369A1] rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                  <Link
                    to={`/practica/ingles?parte=${g.part}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#181614] dark:bg-[#F4F1EA] text-[#F8F6F1] dark:text-[#11100F] hover:bg-[#0369A1] dark:hover:bg-sky-300 text-xs font-semibold shrink-0 transition-colors"
                  >
                    <PlayCircle className="w-3.5 h-3.5" />
                    Practicar
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {tab === 'gramatica' && (
        <div className="space-y-5">
          {ENGLISH_GRAMMAR_LESSONS.map((lesson) => {
            const isHighlighted = lessonParam === lesson.id;
            return (
              <section
                key={lesson.id}
                id={`lesson-${lesson.id}`}
                className={`scroll-mt-24 rounded-xl border bg-white dark:bg-[#191816] p-6 space-y-4 ${
                  isHighlighted
                    ? 'border-[#1D4ED8] ring-1 ring-[#1D4ED8]/25'
                    : 'border-[#E5E0D8] dark:border-[#2B2926]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#ECE7DD] dark:border-[#262421]">
                  <h3 className="font-sans text-lg font-bold tracking-[-0.015em]">{lesson.title}</h3>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold border border-[#0369A1]/25 bg-[#0369A1]/8 text-[#0369A1] dark:text-sky-300">
                    Nivel {lesson.level}
                  </span>
                </div>
                <p className="text-sm text-[#57534E] dark:text-[#A39E96]">{lesson.summary}</p>
                <div className="grid md:grid-cols-2 gap-3">
                  {lesson.rules.map((r, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-[#F8F6F1] dark:bg-[#141311] p-4 space-y-1.5"
                    >
                      <div className="text-xs font-mono font-bold text-[#0369A1] dark:text-sky-300">
                        {r.pattern}
                      </div>
                      <p className="text-xs text-[#57534E] dark:text-[#A39E96] leading-relaxed">
                        {r.usage}
                      </p>
                      <div className="flex items-start justify-between gap-2 pt-1.5 border-t border-[#DFD9CE]/70 dark:border-[#2B2926]">
                        <p className="text-sm font-serif italic">“{r.example}”</p>
                        <SpeakButton compact text={r.example} title="Escuchar ejemplo" />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg bg-[#BE123C]/6 dark:bg-rose-950/25 border border-[#BE123C]/20 p-3.5 space-y-1">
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
            );
          })}
        </div>
      )}

      {tab === 'flashcards' && activeCard && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="flex flex-wrap justify-center gap-1.5">
            <button
              onClick={() => handleSelectDeck('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold border cursor-pointer transition-colors ${
                deckFilter === 'all'
                  ? 'bg-[#181614] text-[#F8F6F1] border-[#181614] dark:bg-[#F4F1EA] dark:text-[#11100F] dark:border-[#F4F1EA]'
                  : 'border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816]'
              }`}
            >
              Todas (60)
            </button>
            {(Object.keys(FLASHCARD_DECK_LABELS) as EnglishFlashcard['deck'][]).map((d) => (
              <button
                key={d}
                onClick={() => handleSelectDeck(d)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold border cursor-pointer transition-colors ${
                  deckFilter === d
                    ? 'bg-[#181614] text-[#F8F6F1] border-[#181614] dark:bg-[#F4F1EA] dark:text-[#11100F] dark:border-[#F4F1EA]'
                    : 'border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816]'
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
              className={`relative min-h-[300px] sm:min-h-[275px] w-full transition-transform duration-500 transform-style-3d ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front */}
              <div className="backface-hidden absolute inset-0 rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-5 sm:p-8 flex flex-col items-center justify-center text-center shadow-xs space-y-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#57534E] dark:text-[#A39E96]">
                  <span className="uppercase tracking-wider text-[#0369A1] dark:text-sky-300 font-semibold">
                    {FLASHCARD_DECK_LABELS[activeCard.deck]}
                  </span>
                  <span className="opacity-40">·</span>
                  <span>{activeCard.level}</span>
                </div>
                <div className="font-sans text-2xl sm:text-4xl font-bold tracking-[-0.025em] break-words max-w-full">
                  {activeCard.front}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <SpeakButton
                    text={activeCard.front}
                    label="Escuchar"
                    title="Escuchar pronunciación"
                  />
                  <SpeakButton
                    text={activeCard.front}
                    rate={0.72}
                    label="Lento 0.75x"
                    title="Escuchar pronunciación lenta"
                  />
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs text-[#78716C] dark:text-[#78716C] pt-1">
                  <RotateCw className="w-3.5 h-3.5" />
                  Toca la ficha para ver significado, ejemplo y tip
                </div>
              </div>

              {/* Back */}
              <div className="backface-hidden rotate-y-180 absolute inset-0 rounded-xl border border-[#0369A1]/40 bg-[#F0F7FC] dark:bg-[#16202A] p-5 sm:p-8 flex flex-col items-center justify-center text-center shadow-xs space-y-3.5">
                <div className="font-sans text-xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0369A1] dark:text-sky-300">
                  {activeCard.translation}
                </div>
                <p className="text-sm sm:text-base font-serif italic max-w-lg">
                  “{activeCard.example}”
                </p>
                <SpeakButton
                  text={activeCard.example}
                  label="Escuchar ejemplo"
                  title="Escuchar oración de ejemplo"
                />
                <div className="rounded-lg bg-white/85 dark:bg-black/25 border border-[#DFD9CE]/60 dark:border-white/10 px-4 py-2 text-xs text-[#57534E] dark:text-[#D6D3D1] max-w-md">
                  <strong>Tip:</strong> {activeCard.tip}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2.5">
            <button
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i - 1 + filteredCards.length) % filteredCards.length);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] text-sm font-semibold cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Anterior
            </button>

            <button
              onClick={() => toggleFlashcardMastered(activeCard.id)}
              className={`col-span-2 sm:col-span-1 order-first sm:order-none inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                isMastered
                  ? 'bg-[#047857] text-white'
                  : 'border border-[#047857] text-[#047857] dark:text-emerald-300 hover:bg-[#047857]/10'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isMastered ? 'Dominada ✓' : 'Marcar dominada'}
            </button>

            <button
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i + 1) % filteredCards.length);
              }}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] text-sm font-semibold cursor-pointer"
            >
              Siguiente
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="text-center text-xs font-mono text-[#57534E] dark:text-[#A39E96]">
            Ficha {cardIndex + 1} de {filteredCards.length}
          </div>
        </div>
      )}
    </div>
  );
}
