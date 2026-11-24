import React, { useState } from 'react';
import { Printer, RotateCcw, ShieldAlert, Trash2 } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';
import { ProductionItem } from '../types';
import { generateZplLabel } from '../utils/zpl';

export const QueueAndZplView: React.FC = () => {
  const { queueItems, updateItemStatus, removeItem, recordAction, session } = useDashboard();
  const [selectedZpl, setSelectedZpl] = useState<string | null>(null);

  const handlePrintZpl = (item: ProductionItem) => {
    const zpl = generateZplLabel({
      partNumber: item.partNumber,
      quantity: item.quantity,
      shift: item.shift,
      operator: session.userName,
      elpoM3: item.quantity * item.elpoM3PerUnit
    });
    setSelectedZpl(zpl);
    recordAction(
      item.partNumber,
      item.quantity,
      item.quantity * item.elpoM3PerUnit,
      'IMPRESSAO_ZPL',
      'Etiqueta Zebra ZPL gerada'
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Fila FIFO & Etiquetas Zebra ZPL</h2>
        <p className="text-sm text-slate-400">
          Gerencie a sequencia FIFO, encaminhe itens para confinamento ou retrabalho e emita etiquetas ZPL.
        </p>
      </div>

      <div className="glass-panel rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase text-slate-400 bg-slate-900/60">
            <tr>
              <th className="py-3.5 px-4">Seq</th>
              <th className="py-3.5 px-4">Part Number</th>
              <th className="py-3.5 px-4">Descricao</th>
              <th className="py-3.5 px-4">Qtd</th>
              <th className="py-3.5 px-4">ELPO (m³)</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Acoes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {queueItems.map((item, index) => (
              <tr key={item.id} className="hover:bg-slate-900/40">
                <td className="py-3 px-4 font-mono text-slate-400">#{index + 1}</td>
                <td className="py-3 px-4 font-mono font-semibold text-sky-300">{item.partNumber}</td>
                <td className="py-3 px-4 text-slate-200">{item.description}</td>
                <td className="py-3 px-4 font-semibold text-white">{item.quantity}</td>
                <td className="py-3 px-4 font-mono text-cyan-300">
                  {(item.quantity * item.elpoM3PerUnit).toFixed(4)}
                </td>
                <td className="py-3 px-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-sky-500/15 text-sky-300 border border-sky-400/25">
                    {item.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePrintZpl(item)}
                      title="Gerar Etiqueta ZPL"
                      className="p-2 rounded-lg bg-slate-800 hover:bg-sky-500/20 text-sky-300"
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateItemStatus(item.id, 'CONFINAMENTO')}
                      title="Enviar para Confinamento"
                      className="p-2 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-amber-300"
                    >
                      <ShieldAlert className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => updateItemStatus(item.id, 'RETRABALHO')}
                      title="Marcar Retrabalho"
                      className="p-2 rounded-lg bg-slate-800 hover:bg-purple-500/20 text-purple-300"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      title="Excluir da Fila"
                      className="p-2 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-rose-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedZpl && (
        <div className="glass-panel rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-sky-300">Pre-visualizacao ZPL (Zebra)</h3>
            <button
              type="button"
              onClick={() => setSelectedZpl(null)}
              className="text-xs text-slate-400 hover:text-white"
            >
              Fechar
            </button>
          </div>
          <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-emerald-300 overflow-x-auto">
            {selectedZpl}
          </pre>
        </div>
      )}
    </div>
  );
};
