import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box,
  Droplets,
  Target,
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
    catalogoDb,
    currentView,
    dadosGrafico,
    diasCalendario,
    filtroDataFim,
    filtroDataInicio,
    filtroDataUnica,
    handleSelecionarDiaCalendario,
    isVisitante,
    isoParaBr,
    limparFiltroData,
    metaAtualPeriodo,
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
    totalSaidaPeriodo,
    userRole,
  } = ctx;
  if (!(currentView === 'graficos' && (userRole === 'gestao_pintura' || isVisitante))) return null;

  const maxSaidaGrafico = Math.max(1, ...dadosGrafico.map((d: any) => Number(d.saida) || 0));
  const maxElpoGrafico = Math.max(0.01, ...dadosGrafico.map((d: any) => Number(d.elpo) || 0));

  return (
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
          <h2 className="text-2xl font-bold text-white">Gráficos de Produção &amp; Consumo ELPO</h2>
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
              onClick={() => setCalendarOpen((prev: boolean) => !prev)}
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
                    {diasCalendario.map((cell: any, idx: number) => {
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

          {!isVisitante && (
            <button
              type="button"
              onClick={() => {
                setNovaMetaValor(String(metaAtualPeriodo));
                setModalMetaAberto(true);
              }}
              className="px-3.5 py-2 rounded-xl bg-[#12141C]/90 border border-white/15 text-slate-300 hover:border-white/30 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5 text-[#3b82f6]" />
              <span>Meta</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards — sem descrições */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)]">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            <span>Peças Produzidas</span>
            <Box className="w-4 h-4 text-[#3b82f6]" />
          </div>
          <div className="text-3xl font-bold font-mono text-white">
            {totalSaidaPeriodo.toLocaleString('pt-BR')}{' '}
            <span className="text-xs font-sans font-normal text-slate-400">un.</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#12141C]/75 backdrop-blur-2xl border border-cyan-500/25 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)]">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-cyan-300 mb-3">
            <span>ELPO Utilizado (m³)</span>
            <Droplets className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-bold font-mono text-cyan-300">
            {totalElpoPeriodo.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}{' '}
            <span className="text-xs font-sans font-normal text-slate-400">m³</span>
          </div>
        </div>

        <div className="rounded-2xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_12px_30px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.12)]">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            <span>Atingimento da Meta</span>
            <span className="text-xs font-bold text-emerald-400">{percentualMeta}%</span>
          </div>
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-2xl font-bold font-mono text-white">
              {totalSaidaPeriodo.toLocaleString('pt-BR')} / {metaAtualPeriodo.toLocaleString('pt-BR')}
            </span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#0072CE] to-emerald-400 transition-all duration-500"
              style={{ width: `${percentualMeta}%` }}
            />
          </div>
        </div>
      </div>

      {/* Gráfico Comparativo */}
      <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <h3 className="text-base font-bold text-white">
            Comparativo por Período: Peças Produzidas × ELPO Usado (m³)
          </h3>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#0072CE]" />
              Peças Produzidas (un.)
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400" />
              ELPO Usado (m³)
            </span>
          </div>
        </div>

        <div className="h-64 flex items-end gap-2 sm:gap-4 pt-8 border-b border-white/10 px-2">
          {dadosGrafico.map((item: any) => {
            const saidaNum = Number(item.saida) || 0;
            const elpoNum = Number(item.elpo) || 0;
            const hSaida = saidaNum > 0 ? Math.max(8, Math.round((saidaNum / maxSaidaGrafico) * 85)) : 2;
            const hElpo = elpoNum > 0 ? Math.max(8, Math.round((elpoNum / maxElpoGrafico) * 85)) : 2;
            return (
              <div key={item.label} className="flex-1 flex flex-col items-center h-full justify-end group">
                <div className="w-full flex items-end justify-center gap-1.5 h-full">
                  <div className="flex flex-col items-center justify-end h-full w-full max-w-[20px]">
                    <span className="text-[10px] font-mono text-slate-300 mb-1">
                      {saidaNum}
                    </span>
                    <div
                      title={`Peças Produzidas: ${saidaNum} un.`}
                      style={{ height: `${hSaida}%` }}
                      className="w-full bg-gradient-to-t from-[#00559B] to-[#3b82f6] rounded-t-md transition-all duration-300"
                    />
                  </div>
                  <div className="flex flex-col items-center justify-end h-full w-full max-w-[20px]">
                    <span className="text-[10px] font-mono text-cyan-300 mb-1">
                      {elpoNum.toFixed(2)}
                    </span>
                    <div
                      title={`ELPO Usado: ${elpoNum.toLocaleString('pt-BR', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })} m³`}
                      style={{ height: `${hElpo}%` }}
                      className="w-full bg-cyan-400 rounded-t-md transition-all duration-300"
                    />
                  </div>
                </div>
                <span className="text-[10px] text-slate-400 mt-2 font-mono">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top 5 Part Numbers */}
      <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
        <div className="flex items-center gap-2 mb-5">
          <Target className="w-5 h-5 text-[#3b82f6]" />
          <h3 className="text-base font-bold text-white">
            Top 5 Part Numbers — Produção &amp; Consumo de ELPO
          </h3>
        </div>

        {topPecasPintadas.length === 0 ? (
          <p className="text-xs text-slate-400 py-8 text-center">
            Nenhuma peça produzida no período selecionado.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-3">Part Number</th>
                  <th className="py-3 px-3">Descrição</th>
                  <th className="py-3 px-3 text-right">Metragem Unit. (m³)</th>
                  <th className="py-3 px-3 text-right">Qtd. Produzida</th>
                  <th className="py-3 px-3 text-right">ELPO Total (m³)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs">
                {topPecasPintadas.map((item: any) => {
                  const info = catalogoDb?.[item.partNumber] || {};
                  const metragemUnit =
                    item.metragemUnit !== undefined
                      ? Number(item.metragemUnit)
                      : Number(info.metragem) || 0;
                  const elpoTotal =
                    item.elpoTotal !== undefined
                      ? Number(item.elpoTotal)
                      : Number((item.total * metragemUnit).toFixed(2));
                  return (
                    <tr key={item.partNumber} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-3 font-mono font-bold text-white">
                        {item.partNumber}
                      </td>
                      <td className="py-3.5 px-3 text-slate-300">
                        {info.descricao || item.descricao || 'PEÇA NÃO CATALOGADA'}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono text-slate-300">
                        {metragemUnit.toFixed(3)} m³
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-[#3b82f6]">
                        {item.total.toLocaleString('pt-BR')} un.
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono font-bold text-cyan-300">
                        {elpoTotal.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}{' '}
                        m³
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}
