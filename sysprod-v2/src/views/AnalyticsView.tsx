import React from 'react';
import { useDashboard } from '../context/DashboardContext';

export const AnalyticsView: React.FC = () => {
  const { queueItems, totalElpoM3 } = useDashboard();

  const shiftBreakdown = (['TURNO_1', 'TURNO_2', 'TURNO_3'] as const).map((shift) => {
    const items = queueItems.filter((i) => i.shift === shift);
    const units = items.reduce((sum, i) => sum + i.quantity, 0);
    const elpo = items.reduce((sum, i) => sum + i.quantity * i.elpoM3PerUnit, 0);
    return { shift, units, elpo };
  });

  const maxElpo = Math.max(...shiftBreakdown.map((s) => s.elpo), 0.01);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Analises de Producao & Consumo ELPO</h2>
        <p className="text-sm text-slate-400">
          Distribuicao por turno e metragem cubica total de ELPO ({totalElpoM3.toFixed(4)} m³).
        </p>
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-5">
        {shiftBreakdown.map((row) => {
          const pct = Math.min(100, Math.round((row.elpo / maxElpo) * 100));
          return (
            <div key={row.shift} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-200">{row.shift}</span>
                <span className="font-mono text-sky-300">
                  {row.units} pecas • {row.elpo.toFixed(4)} m³
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-sky-500 to-cyan-300 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
