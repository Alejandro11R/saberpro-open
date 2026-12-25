import { ReactNode, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  AlertCircle,
  BookOpen,
  Download,
  ExternalLink,
  GraduationCap,
  Home,
  Languages,
  Menu,
  Moon,
  PenLine,
  Sun,
  Timer,
  Upload,
  X,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { downloadTextFile } from '../lib/storage';

export function Layout({ children }: { children: ReactNode }) {
  const { theme, toggleTheme, errorQueueIds, getExportJson, importFromJson } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [backupMsg, setBackupMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const navItems = [
    { to: '/', label: 'Inicio', icon: Home, end: true },
    { to: '/ingles', label: 'Inglés A1–B2', icon: Languages },
    { to: '/simulacro', label: 'Simulacro', icon: Timer },
    { to: '/ensayo', label: 'Taller Ensayo', icon: PenLine },
    { to: '/errores', label: 'Mis Errores', icon: AlertCircle, badge: errorQueueIds.length },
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
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917] dark:bg-[#121110] dark:text-[#F5F2EB] transition-colors">
      <header className="sticky top-0 z-40 border-b border-[#E7E2DA] dark:border-[#2E2C29] bg-[#FAF8F5]/95 dark:bg-[#121110]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-9 h-9 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center shadow-sm group-hover:bg-[#1E40AF] transition-colors">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-sm sm:text-base tracking-tight">SaberPro Open</div>
              <div className="text-[11px] text-[#57534E] dark:text-[#A8A29E] hidden sm:block">
                Todas las carreras · MIT
              </div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `relative flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-[#1D4ED8]/10 text-[#1D4ED8] dark:bg-[#1D4ED8]/20 dark:text-[#93C5FD]'
                        : 'text-[#57534E] dark:text-[#A8A29E] hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#1C1917] dark:hover:text-[#F5F2EB]'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-0.5 inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-[11px] font-mono font-semibold rounded-full bg-[#BE123C] text-white">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setBackupMsg(null);
                setBackupOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-xs font-medium border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] hover:border-[#1D4ED8]/50 transition-colors cursor-pointer"
              title="Exportar o importar progreso"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Respaldo</span>
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] hover:border-[#1D4ED8]/50 transition-colors cursor-pointer"
              aria-label="Cambiar tema claro u oscuro"
              title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#57534E]" />}
            </button>
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] cursor-pointer"
              aria-label="Abrir menú"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden border-t border-[#E7E2DA] dark:border-[#2E2C29] px-4 py-3 space-y-1 bg-[#FAF8F5] dark:bg-[#121110]">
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
                        ? 'bg-[#1D4ED8]/10 text-[#1D4ED8] dark:bg-[#1D4ED8]/20 dark:text-[#93C5FD]'
                        : 'text-[#57534E] dark:text-[#A8A29E]'
                    }`
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="px-2 py-0.5 text-xs font-mono font-semibold rounded-full bg-[#BE123C] text-white">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
            <button
              onClick={() => {
                setMobileOpen(false);
                setBackupMsg(null);
                setBackupOpen(true);
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#57534E] dark:text-[#A8A29E] cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Exportar / Importar progreso
            </button>
          </nav>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>

      <footer className="border-t border-[#E7E2DA] dark:border-[#2E2C29] mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57534E] dark:text-[#A8A29E]">
          <div className="space-y-1">
            <p className="font-semibold text-[#1C1917] dark:text-[#F5F2EB]">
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

      {backupOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E7E2DA] dark:border-[#2E2C29] bg-white dark:bg-[#1C1B19] p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold">Respaldo de progreso</h2>
                <p className="text-sm text-[#57534E] dark:text-[#A8A29E] mt-1">
                  Tu avance se guarda localmente en este navegador. Exporta un archivo `.json` para llevarlo a tu celular u otro PC.
                </p>
              </div>
              <button
                onClick={() => setBackupOpen(false)}
                className="p-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
                aria-label="Cerrar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={handleExport}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Exportar JSON
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-[#E7E2DA] dark:border-[#2E2C29] hover:border-[#1D4ED8] text-sm font-semibold transition-colors cursor-pointer"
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
                className={`text-sm rounded-xl px-3.5 py-2.5 border ${
                  backupMsg.kind === 'ok'
                    ? 'bg-[#047857]/10 text-[#047857] dark:text-emerald-300 border-[#047857]/25'
                    : 'bg-[#BE123C]/10 text-[#BE123C] dark:text-rose-300 border-[#BE123C]/25'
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
