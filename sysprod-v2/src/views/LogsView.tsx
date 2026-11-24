import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Search,
  RefreshCw,
  FileSpreadsheet,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Info,
  ChevronDown,
  Database,
  Copy,
  Check,
  Clock,
  Activity,
} from 'lucide-react';

const SQL_BASE_LOGS = `-- Tabela opcional no Supabase para persistência centralizada de logs (DEV)
CREATE TABLE IF NOT EXISTS public."Base_Logs" (
  "ID" TEXT PRIMARY KEY,
  "DATA_HORA" TEXT NOT NULL,
  "CRIADO_EM" TIMESTAMPTZ DEFAULT NOW(),
  "USUARIO_GMIN" TEXT NOT NULL,
  "USUARIO_CARGO" TEXT NOT NULL,
  "CATEGORIA" TEXT NOT NULL,
  "NIVEL" TEXT NOT NULL DEFAULT 'info',
  "ACAO" TEXT NOT NULL,
  "DETALHES" TEXT,
  "METADATA" JSONB DEFAULT '{}'::jsonb
);

ALTER TABLE public."Base_Logs" ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Permitir leitura e escrita Base_Logs" ON public."Base_Logs"
  FOR ALL USING (true) WITH CHECK (true);`;

export function LogsView({ ctx }: { ctx: any }) {
  const {
    carregandoLogs,
    carregarLogsSistema,
    currentView,
    handleExportarLogsCsv,
    hojeBr,
    logsDbConectado,
    logsSistema,
    userRole,
  } = ctx;

  const [buscaLogs, setBuscaLogs] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('TODOS');
  const [filtroCargo, setFiltroCargo] = useState('TODOS');
  const [filtroNivel, setFiltroNivel] = useState('TODOS');
  const [expandedLogIds, setExpandedLogIds] = useState<Record<string, boolean>>({});
  const [mostrarSqlHelper, setMostrarSqlHelper] = useState(false);
  const [sqlCopiado, setSqlCopiado] = useState(false);

  // Visível exclusivamente para o cargo DEV
  if (!(currentView === 'logs' && userRole === 'dev')) return null;

  const toggleExpandirLog = (id: string) => {
    setExpandedLogIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopiarSql = async () => {
    try {
      await navigator.clipboard.writeText(SQL_BASE_LOGS);
      setSqlCopiado(true);
      setTimeout(() => setSqlCopiado(false), 2500);
    } catch {}
  };

  const logsFiltrados = useMemo(() => {
    const termo = buscaLogs.toLowerCase().trim();
    return (logsSistema || []).filter((log: any) => {
      if (filtroCategoria !== 'TODOS' && log.categoria !== filtroCategoria) return false;
      if (filtroCargo !== 'TODOS' && log.usuarioCargo !== filtroCargo) return false;
      if (filtroNivel !== 'TODOS' && log.nivel !== filtroNivel) return false;
      if (!termo) return true;
      return (
        String(log.usuarioGmin || '').toLowerCase().includes(termo) ||
        String(log.usuarioCargo || '').toLowerCase().includes(termo) ||
        String(log.categoria || '').toLowerCase().includes(termo) ||
        String(log.acao || '').toLowerCase().includes(termo) ||
        String(log.detalhes || '').toLowerCase().includes(termo) ||
        String(log.dataHora || '').toLowerCase().includes(termo)
      );
    });
  }, [logsSistema, buscaLogs, filtroCategoria, filtroCargo, filtroNivel]);

  const totalLogs = (logsSistema || []).length;
  const totalHoje = (logsSistema || []).filter((l: any) =>
    String(l.dataHora || '').startsWith(hojeBr)
  ).length;
  const totalAlertasErros = (logsSistema || []).filter(
    (l: any) => l.nivel === 'alerta' || l.nivel === 'critico'
  ).length;
  const totalGestaoDev = (logsSistema || []).filter(
    (l: any) => l.usuarioCargo === 'DEV' || l.usuarioCargo === 'GESTAO'
  ).length;

  const renderBadgeNivel = (nivel: string) => {
    if (nivel === 'sucesso') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-semibold">
          <CheckCircle2 className="w-3 h-3" />
          Sucesso
        </span>
      );
    }
    if (nivel === 'alerta') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[11px] font-semibold">
          <AlertTriangle className="w-3 h-3" />
          Alerta
        </span>
      );
    }
    if (nivel === 'critico') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/35 text-rose-300 text-[11px] font-semibold">
          <AlertCircle className="w-3 h-3" />
          Crítico
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0072CE]/20 border border-[#0072CE]/40 text-blue-300 text-[11px] font-semibold">
        <Info className="w-3 h-3" />
        Info
      </span>
    );
  };

  const renderBadgeCargo = (cargo: string) => {
    if (cargo === 'DEV') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-md font-bold text-[10px] bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">
          DEV
        </span>
      );
    }
    if (cargo === 'GESTAO') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-md font-bold text-[10px] bg-[#0072CE]/20 border border-[#0072CE]/45 text-blue-300">
          GESTAO
        </span>
      );
    }
    if (cargo === 'MANUSEIO') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-md font-bold text-[10px] bg-purple-500/15 border border-purple-500/35 text-purple-300">
          MANUSEIO
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded-md font-bold text-[10px] bg-white/10 border border-white/15 text-slate-200">
        {cargo || 'SISTEMA'}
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
      {/* Cabeçalho e KPIs */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Terminal className="w-6 h-6 text-emerald-400" />
              <span>Logs & Auditoria do Sistema</span>
            </h2>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Exclusivo DEV
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${
                logsDbConectado
                  ? 'bg-[#0072CE]/15 border-[#0072CE]/35 text-blue-300'
                  : 'bg-white/[0.05] border-white/10 text-slate-400'
              }`}
            >
              <Database className="w-3 h-3" />
              {logsDbConectado ? 'Supabase Base_Logs Ativo' : 'Cache Local + Sync'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Rastreabilidade completa de logins, alterações de usuários, fila FIFO, movimentações e eventos técnicos
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMostrarSqlHelper((prev) => !prev)}
            className="px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <Database className="w-4 h-4 text-[#3b82f6]" />
            <span>SQL Supabase</span>
          </button>

          <button
            type="button"
            onClick={() => handleExportarLogsCsv(logsFiltrados)}
            className="px-3.5 py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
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

      {/* Cards de Resumo */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-[#12141C]/80 backdrop-blur-2xl border border-white/10 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Total Registrado</span>
            <Activity className="w-4 h-4 text-[#3b82f6]" />
          </div>
          <div className="text-2xl font-bold text-white">{totalLogs.toLocaleString('pt-BR')}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">eventos auditados</div>
        </div>

        <div className="rounded-2xl bg-[#12141C]/80 backdrop-blur-2xl border border-[#0072CE]/30 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Eventos Hoje</span>
            <Clock className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl font-bold text-blue-300">{totalHoje.toLocaleString('pt-BR')}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">{hojeBr}</div>
        </div>

        <div className="rounded-2xl bg-[#12141C]/80 backdrop-blur-2xl border border-emerald-500/30 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Ações DEV & Gestão</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">{totalGestaoDev.toLocaleString('pt-BR')}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">operações administrativas</div>
        </div>

        <div className="rounded-2xl bg-[#12141C]/80 backdrop-blur-2xl border border-amber-500/30 p-4 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Alertas & Falhas</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-400">{totalAlertasErros.toLocaleString('pt-BR')}</div>
          <div className="text-[11px] text-slate-500 mt-0.5">atenção / bloqueios</div>
        </div>
      </div>

      {/* Helper SQL Opcional para Supabase */}
      <AnimatePresence>
        {mostrarSqlHelper && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-3xl bg-[#12141C]/85 backdrop-blur-2xl border border-[#0072CE]/35 p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-white">
                    Script SQL para Persistência Centralizada (Tabela Base_Logs)
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Os logs já são gravados localmente automaticamente. Execute este SQL no Supabase caso deseje sincronização global entre terminais.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopiarSql}
                  className="px-3 py-1.5 rounded-xl bg-[#0072CE]/20 hover:bg-[#0072CE]/30 border border-[#0072CE]/40 text-blue-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  {sqlCopiado ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{sqlCopiado ? 'Copiado!' : 'Copiar SQL'}</span>
                </button>
              </div>
              <pre className="p-3.5 rounded-2xl bg-[#0C0E14] border border-white/10 text-[11px] font-mono text-slate-300 overflow-x-auto">
                {SQL_BASE_LOGS}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Container Principal de Filtros e Tabela */}
      <div className="rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)] space-y-5">
        {/* Barra de Busca e Filtros */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap bg-[#0C0E14]/90 border border-white/10 rounded-xl p-1 w-fit gap-1">
            {[
              { id: 'TODOS', label: 'Todos Módulos' },
              { id: 'AUTH', label: 'Autenticação' },
              { id: 'USUARIOS', label: 'Usuários' },
              { id: 'PRODUCAO', label: 'Produção/FIFO' },
              { id: 'MOVIMENTACAO', label: 'Movimentação' },
              { id: 'HISTORICO', label: 'Histórico' },
              { id: 'SISTEMA', label: 'Sistema' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFiltroCategoria(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  filtroCategoria === cat.id
                    ? 'bg-[#0072CE] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full xl:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={buscaLogs}
              onChange={(e) => setBuscaLogs(e.target.value)}
              placeholder="Filtrar por GMIN, ação, P/N ou detalhe..."
              className="w-full bg-[#0C0E14]/90 border border-white/15 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-[#0072CE]"
            />
          </div>
        </div>

        {/* Sub-filtros por Cargo e Nível */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-white/5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-500 font-semibold uppercase mr-1">Cargo:</span>
            {['TODOS', 'DEV', 'GESTAO', 'OPERADOR', 'MANUSEIO'].map((cargo) => (
              <button
                key={cargo}
                type="button"
                onClick={() => setFiltroCargo(cargo)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                  filtroCargo === cargo
                    ? 'bg-white/15 border-white/30 text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {cargo}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-slate-500 font-semibold uppercase mr-1">Nível:</span>
            {[
              { id: 'TODOS', label: 'Todos' },
              { id: 'info', label: 'Info' },
              { id: 'sucesso', label: 'Sucesso' },
              { id: 'alerta', label: 'Alerta' },
              { id: 'critico', label: 'Crítico' },
            ].map((nv) => (
              <button
                key={nv.id}
                type="button"
                onClick={() => setFiltroNivel(nv.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer ${
                  filtroNivel === nv.id
                    ? 'bg-[#0072CE]/25 border-[#0072CE]/50 text-blue-200'
                    : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                {nv.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tabela de Logs */}
        {logsFiltrados.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-2xl">
            Nenhum evento de log encontrado para os filtros selecionados.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 uppercase text-[11px]">
                  <th className="py-3 px-3">Data / Hora</th>
                  <th className="py-3 px-3">Usuário</th>
                  <th className="py-3 px-3">Módulo</th>
                  <th className="py-3 px-3">Evento</th>
                  <th className="py-3 px-3">Detalhes</th>
                  <th className="py-3 px-3 text-center">Nível</th>
                  <th className="py-3 px-2 text-center w-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {logsFiltrados.map((log: any) => {
                  const isExpanded = Boolean(expandedLogIds[log.id]);
                  return (
                    <React.Fragment key={log.id}>
                      <tr
                        onClick={() => toggleExpandirLog(log.id)}
                        className="hover:bg-white/[0.04] transition-colors cursor-pointer"
                      >
                        <td className="py-3 px-3 font-mono text-[11px] text-slate-300 whitespace-nowrap">
                          {log.dataHora}
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-white">{log.usuarioGmin || 'ANON'}</span>
                            {renderBadgeCargo(log.usuarioCargo)}
                          </div>
                        </td>
                        <td className="py-3 px-3 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/10 font-mono text-[10px] text-slate-300">
                            {log.categoria}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-semibold text-white whitespace-nowrap">
                          {log.acao}
                        </td>
                        <td className="py-3 px-3 text-slate-300 max-w-md truncate">
                          {log.detalhes}
                        </td>
                        <td className="py-3 px-3 text-center whitespace-nowrap">
                          {renderBadgeNivel(log.nivel)}
                        </td>
                        <td className="py-3 px-2 text-center">
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 transition-transform inline-block ${
                              isExpanded ? 'rotate-180 text-white' : ''
                            }`}
                          />
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="bg-[#0C0E14]/80">
                          <td colSpan={7} className="p-4">
                            <div className="rounded-2xl bg-[#12141C] border border-white/10 p-3.5 space-y-2">
                              <div className="flex items-center justify-between text-[11px] text-slate-400">
                                <span>
                                  ID do Evento: <strong className="font-mono text-slate-200">{log.id}</strong>
                                </span>
                                <span>
                                  Origem: <strong className="text-slate-200">{log.origem || 'Cliente Web'}</strong>
                                </span>
                              </div>
                              <p className="text-xs text-slate-200">{log.detalhes}</p>
                              {log.metadata && Object.keys(log.metadata).length > 0 && (
                                <pre className="p-2.5 rounded-xl bg-black/50 border border-white/5 text-[11px] font-mono text-blue-200 overflow-x-auto">
                                  {JSON.stringify(log.metadata, null, 2)}
                                </pre>
                              )}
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
      </div>
    </motion.div>
  );
}
