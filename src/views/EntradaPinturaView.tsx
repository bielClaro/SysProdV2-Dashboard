import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  Layers,
  ArrowDownToLine,
  ImageIcon,
} from 'lucide-react';

export function EntradaPinturaView({ ctx }: { ctx: any }) {
  const {
    catalogoDb,
    currentView,
    dia,
    entradasPintura,
    filaPecas,
    hojeBr,
    info,
    isVisitante,
    item,
    pecasPintadas,
    userRole,
    y,
  } = ctx;
  return (
          {currentView === 'entrada' && (userRole === 'gestao_pintura' || isVisitante) && (() => {
            const filaHoje = filaPecas.filter((f) => String(f.dataHora || '').startsWith(hojeBr));
            const entradasHoje = entradasPintura.filter((e) => e.data === hojeBr);
            const pecasPintadasHoje = pecasPintadas.filter((p) => p.dataPintura === hojeBr);

            const itensEmProcesso = [
              ...filaHoje.map((f, idx) => ({
                id: f.id,
                partNumber: f.partNumber,
                quantidade: f.quantidade,
                dataHora: f.dataHora,
                posicao: idx + 1,
              })),
              ...entradasHoje.map((e, idx) => ({
                id: e.id,
                partNumber: e.partNumber,
                quantidade: e.quantidade,
                dataHora: `${e.data} ${e.hora}`,
                posicao: filaHoje.length + idx + 1,
              })),
            ];

            const totalPecasEmProcesso = itensEmProcesso.reduce((acc, item) => acc + item.quantidade, 0);
            const totalPecasJaPintadas = pecasPintadasHoje.reduce((acc, item) => acc + item.quantidade, 0);

            return (
              <motion.div
                key="entrada"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-2xl font-bold text-white">Fluxo Visual da Pintura</h2>
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        MONITORAMENTO VISUAL
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Acompanhamento visual da produção de hoje ({hojeBr}) • Peças no processo e já pintadas no dia
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="px-4 py-2.5 rounded-2xl bg-[#12141C]/85 border border-[#0072CE]/35 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase">No Processo de Pintura</span>
                      <span className="text-base font-bold text-[#3b82f6]">
                        {totalPecasEmProcesso.toLocaleString('pt-BR')} un. ({itensEmProcesso.length} lotes)
                      </span>
                    </div>
                    <div className="px-4 py-2.5 rounded-2xl bg-[#12141C]/85 border border-emerald-500/35 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase">Já Pintadas Hoje</span>
                      <span className="text-base font-bold text-emerald-400">
                        {totalPecasJaPintadas.toLocaleString('pt-BR')} un. ({pecasPintadasHoje.length} lotes)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-[#0072CE]/30 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)] flex flex-col">
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-[#0072CE]/20 border border-[#0072CE]/40 text-[#3b82f6]">
                          <ArrowDownToLine className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white">Entraram no Processo de Pintura</h3>
                          <p className="text-[11px] text-slate-400">Peças atualmente na linha / gancheira</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#0072CE]/20 border border-[#0072CE]/40 text-blue-300 text-xs font-bold">
                        {itensEmProcesso.length}
                      </span>
                    </div>

                    {itensEmProcesso.length === 0 ? (
                      <div className="flex-1 py-14 text-center border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center">
                        <Layers className="w-10 h-10 text-slate-600 mb-2.5" />
                        <p className="text-xs font-semibold text-slate-300">Nenhuma peça no processo de pintura</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
                        {itensEmProcesso.map((item) => {
                          const info = catalogoDb[item.partNumber];
                          return (
                            <div
                              key={item.id}
                              className="p-4 rounded-2xl bg-gradient-to-r from-[#0072CE]/15 via-white/[0.03] to-transparent border border-[#0072CE]/35 flex items-center gap-4"
                            >
                              <div className="w-14 h-14 rounded-xl bg-[#0C0E14] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                                {info?.imagem ? (
                                  <img
                                    src={info.imagem}
                                    alt={item.partNumber}
                                    className="w-full h-full object-contain"
                                  />
                                ) : (
                                  <ImageIcon className="w-6 h-6 text-slate-600" />
                                )}
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-base font-bold text-white">
                                      {item.partNumber}
                                    </span>
                                    <span className="px-2.5 py-0.5 rounded-full bg-[#0072CE]/25 border border-[#0072CE]/50 text-blue-200 text-[11px] font-semibold">
                                      Em Pintura
                                    </span>
                                  </div>
                                  <span className="text-sm font-bold text-white bg-white/10 px-2.5 py-0.5 rounded-lg">
                                    {item.quantidade} un.
                                  </span>
                                </div>

                                <p className="text-xs text-slate-300 truncate mt-1">
                                  {info?.descricao || 'PEÇA NÃO CATALOGADA'}{' '}
                                  {info?.modelo ? <span className="text-slate-500">• {info.modelo}</span> : null}
                                </p>

                                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                                  <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3 text-[#3b82f6]" />
                                    Entrada: {item.dataHora}
                                  </span>
                                  <span className="font-mono text-blue-300">Posição #{item.posicao}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-emerald-500/30 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)] flex flex-col">
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
                      <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-400">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white">Peças Já Pintadas Hoje</h3>
                          <p className="text-[11px] text-slate-400">Lotes concluídos e liberados da pintura hoje ({hojeBr})</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold">
                        {pecasPintadasHoje.length}
                      </span>
                    </div>

                    {pecasPintadasHoje.length === 0 ? (
                      <div className="flex-1 py-14 text-center border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center">
                        <CheckCircle2 className="w-10 h-10 text-slate-600 mb-2.5" />
                        <p className="text-xs font-semibold text-slate-300">Nenhuma peça pintada registrada hoje</p>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[560px] overflow-y-auto pr-1">
                        {pecasPintadasHoje.map((peca) => {
                          const info = catalogoDb[peca.partNumber];
                          return (
                            <div
                              key={peca.id}
                              className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/12 via-white/[0.03] to-transparent border border-emerald-500/30 flex items-center gap-4"
                            >
                              <div className="w-14 h-14 rounded-xl bg-[#0C0E14] border border-white/10 overflow-hidden flex items-center justify-center shrink-0">
                                {info?.imagem ? (
                                  <img
                                    src={info.imagem}
                                    alt={peca.partNumber}
                                    className="w-full h-full object-contain"
                                  />
                                ) : (
                                  <CheckCircle2 className="w-6 h-6 text-emerald-500/60" />
                                )}
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono text-xs font-bold text-emerald-300">
                                      #{peca.codigo}
                                    </span>
                                    <span className="font-mono text-base font-bold text-white">
                                      {peca.partNumber}
                                    </span>
                                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold">
                                      Já Pintada
                                    </span>
                                  </div>
                                  <span className="text-sm font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-lg">
                                    {peca.quantidade} un.
                                  </span>
                                </div>

                                <p className="text-xs text-slate-300 truncate mt-1">
                                  {info?.descricao || 'PEÇA NÃO CATALOGADA'}{' '}
                                  {info?.modelo ? <span className="text-slate-500">• {info.modelo}</span> : null}
                                </p>

                                <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                                  <span>
                                    Concluída: {peca.dataPintura} às {peca.horaPintura}
                                  </span>
                                  <span className="text-emerald-400/90 font-medium">Liberada</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })()}
  );
}
