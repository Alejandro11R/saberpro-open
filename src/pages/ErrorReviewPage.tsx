import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Flag, PlayCircle } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { getAfirmacionShortLabel, MODULE_MAP } from '../data/modulesMeta';
import { QUESTION_MAP } from '../data/questions';
import { MASTERY_STREAK_REQUIRED } from '../lib/spacedRepetition';

export function ErrorReviewPage() {
  const { progress, errorQueueIds, flaggedIds, toggleFlag } = useProgress();
  const errorQuestions = errorQueueIds.map((id) => QUESTION_MAP[id]).filter(Boolean);
  const flaggedQuestions = flaggedIds
    .filter((id) => !errorQueueIds.includes(id))
    .map((id) => QUESTION_MAP[id])
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Cola de Errores y Marcadas
          </h1>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
            Cada pregunta que fallas entra aquí. Para sacarla de la cola y marcarla como dominada necesitas acertarla{' '}
            <strong>{MASTERY_STREAK_REQUIRED} veces seguidas</strong>.
          </p>
        </div>

        {errorQuestions.length > 0 && (
          <Link
            to={`/practica/repaso?ids=${errorQueueIds.join(',')}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#BE123C] hover:bg-[#9F1239] text-white text-sm font-semibold shrink-0"
          >
            <PlayCircle className="w-4 h-4" />
            Repasar {errorQuestions.length} error(es)
          </Link>
        )}
      </div>

      {errorQuestions.length === 0 && flaggedQuestions.length === 0 ? (
        <div className="rounded-3xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-10 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-[#047857] dark:text-emerald-400 mx-auto" />
          <h2 className="text-xl font-bold">¡Cola limpia!</h2>
          <p className="text-sm text-[#57534E] dark:text-[#A8A29E] max-w-md mx-auto">
            No tienes errores pendientes ni preguntas marcadas. Sigue practicando módulos o haz un simulacro para detectar nuevas áreas de mejora.
          </p>
          <Link
            to="/"
            className="inline-block mt-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] text-white text-sm font-semibold"
          >
            Explorar módulos
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {errorQuestions.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-base font-bold flex items-center gap-2 text-[#BE123C] dark:text-rose-300">
                <AlertCircle className="w-4 h-4" />
                Pendientes por dominar ({errorQuestions.length})
              </h2>
              <div className="grid md:grid-cols-2 gap-3">
                {errorQuestions.map((q) => {
                  const qp = progress.questions[q.id];
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                          {MODULE_MAP[q.moduleId].shortName} ·{' '}
                          {getAfirmacionShortLabel(q.moduleId, q.afirmacionId)}
                        </span>
                        <span className="font-mono font-bold px-2 py-0.5 rounded-full bg-[#B45309]/12 text-[#B45309] dark:text-amber-300">
                          Racha {qp?.consecutiveCorrect ?? 0}/{MASTERY_STREAK_REQUIRED}
                        </span>
                      </div>
                      <p className="text-sm font-medium line-clamp-2">{q.prompt}</p>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <Link
                          to={`/practica/${q.moduleId}?ids=${q.id}`}
                          className="text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:underline"
                        >
                          Reintentar pregunta →
                        </Link>
                        <span className="text-[11px] font-mono text-[#57534E] dark:text-[#A8A29E]">
                          {qp?.attempts ?? 0} intento(s)
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {flaggedQuestions.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold flex items-center gap-2 text-[#B45309] dark:text-amber-300">
                  <Flag className="w-4 h-4" />
                  Marcadas para revisión ({flaggedQuestions.length})
                </h2>
                <Link
                  to={`/practica/repaso?ids=${flaggedQuestions.map((q) => q.id).join(',')}`}
                  className="text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:underline"
                >
                  Practicar marcadas →
                </Link>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {flaggedQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="text-[11px] font-semibold text-[#57534E] dark:text-[#A8A29E]">
                        {MODULE_MAP[q.moduleId].shortName}
                      </div>
                      <p className="text-sm font-medium line-clamp-2">{q.prompt}</p>
                      <Link
                        to={`/practica/${q.moduleId}?ids=${q.id}`}
                        className="inline-block text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD] hover:underline pt-1"
                      >
                        Abrir pregunta
                      </Link>
                    </div>
                    <button
                      onClick={() => toggleFlag(q.id)}
                      className="text-xs font-semibold text-[#B45309] hover:underline shrink-0 cursor-pointer"
                    >
                      Quitar
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
