import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Printer,
  Barcode,
  FileCode2,
  Check,
  FileCode,
} from 'lucide-react';
import { Code39Barcode } from '../components/Code39Barcode';

export function ImpressaoZplView({ ctx }: { ctx: any }) {
  const {
    avulsaPn,
    avulsaQtd,
    catalogoDb,
    copiadoZpl,
    currentView,
    handleConfirmarImpressao,
    handleCopiarZpl,
    isVisitante,
    pecaAvulsa,
    printSuccessMsg,
    s,
    setAvulsaPn,
    setAvulsaQtd,
    userRole,
    y,
    zplCode,
  } = ctx;
  return (
          {currentView === 'impressao' && ['operador', 'gestao_pintura', 'visitante'].includes(userRole) && (
            <motion.div
              key="impressao"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 space-y-5 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-white">Impressão Avulsa de Etiquetas ZPL</h2>
                    <p className="text-xs text-slate-400">
                      Emissão unificada para peças que não estão na linha de pintura
                    </p>
                  </div>
                  <Barcode className="w-6 h-6 text-[#3b82f6]" />
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-blue-300 uppercase tracking-wider">
                      Dados da Etiqueta
                    </label>
                    <span className="text-[11px] text-slate-400">Quant/Cant/Qty fixo em 1 por etiqueta</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                        Part Number (8 Dígitos)
                      </label>
                      <input
                        type="text"
                        maxLength={8}
                        value={avulsaPn}
                        onChange={(e) => setAvulsaPn(e.target.value.replace(/\D/g, ''))}
                        placeholder="Ex: 26345109"
                        className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] rounded-xl py-2.5 px-3 text-sm font-mono text-white outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                        Quantidade de Etiquetas (^PQ)
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={avulsaQtd}
                        onChange={(e) => setAvulsaQtd(e.target.value.replace(/\D/g, ''))}
                        placeholder="Quantidade"
                        className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] rounded-xl py-2.5 px-3 text-sm font-mono text-white outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                    </div>
                  </div>
                </div>

                {pecaAvulsa ? (
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10">
                    <div className="bg-white text-black rounded-xl p-4 shadow-md max-w-md mx-auto">
                      <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-2.5 mb-2.5">
                        <div className="h-10 w-36">
                          <Code39Barcode value={pecaAvulsa.partNumber} height={38} />
                        </div>
                        <div className="text-right text-[10px] font-mono leading-tight text-slate-800">
                          <div>{pecaAvulsa.dataImpressao}</div>
                          <div>{pecaAvulsa.horaAmPm}</div>
                          <div className="font-bold">COD:{pecaAvulsa.codigo}</div>
                        </div>
                      </div>

                      <div className="flex items-baseline justify-between gap-2 my-1">
                        <div>
                          <span className="text-xs font-bold mr-1.5">P/N#</span>
                          <span className="text-2xl font-mono font-black tracking-tight">
                            {pecaAvulsa.partNumber}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-semibold mr-1.5">Quant/Cant/Qty:</span>
                          <span className="text-2xl font-mono font-black">1</span>
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-slate-200 text-[11px] leading-snug">
                        <div className="font-bold uppercase">
                          {catalogoDb[pecaAvulsa.partNumber]?.descricao || 'PEÇA NÃO CATALOGADA'}
                        </div>
                        <div className="text-slate-700 font-semibold">
                          {catalogoDb[pecaAvulsa.partNumber]?.modelo || 'PADRÃO'}
                        </div>
                      </div>

                      <div className="mt-2 text-[10px] font-mono text-slate-500 text-right">
                        Cópias (^PQ): {pecaAvulsa.quantidade} etiqueta(s)
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 text-center text-xs text-slate-400">
                    Digite um Part Number de 8 dígitos acima para visualizar e gerar o código ZPL.
                  </div>
                )}

                {printSuccessMsg && (
                  <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs">
                    {printSuccessMsg}
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={handleConfirmarImpressao}
                    disabled={!pecaAvulsa || isVisitante}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#0072CE] hover:bg-[#0080E6] disabled:opacity-40 disabled:pointer-events-none text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>{isVisitante ? 'Impressão Bloqueada (Visitante)' : 'Imprimir Etiqueta Avulsa'}</span>
                  </button>
                  <button
                    onClick={handleCopiarZpl}
                    className="py-3 px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                  >
                    {copiadoZpl ? <Check className="w-4 h-4 text-emerald-400" /> : <FileCode2 className="w-4 h-4" />}
                    <span>{copiadoZpl ? 'ZPL Copiado!' : 'Copiar Código ZPL'}</span>
                  </button>
                </div>
              </div>

              <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <FileCode className="w-4 h-4 text-[#3b82f6]" />
                  <span>Código ZPL Gerado (Zebra 203 DPI)</span>
                </h3>
                <pre className="flex-1 bg-[#090B10] border border-white/10 rounded-2xl p-4 text-xs font-mono text-blue-300 overflow-auto">
                  {zplCode}
                </pre>
              </div>
            </motion.div>
          )}
  );
}
