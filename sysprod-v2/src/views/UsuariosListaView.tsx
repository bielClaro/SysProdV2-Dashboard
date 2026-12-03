import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  Trash2,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
  UserPlus,
  Mail,
  Send,
  Lock,
} from 'lucide-react';
import { sanitizeText } from '../utils/sanitize';
import { CustomDropdown } from '../components/CustomDropdown';

export function UsuariosListaView({ ctx }: { ctx: any }) {
  const {
    buscaUsuarios,
    carregandoUsuarios,
    carregarUsuariosCadastrados,
    confirmandoExclusaoGmin,
    conviteAdminFeedback,
    currentView,
    enviandoConviteAdmin,
    erroUsuarios,
    excluindoGmin,
    filtroCargoUsuarios,
    handleCadastrarNovoAdmin,
    handleExcluirUsuario,
    isVisitante,
    loginGmin,
    novoAdminEmail,
    novoAdminGmin,
    novoUsuarioRole,
    setBuscaUsuarios,
    setConfirmandoExclusaoGmin,
    setConviteAdminFeedback,
    setFiltroCargoUsuarios,
    setNovoAdminEmail,
    setNovoAdminGmin,
    setNovoUsuarioRole,
    userRole,
    usuariosCadastrados,
  } = ctx;
  if (!(currentView === 'usuarios_lista' && (userRole === 'gestao_pintura' || userRole === 'dev' || isVisitante))) return null;
            const listaUsuariosFiltrada = usuariosCadastrados.filter((u) => {
              if (filtroCargoUsuarios !== 'TODOS' && u.cargo !== filtroCargoUsuarios) return false;
              const termo = buscaUsuarios.toLowerCase().trim();
              if (!termo) return true;
              return (
                u.gmin.toLowerCase().includes(termo) ||
                u.email.toLowerCase().includes(termo) ||
                u.cargo.toLowerCase().includes(termo)
              );
            });

            const totalAtivos = usuariosCadastrados.filter((u) => u.senhaAtiva).length;
            const totalPendentes = usuariosCadastrados.filter((u) => !u.senhaAtiva).length;

  return (
              <motion.div
                key="usuarios_lista"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="text-2xl font-bold text-white">Usuários & Acessos</h2>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0072CE]/20 border border-[#0072CE]/40 text-blue-300 text-[11px] font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Dados Confidenciais Protegidos
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Cadastre novos acessos e gerencie os colaboradores registrados
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="px-4 py-2 rounded-2xl bg-[#12141C]/85 border border-white/10 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase">Total Cadastrados</span>
                      <span className="text-base font-bold text-white">{usuariosCadastrados.length}</span>
                    </div>
                    <div className="px-4 py-2 rounded-2xl bg-[#12141C]/85 border border-emerald-500/35 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase">Ativos</span>
                      <span className="text-base font-bold text-emerald-400">{totalAtivos}</span>
                    </div>
                    <div className="px-4 py-2 rounded-2xl bg-[#12141C]/85 border border-amber-500/35 text-xs">
                      <span className="text-slate-400 block text-[10px] uppercase">Pendentes</span>
                      <span className="text-base font-bold text-amber-400">{totalPendentes}</span>
                    </div>
                    <button
                      type="button"
                      onClick={carregarUsuariosCadastrados}
                      disabled={carregandoUsuarios}
                      className="px-4 py-2.5 rounded-xl bg-[#0072CE] hover:bg-[#0080E6] disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <RefreshCw className={`w-4 h-4 ${carregandoUsuarios ? 'animate-spin' : ''}`} />
                      <span>Atualizar</span>
                    </button>
                  </div>
                </div>
                {!isVisitante && (
                <div className="relative z-30 rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2.5 rounded-xl bg-[#0072CE]/20 border border-[#0072CE]/40 text-[#3b82f6]">
                      <UserPlus className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">Cadastrar Novo Acesso</h3>
                      <p className="text-[11px] text-slate-400">
                        Defina o cargo, GMIN e e-mail corporativo para liberar o convite de criação de senha
                        {userRole !== 'dev' && (
                          <span className="text-amber-300/90 ml-1">
                            (Cadastro e remoção de contas GESTAO restritos ao perfil DEV)
                          </span>
                        )}
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleCadastrarNovoAdmin} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                          Cargo (Coluna cargos)
                        </label>
                        <CustomDropdown
                          value={novoUsuarioRole}
                          onChange={setNovoUsuarioRole}
                          ariaLabel="Cargo do Novo Usuário"
                          options={
                            userRole === 'dev'
                              ? [
                                  { value: 'MANUSEIO', label: 'MANUSEIO' },
                                  { value: 'OPERADOR', label: 'OPERADOR' },
                                  { value: 'GESTAO', label: 'GESTAO' },
                                  { value: 'DEV', label: 'DEV' },
                                ]
                              : [
                                  { value: 'MANUSEIO', label: 'MANUSEIO' },
                                  { value: 'OPERADOR', label: 'OPERADOR' },
                                ]
                          }
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                          GMIN do Usuário
                        </label>
                        <input
                          type="text"
                          maxLength={30}
                          value={novoAdminGmin}
                          onChange={(e) => setNovoAdminGmin(sanitizeText(e.target.value, 30).toUpperCase())}
                          placeholder="Ex: 987654321"
                          className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3 px-4 text-sm font-mono text-white outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                          E-mail para Senha
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            maxLength={120}
                            value={novoAdminEmail}
                            onChange={(e) => setNovoAdminEmail(e.target.value)}
                            placeholder="usuario@empresa.com"
                            className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none transition-all"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={enviandoConviteAdmin}
                        className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#0072CE] to-[#00559B] hover:from-[#0080E6] hover:to-[#0062B3] disabled:opacity-50 text-white font-semibold text-xs shadow-[0_8px_20px_rgba(0,114,206,0.35)] flex items-center justify-center gap-2 transition-all cursor-pointer h-[46px]"
                      >
                        <Send className="w-4 h-4 shrink-0" />
                        <span>{enviandoConviteAdmin ? 'Registrando...' : 'Cadastrar Acesso'}</span>
                      </button>
                    </div>

                    {conviteAdminFeedback && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className={`p-3.5 rounded-2xl text-xs border flex items-center justify-between gap-3 ${
                          conviteAdminFeedback.tipo === 'sucesso'
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-200'
                            : 'bg-rose-500/15 border-rose-500/30 text-rose-300'
                        }`}
                      >
                        <div className="flex items-center gap-2 font-medium">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>{conviteAdminFeedback.texto}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => setConviteAdminFeedback(null)}
                          className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
                          title="Fechar aviso"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </motion.div>
                    )}
                  </form>
                </div>
                )}

                <div className="relative z-10 rounded-3xl bg-[#12141C]/75 backdrop-blur-2xl border border-white/10 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)]">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                    <div className="flex flex-wrap bg-[#0C0E14]/90 border border-white/10 rounded-xl p-1 w-fit gap-1">
                      {[
                        { id: 'TODOS', label: 'Todos' },
                        { id: 'DEV', label: 'DEV' },
                        { id: 'GESTAO', label: 'GESTAO' },
                        { id: 'OPERADOR', label: 'OPERADOR' },
                        { id: 'MANUSEIO', label: 'MANUSEIO' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setFiltroCargoUsuarios(tab.id)}
                          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                            filtroCargoUsuarios === tab.id
                              ? 'bg-[#0072CE] text-white'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <div className="relative w-full md:w-72">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={buscaUsuarios}
                        onChange={(e) => setBuscaUsuarios(e.target.value)}
                        placeholder="Buscar por GMIN, e-mail ou cargo..."
                        className="w-full bg-[#0C0E14]/90 border border-white/15 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white outline-none focus:border-[#0072CE]"
                      />
                    </div>
                  </div>

                  {erroUsuarios && (
                    <div className="mb-4 p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{erroUsuarios}</span>
                    </div>
                  )}

                  {carregandoUsuarios ? (
                    <div className="p-12 text-center text-xs text-slate-400">
                      Carregando lista segura de usuários...
                    </div>
                  ) : listaUsuariosFiltrada.length === 0 ? (
                    <div className="p-12 text-center text-xs text-slate-400 border border-dashed border-white/10 rounded-2xl">
                      Nenhum usuário encontrado com os filtros aplicados.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-center text-xs">
                        <thead>
                          <tr className="border-b border-white/10 text-slate-400 uppercase">
                            <th className="py-3 px-4 text-center">GMIN</th>
                            <th className="py-3 px-4 text-center">E-mail Corporativo</th>
                            <th className="py-3 px-4 text-center">Cargo</th>
                            <th className="py-3 px-4 text-center">Status da Conta</th>
                            {!isVisitante && <th className="py-3 px-4 text-center">Ações</th>}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {listaUsuariosFiltrada.map((usuario) => {
                            const isProprioUsuario = usuario.gmin === loginGmin;
                            const isCargoProtegido =
                              usuario.cargo === 'GESTAO' || usuario.cargo === 'DEV';
                            const bloqueadoPorPermissao = isCargoProtegido && userRole !== 'dev';
                            const isConfirmando = confirmandoExclusaoGmin === usuario.gmin;
                            const isExcluindo = excluindoGmin === usuario.gmin;

                            return (
                              <tr key={usuario.id} className="hover:bg-white/[0.03]">
                                <td className="py-3.5 px-4 text-center font-mono font-bold text-white">
                                  <div className="inline-flex items-center justify-center gap-2">
                                    <span>{usuario.gmin}</span>
                                    {isProprioUsuario && (
                                      <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-sans font-semibold text-slate-300">
                                        Você
                                      </span>
                                    )}
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 text-center text-slate-300">{usuario.email || 'Não informado'}</td>
                                <td className="py-3.5 px-4 text-center">
                                  <span
                                    className={`inline-flex items-center justify-center px-2.5 py-1 rounded-lg font-bold text-[11px] border ${
                                      usuario.cargo === 'DEV'
                                        ? 'bg-emerald-500/20 border-emerald-500/45 text-emerald-300'
                                        : usuario.cargo === 'GESTAO'
                                        ? 'bg-[#0072CE]/20 border-[#0072CE]/45 text-blue-300'
                                        : usuario.cargo === 'MANUSEIO'
                                        ? 'bg-purple-500/15 border-purple-500/35 text-purple-300'
                                        : 'bg-white/10 border-white/15 text-slate-200'
                                    }`}
                                  >
                                    {usuario.cargo}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-center">
                                  {usuario.senhaAtiva ? (
                                    <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[11px] font-semibold">
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      Ativo
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[11px] font-semibold">
                                      <Clock className="w-3.5 h-3.5" />
                                      Aguardando Senha
                                    </span>
                                  )}
                                </td>
                                {!isVisitante && (
                                <td className="py-3.5 px-4 text-center">
                                  {isProprioUsuario ? (
                                    <span className="text-[11px] text-slate-500">Sessão atual</span>
                                  ) : bloqueadoPorPermissao ? (
                                    <span
                                      title="Apenas usuários com perfil DEV podem remover contas de GESTAO ou DEV"
                                      className="inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 text-[11px] font-medium"
                                    >
                                      <Lock className="w-3 h-3 text-amber-400" />
                                      <span>Restrito DEV</span>
                                    </span>
                                  ) : isConfirmando ? (
                                    <div className="inline-flex items-center justify-center gap-1.5">
                                      <button
                                        type="button"
                                        disabled={isExcluindo}
                                        onClick={() => handleExcluirUsuario(usuario.gmin)}
                                        className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white text-[11px] font-semibold transition-colors cursor-pointer"
                                      >
                                        {isExcluindo ? 'Excluindo...' : 'Confirmar'}
                                      </button>
                                      <button
                                        type="button"
                                        disabled={isExcluindo}
                                        onClick={() => setConfirmandoExclusaoGmin(null)}
                                        className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 text-[11px] font-semibold transition-colors cursor-pointer"
                                      >
                                        Cancelar
                                      </button>
                                    </div>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setConfirmandoExclusaoGmin(usuario.gmin)}
                                      title="Excluir usuário"
                                      className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 hover:text-rose-200 text-[11px] font-semibold transition-all cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                      <span>Excluir</span>
                                    </button>
                                  )}
                                </td>
                                )}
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
