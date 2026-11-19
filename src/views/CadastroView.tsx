import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  PlusCircle,
  ImageIcon,
} from 'lucide-react';
import { sanitizeSafeImageUrl } from '../utils/sanitize';

export function CadastroView({ ctx }: { ctx: any }) {
  const {
    buscandoPecaLancamento,
    cadastroFeedback,
    catalogoDb,
    currentView,
    handleCadastrarPeca,
    isVisitante,
    partNumberInput,
    quantidadeInput,
    setPartNumberInput,
    setQuantidadeInput,
    userRole,
    y,
  } = ctx;
  return (
          {currentView === 'cadastro' && ['operador', 'gestao_pintura', 'visitante'].includes(userRole) && (
            <motion.div
              key="cadastro"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl mx-auto"
            >
              <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.14)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-[#0072CE]/20 border border-[#0072CE]/40 text-[#3b82f6]">
                    <PlusCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Lançamento de Peças na Fila FIFO</h2>
                    <p className="text-xs text-slate-400">Insira o Part Number de 8 dígitos, confira a imagem vinculada e informe a quantidade</p>
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <form onSubmit={handleCadastrarPeca} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          Part Number (8 Dígitos)
                        </label>
                        <input
                          type="text"
                          maxLength={8}
                          value={partNumberInput}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, '');
                            setPartNumberInput(val);
                          }}
                          placeholder="Ex: 26345109"
                          className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3.5 px-4 text-lg font-mono text-white outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                          Quantidade de Peças
                        </label>
                        <input
                          type="text"
                          inputMode="numeric"
                          value={quantidadeInput}
                          onChange={(e) => setQuantidadeInput(e.target.value.replace(/\D/g, ''))}
                          placeholder="Ex: 24"
                          className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3.5 px-4 text-lg font-mono text-white outline-none transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                      </div>
                    </div>

                    {partNumberInput.length === 8 && (
                      <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs flex flex-wrap items-center justify-between gap-2">
                        <span className="text-slate-200 font-medium">
                          {buscandoPecaLancamento
                            ? 'Consultando peça na Base_DashGM...'
                            : catalogoDb[partNumberInput]?.descricao || 'Peça não encontrada no catálogo'}
                        </span>
                        <span className="text-[#3b82f6] font-semibold shrink-0">
                          {buscandoPecaLancamento
                            ? 'Buscando...'
                            : [catalogoDb[partNumberInput]?.modelo, catalogoDb[partNumberInput]?.equipamento]
                                .filter(Boolean)
                                .join(' • ') || 'PADRÃO'}
                        </span>
                      </div>
                    )}

                    {cadastroFeedback && (
                      <div
                        className={`p-3.5 rounded-xl text-xs flex items-center gap-2 border ${
                          cadastroFeedback.tipo === 'sucesso'
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                            : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>{cadastroFeedback.texto}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isVisitante}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-[#0072CE] to-[#00559B] hover:from-[#0080E6] hover:to-[#0062B3] disabled:opacity-45 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-[0_10px_25px_rgba(0,114,206,0.35)] transition-all cursor-pointer"
                    >
                      {isVisitante ? 'Bloqueado no Modo Visitante' : 'Lançar na Fila de Pintura'}
                    </button>
                  </form>

                  <div className="w-full flex flex-col pt-2 border-t border-white/10">
                    <div className="flex items-center justify-between mb-2.5">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Imagem da Peça
                      </label>
                      <span className="text-[11px] text-slate-500">Banco de Dados • Visualização Ampliada</span>
                    </div>

                    {(() => {
                      const imagemExibida =
                        partNumberInput.length === 8
                          ? sanitizeSafeImageUrl(catalogoDb[partNumberInput]?.imagem || '')
                          : '';
                      return (
                        <div className="relative w-full min-h-[340px] sm:min-h-[420px] rounded-2xl bg-[#0C0E14]/90 border border-white/15 overflow-hidden flex flex-col items-center justify-center p-4 shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)]">
                          {imagemExibida ? (
                            <img
                              src={imagemExibida}
                              alt={`Peça ${partNumberInput || 'selecionada'}`}
                              className="w-full h-full max-h-[440px] object-contain rounded-xl"
                            />
                          ) : (
                            <div className="text-center space-y-2.5 px-4">
                              <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mx-auto text-slate-500">
                                <ImageIcon className="w-7 h-7" />
                              </div>
                              <p className="text-sm font-medium text-slate-300">
                                {partNumberInput.length === 8
                                  ? 'Sem imagem cadastrada para este P/N'
                                  : 'Aguardando Part Number'}
                              </p>
                              <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                                A foto vinculada no Banco de Dados será exibida em tela cheia nesta área automaticamente.
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
  );
}
