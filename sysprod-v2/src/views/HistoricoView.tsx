import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Trash2,
  Search,
  FileSpreadsheet,
  ChevronDown,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { CustomDropdown } from '../components/CustomDropdown';

export function HistoricoView({ ctx }: { ctx: any }) {
  const {
    buscaHistorico,
    catalogoDb,
    confirmandoExclusaoHist,
    currentView,
    excluindoHistId,
    expandedHistoricoPns,
    handleExcluirGrupoHistorico,
    handleExcluirItemHistorico,
    handleExportarHistoricoExcel,
    historicoAgrupado,
    historicoFeedback,
    isVisitante,
    movimentacoesPecas,
    ordenacaoHistorico,
    setBuscaHistorico,
    setConfirmandoExclusaoHist,
    setOrdenacaoHistorico,
    toggleExpandirHistoricoPn,
    userRole,
  } = ctx;
  if (!(currentView === 'historico' && ['operador', 'gestao_pintura', 'dev', 'visitante'].includes(userRole))) return null;
  return (
            <motion.div
              key="historico"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-white">Histórico de Peças Pintadas</h2>
                  <p className="text-xs text-slate-400">
                    Peças empilhadas por Part Number • Clique para expandir todas as impressões individuais
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={buscaHistorico}
                      onChange={(e) => setBuscaHistorico(e.target.value)}
                      placeholder="Buscar P/N, código ou descrição..."
                      className="w-full bg-[#0C0E14]/90 border border-white/15 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-[#0072CE]"
                    />
                  </div>

                  <div className="w-48">
                    <CustomDropdown
                      value={ordenacaoHistorico}
                      onChange={setOrdenacaoHistorico}
                      ariaLabel="Ordenar histórico"
                      options={[
                        { value: 'recentes', label: 'Mais Recentes' },
                        { value: 'antigos', label: 'Mais Antigos' },
                        { value: 'maior_qtd', label: 'Maior Quantidade' },
                        { value: 'menor_qtd', label: 'Menor Quantidade' },
                      ]}
                    />
                  </div>

                  <button
                    onClick={handleExportarHistoricoExcel}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Excel</span>
                  </button>
                </div>
              </div>

              {historicoFeedback && (
                <div
                  className={`mb-4 p-3.5 rounded-xl text-xs flex items-center gap-2 border ${
                    historicoFeedback.tipo === 'sucesso'
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                      : 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{historicoFeedback.texto}</span>
                </div>
              )}

              {historicoAgrupado.length === 0 ? (
                <div className="p-10 text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-2xl">
                  Nenhum registro encontrado no histórico.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-center text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400 uppercase">
                        <th className="py-3 px-4 w-10 text-center" />
                        <th className="py-3 px-4 text-center">Part Number</th>
                        <th className="py-3 px-4 text-center">Status</th>
                        <th className="py-3 px-4 text-center">Descrição</th>
                        <th className="py-3 px-4 text-center">Modelo</th>
                        <th className="py-3 px-4 text-center">Impressões</th>
                        <th className="py-3 px-4 text-center">Qtd Total</th>
                        <th className="py-3 px-4 text-center">Última Impressão</th>
                        {!isVisitante && <th className="py-3 px-4 text-center">Remover</th>}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {historicoAgrupado.map((grupo) => {
                        const isExpanded = Boolean(expandedHistoricoPns[grupo.partNumber]);
                        const chaveGrupo = `pn:${grupo.partNumber}`;
                        const isConfirmandoGrupo = confirmandoExclusaoHist === chaveGrupo;
                        const isExcluindoGrupo = excluindoHistId === chaveGrupo;

                        return (
                          <React.Fragment key={grupo.partNumber}>
                            <tr
                              onClick={() => toggleExpandirHistoricoPn(grupo.partNumber)}
                              className={`transition-colors cursor-pointer ${
                                grupo.temConfinamento
                                  ? isExpanded
                                    ? 'bg-amber-500/15'
                                    : 'bg-amber-500/[0.07] hover:bg-amber-500/12'
                                  : isExpanded
                                  ? 'bg-[#0072CE]/10'
                                  : 'hover:bg-white/[0.03]'
                              }`}
                            >
                              <td className="py-3.5 px-4 text-center">
                                <button
                                  type="button"
                                  aria-label={isExpanded ? 'Recolher impressões' : 'Expandir impressões'}
                                  className="inline-flex items-center justify-center p-1.5 rounded-lg bg-white/[0.05] hover:bg-white/10 text-slate-300 transition-colors"
                                >
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                      isExpanded ? 'rotate-180 text-[#3b82f6]' : ''
                                    }`}
                                  />
                                </button>
                              </td>
                              <td className="py-3.5 px-4 text-center font-mono font-bold text-white">
                                {grupo.partNumber}
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                {grupo.temConfinamento ? (
                                  <span className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-300 text-[10px] font-bold whitespace-nowrap">
                                    <ShieldAlert className="w-3 h-3 shrink-0" />
                                    {grupo.totalConfinado < grupo.totalQuantidade
                                      ? `Confinamento Parcial (${grupo.totalConfinado}/${grupo.totalQuantidade} un.)`
                                      : 'Em Confinamento'}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-bold whitespace-nowrap">
                                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                                    Apta para Uso
                                  </span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-center text-slate-300">
                                {catalogoDb[grupo.partNumber]?.descricao || 'PEÇA NÃO CATALOGADA'}
                              </td>
                              <td className="py-3.5 px-4 text-center text-slate-400 font-medium">
                                {catalogoDb[grupo.partNumber]?.modelo || 'PADRÃO'}
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-full bg-[#0072CE]/20 border border-[#0072CE]/40 text-blue-300 text-[11px] font-semibold">
                                  {grupo.itens.length}{' '}
                                  {grupo.itens.length === 1 ? 'etiqueta' : 'etiquetas'}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-center font-semibold text-white">
                                <div className="flex flex-col items-center justify-center">
                                  <span>{grupo.totalQuantidade} un.</span>
                                  {grupo.temConfinamento && (
                                    <span className="text-[10px] font-semibold text-amber-300">
                                      {grupo.totalConfinado} un. confinadas
                                    </span>
                                  )}
                                </div>
                              </td>
                              <td className="py-3.5 px-4 text-center text-slate-400">{grupo.ultimaDataHora}</td>
                              {!isVisitante && (
                              <td
                                className="py-3.5 px-4 text-center"
                                onClick={(e) => e.stopPropagation()}
                              >
                                {isConfirmandoGrupo ? (
                                  <div className="inline-flex items-center justify-center gap-1.5">
                                    <button
                                      type="button"
                                      disabled={isExcluindoGrupo}
                                      onClick={() => handleExcluirGrupoHistorico(grupo.partNumber)}
                                      className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-[11px] font-semibold cursor-pointer"
                                    >
                                      {isExcluindoGrupo ? 'Removendo...' : 'Confirmar'}
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isExcluindoGrupo}
                                      onClick={() => setConfirmandoExclusaoHist(null)}
                                      className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-[11px] cursor-pointer"
                                    >
                                      Cancelar
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmandoExclusaoHist(chaveGrupo)}
                                    title={`Remover todas as impressões do P/N ${grupo.partNumber}`}
                                    className="inline-flex items-center justify-center p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-300 hover:text-rose-200 transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </td>
                              )}
                            </tr>

                            {isExpanded && (
                              <tr className="bg-[#090B10]/85">
                                <td colSpan={isVisitante ? 8 : 9} className="p-3 sm:p-4">
                                  <div className="rounded-2xl bg-[#0E1119] border border-white/10 p-3.5 space-y-2">
                                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400 pb-2 border-b border-white/10">
                                      <span>
                                        Impressões Individuais • P/N {grupo.partNumber} (
                                        {grupo.itens.length}{' '}
                                        {grupo.itens.length === 1 ? 'registro' : 'registros'})
                                      </span>
                                      <span className="text-blue-300">
                                        Total: {grupo.totalQuantidade} un.
                                      </span>
                                    </div>

                                    <div className="divide-y divide-white/5">
                                      {grupo.itens.map((item) => {
                                        const isConfirmandoItem = confirmandoExclusaoHist === item.id;
                                        const isExcluindoItem = excluindoHistId === item.id;
                                        const movReg = movimentacoesPecas.find(
                                          (m) => m.historicoId === item.id || m.codigo === item.codigo
                                        );
                                        const emConfinamento = movReg?.status === 'confinamento';
                                        const isParcial =
                                          movReg && movReg.quantidade < item.quantidade;

                                        return (
                                          <div
                                            key={item.id}
                                            className={`py-2.5 px-2 flex flex-wrap items-center justify-between gap-3 rounded-lg ${
                                              emConfinamento
                                                ? 'bg-amber-500/10 border border-amber-500/30 my-1'
                                                : 'hover:bg-white/[0.03]'
                                            }`}
                                          >
                                            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                                              <span className="font-mono text-blue-300 font-bold">
                                                #{item.codigo}
                                              </span>
                                              <span className="font-mono font-semibold text-white">
                                                {item.partNumber}
                                              </span>
                                              <span className="px-2 py-0.5 rounded bg-white/10 text-white font-semibold">
                                                {item.quantidade} un.
                                              </span>
                                              <span className="text-slate-400">
                                                {item.dataPintura} • {item.horaPintura}
                                              </span>
                                              <span
                                                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                                  item.impresso
                                                    ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                                    : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                                                }`}
                                              >
                                                {item.impresso ? 'Impressa' : 'Pendente'}
                                              </span>

                                              {emConfinamento && (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-300 text-[10px] font-bold">
                                                  <ShieldAlert className="w-3 h-3" />
                                                  {isParcial
                                                    ? `Confinamento Parcial: ${movReg.quantidade} de ${item.quantidade} un.`
                                                    : `Em Confinamento (${item.quantidade} un.)`}
                                                </span>
                                              )}

                                              {!emConfinamento && isParcial && (
                                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0072CE]/20 border border-[#0072CE]/45 text-blue-200 text-[10px] font-semibold">
                                                  Separação Parcial: {movReg.quantidade} de {item.quantidade} un.
                                                </span>
                                              )}

                                              {movReg?.localExato && (
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.06] border border-white/10 text-slate-300 text-[10px] font-medium">
                                                  <MapPin className="w-3 h-3 text-[#3b82f6]" />
                                                  {movReg.localExato}
                                                </span>
                                              )}
                                            </div>
                                            {!isVisitante && (
                                            <div>
                                              {isConfirmandoItem ? (
                                                <div className="inline-flex items-center gap-1.5">
                                                  <button
                                                    type="button"
                                                    disabled={isExcluindoItem}
                                                    onClick={() => handleExcluirItemHistorico(item)}
                                                    className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-[11px] font-semibold cursor-pointer"
                                                  >
                                                    {isExcluindoItem ? 'Removendo...' : 'Confirmar'}
                                                  </button>
                                                  <button
                                                    type="button"
                                                    disabled={isExcluindoItem}
                                                    onClick={() => setConfirmandoExclusaoHist(null)}
                                                    className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-[11px] cursor-pointer"
                                                  >
                                                    Cancelar
                                                  </button>
                                                </div>
                                              ) : (
                                                <button
                                                  type="button"
                                                  onClick={() => setConfirmandoExclusaoHist(item.id)}
                                                  title={`Remover impressão #${item.codigo}`}
                                                  className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-300 hover:text-rose-200 transition-colors cursor-pointer"
                                                >
                                                  <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                              )}
                                            </div>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
  );
}
