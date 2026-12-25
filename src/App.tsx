import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ProgressProvider } from './context/ProgressContext';
import { DashboardPage } from './pages/DashboardPage';
import { DiagnosticPage } from './pages/DiagnosticPage';
import { EnglishRoutePage } from './pages/EnglishRoutePage';
import { ErrorReviewPage } from './pages/ErrorReviewPage';
import { EssayWorkshopPage } from './pages/EssayWorkshopPage';
import { ModuleDetailPage } from './pages/ModuleDetailPage';
import { PracticeRunnerPage } from './pages/PracticeRunnerPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { SimulatorPage } from './pages/SimulatorPage';

export default function App() {
  return (
    <ProgressProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/modulo/:moduleId" element={<ModuleDetailPage />} />
            <Route path="/practica/:moduleId" element={<PracticeRunnerPage />} />
            <Route path="/ingles" element={<EnglishRoutePage />} />
            <Route path="/diagnostico" element={<DiagnosticPage />} />
            <Route path="/simulacro" element={<SimulatorPage />} />
            <Route path="/ensayo" element={<EssayWorkshopPage />} />
            <Route path="/errores" element={<ErrorReviewPage />} />
            <Route path="/recursos" element={<ResourcesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ProgressProvider>
  );
}
