import React from 'react';
import { Download } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { exportProductionToExcel } from '../utils/exportExcel';

export const HistoryView: React.FC = () => {
  const { historyRecords, queueItems } = useDashboard();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Historico Operacional & Exportacao</h2>
          <p className="text-sm text-slate-400">
            Trilha completa de movimentacoes KTL com exportacao em planilha (.xlsx).
          </p>
        </div>
        <button
          type="button"
          onClick={() => exportProductionToExcel(queueItems, historyRecords)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm transition-colors"
        >
          <Download className="w-4 h-4" />
          Exportar Excel (.xlsx)
        </button>
      </div>

      <div className="glass-panel rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase text-slate-400 bg-slate-900/60">
            <tr>
              <th className="py-3.5 px-4">Data/Hora</th>
              <th className="py-3.5 px-4">Part Number</th>
              <th className="py-3.5 px-4">Evento</th>
              <th className="py-3.5 px-4">Qtd</th>
              <th className="py-3.5 px-4">ELPO (m³)</th>
              <th className="py-3.5 px-4">Perfil</th>
              <th className="py-3.5 px-4">Observacoes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {historyRecords.map((rec) => (
              <tr key={rec.id} className="hover:bg-slate-900/40">
                <td className="py-3 px-4 font-mono text-xs text-slate-400">{rec.timestamp}</td>
                <td className="py-3 px-4 font-mono font-semibold text-sky-300">{rec.partNumber}</td>
                <td className="py-3 px-4 text-slate-200">{rec.action}</td>
                <td className="py-3 px-4 font-semibold text-white">{rec.quantity}</td>
                <td className="py-3 px-4 font-mono text-cyan-300">{rec.elpoTotalM3.toFixed(4)}</td>
                <td className="py-3 px-4 text-xs text-slate-300">{rec.role}</td>
                <td className="py-3 px-4 text-xs text-slate-400">{rec.notes ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
