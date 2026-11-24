import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

export const RegistrationView: React.FC = () => {
  const { addProductionItem, setActiveTab } = useDashboard();
  const [partNumber, setPartNumber] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState<number>(24);
  const [elpoM3PerUnit, setElpoM3PerUnit] = useState<number>(0.015);
  const [shift, setShift] = useState<'TURNO_1' | 'TURNO_2' | 'TURNO_3'>('TURNO_1');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = partNumber.replace(/\D/g, '');
    if (cleaned.length < 6) {
      setFeedback('Informe um Part Number valido com pelo menos 6 digitos.');
      return;
    }
    addProductionItem({
      partNumber: cleaned,
      description,
      quantity: Math.max(1, Number(quantity)),
      elpoM3PerUnit: Math.max(0.0001, Number(elpoM3PerUnit)),
      shift
    });
    setPartNumber('');
    setDescription('');
    setFeedback(`Peca ${cleaned} adicionada a fila FIFO com sucesso.`);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Cadastro de Pecas KTL</h2>
        <p className="text-sm text-slate-400">
          Registre o Part Number, quantidade, turno e cubagem unitaria de ELPO (m³) para entrada na fila FIFO.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Part Number (8 digitos)
            </label>
            <input
              type="text"
              value={partNumber}
              onChange={(e) => setPartNumber(e.target.value)}
              placeholder="Ex: 52194830"
              maxLength={12}
              required
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Turno Operacional
            </label>
            <select
              value={shift}
              onChange={(e) => setShift(e.target.value as 'TURNO_1' | 'TURNO_2' | 'TURNO_3')}
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            >
              <option value="TURNO_1">Turno 1 (06:00 - 14:20)</option>
              <option value="TURNO_2">Turno 2 (14:20 - 22:40)</option>
              <option value="TURNO_3">Turno 3 (22:40 - 06:00)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Descricao do Componente
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Longarina Dianteira KTL LH"
            className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              Quantidade (Pecas)
            </label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              required
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
              ELPO Unitario (m³ / peca)
            </label>
            <input
              type="number"
              step="0.0001"
              min={0.0001}
              value={elpoM3PerUnit}
              onChange={(e) => setElpoM3PerUnit(Number(e.target.value))}
              required
              className="w-full bg-slate-900/90 border border-slate-700 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-sky-400"
            />
          </div>
        </div>

        {feedback && (
          <div className="p-3 rounded-xl bg-sky-500/15 border border-sky-400/30 text-xs text-sky-200 flex items-center justify-between">
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setActiveTab('fila')}
              className="underline font-semibold ml-3"
            >
              Ver na fila
            </button>
          </div>
        )}

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            Adicionar a Fila FIFO
          </button>
        </div>
      </form>
    </div>
  );
};
