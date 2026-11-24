import React from 'react';
import { AlertTriangle, Box, CheckCircle2, Droplets } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

export const OverviewView: React.FC = () => {
  const { queueItems, totalUnits, totalElpoM3, setActiveTab } = useDashboard();

  const fifoCount = queueItems.filter((i) => i.status === 'FILA_FIFO').length;
  const confinementCount = queueItems.filter((i) => i.status === 'CONFINAMENTO').length;
  const reworkCount = queueItems.filter((i) => i.status === 'RETRABALHO').length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Painel Operacional KTL</h1>
          <p className="text-sm text-slate-400">
            Monitoramento em tempo real da fila FIFO, consumo de ELPO (m³) e abastecimento de empilhadeira.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('cadastro')}
            className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors"
          >
            + Cadastrar Peca
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('fila')}
            className="px-4 py-2 rounded-xl glass-panel hover:border-sky-400/50 text-slate-200 font-medium text-sm transition-colors"
          >
            Abrir Fila FIFO
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-sky-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Volume na Fila</span>
            <Box className="w-4 h-4" />
          </div>
          <p className="text-3xl font-bold text-white">{totalUnits}</p>
          <p className="text-xs text-slate-400 mt-1">{fifoCount} lotes ativos em sequencia FIFO</p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-cyan-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Metragem ELPO</span>
            <Droplets className="w-4 h-4" />
          </div>
          <p className="text-3xl font-bold text-white">{totalElpoM3.toFixed(3)} m³</p>
          <p className="text-xs text-slate-400 mt-1">Cubagem estimada de imersao catodica</p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-amber-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Confinamento</span>
            <AlertTriangle className="w-4 h-4" />
          </div>
          <p className="text-3xl font-bold text-white">{confinementCount}</p>
          <p className="text-xs text-slate-400 mt-1">Pecas retidas para triagem operacional</p>
        </div>

        <div className="glass-panel rounded-2xl p-5">
          <div className="flex items-center justify-between text-emerald-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Retrabalho</span>
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <p className="text-3xl font-bold text-white">{reworkCount}</p>
          <p className="text-xs text-slate-400 mt-1">Lotes programados para retorno a linha</p>
        </div>
      </div>
    </div>
  );
};
