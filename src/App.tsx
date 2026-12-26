import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AnalyticsTracker } from './components/AnalyticsTracker';
import { Layout } from './components/Layout';
import { ProgressProvider } from './context/ProgressContext';
import { DashboardPage } from './pages/DashboardPage';

const ModuleDetailPage = lazy(() =>
  import('./pages/ModuleDetailPage').then((m) => ({ default: m.ModuleDetailPage }))
);
const PracticeRunnerPage = lazy(() =>
  import('./pages/PracticeRunnerPage').then((m) => ({ default: m.PracticeRunnerPage }))
);
const EnglishRoutePage = lazy(() =>
  import('./pages/EnglishRoutePage').then((m) => ({ default: m.EnglishRoutePage }))
);
const DiagnosticPage = lazy(() =>
  import('./pages/DiagnosticPage').then((m) => ({ default: m.DiagnosticPage }))
);
const SimulatorPage = lazy(() =>
  import('./pages/SimulatorPage').then((m) => ({ default: m.SimulatorPage }))
);
const EssayWorkshopPage = lazy(() =>
  import('./pages/EssayWorkshopPage').then((m) => ({ default: m.EssayWorkshopPage }))
);
const ErrorReviewPage = lazy(() =>
  import('./pages/ErrorReviewPage').then((m) => ({ default: m.ErrorReviewPage }))
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage }))
);
const ProgressReportPage = lazy(() =>
  import('./pages/ProgressReportPage').then((m) => ({ default: m.ProgressReportPage }))
);
const CalendarGuidePage = lazy(() =>
  import('./pages/CalendarGuidePage').then((m) => ({ default: m.CalendarGuidePage }))
);
const ChallengePage = lazy(() =>
  import('./pages/ChallengePage').then((m) => ({ default: m.ChallengePage }))
);
const QuestionBuilderPage = lazy(() =>
  import('./pages/QuestionBuilderPage').then((m) => ({ default: m.QuestionBuilderPage }))
);

function RouteFallback() {
  return (
    <div className="py-20 text-center text-sm text-[#57534E] dark:text-[#A8A29E] font-mono">
      Cargando vista…
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <AnalyticsTracker />
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/modulo/:moduleId" element={<ModuleDetailPage />} />
              <Route path="/practica/:moduleId" element={<PracticeRunnerPage />} />
              <Route path="/ingles" element={<EnglishRoutePage />} />
              <Route path="/diagnostico" element={<DiagnosticPage />} />
              <Route path="/simulacro" element={<SimulatorPage />} />
              <Route path="/ensayo" element={<EssayWorkshopPage />} />
              <Route path="/progreso" element={<ProgressReportPage />} />
              <Route path="/calendario" element={<CalendarGuidePage />} />
              <Route path="/reto" element={<ChallengePage />} />
              <Route path="/contribuir" element={<QuestionBuilderPage />} />
              <Route path="/errores" element={<ErrorReviewPage />} />
              <Route path="/recursos" element={<ResourcesPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </HashRouter>
    </ProgressProvider>
  );
}
