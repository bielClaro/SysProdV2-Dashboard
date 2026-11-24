import React from 'react';
import { Check, Forklift } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

export const ForkliftView: React.FC = () => {
  const { queueItems, updateItemStatus } = useDashboard();
  const topTen = queueItems.filter((i) => i.status === 'FILA_FIFO').slice(0, 10);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Abastecimento de Empilhadeira (Top 10 FIFO)</h2>
        <p className="text-sm text-slate-400">
          Lista prioritaria de ate 10 itens na sequencia ativa de alimentacao da linha KTL.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {topTen.map((item, idx) => (
          <div key={item.id} className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300 font-bold">
                {idx + 1}
              </div>
              <div>
                <p className="font-mono font-semibold text-white">
                  {item.partNumber} • <span className="text-sky-300">{item.quantity} un</span>
                </p>
                <p className="text-xs text-slate-400">{item.description}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateItemStatus(item.id, 'CONCLUIDO', 'Abastecido por empilhadeira')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 text-xs font-semibold"
            >
              <Check className="w-3.5 h-3.5" />
              Abastecer
            </button>
          </div>
        ))}
        {topTen.length === 0 && (
          <div className="glass-panel rounded-2xl p-6 text-sm text-slate-400 flex items-center gap-2">
            <Forklift className="w-4 h-4 text-sky-400" />
            Nenhum item pendente na fila FIFO para abastecimento imediato.
          </div>
        )}
      </div>
    </div>
  );
};
