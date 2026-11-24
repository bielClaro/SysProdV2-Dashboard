import React from 'react';
import { Sidebar } from './components/Sidebar';
import { DashboardProvider, useDashboard } from './context/DashboardContext';
import { AnalyticsView } from './views/AnalyticsView';
import { ForkliftView } from './views/ForkliftView';
import { HistoryView } from './views/HistoryView';
import { OverviewView } from './views/OverviewView';
import { QueueAndZplView } from './views/QueueAndZplView';
import { RegistrationView } from './views/RegistrationView';

const DashboardContent: React.FC = () => {
  const { activeTab, session } = useDashboard();

  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <OverviewView />;
      case 'cadastro':
        return <RegistrationView />;
      case 'fila':
        return <QueueAndZplView />;
      case 'empilhadeira':
        return <ForkliftView />;
      case 'graficos':
        return <AnalyticsView />;
      case 'historico':
        return <HistoryView />;
      default:
        return <OverviewView />;
    }
  };

  return (
    <div className="min-h-screen flex bg-slate-950 gm-grid-bg text-slate-100">
      <Sidebar />
      <main className="flex-1 min-w-0 p-6 lg:p-8 overflow-y-auto">
        <header className="mb-6 pb-4 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
          <span>{session.unit}</span>
          <span>
            Perfil ativo: <strong className="text-sky-300">{session.role}</strong>
          </span>
        </header>
        {renderView()}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <DashboardProvider>
      <DashboardContent />
    </DashboardProvider>
  );
}
