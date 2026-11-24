import React from 'react';
import {
  Activity,
  BarChart3,
  ClipboardList,
  Forklift,
  History,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck
} from 'lucide-react';
import { ActiveTab, useDashboard } from '../context/DashboardContext';
import { UserRole } from '../types';

const NAV_ITEMS: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Visao Geral KTL', icon: <Activity className="w-4 h-4" /> },
  { id: 'cadastro', label: 'Cadastro de Pecas', icon: <Layers className="w-4 h-4" /> },
  { id: 'fila', label: 'Fila FIFO & Etiquetas', icon: <ClipboardList className="w-4 h-4" /> },
  { id: 'empilhadeira', label: 'Empilhadeira (Top 10)', icon: <Forklift className="w-4 h-4" /> },
  { id: 'graficos', label: 'Analises & ELPO', icon: <BarChart3 className="w-4 h-4" /> },
  { id: 'historico', label: 'Historico & Exportacao', icon: <History className="w-4 h-4" /> }
];

const ROLES: UserRole[] = ['OPERADOR', 'MANUSEIO', 'GESTAO', 'gestao_pintura', 'visitante'];

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, sidebarOpen, setSidebarOpen, session, setRole } = useDashboard();

  return (
    <aside
      className={`${
        sidebarOpen ? 'w-72' : 'w-20'
      } transition-all duration-300 glass-panel border-r border-sky-500/20 flex flex-col justify-between shrink-0`}
    >
      <div>
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80">
          {sidebarOpen && (
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-400/40 flex items-center justify-center text-sky-400 font-bold text-sm">
                GM
              </div>
              <div>
                <p className="text-sm font-semibold tracking-tight text-white">SysProd V2</p>
                <p className="text-[11px] text-sky-400/90">Pintura KTL • Mogi</p>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
            aria-label="Alternar barra lateral"
          >
            {sidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
          </button>
        </div>

        <nav className="p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                }`}
              >
                <span className="shrink-0">{item.icon}</span>
                {sidebarOpen && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-slate-800/80 space-y-2.5">
        {sidebarOpen ? (
          <>
            <div className="flex items-center gap-2 text-xs text-slate-300 px-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="truncate">{session.userName}</span>
            </div>
            <label className="block text-[11px] uppercase tracking-wider text-slate-400 px-1">
              Perfil de Acesso
            </label>
            <select
              value={session.role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full bg-slate-900/90 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-sky-400"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </>
        ) : (
          <div className="flex justify-center py-1 text-emerald-400" title={session.role}>
            <ShieldCheck className="w-5 h-5" />
          </div>
        )}
      </div>
    </aside>
  );
};
