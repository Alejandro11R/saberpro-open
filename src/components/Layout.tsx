import { lazy, ReactNode, Suspense, useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  AlertCircle,
  BarChart3,
  BookOpen,
  Calendar,
  Download,
  ExternalLink,
  Home,
  Languages,
  Menu,
  Moon,
  PenLine,
  Search,
  Sun,
  Swords,
  Timer,
  Upload,
  X,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { downloadTextFile } from '../lib/storage';

const CommandSearchModal = lazy(() =>
  import('./CommandSearchModal').then((m) => ({ default: m.CommandSearchModal }))
);

const FONT_SCALE_LABEL = {
  normal: 'A',
  large: 'A+',
  xlarge: 'A++',
} as const;

export function Layout({ children }: { children: ReactNode }) {
  const {
    theme,
    toggleTheme,
    fontScale,
    cycleFontScale,
    errorQueueIds,
    getExportJson,
    importFromJson,
  } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [backupMsg, setBackupMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
        return;
      }
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const target = e.target as HTMLElement | null;
        if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
        if (document.querySelector('[data-modal-open="true"]')) return;
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { to: '/', label: 'Inicio', icon: Home, end: true },
    { to: '/ingles', label: 'Inglés', icon: Languages },
    { to: '/simulacro', label: 'Simulacro', icon: Timer },
    { to: '/ensayo', label: 'Ensayo', icon: PenLine },
    { to: '/progreso', label: 'Progreso', icon: BarChart3 },
    { to: '/errores', label: 'Errores', icon: AlertCircle, badge: errorQueueIds.length },
    { to: '/recursos', label: 'Recursos', icon: BookOpen },
  ];

  const handleExport = () => {
    const date = new Date().toISOString().slice(0, 10);
    downloadTextFile(`saberpro-open-progreso-${date}.json`, getExportJson());
    setBackupMsg({ kind: 'ok', text: 'Respaldo descargado correctamente.' });
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    const text = await file.text();
    const res = importFromJson(text);
    if (res.ok) {
      setBackupMsg({ kind: 'ok', text: 'Progreso restaurado con éxito.' });
    } else {
      setBackupMsg({ kind: 'err', text: res.error });
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#181614] dark:bg-[#11100F] dark:text-[#F4F1EA] transition-colors">
      <header className="no-print sticky top-0 z-40 border-b border-[#DFD9CE] dark:border-[#2B2926] bg-[#F8F6F1]/95 dark:bg-[#11100F]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 h-16 flex items-center justify-between gap-2">
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group min-w-0">
            <img
              src="./logo.png"
              alt="Logo SaberPro Open"
              width={34}
              height={34}
              className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-lg object-cover ring-1 ring-black/10 dark:ring-white/10 shrink-0"
            />
            <div className="leading-tight min-w-0">
              <div className="font-sans font-bold text-[15px] sm:text-[15.5px] tracking-[-0.02em] whitespace-nowrap truncate">
                SaberPro Open
              </div>
              <div className="text-[11px] font-medium text-[#57534E] dark:text-[#A39E96] hidden sm:block whitespace-nowrap">
                Todas las carreras · MIT
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center h-full gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative flex items-center gap-1.5 h-full px-2.5 text-[13px] font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                      isActive
                        ? 'border-[#1D4ED8] text-[#181614] dark:border-[#60A5FA] dark:text-[#F4F1EA] font-semibold'
                        : 'border-transparent text-[#57534E] dark:text-[#A39E96] hover:text-[#181614] dark:hover:text-[#F4F1EA]'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5 opacity-80" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-0.5 inline-flex items-center justify-center min-w-4.5 h-4.5 px-1 text-[10px] font-mono font-bold rounded bg-[#BE123C] text-white">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center justify-center gap-2 min-w-9 h-9 px-2 xl:px-2.5 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] hover:border-[#181614]/40 dark:hover:border-[#F4F1EA]/30 text-xs text-[#57534E] dark:text-[#A39E96] transition-colors cursor-pointer"
              aria-label="Buscar conceptos, guías y preguntas"
              title="Buscar conceptos, guías y preguntas (Ctrl+K o /)"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden xl:inline font-medium text-[#181614] dark:text-[#F4F1EA]">
                Buscar
              </span>
              <kbd className="hidden xl:inline font-mono text-[10px] px-1 py-0.5 rounded bg-[#F8F6F1] dark:bg-[#2B2926] text-[#57534E] dark:text-[#A39E96] border border-[#DFD9CE] dark:border-[#3A3733]">
                ⌘K
              </kbd>
            </button>
            <button
              onClick={cycleFontScale}
              className="inline-flex items-center justify-center min-w-9 h-9 px-2 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] hover:border-[#181614]/40 dark:hover:border-[#F4F1EA]/30 text-xs font-mono font-bold transition-colors cursor-pointer"
              aria-label="Ajustar tamaño de letra"
              title={`Tamaño de letra: ${fontScale === 'normal' ? 'Normal' : fontScale === 'large' ? 'Grande' : 'Muy grande'} (clic para cambiar)`}
            >
              {FONT_SCALE_LABEL[fontScale]}
            </button>
            <button
              onClick={() => {
                setBackupMsg(null);
                setBackupOpen(true);
              }}
              className="hidden sm:inline-flex items-center justify-center gap-1.5 min-w-9 px-2.5 h-9 rounded-lg text-xs font-medium border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] hover:border-[#181614]/40 dark:hover:border-[#F4F1EA]/30 transition-colors cursor-pointer"
              title="Exportar o importar respaldo JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden 2xl:inline">Respaldo</span>
            </button>
            <button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] hover:border-[#181614]/40 dark:hover:border-[#F4F1EA]/30 transition-colors cursor-pointer"
              aria-label="Cambiar tema claro u oscuro"
              title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#57534E]" />
              )}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] cursor-pointer"
              aria-label="Abrir menú"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden border-t border-[#DFD9CE] dark:border-[#2B2926] px-3.5 py-3 space-y-1 bg-[#F8F6F1] dark:bg-[#11100F] max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen(true);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 mb-2 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] text-sm text-[#57534E] dark:text-[#A39E96] cursor-pointer"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>Buscar conceptos, guías y preguntas…</span>
            </button>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                      isActive
                        ? 'bg-[#181614] text-[#F8F6F1] dark:bg-[#F4F1EA] dark:text-[#11100F]'
                        : 'text-[#57534E] dark:text-[#A39E96]'
                    }`
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-2 py-0.5 text-xs font-mono font-semibold rounded bg-[#BE123C] text-white">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
            <div className="pt-2 mt-2 border-t border-[#DFD9CE] dark:border-[#2B2926] space-y-1">
              <NavLink
                to="/calendario"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#57534E] dark:text-[#A39E96]"
              >
                <Calendar className="w-4 h-4" />
                Calendario 2027
              </NavLink>
              <NavLink
                to="/reto"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#57534E] dark:text-[#A39E96]"
              >
                <Swords className="w-4 h-4" />
                Reto por enlace
              </NavLink>
              <button
                onClick={() => {
                  setMobileOpen(false);
                  setBackupMsg(null);
                  setBackupOpen(true);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#57534E] dark:text-[#A39E96] cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Exportar / Importar JSON
              </button>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 py-5 sm:py-9">
        {children}
      </main>

      <footer className="no-print border-t border-[#DFD9CE] dark:border-[#2B2926] mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E] dark:text-[#A39E96]">
          <div className="space-y-1">
            <p className="font-semibold text-[#181614] dark:text-[#F4F1EA]">
              SaberPro Open — Proyecto educativo abierto y gratuito (Licencia MIT)
            </p>
            <p>
              Todo el banco de preguntas y guías es 100% original, alineado con las afirmaciones oficiales de evaluación.
              No afiliado al ICFES ni reproduce sus cuadernillos oficiales.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="https://github.com/Alejandro11R/saberpro-open"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8] dark:text-[#93C5FD] hover:underline"
            >
              GitHub / Contribuir
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.icfes.gov.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#1D4ED8] dark:text-[#93C5FD] hover:underline"
            >
              icfes.gov.co
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {searchOpen && (
        <Suspense fallback={null}>
          <CommandSearchModal onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}

      {backupOpen && (
        <div
          data-modal-open="true"
          className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-[#DFD9CE] dark:border-[#2B2926] bg-white dark:bg-[#191816] p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-sans text-lg font-bold tracking-[-0.02em]">Respaldo de progreso</h2>
                <p className="text-sm text-[#57534E] dark:text-[#A39E96] mt-1">
                  Tu avance se guarda localmente en este navegador. Para PDF, PNG, Excel (CSV) o Markdown, ve a{' '}
                  <Link
                    to="/progreso"
                    onClick={() => setBackupOpen(false)}
                    className="font-semibold text-[#1D4ED8] dark:text-[#93C5FD] underline"
                  >
                    Mi Progreso
                  </Link>.
                </p>
              </div>
              <button
                onClick={() => setBackupOpen(false)}
                className="p-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleExport}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#181614] dark:bg-[#F4F1EA] text-white dark:text-[#11100F] hover:bg-[#1D4ED8] dark:hover:bg-[#93C5FD] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Exportar JSON
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#DFD9CE] dark:border-[#2B2926] hover:border-[#181614]/40 text-sm font-semibold transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Importar JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                className="hidden"
                onChange={(e) => handleImportFile(e.target.files?.[0])}
              />
            </div>

            {backupMsg && (
              <div
                className={`text-sm rounded-lg px-3.5 py-2.5 border ${
                  backupMsg.kind === 'ok'
                    ? 'bg-[#047857]/8 text-[#047857] dark:text-emerald-300 border-[#047857]/25'
                    : 'bg-[#BE123C]/8 text-[#BE123C] dark:text-rose-300 border-[#BE123C]/25'
                }`}
              >
                {backupMsg.text}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
