import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Share2,
  Swords,
  Trophy,
} from 'lucide-react';
import { trackEvent } from '../components/AnalyticsTracker';
import { QuestionCard } from '../components/QuestionCard';
import { useProgress } from '../context/ProgressContext';
import { MODULES_META } from '../data/modulesMeta';
import { ALL_QUESTIONS, getQuestionsByModule, QUESTION_MAP } from '../data/questions';
import {
  buildChallengeUrl,
  ChallengePayload,
  decodeChallenge,
  encodeChallenge,
} from '../lib/challengeCodec';
import { formatDuration } from '../lib/scoring';
import { shuffleArray, shuffleQuestionOptions, stringToSeed } from '../lib/shuffle';
import { OptionKey, Question } from '../types/saberpro';

const QUIZ_MODULES = MODULES_META.filter((m) => !m.isOpenEnded);

export function ChallengePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const codeParam = searchParams.get('c');
  const incoming = useMemo(() => (codeParam ? decodeChallenge(codeParam) : null), [codeParam]);

  const { activeSpecificModules, progress, recordAnswer, toggleFlag } = useProgress();

  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [creatorName, setCreatorName] = useState('');
  const [topic, setTopic] = useState<string>('carrera');
  const [count, setCount] = useState<5 | 10>(5);

  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [activeTitle, setActiveTitle] = useState('');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);

  useEffect(() => {
    setPhase('setup');
    setAnswers({});
    setIndex(0);
    setElapsedSec(0);
  }, [codeParam]);

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const startCreatedChallenge = () => {
    let pool: Question[] = [];
    let title = 'Reto SaberPro Open';
    if (topic === 'genericas') {
      pool = ALL_QUESTIONS.filter((q) =>
        ['lectura-critica', 'razonamiento-cuantitativo', 'competencias-ciudadanas', 'ingles'].includes(
          q.moduleId
        )
      );
      title = 'Mix Competencias Genéricas';
    } else if (topic === 'carrera') {
      const allowed = new Set<string>([
        'lectura-critica',
        'razonamiento-cuantitativo',
        'competencias-ciudadanas',
        'ingles',
        ...activeSpecificModules,
      ]);
      pool = ALL_QUESTIONS.filter((q) => allowed.has(q.moduleId));
      title = activeSpecificModules.length > 0 ? 'Mix de tu carrera' : 'Mix Genéricas';
    } else {
      pool = getQuestionsByModule(topic as (typeof QUIZ_MODULES)[number]['id']);
      title = QUIZ_MODULES.find((m) => m.id === topic)?.shortName ?? 'Módulo';
    }

    const chosen = shuffleArray(pool).slice(0, Math.min(count, pool.length));
    const ready = chosen.map((q) => shuffleQuestionOptions(q, stringToSeed(q.id + title)));
    trackEvent('challenge_created', { count: ready.length });
    setActiveQuestions(ready);
    setActiveTitle(`${title} (${ready.length})`);
    setAnswers({});
    setIndex(0);
    setElapsedSec(0);
    setPhase('running');
  };

  const startIncomingChallenge = () => {
    if (!incoming) return;
    const qs = incoming.qids
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is Question => Boolean(q))
      .map((q) => shuffleQuestionOptions(q, stringToSeed(q.id + incoming.title)));
    setActiveQuestions(qs);
    setActiveTitle(incoming.title);
    setAnswers({});
    setIndex(0);
    setElapsedSec(0);
    setPhase('running');
  };

  const finishChallenge = () => {
    for (const q of activeQuestions) {
      const ans = answers[q.id];
      if (ans) recordAnswer(q.id, ans, ans === q.correctKey);
    }
    setPhase('result');
  };

  const myCorrect = activeQuestions.filter((q) => answers[q.id] === q.correctKey).length;

  const sharePayload: ChallengePayload | null =
    phase === 'result'
      ? {
          v: 1,
          creator: creatorName.trim() || 'Un compañero',
          title: activeTitle,
          qids: activeQuestions.map((q) => q.id),
          creatorScore: myCorrect,
          creatorTimeSec: Math.max(1, elapsedSec),
        }
      : null;

  const shareUrl = sharePayload ? buildChallengeUrl(encodeChallenge(sharePayload)) : '';

  const copyText = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsg(msg);
      window.setTimeout(() => setCopiedMsg(null), 2600);
    } catch {
      setCopiedMsg('No se pudo copiar automáticamente; selecciona el enlace abajo.');
    }
  };

  if (phase === 'setup') {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#7C3AED]/10 text-[#6D28D9] dark:text-violet-300">
            <Swords className="w-3.5 h-3.5" />
            100% sin servidor · Compartible por WhatsApp
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Reto entre compañeros por enlace
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
            Las mismas preguntas y el cronómetro viajan codificados en el link. No requiere cuentas ni base de datos.
          </p>
        </div>

        {incoming ? (
          <div className="rounded-3xl border border-[#7C3AED]/40 bg-white dark:bg-[#1C1B19] p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#6D28D9] dark:text-violet-300">
                ¡Te han retado!
              </div>
              <h2 className="text-2xl font-extrabold">{incoming.title}</h2>
              <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
                <strong>{incoming.creator}</strong> completó estas{' '}
                <strong>{incoming.qids.length} preguntas</strong> con una marca de:
              </p>
            </div>
            <div className="flex flex-wrap gap-4 py-2">
              <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] px-5 py-3">
                <div className="text-[11px] text-[#57534E] dark:text-[#A8A29E]">Aciertos</div>
                <div className="text-2xl font-extrabold font-mono text-[#6D28D9] dark:text-violet-300">
                  {incoming.creatorScore}/{incoming.qids.length}
                </div>
              </div>
              <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29] px-5 py-3">
                <div className="text-[11px] text-[#57534E] dark:text-[#A8A29E]">Tiempo</div>
                <div className="text-2xl font-extrabold font-mono">
                  {formatDuration(incoming.creatorTimeSec)}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={startIncomingChallenge}
                className="px-6 py-3 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold cursor-pointer"
              >
                Aceptar reto
              </button>
              <button
                onClick={() => setSearchParams({})}
                className="px-5 py-3 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-sm font-semibold cursor-pointer"
              >
                Crear un reto nuevo
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 sm:p-7 space-y-5">
            {codeParam && (
              <div className="text-xs rounded-xl border border-[#BE123C]/25 bg-[#BE123C]/10 text-[#BE123C] dark:text-rose-300 px-3.5 py-2">
                El enlace de reto está incompleto o vencido. Puedes generar uno nuevo abajo.
              </div>
            )}

            <label className="block space-y-1.5 text-sm">
              <span className="font-semibold">Tu nombre o apodo (opcional)</span>
              <input
                type="text"
                maxLength={32}
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
                placeholder="Ej. Alejo"
                className="w-full rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-4 py-2.5 text-sm"
              />
            </label>

            <label className="block space-y-1.5 text-sm">
              <span className="font-semibold">Tema del reto</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-4 py-2.5 text-sm"
              >
                <option value="carrera">Mix de tu carrera actual</option>
                <option value="genericas">Solo Competencias Genéricas</option>
                {QUIZ_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({getQuestionsByModule(m.id).length} disp.)
                  </option>
                ))}
              </select>
            </label>

            <div className="space-y-1.5 text-sm">
              <span className="font-semibold">Cantidad de preguntas</span>
              <div className="flex gap-3">
                {[5, 10].map((n) => (
                  <button
                    key={n}
                    onClick={() => setCount(n as 5 | 10)}
                    className={`flex-1 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer ${
                      count === n
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-[#FAF8F5] dark:bg-[#161513] border-[#E7E2DA] dark:border-[#2E2C29]'
                    }`}
                  >
                    {n} preguntas
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={startCreatedChallenge}
              className="w-full py-3 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold cursor-pointer"
            >
              Comenzar reto y generar enlace
            </button>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'result') {
    const iWon = incoming
      ? myCorrect > incoming.creatorScore ||
        (myCorrect === incoming.creatorScore && elapsedSec < incoming.creatorTimeSec)
      : false;
    const tied = incoming
      ? myCorrect === incoming.creatorScore && elapsedSec === incoming.creatorTimeSec
      : false;

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 sm:p-8 text-center space-y-4">
          {incoming ? (
            <>
              <Trophy className="w-12 h-12 mx-auto text-[#F59E0B]" />
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                {tied ? '¡Empate exacto!' : iWon ? '¡Ganaste el reto!' : `Ganó ${incoming.creator}`}
              </h1>
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-2">
                <div className="rounded-2xl border border-[#1D4ED8]/40 bg-[#1D4ED8]/10 p-4">
                  <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">Tú</div>
                  <div className="text-3xl font-extrabold font-mono">
                    {myCorrect}/{activeQuestions.length}
                  </div>
                  <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                    {formatDuration(elapsedSec)}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] p-4">
                  <div className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
                    {incoming.creator}
                  </div>
                  <div className="text-3xl font-extrabold font-mono">
                    {incoming.creatorScore}/{incoming.qids.length}
                  </div>
                  <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                    {formatDuration(incoming.creatorTimeSec)}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-12 h-12 mx-auto text-[#047857]" />
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                ¡Reto listo! Hiciste {myCorrect}/{activeQuestions.length}
              </h1>
              <p className="text-sm font-mono text-[#57534E] dark:text-[#A8A29E]">
                Tiempo: {formatDuration(elapsedSec)} · Envía este enlace para que te superen:
              </p>
            </>
          )}

          {shareUrl && (
            <div className="space-y-3 pt-2 text-left">
              <div className="rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3.5 py-2.5 text-xs font-mono break-all">
                {shareUrl}
              </div>
              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  onClick={() => copyText(shareUrl, '¡Enlace copiado!')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copiar enlace
                </button>
                <button
                  onClick={() =>
                    copyText(
                      `Te reto en SaberPro Open (${activeTitle}): hice ${myCorrect}/${activeQuestions.length} en ${formatDuration(elapsedSec)}. ¿Puedes superarme?\n${shareUrl}`,
                      '¡Mensaje para WhatsApp copiado!'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Copiar mensaje WhatsApp
                </button>
              </div>
              {copiedMsg && (
                <div className="text-center text-xs font-semibold text-[#047857] dark:text-emerald-300">
                  {copiedMsg}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => {
                setSearchParams({});
                setPhase('setup');
              }}
              className="px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-xs font-semibold cursor-pointer"
            >
              Crear otro reto
            </button>
            <Link
              to="/"
              className="px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-xs font-semibold"
            >
              Volver al inicio
            </Link>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="font-bold text-lg">Revisión de respuestas</h2>
          {activeQuestions.map((q, i) => (
            <div key={q.id} className="space-y-1">
              <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                Pregunta #{i + 1}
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
      </div>
    );
  }

  const current = activeQuestions[index];
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-sm font-bold flex items-center gap-1.5">
            <Swords className="w-4 h-4 text-[#6D28D9]" />
            {activeTitle}
          </div>
          <div className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
            Pregunta {index + 1} de {activeQuestions.length} · Respondidas: {Object.keys(answers).length}
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] font-mono text-sm font-bold">
          <Clock className="w-4 h-4 text-[#6D28D9]" />
          {formatDuration(elapsedSec)}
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
          if (index < activeQuestions.length - 1) setIndex((i) => i + 1);
        }}
      />

      <div className="flex items-center justify-between pt-2">
        <button
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] text-sm font-semibold disabled:opacity-40 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Anterior
        </button>

        {index < activeQuestions.length - 1 ? (
          <button
            onClick={() => setIndex((i) => i + 1)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-semibold cursor-pointer"
          >
            Siguiente
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={finishChallenge}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold cursor-pointer"
          >
            Ver resultado y enlace
            <CheckCircle2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
