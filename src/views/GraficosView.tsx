import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  TrendingUp,
  Target,
  Award,
  Pencil,
  CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export function GraficosView({ ctx }: { ctx: any }) {
  const {
    calendarMonth,
    calendarOpen,
    calendarRef,
    currentView,
    d,
    dadosGrafico,
    diasCalendario,
    filaPecas,
    filtroDataFim,
    filtroDataInicio,
    filtroDataUnica,
    handleSelecionarDiaCalendario,
    isVisitante,
    isoParaBr,
    item,
    limparFiltroData,
    maxValorGrafico,
    metaAtualPeriodo,
    month,
    percentualMeta,
    periodoGrafico,
    setCalendarMode,
    setCalendarMonth,
    setCalendarOpen,
    setModalMetaAberto,
    setNovaMetaValor,
    setPeriodoGrafico,
    temFiltroDataAtivo,
    topPecasPintadas,
    totalElpoPeriodo,
    totalPintadasHoje,
    totalSaidaPeriodo,
    userRole,
    y,
    year,
  } = ctx;
  return (
          {currentView === 'graficos' && (userRole === 'gestao_pintura' || isVisitante) && (
            <motion.div
              key="graficos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">Gráficos de Produção</h2>
                  <p className="text-xs text-slate-400">
                    Turno Único (06:00 às 15:00) • Peças Pintadas e Uso de ELPO (KTL)
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex bg-[#12141C]/90 border border-white/10 rounded-xl p-1">
                    {[
                      { id: 'diario', label: 'Diário' },
                      { id: 'semanal', label: 'Semanal' },
                      { id: 'mensal', label: 'Mensal' },
                      { id: 'anual', label: 'Anual' },
                    ].map((tab) => {
                      const active = !temFiltroDataAtivo && periodoGrafico === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => {
                            limparFiltroData();
                            setPeriodoGrafico(tab.id);
                          }}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#0072CE] text-white shadow-[0_0_15px_rgba(0,114,206,0.4)]'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <div ref={calendarRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setCalendarOpen((prev) => !prev)}
                      className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                        temFiltroDataAtivo
                          ? 'bg-[#0072CE]/25 border-[#0072CE] text-white'
                          : 'bg-[#12141C]/90 border-white/15 text-slate-300 hover:border-white/30'
                      }`}
                    >
                      <CalendarIcon className="w-3.5 h-3.5 text-[#3b82f6]" />
                      <span>
                        {filtroDataUnica
                          ? isoParaBr(filtroDataUnica)
                          : filtroDataInicio && filtroDataFim
                          ? `${isoParaBr(filtroDataInicio)} → ${isoParaBr(filtroDataFim)}`
                          : 'Filtrar Data'}
                      </span>
                    </button>

                    <AnimatePresence>
                      {calendarOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-80 z-50 rounded-2xl bg-[#12141C]/95 backdrop-blur-2xl border border-white/15 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.14)]"
                        >
                          <div className="grid grid-cols-2 gap-1 bg-black/40 p-1 rounded-xl border border-white/10 mb-3">
                            <button
                              type="button"
                              onClick={() => setCalendarMode('single')}
                              className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                                calendarMode === 'single'
                                  ? 'bg-[#0072CE] text-white'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              Data Específica
                            </button>
                            <button
                              type="button"
                              onClick={() => setCalendarMode('range')}
                              className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all ${
                                calendarMode === 'range'
                                  ? 'bg-[#0072CE] text-white'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              Período (De / Até)
                            </button>
                          </div>

                          <div className="flex items-center justify-between mb-3 px-1">
                            <button
                              type="button"
                              onClick={() =>
                                setCalendarMonth(
                                  new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1)
                                )
                              }
                              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>
                            <span className="text-xs font-bold text-white capitalize">
                              {calendarMonth.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setCalendarMonth(
                                  new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1)
                                )
                              }
                              className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-500 mb-1">
                            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, idx) => (
                              <span key={idx}>{d}</span>
                            ))}
                          </div>

                          <div className="grid grid-cols-7 gap-1">
                            {diasCalendario.map((cell, idx) => {
                              if (!cell) return <div key={`empty-${idx}`} />;
                              const isSelectedSingle = filtroDataUnica === cell.iso;
                              const isStart = filtroDataInicio === cell.iso;
                              const isEnd = filtroDataFim === cell.iso;
                              const isInRange =
                                filtroDataInicio &&
                                filtroDataFim &&
                                cell.iso > filtroDataInicio &&
                                cell.iso < filtroDataFim;

                              return (
                                <button
                                  key={cell.iso}
                                  type="button"
                                  onClick={() => handleSelecionarDiaCalendario(cell.iso)}
                                  className={`h-8 rounded-lg text-xs font-medium transition-all ${
                                    isSelectedSingle || isStart || isEnd
                                      ? 'bg-[#0072CE] text-white font-bold shadow-[0_0_12px_rgba(0,114,206,0.6)]'
                                      : isInRange
                                      ? 'bg-[#0072CE]/25 text-blue-200'
                                      : 'text-slate-300 hover:bg-white/10'
                                  }`}
                                >
                                  {cell.day}
                                </button>
                              );
                            })}
                          </div>

                          {temFiltroDataAtivo && (
                            <button
                              type="button"
                              onClick={limparFiltroData}
                              className="mt-3 w-full py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-[11px] font-semibold transition-all cursor-pointer"
                            >
                              Limpar Filtro de Data
                            </button>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>Pintadas (Hoje)</span>
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {totalPintadasHoje.toLocaleString('pt-BR')} <span className="text-xs font-normal text-slate-400">un.</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#12141C]/75 backdrop-blur-2xl border border-emerald-500/25 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>
                      Uso de ELPO ({temFiltroDataAtivo ? 'filtro' : periodoGrafico})
                    </span>
                    <Layers className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div className="text-3xl font-bold text-emerald-300">
                    {totalElpoPeriodo.toLocaleString('pt-BR', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{' '}
                    <span className="text-xs font-normal text-slate-400">m³</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>Aguardando na Fila FIFO</span>
                    <Layers className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {filaPecas.reduce((a, b) => a + b.quantidade, 0).toLocaleString('pt-BR')}{' '}
                    <span className="text-xs font-normal text-slate-400">un.</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>Meta do Período ({periodoGrafico})</span>
                    <div className="flex items-center gap-1.5">
                      {!isVisitante && (
                        <button
                          type="button"
                          onClick={() => {
                            setNovaMetaValor(String(metaAtualPeriodo));
                            setModalMetaAberto(true);
                          }}
                          title="Alterar Meta"
                          className="p-1.5 rounded-lg bg-white/[0.06] hover:bg-[#0072CE]/25 border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <Target className="w-4 h-4 text-[#3b82f6]" />
                    </div>
                  </div>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-2xl font-bold text-white">
                      {totalSaidaPeriodo.toLocaleString('pt-BR')} / {metaAtualPeriodo.toLocaleString('pt-BR')}
                    </span>
                    <span className="text-xs font-bold text-[#3b82f6]">{percentualMeta}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#0072CE] to-emerald-400 transition-all duration-500"
                      style={{ width: `${percentualMeta}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-base font-bold text-white">Uso de ELPO vs Peças Pintadas</h3>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="flex items-center gap-1.5 text-emerald-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        Uso ELPO (m³)
                      </span>
                      <span className="flex items-center gap-1.5 text-blue-300">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0072CE]" />
                        Peças Pintadas
                      </span>
                    </div>
                  </div>

                  <div className="h-64 flex items-end gap-2 sm:gap-4 pt-6 border-b border-white/10 px-2">
                    {dadosGrafico.map((item) => {
                      const hElpo = Math.round((item.elpo / maxValorGrafico) * 100);
                      const hSaida = Math.round((item.saida / maxValorGrafico) * 100);
                      return (
                        <div key={item.label} className="flex-1 flex flex-col items-center h-full justify-end group">
                          <div className="w-full flex items-end justify-center gap-1 h-full">
                            <div
                              title={`Uso ELPO: ${item.elpo.toLocaleString('pt-BR', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })} m³`}
                              style={{ height: `${Math.max(hElpo, item.elpo > 0 ? 4 : 1)}%` }}
                              className="w-full max-w-[16px] bg-emerald-400/85 rounded-t-md transition-all duration-300"
                            />
                            <div
                              title={`Peças Pintadas: ${item.saida} un.`}
                              style={{ height: `${Math.max(hSaida, item.saida > 0 ? 4 : 1)}%` }}
                              className="w-full max-w-[16px] bg-[#0072CE] rounded-t-md transition-all duration-300"
                            />
                          </div>
                          <span className="text-[10px] text-slate-400 mt-2 font-mono">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex items-center gap-2 mb-5">
                    <Award className="w-5 h-5 text-amber-400" />
                    <h3 className="text-base font-bold text-white">Top Peças Pintadas</h3>
                  </div>

                  {topPecasPintadas.length === 0 ? (
                    <p className="text-xs text-slate-400 py-10 text-center">
                      Nenhuma peça pintada no período selecionado.
                    </p>
                  ) : (
                    <div className="space-y-3.5">
                      {topPecasPintadas.map((item, idx) => (
                        <div key={item.partNumber} className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-mono font-bold text-white">
                              #{idx + 1} • {item.partNumber}
                            </span>
                            <span className="text-blue-300 font-bold">{item.total} un.</span>
                          </div>
                          <p className="text-[11px] text-slate-400 truncate">{item.descricao}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
  );
}
