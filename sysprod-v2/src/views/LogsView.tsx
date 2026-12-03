import React from 'react';
import { motion } from 'framer-motion';
import {
  ScrollText,
  RefreshCw,
  Search,
  ShieldCheck,
  FileSpreadsheet,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';

export function LogsView({ ctx }: { ctx: any }) {
  const {
    buscaLogs,
    carregandoLogs,
    carregarLogsSistema,
    currentView,
    erroLogs,
    filtroModuloLogs,
    filtroNivelLogs,
    handleExportarLogsCsv,
    hojeBr,
    isSandboxMode,
    logsSistema,
    setBuscaLogs,
    setFiltroModuloLogs,
    setFiltroNivelLogs,
    userRole,
  } = ctx;

  if (!(currentView === 'logs' && (userRole === 'dev' || isSandboxMode))) return null;

  const modulosDisponiveis = [
    'TODOS',
    'AUTENTICAÇÃO',
    'FILA FIFO',
    'HISTÓRICO',
    'LOCAL & STATUS',
    'USUÁRIOS',
    'IMPRESSÃO ZPL',
    'METAS',
  ];

  const logsFiltrados = (logsSistema || []).filter((log: any) => {
    if (filtroModuloLogs !== 'TODOS' && log.modulo !== filtroModuloLogs) return false;
    if (filtroNivelLogs !== 'TODOS' && log.nivel !== filtroNivelLogs) return false;
    const termo = (buscaLogs || '').toLowerCase().trim();
    if (!termo) return true;
    return (
      String(log.gmin || '').toLowerCase().includes(termo) ||
      String(log.cargo || '').toLowerCase().includes(termo) ||
      String(log.modulo || '').toLowerCase().includes(termo) ||
      String(log.acao || '').toLowerCase().includes(termo) ||
      String(log.detalhes || '').toLowerCase().includes(termo) ||
      String(log.dataHora || '').toLowerCase().includes(termo)
    );
  });

  const totalLogs = (logsSistema || []).length;
  const totalCriticos = (logsSistema || []).filter(
    (l: any) => l.nivel === 'critico' || l.nivel === 'alerta'
  ).length;
  const totalHoje = (logsSistema || []).filter((l: any) =>
    String(l.dataHora || '').startsWith(hojeBr)
  ).length;

  const renderNivelBadge = (nivel: string) => {
    if (nivel === 'critico') {
      return (
        <span className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 text-[11px] font-semibold">
          <AlertCircle className="w-3.5 h-3.5" />
          Crítico
        </span>
      );
    }
    if (nivel === 'alerta') {
      return (
        <span className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[11px] font-semibold">
          <AlertTriangle className="w-3.5 h-3.5" />
          Alerta
        </span>
      );
    }
    if (nivel === 'sucesso') {
      return (
        <span className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Sucesso
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-full bg-[#0072CE]/20 border border-[#0072CE]/40 text-blue-300 text-[11px] font-semibold">
        <Info className="w-3.5 h-3.5" />
        Info
      </span>
    );
  };

  const renderCargoBadge = (cargo: string) => {
    const c = String(cargo || '').toUpperCase();
    if (c === 'DEV') {
      return (
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg font-bold text-[11px] border bg-emerald-500/20 border-emerald-500/45 text-emerald-300">
          DEV
        </span>
      );
    }
    if (c === 'GESTAO') {
      return (
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg font-bold text-[11px] border bg-[#0072CE]/20 border-[#0072CE]/45 text-blue-300">
          GESTAO
        </span>
      );
    }
    if (c === 'MANUSEIO') {
      return (
        <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg font-bold text-[11px] border bg-purple-500/15 border-purple-500/35 text-purple-300">
          MANUSEIO
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg font-bold text-[11px] border bg-white/10 border-white/15 text-slate-200">
        {c || 'SISTEMA'}
      </span>
    );
  };

  return (
    <motion.div
      key="logs"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className="space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-bold text-white">Logs de Auditoria</h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Acesso Exclusivo DEV
            </span>
            {isSandboxMode && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[11px] font-semibold">
                Modo Visitante (Sem Banco)
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Rastreabilidade completa de acessos, cadastros, movimentações, exclusões e alterações de permissão
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-[#12141C]/85 border border-white/10 text-xs">
            <span className="text-slate-400 block text-[10px] uppercase">Total Eventos</span>
            <span className="text-base font-bold text-white">{totalLogs}</span>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-[#12141C]/85 border border-[#0072CE]/35 text-xs">
            <span className="text-slate-400 block text-[10px] uppercase">Eventos Hoje</span>
            <span className="text-base font-bold text-blue-300">{totalHoje}</span>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-[#12141C]/85 border border-amber-500/35 text-xs">
            <span className="text-slate-400 block text-[10px] uppercase">Alertas / Exclusões</span>
            <span className="text-base font-bold text-amber-400">{totalCriticos}</span>
          </div>
          <button
            type="button"
            onClick={handleExportarLogsCsv}
            className="px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Exportar CSV</span>
          </button>
          <button
            type="button"
            onClick={carregarLogsSistema}
            disabled={carregandoLogs}
            className="px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#0080E6] disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${carregandoLogs ? 'animate-spin' : ''}`} />
            <span>Atualizar</span>
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap bg-[#0C0E14]/90 border border-white/10 rounded-xl p-1 gap-1">
            {modulosDisponiveis.map((mod) => (
              <button
                key={mod}
                type="button"
                onClick={() => setFiltroModuloLogs(mod)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                  filtroModuloLogs === mod
                    ? 'bg-[#0072CE] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mod}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="flex bg-[#0C0E14]/90 border border-white/10 rounded-xl p-1 gap-1">
              {[
                { id: 'TODOS', label: 'Todos' },
                { id: 'info', label: 'Info' },
                { id: 'sucesso', label: 'Sucesso' },
                { id: 'alerta', label: 'Alerta' },
                { id: 'critico', label: 'Crítico' },
              ].map((niv) => (
                <button
                  key={niv.id}
                  type="button"
                  onClick={() => setFiltroNivelLogs(niv.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-all cursor-pointer ${
                    filtroNivelLogs === niv.id
                      ? 'bg-[#0072CE] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {niv.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={buscaLogs}
                onChange={(e) => setBuscaLogs(e.target.value)}
                placeholder="Buscar GMIN, ação, P/N ou detalhe..."
                className="w-full bg-[#0C0E14]/90 border border-white/15 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-[#0072CE]"
              />
            </div>
          </div>
        </div>

        {erroLogs && (
          <div className="mb-4 p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{erroLogs}</span>
          </div>
        )}

        {carregandoLogs ? (
          <div className="p-12 text-center text-xs text-slate-400">
            Carregando trilha de auditoria do sistema...
          </div>
        ) : logsFiltrados.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-2xl flex flex-col items-center gap-2">
            <ScrollText className="w-6 h-6 text-slate-500" />
            <span>Nenhum registro de log encontrado com os filtros selecionados.</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 uppercase">
                  <th className="py-3 px-4">Data / Hora</th>
                  <th className="py-3 px-4">GMIN</th>
                  <th className="py-3 px-4 text-center">Cargo</th>
                  <th className="py-3 px-4">Módulo</th>
                  <th className="py-3 px-4">Ação</th>
                  <th className="py-3 px-4 text-center">Nível</th>
                  <th className="py-3 px-4">Detalhes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {logsFiltrados.map((log: any) => (
                  <tr key={log.id} className="hover:bg-white/[0.03]">
                    <td className="py-3.5 px-4 font-mono text-slate-300 whitespace-nowrap">
                      {log.dataHora}
                    </td>
                    <td className="py-3.5 px-4 font-mono font-bold text-white whitespace-nowrap">
                      {log.gmin || 'SISTEMA'}
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      {renderCargoBadge(log.cargo)}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-slate-200 font-semibold text-[11px]">
                        {log.modulo}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-semibold text-blue-300 whitespace-nowrap">
                      {log.acao}
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      {renderNivelBadge(log.nivel)}
                    </td>
                    <td className="py-3.5 px-4 text-slate-300 min-w-[260px]">
                      {log.detalhes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
}
