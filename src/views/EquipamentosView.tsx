import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RefreshCw,
} from 'lucide-react';

export function EquipamentosView({ ctx }: { ctx: any }) {
  const {
    currentView,
    equipamentosSnapshot,
    handleAtualizarEquipamentos,
    ultimaAtualizacaoEquipamentos,
    userRole,
    y,
  } = ctx;
  return (
          {currentView === 'equipamentos' && ['manuseio', 'gestao_pintura', 'visitante'].includes(userRole) && (
            <motion.div
              key="equipamentos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Necessidade de Equipamentos (Empilhadeira)</h2>
                  <p className="text-xs text-slate-400">
                    Cálculo baseado na Fila FIFO atual • Última atualização: {ultimaAtualizacaoEquipamentos}
                  </p>
                </div>
                <button
                  onClick={handleAtualizarEquipamentos}
                  className="px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#0080E6] text-white text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Atualizar Lista da Fila</span>
                </button>
              </div>

              {equipamentosSnapshot.length === 0 ? (
                <div className="p-10 text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-2xl">
                  Clique em &ldquo;Atualizar Lista da Fila&rdquo; para calcular os racks e embalagens necessários.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-center text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400 uppercase">
                        <th className="py-3 px-4 text-center">Part Number</th>
                        <th className="py-3 px-4 text-center">Descrição</th>
                        <th className="py-3 px-4 text-center">Equipamento</th>
                        <th className="py-3 px-4 text-center">Qtd Peças</th>
                        <th className="py-3 px-4 text-center">Racks Necessários</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {equipamentosSnapshot.map((eq) => (
                        <tr key={eq.partNumber} className="hover:bg-white/[0.03]">
                          <td className="py-3.5 px-4 text-center font-mono font-bold text-white">{eq.partNumber}</td>
                          <td className="py-3.5 px-4 text-center text-slate-300">{eq.descricao}</td>
                          <td className="py-3.5 px-4 text-center text-blue-300 font-semibold">{eq.equipamento}</td>
                          <td className="py-3.5 px-4 text-center text-white font-semibold">{eq.totalPecas} un.</td>
                          <td className="py-3.5 px-4 text-center">
                            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                              {eq.racksNecessarios} un.
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}
  );
}
