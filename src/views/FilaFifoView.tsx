import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Printer,
  CheckCircle2,
  AlertCircle,
  Trash2,
  ShieldAlert,
} from 'lucide-react';

export function FilaFifoView({ ctx }: { ctx: any }) {
  const {
    catalogoDb,
    confirmandoExclusaoFilaId,
    currentView,
    filaPecas,
    filaPrintFeedback,
    handleExcluirItemFila,
    handleImprimirETransferirFila,
    info,
    isVisitante,
    item,
    setConfirmandoExclusaoFilaId,
    userRole,
    y,
  } = ctx;
  return (
          {currentView === 'fila' && ['manuseio', 'operador', 'gestao_pintura', 'visitante'].includes(userRole) && (
            <motion.div
              key="fila"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Fila FIFO de Pintura</h2>
                  <p className="text-xs text-slate-400">
                    Sequência de entrada • Imprima a etiqueta do lote concluído para transferir ao Histórico
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs font-semibold text-slate-300">
                  {filaPecas.length} {filaPecas.length === 1 ? 'lote na fila' : 'lotes na fila'}
                </span>
              </div>

              {filaPrintFeedback && (
                <div
                  className={`mb-4 p-3.5 rounded-xl text-xs flex items-center gap-2 border ${
                    typeof filaPrintFeedback === 'object' && filaPrintFeedback.tipo === 'erro'
                      ? 'bg-rose-500/15 border-rose-500/35 text-rose-300'
                      : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                  }`}
                >
                  {typeof filaPrintFeedback === 'object' && filaPrintFeedback.tipo === 'erro' ? (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    {typeof filaPrintFeedback === 'string'
                      ? filaPrintFeedback
                      : filaPrintFeedback.texto}
                  </span>
                </div>
              )}

              {filaPecas.length === 0 ? (
                <div className="p-12 text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-2xl">
                  Nenhuma peça aguardando na Fila FIFO no momento.
                </div>
              ) : (
                <div className="space-y-3">
                  {filaPecas.map((item, idx) => {
                    const isFirst = idx === 0;
                    const info = catalogoDb[item.partNumber];
                    const isConfirmandoExclusao = confirmandoExclusaoFilaId === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                          item.isRetrabalho
                            ? 'bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-transparent border-amber-500/55 shadow-[0_0_25px_rgba(245,158,11,0.2)]'
                            : isFirst
                            ? 'bg-gradient-to-r from-[#0072CE]/20 via-[#0072CE]/10 to-transparent border-[#0072CE] shadow-[0_0_25px_rgba(0,114,206,0.25)]'
                            : 'bg-white/[0.03] border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm shrink-0 ${
                              item.isRetrabalho
                                ? 'bg-amber-500 text-slate-950 shadow-[0_0_15px_rgba(245,158,11,0.5)]'
                                : isFirst
                                ? 'bg-[#0072CE] text-white shadow-[0_0_15px_rgba(0,114,206,0.6)]'
                                : 'bg-white/10 text-slate-300'
                            }`}
                          >
                            #{idx + 1}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-base font-bold text-white">{item.partNumber}</span>
                              <span className="px-2 py-0.5 rounded bg-white/10 text-white text-xs font-semibold">
                                {item.quantidade} un.
                              </span>
                              {item.isRetrabalho && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400/60 text-amber-200 text-[10px] font-bold tracking-wider uppercase">
                                  <AlertCircle className="w-3 h-3" />
                                  RETRABALHO
                                </span>
                              )}
                              {isFirst && (
                                <span className="px-2.5 py-0.5 rounded-full bg-[#0072CE]/30 border border-[#0072CE] text-blue-200 text-[10px] font-bold tracking-wider">
                                  #1 • PRÓXIMA DA FILA
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-300 mt-1">
                              {info?.descricao || 'PEÇA NÃO CADASTRADA NO CATÁLOGO'} •{' '}
                              {info?.equipamento ? (
                                <span className="text-blue-300 font-medium">{info.equipamento} • </span>
                              ) : null}
                              <span className="text-slate-400">Entrada: {item.dataHora}</span>
                            </p>
                            {item.isRetrabalho && item.motivoRetrabalho && (
                              <p className="text-xs text-amber-300 font-medium mt-1.5 flex items-center gap-1.5">
                                <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                                <span>Motivo: {item.motivoRetrabalho}</span>
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {['operador', 'gestao_pintura'].includes(userRole) && (
                            <button
                              type="button"
                              onClick={() => handleImprimirETransferirFila(item.id)}
                              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                isFirst
                                  ? 'bg-[#0072CE] hover:bg-[#0080E6] text-white shadow-[0_6px_18px_rgba(0,114,206,0.45)]'
                                  : 'bg-white/[0.08] hover:bg-[#0072CE] text-slate-200 hover:text-white border border-white/15'
                              }`}
                            >
                              <Printer className="w-4 h-4" />
                              <span>Imprimir Etiqueta</span>
                            </button>
                          )}

                          {!isVisitante && (
                            isConfirmandoExclusao ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleExcluirItemFila(item.id)}
                                  className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold cursor-pointer"
                                >
                                  Confirmar
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmandoExclusaoFilaId(null)}
                                  className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 text-xs cursor-pointer"
                                >
                                  Cancelar
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmandoExclusaoFilaId(item.id)}
                                title="Excluir lote da Fila FIFO"
                                className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 hover:text-rose-200 transition-all cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
  );
}
