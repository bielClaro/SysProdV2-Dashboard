import React from 'react';
import { motion } from 'framer-motion';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  X,
  Droplets,
  PackageCheck,
} from 'lucide-react';

export function GraficosView({ ctx }: { ctx: any }) {
  const {
    calendarMode,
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
    maxValorGrafico,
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

  if (!(currentView === 'graficos' && ['gestao_pintura', 'visitante'].includes(userRole))) {
    return null;
  }

  const labelPeriodoMap: Record<string, string> = {
    diario: 'Diário (Turno Atual)',
    semanal: 'Semanal (Seg a Dom)',
    mensal: 'Mensal (Semanas do Mês)',
    anual: 'Anual (Jan a Dez)',
  };

  return (
    <motion.div
      key="graficos"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      {/* Cabeçalho e Filtros */}
      <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">Gráficos de Produção & Consumo ELPO</h2>
            <p className="text-xs text-slate-400">
              Peças Produzidas (Base_Hist) × Metragem Unitária (Base_DashGM) •{' '}
              <span className="text-blue-300 font-semibold">{labelPeriodoMap[periodoGrafico]}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {(['diario', 'semanal', 'mensal', 'anual'] as const).map((periodo) => (
              <button
                key={periodo}
                type="button"
                onClick={() => {
                  limparFiltroData();
                  setPeriodoGrafico(periodo);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                  !temFiltroDataAtivo && periodoGrafico === periodo
                    ? 'bg-[#0072CE] text-white shadow-[0_6px_18px_rgba(0,114,206,0.4)]'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] text-slate-300 border border-white/10'
                }`}
              >
                {periodo === 'diario'
                  ? 'Diário'
                  : periodo === 'semanal'
                  ? 'Semanal'
                  : periodo === 'mensal'
                  ? 'Mensal'
                  : 'Anual'}
              </button>
            ))}

            {/* Seletor de Data / Período */}
            <div className="relative" ref={calendarRef}>
              <button
                type="button"
                onClick={() => setCalendarOpen((prev: boolean) => !prev)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
                  temFiltroDataAtivo
                    ? 'bg-[#0072CE]/25 border-[#0072CE] text-blue-200'
                    : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10 text-slate-300'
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

              {calendarOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-[#12141C] border border-white/15 p-4 shadow-2xl z-30">
                  <div className="flex items-center gap-1.5 mb-3 bg-[#0C0E14] p-1 rounded-xl border border-white/10">
                    <button
                      type="button"
                      onClick={() => setCalendarMode('single')}
                      className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                        calendarMode === 'single'
                          ? 'bg-[#0072CE] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Data Única
                    </button>
                    <button
                      type="button"
                      onClick={() => setCalendarMode('range')}
                      className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${
                        calendarMode === 'range'
                          ? 'bg-[#0072CE] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      Período
                    </button>
                  </div>

                  <div className="flex items-center justify-between mb-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCalendarMonth(
                          new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1)
                        )
                      }
                      className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-bold text-white capitalize">
                      {calendarMonth.toLocaleDateString('pt-BR', {
                        month: 'long',
                        year: 'numeric',
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setCalendarMonth(
                          new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1)
                        )
                      }
                      className="p-1 rounded-lg hover:bg-white/10 text-slate-300"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-500 font-semibold mb-1">
                    {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((dia, i) => (
                      <div key={i}>{dia}</div>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs">
                    {diasCalendario.map((cell: any, idx: number) => {
                      if (!cell) return <div key={`empty-${idx}`} />;
                      const isSelected =
                        cell.iso === filtroDataUnica ||
                        cell.iso === filtroDataInicio ||
                        cell.iso === filtroDataFim;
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
                          className={`py-1.5 rounded-lg font-mono text-[11px] transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0072CE] text-white font-bold'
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
                </div>
              )}
            </div>

            {temFiltroDataAtivo && (
              <button
                type="button"
                onClick={limparFiltroData}
                className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 cursor-pointer"
                title="Limpar filtro de data"
              >
                <X className="w-4 h-4" />
              </button>
            )}

            {!isVisitante && (
              <button
                type="button"
                onClick={() => {
                  setNovaMetaValor(String(metaAtualPeriodo));
                  setModalMetaAberto(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#3b82f6]" />
                <span>Meta</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Cards de Resumo (ELPO Utilizado vs. Peças Produzidas) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_14px_35px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Peças Produzidas (Base_Hist)
            </span>
            <PackageCheck className="w-4 h-4 text-[#3b82f6]" />
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {totalSaidaPeriodo.toLocaleString('pt-BR')} <span className="text-xs text-slate-400">un.</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Soma das quantidades lançadas na Base_Hist no período
          </p>
        </div>

        <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-cyan-500/25 p-5 shadow-[0_14px_35px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
              ELPO Utilizado (m³)
            </span>
            <Droplets className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-2xl font-bold text-cyan-300 font-mono">
            {totalElpoPeriodo.toLocaleString('pt-BR', {
              minimumFractionDigits: 2,
              maximumFractionDigits: 3,
            })}{' '}
            <span className="text-xs text-cyan-200/70">m³</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            Cálculo: Qtd. Produzida (Base_Hist) × Metragem (Base_DashGM)
          </p>
        </div>

        <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-5 shadow-[0_14px_35px_rgba(0,0,0,0.4)]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Atingimento da Meta
            </span>
            <span className="text-xs font-bold text-emerald-300">{percentualMeta}%</span>
          </div>
          <div className="text-2xl font-bold text-white font-mono">
            {totalSaidaPeriodo.toLocaleString('pt-BR')} / {metaAtualPeriodo.toLocaleString('pt-BR')}
          </div>
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden mt-2.5">
            <div
              className="h-full bg-gradient-to-r from-[#0072CE] to-emerald-400 transition-all duration-500"
              style={{ width: `${percentualMeta}%` }}
            />
          </div>
        </div>
      </div>

      {/* Gráfico 1: Peças Produzidas vs. Consumo ELPO (m³) */}
      <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h3 className="text-base font-bold text-white">
              Comparativo por Período: Peças Produzidas × ELPO Usado (m³)
            </h3>
            <p className="text-xs text-slate-400">
              Visualização separada por {labelPeriodoMap[periodoGrafico].toLowerCase()}
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span className="w-3 h-3 rounded-sm bg-[#0072CE]" />
              Peças Produzidas (un.)
            </span>
            <span className="flex items-center gap-1.5 text-cyan-300">
              <span className="w-3 h-3 rounded-sm bg-cyan-400" />
              ELPO Usado (m³)
            </span>
          </div>
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="min-w-[560px] h-72 flex items-end gap-3 px-2 pt-8 border-b border-white/10">
            {dadosGrafico.map((ponto: any) => {
              const alturaSaida = Math.max(4, Math.round((ponto.saida / maxValorGrafico) * 200));
              const alturaElpo = Math.max(4, Math.round((ponto.elpo / maxValorGrafico) * 200));

              return (
                <div
                  key={ponto.label}
                  className="flex-1 flex flex-col items-center justify-end gap-2 group"
                >
                  <div className="flex items-end justify-center gap-1.5 w-full">
                    {/* Barra Peças Produzidas */}
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono text-blue-300 mb-1">
                        {ponto.saida}
                      </span>
                      <div
                        style={{ height: `${ponto.saida > 0 ? alturaSaida : 4}px` }}
                        title={`${ponto.label}: ${ponto.saida} peças produzidas`}
                        className="w-4 sm:w-5 rounded-t-md bg-gradient-to-t from-[#00559B] to-[#3b82f6] transition-all duration-300 group-hover:brightness-110"
                      />
                    </div>

                    {/* Barra ELPO Usado (m³) */}
                    <div className="flex flex-col items-center">
                      <span className="text-[10px] font-mono text-cyan-300 mb-1">
                        {ponto.elpo.toFixed(2)}
                      </span>
                      <div
                        style={{ height: `${ponto.elpo > 0 ? alturaElpo : 4}px` }}
                        title={`${ponto.label}: ${ponto.elpo.toFixed(3)} m³ de ELPO`}
                        className="w-4 sm:w-5 rounded-t-md bg-gradient-to-t from-cyan-600 to-cyan-300 transition-all duration-300 group-hover:brightness-110"
                      />
                    </div>
                  </div>

                  <span className="text-[11px] font-mono text-slate-400 text-center">
                    {ponto.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ranking Top 5 Peças Produzidas e Consumo de ELPO por Part Number */}
      <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
        <h3 className="text-base font-bold text-white mb-1">
          Top 5 Part Numbers — Produção & Consumo de ELPO
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Detalhamento da metragem unitária (Base_DashGM) e total de ELPO consumido por peça
        </p>

        {topPecasPintadas.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-2xl">
            Nenhuma peça produzida registrada na Base_Hist para este filtro.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 uppercase">
                  <th className="py-2.5 px-3">Part Number</th>
                  <th className="py-2.5 px-3">Descrição</th>
                  <th className="py-2.5 px-3 text-right">Metragem Unit. (m³)</th>
                  <th className="py-2.5 px-3 text-right">Qtd. Produzida</th>
                  <th className="py-2.5 px-3 text-right">ELPO Total (m³)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {topPecasPintadas.map((item: any) => {
                  const metragemUnit = Number(catalogoDb[item.partNumber]?.metragem) || 0;
                  const elpoItem = Number((item.total * metragemUnit).toFixed(3));
                  return (
                    <tr key={item.partNumber} className="hover:bg-white/[0.03]">
                      <td className="py-3 px-3 font-mono font-bold text-white">
                        {item.partNumber}
                      </td>
                      <td className="py-3 px-3 text-slate-300">{item.descricao}</td>
                      <td className="py-3 px-3 text-right font-mono text-slate-400">
                        {metragemUnit.toFixed(3)} m³
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-semibold text-blue-300">
                        {item.total.toLocaleString('pt-BR')} un.
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-cyan-300">
                        {elpoItem.toLocaleString('pt-BR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 3,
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
