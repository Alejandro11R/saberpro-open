import { useRef, useState } from 'react';
import { Download, ExternalLink, ShieldCheck, Trash2, Upload } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { downloadTextFile } from '../lib/storage';

const OFFICIAL_LINKS = [
  {
    title: 'Portal Oficial del ICFES',
    url: 'https://www.icfes.gov.co/',
    desc: 'Información oficial de fechas, inscripciones, citaciones, resultados y normatividad Saber Pro.',
  },
  {
    title: 'Sección Saber Pro (Guías y marcos de referencia)',
    url: 'https://www.icfes.gov.co/evaluaciones-icfes/saber-pro/',
    desc: 'Consulta los módulos genéricos, específicos y combinatorias vigentes por programa académico.',
  },
  {
    title: 'Caja de Herramientas Saber Pro',
    url: 'https://www.icfes.gov.co/caja-de-herramientas-saber-pro/',
    desc: 'Descarga directamente los cuadernillos oficiales gratuitos y preguntas explicadas publicadas por el ICFES.',
  },
];

export function ResourcesPage() {
  const { getExportJson, importFromJson, resetAllProgress } = useProgress();
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const date = new Date().toISOString().slice(0, 10);
    downloadTextFile(`saberpro-open-progreso-${date}.json`, getExportJson());
    setMsg({ kind: 'ok', text: 'Archivo JSON de respaldo descargado.' });
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) return;
    const raw = await file.text();
    const res = importFromJson(raw);
    if (res.ok) setMsg({ kind: 'ok', text: 'Progreso importado correctamente.' });
    else setMsg({ kind: 'err', text: res.error });
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Recursos Oficiales y Respaldo
        </h1>
        <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
          Enlaces directos a la documentación gratuita del ICFES, aviso legal del proyecto y gestión de tus datos locales.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-bold">Enlaces oficiales del ICFES</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {OFFICIAL_LINKS.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-5 space-y-2 hover:border-[#1D4ED8]/60 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="font-bold text-sm flex items-start justify-between gap-2">
                  <span>{l.title}</span>
                  <ExternalLink className="w-4 h-4 text-[#1D4ED8] shrink-0 mt-0.5" />
                </div>
                <p className="text-xs leading-relaxed text-[#57534E] dark:text-[#A8A29E]">{l.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#047857]/25 bg-[#047857]/[0.05] dark:bg-emerald-950/20 p-6 space-y-3">
        <div className="flex items-center gap-2 text-[#047857] dark:text-emerald-300 font-bold">
          <ShieldCheck className="w-5 h-5" />
          <span>Transparencia legal, Licencia MIT y código abierto</span>
        </div>
        <ul className="space-y-1.5 text-sm leading-relaxed text-[#1C1917] dark:text-[#EAE6DF]">
          <li>• <strong>Contenido 100% original:</strong> Todas las preguntas, lecturas, diagramas, flashcards y guías de SaberPro Open fueron creadas originalmente para entrenamiento académico gratuito.</li>
          <li>• <strong>Sin reproducción de cuadernillos:</strong> Este sitio NO copia, transforma ni redistribuye los PDFs ni logotipos registrados del ICFES. Para practicar con los cuadernillos oficiales, usa los enlaces superiores.</li>
          <li>• <strong>Open Source (MIT):</strong> Código y contenido abiertos en{' '}
            <a
              href="https://github.com/Alejandro11R/saberpro-open"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD] underline"
            >
              github.com/Alejandro11R/saberpro-open
            </a>
            {' '}— consulta la{' '}
            <a
              href="https://github.com/Alejandro11R/saberpro-open/blob/main/CONTRIBUTING.md"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD] underline"
            >
              guía de contribución
            </a>{' '}
            para sumar preguntas o módulos de tu carrera.
          </li>
          <li>• <strong>Puntajes orientativos:</strong> La escala 0–300 estimada es una referencia proporcional de práctica; el resultado oficial del ICFES se calcula con modelos psicométricos TRI.</li>
          <li>• <strong>Privacidad total:</strong> No pedimos registro ni usamos cookies. Tus respuestas, ensayos y progreso viven únicamente en el almacenamiento local (<code>localStorage</code>) de tu dispositivo; solo registramos conteos anónimos y agregados de visitas por sección (sin datos personales) mediante Umami para mejorar los módulos más usados.</li>
        </ul>
      </section>

      <section className="rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 space-y-4">
        <div>
          <h2 className="text-lg font-bold">Gestionar tu progreso local</h2>
          <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-1">
            Exporta un archivo JSON para respaldar tu avance o pasarlo a otro dispositivo.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Exportar progreso (.json)
          </button>
          <button
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] text-sm font-semibold cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Importar progreso (.json)
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => handleImport(e.target.files?.[0])}
          />
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#BE123C]/40 text-[#BE123C] dark:text-rose-300 text-sm font-semibold cursor-pointer ml-auto"
          >
            <Trash2 className="w-4 h-4" />
            Reiniciar todo
          </button>
        </div>

        {msg && (
          <div
            className={`text-sm rounded-xl px-4 py-2.5 border ${
              msg.kind === 'ok'
                ? 'bg-[#047857]/10 text-[#047857] dark:text-emerald-300 border-[#047857]/25'
                : 'bg-[#BE123C]/10 text-[#BE123C] dark:text-rose-300 border-[#BE123C]/25'
            }`}
          >
            {msg.text}
          </div>
        )}

        {confirmReset && (
          <div className="rounded-xl border border-[#BE123C]/40 bg-[#BE123C]/5 p-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#BE123C] dark:text-rose-300">
              ¿Seguro? Se borrarán tus respuestas, errores, flashcards, ensayos e historial.
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1.5 rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] text-xs font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                  setMsg({ kind: 'ok', text: 'Progreso reiniciado.' });
                }}
                className="px-3 py-1.5 rounded-lg bg-[#BE123C] text-white text-xs font-semibold cursor-pointer"
              >
                Sí, borrar todo
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
