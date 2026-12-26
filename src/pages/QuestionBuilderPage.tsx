import { useMemo, useState } from 'react';
import { Code2, Copy, ExternalLink, GitPullRequest, Sparkles } from 'lucide-react';
import { QuestionCard } from '../components/QuestionCard';
import { MODULE_MAP, MODULES_META } from '../data/modulesMeta';
import { ModuleId, OptionKey, Question } from '../types/saberpro';

const BUILDER_MODULES = MODULES_META.filter((m) => !m.isOpenEnded);

export function QuestionBuilderPage() {
  const [moduleId, setModuleId] = useState<ModuleId>('lectura-critica');
  const mod = MODULE_MAP[moduleId];
  const [afirmacionId, setAfirmacionId] = useState<string>(mod.afirmaciones[0]?.id ?? '');
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(2);
  const [contextTitle, setContextTitle] = useState('Caso práctico de ejemplo');
  const [passage, setPassage] = useState('');
  const [prompt, setPrompt] = useState('¿Cuál alternativa responde de forma más adecuada al caso planteado?');
  const [optA, setOptA] = useState('Opción A clara y plausible.');
  const [optB, setOptB] = useState('Opción B correcta basada en la competencia.');
  const [optC, setOptC] = useState('Opción C distractor común.');
  const [optD, setOptD] = useState('Opción D distractor extremo.');
  const [correctKey, setCorrectKey] = useState<OptionKey>('B');
  const [hint, setHint] = useState('Fíjate en la condición principal descrita en el enunciado.');
  const [explanation, setExplanation] = useState('La opción B es correcta porque cumple la afirmación oficial sin caer en generalizaciones.');
  const [copied, setCopied] = useState(false);

  const handleModuleChange = (nextId: ModuleId) => {
    setModuleId(nextId);
    setAfirmacionId(MODULE_MAP[nextId].afirmaciones[0]?.id ?? '');
  };

  const previewQuestion: Question = useMemo(
    () => ({
      id: `${moduleId.slice(0, 2)}-nuevo-01`,
      moduleId,
      afirmacionId: afirmacionId || mod.afirmaciones[0]?.id || '',
      difficulty,
      contextTitle: contextTitle.trim() || undefined,
      passage: passage.trim() || undefined,
      prompt: prompt.trim() || 'Escribe el enunciado...',
      options: [
        { key: 'A', text: optA || 'Opción A' },
        { key: 'B', text: optB || 'Opción B' },
        { key: 'C', text: optC || 'Opción C' },
        { key: 'D', text: optD || 'Opción D' },
      ],
      correctKey,
      hint: hint.trim() || 'Agrega una pista.',
      explanation: explanation.trim() || 'Agrega una explicación.',
      distractorNotes: {},
    }),
    [moduleId, afirmacionId, mod.afirmaciones, difficulty, contextTitle, passage, prompt, optA, optB, optC, optD, correctKey, hint, explanation]
  );

  const tsSnippet = useMemo(() => {
    return JSON.stringify(previewQuestion, null, 2);
  }, [previewQuestion]);

  const issueUrl = useMemo(() => {
    const title = encodeURIComponent(`[Pregunta] ${mod.shortName}: ${contextTitle || 'Nueva pregunta'}`);
    const body = encodeURIComponent(
      `### Módulo\n- ${mod.name} (\`${moduleId}\`)\n- Afirmación: \`${previewQuestion.afirmacionId}\`\n\n### Pregunta generada desde \`#/contribuir\`\n\`\`\`json\n${tsSnippet}\n\`\`\`\n\n### Originalidad\n- [x] Confirmo que esta pregunta es 100% original.`
    );
    return `https://github.com/Alejandro11R/saberpro-open/issues/new?title=${title}&body=${body}`;
  }, [mod.shortName, mod.name, contextTitle, moduleId, previewQuestion.afirmacionId, tsSnippet]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(tsSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2 max-w-3xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#047857]/12 text-[#047857] dark:text-emerald-300">
          <Sparkles className="w-3.5 h-3.5" />
          Sin necesidad de saber programar
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Creador Visual de Preguntas
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
          Redacta una pregunta 100% original de tu carrera, mira cómo queda en tiempo real y envíala como aporte a <strong>SaberPro Open</strong> en GitHub.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 min-w-0 rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-4 sm:p-6 space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <span className="font-semibold">Módulo</span>
              <select
                value={moduleId}
                onChange={(e) => handleModuleChange(e.target.value as ModuleId)}
                className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs"
              >
                {BUILDER_MODULES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-semibold">Afirmación oficial</span>
              <select
                value={afirmacionId}
                onChange={(e) => setAfirmacionId(e.target.value)}
                className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs"
              >
                {mod.afirmaciones.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.shortLabel}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <label className="sm:col-span-2 space-y-1 text-xs">
              <span className="font-semibold">Título del caso</span>
              <input
                type="text"
                value={contextTitle}
                onChange={(e) => setContextTitle(e.target.value)}
                className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs"
              />
            </label>
            <label className="space-y-1 text-xs">
              <span className="font-semibold">Dificultad</span>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(Number(e.target.value) as 1 | 2 | 3)}
                className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs"
              >
                <option value={1}>1 · Básico</option>
                <option value={2}>2 · Medio</option>
                <option value={3}>3 · Alto</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold">Texto / contexto (opcional)</span>
            <textarea
              rows={2}
              value={passage}
              onChange={(e) => setPassage(e.target.value)}
              placeholder="Si la pregunta requiere lectura previa, escríbela aquí..."
              className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs"
            />
          </label>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold">Enunciado de la pregunta</span>
            <textarea
              rows={2}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs"
            />
          </label>

          <div className="space-y-2 text-xs">
            <div className="font-semibold">Opciones (A–D)</div>
            {(
              [
                ['A', optA, setOptA],
                ['B', optB, setOptB],
                ['C', optC, setOptC],
                ['D', optD, setOptD],
              ] as const
            ).map(([k, val, setter]) => (
              <div key={k} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCorrectKey(k)}
                  className={`w-7 h-7 rounded-lg font-mono font-bold text-xs shrink-0 cursor-pointer ${
                    correctKey === k
                      ? 'bg-[#047857] text-white'
                      : 'bg-[#FAF8F5] dark:bg-[#161513] border border-[#E7E2DA] dark:border-[#2E2C29]'
                  }`}
                  title={`Marcar ${k} como correcta`}
                >
                  {k}
                </button>
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setter(e.target.value)}
                  className="flex-1 rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-1.5 text-xs"
                />
              </div>
            ))}
            <div className="text-[11px] text-[#57534E] dark:text-[#A8A29E]">
              Haz clic en la letra verde para elegir la respuesta correcta (actual: <strong>{correctKey}</strong>).
            </div>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold">Pista</span>
            <input
              type="text"
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs"
            />
          </label>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold">Explicación de la respuesta correcta</span>
            <textarea
              rows={2}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5] dark:bg-[#161513] px-3 py-2 text-xs"
            />
          </label>
        </div>

        <div className="lg:col-span-6 min-w-0 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#57534E] dark:text-[#A8A29E]">
            Vista previa en vivo
          </div>
          <QuestionCard
            question={previewQuestion}
            selectedKey={correctKey}
            onSelect={() => {}}
            mode="review"
            isFlagged={false}
            onToggleFlag={() => {}}
          />

          <div className="rounded-2xl border border-[#2E2C29] bg-[#161513] text-[#F5F2EB] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#2E2C29] flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[#A8A29E]">
                <Code2 className="w-3.5 h-3.5" />
                Objeto listo para Pull Request
              </span>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[11px] font-semibold cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                {copied ? '¡Copiado!' : 'Copiar'}
              </button>
            </div>
            <pre className="p-4 text-[11px] font-mono overflow-x-auto max-h-60 leading-relaxed">
              <code>{tsSnippet}</code>
            </pre>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={issueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold"
            >
              <GitPullRequest className="w-4 h-4" />
              Enviar pregunta por GitHub Issue
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
