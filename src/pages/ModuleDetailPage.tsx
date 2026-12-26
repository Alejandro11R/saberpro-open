import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, BarChart3, BookOpen, PlayCircle } from 'lucide-react';
import { ScoreBadge } from '../components/ScoreBadge';
import { StudyGuideView } from '../components/StudyGuideView';
import { useProgress } from '../context/ProgressContext';
import { ALL_GUIDES_MAP } from '../data/guides';
import { MODULE_MAP } from '../data/modulesMeta';
import { getQuestionsByAfirmacion, getQuestionsByModule } from '../data/questions';
import { ModuleId } from '../types/saberpro';

export function ModuleDetailPage() {
  const { moduleId } = useParams<{ moduleId: string }>();
  const [searchParams] = useSearchParams();
  const sectionParam = searchParams.get('section');
  const highlightSection =
    sectionParam !== null && !Number.isNaN(Number(sectionParam)) ? Number(sectionParam) : null;

  const mod = moduleId ? MODULE_MAP[moduleId as ModuleId] : undefined;
  const guide = moduleId ? ALL_GUIDES_MAP[moduleId as ModuleId] : undefined;
  const { progress, getModuleStats } = useProgress();
  const [tab, setTab] = useState<'guia' | 'practicar' | 'desempeno'>('guia');

  useEffect(() => {
    if (highlightSection !== null) {
      setTab('guia');
    }
  }, [highlightSection]);

  if (!mod) {
    return (
      <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-8 text-center space-y-3">
        <h1 className="text-xl font-bold">Módulo no encontrado</h1>
        <Link to="/" className="text-sm text-[#1D4ED8] hover:underline">
          Volver al inicio
        </Link>
      </div>
    );
  }

  const stats = getModuleStats(mod.id);
  const allModuleQuestions = getQuestionsByModule(mod.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#57534E] dark:text-[#A8A29E] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver a todos los módulos
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.025em]">{mod.name}</h1>
            {stats.estimatedScore !== null && (
              <ScoreBadge score={stats.estimatedScore} isEnglish={mod.id === 'ingles'} />
            )}
          </div>
          <p className="text-sm text-[#57534E] dark:text-[#A39E96] max-w-3xl">{mod.description}</p>
        </div>

        <Link
          to={mod.id === 'comunicacion-escrita' ? '/ensayo' : `/practica/${mod.id}`}
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#181614] dark:bg-[#F4F1EA] text-[#F8F6F1] dark:text-[#11100F] hover:bg-[#1D4ED8] dark:hover:bg-[#93C5FD] text-sm font-semibold shrink-0 transition-colors"
        >
          <PlayCircle className="w-4 h-4" />
          {mod.id === 'comunicacion-escrita'
            ? 'Abrir Taller de Ensayo'
            : `Practicar todo (${allModuleQuestions.length})`}
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex flex-nowrap overflow-x-auto gap-5 sm:gap-6 border-b border-[#DFD9CE] dark:border-[#2B2926]">
        {[
          { id: 'guia', label: 'Guía de Estudio', icon: BookOpen },
          { id: 'practicar', label: 'Practicar por Afirmación', icon: PlayCircle },
          { id: 'desempeno', label: 'Mi Desempeño', icon: BarChart3 },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-1.5 pb-3 text-sm font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                active
                  ? 'border-[#1D4ED8] text-[#181614] dark:border-[#60A5FA] dark:text-[#F4F1EA]'
                  : 'border-transparent text-[#57534E] dark:text-[#A39E96] hover:text-[#181614] dark:hover:text-[#F4F1EA]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'guia' && (
        guide ? (
          <StudyGuideView guide={guide} highlightSection={highlightSection} />
        ) : (
          <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-3">
            <p className="text-sm">
              Este módulo cuenta con su ruta completa interactiva de 7 partes, 6 lecciones de gramática y 60 flashcards.
            </p>
            <Link
              to="/ingles"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1D4ED8] text-white text-sm font-semibold"
            >
              Ir a Ruta de Inglés A1–B2
            </Link>
          </div>
        )
      )}

      {tab === 'practicar' && (
        <div className="grid md:grid-cols-2 gap-4">
          {mod.afirmaciones.map((af) => {
            const qs = getQuestionsByAfirmacion(mod.id, af.id);
            const answered = qs.filter((q) => (progress.questions[q.id]?.attempts ?? 0) > 0).length;
            const correct = qs.filter((q) => progress.questions[q.id]?.lastWasCorrect).length;
            const acc = answered > 0 ? Math.round((correct / answered) * 100) : null;
            return (
              <div
                key={af.id}
                className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#1D4ED8]/10 text-[#1D4ED8] dark:text-[#93C5FD]">
                      {af.shortLabel}
                    </span>
                    <span className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                      {qs.length} preguntas
                    </span>
                  </div>
                  <h3 className="text-sm font-bold leading-snug">{af.label}</h3>
                  <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
                    {af.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E7E2DA]/70 dark:border-[#2E2C29]/70">
                  <span className="text-xs font-mono text-[#57534E] dark:text-[#A8A29E]">
                    {acc !== null ? `Acierto: ${acc}% (${correct}/${answered})` : 'Sin intentos aún'}
                  </span>
                  {qs.length > 0 ? (
                    <Link
                      to={`/practica/${mod.id}?afirmacion=${af.id}`}
                      className="px-3.5 py-1.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold"
                    >
                      Practicar
                    </Link>
                  ) : (
                    <Link
                      to="/ensayo"
                      className="px-3.5 py-1.5 rounded-lg bg-[#B45309] text-white text-xs font-semibold"
                    >
                      Ir al taller
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'desempeno' && (
        <div className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-lg">Resumen por afirmación oficial</h3>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                Basado en tu último intento en cada pregunta practicada de este módulo.
              </p>
            </div>
            <div className="text-sm font-mono font-bold">
              {stats.correct}/{stats.answered} correctas ({stats.accuracyPercent}%)
            </div>
          </div>

          <div className="space-y-4">
            {mod.afirmaciones.map((af) => {
              const qs = getQuestionsByAfirmacion(mod.id, af.id);
              const answered = qs.filter((q) => (progress.questions[q.id]?.attempts ?? 0) > 0).length;
              const correct = qs.filter((q) => progress.questions[q.id]?.lastWasCorrect).length;
              const pct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
              return (
                <div key={af.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold">{af.shortLabel}</span>
                    <span className="font-mono text-xs text-[#57534E] dark:text-[#A8A29E]">
                      {answered > 0 ? `${pct}% (${correct}/${answered})` : 'Sin datos'}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#E7E2DA] dark:bg-[#2E2C29] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        pct >= 75 ? 'bg-[#047857]' : pct >= 50 ? 'bg-[#B45309]' : 'bg-[#BE123C]'
                      }`}
                      style={{ width: `${answered > 0 ? pct : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
