import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertCircle,
  Lock,
  User,
  Eye,
  EyeOff,
  KeyRound,
} from 'lucide-react';
import { sanitizeText } from '../utils/sanitize';
import { AppBrandBadge } from '../components/AppBrandBadge';
import { KineticGrid } from '../components/KineticGrid';

export function LoginView({ ctx }: { ctx: any }) {
  const {
    ativacaoCodigo,
    ativacaoConfirmarSenha,
    ativacaoFeedback,
    ativacaoGmin,
    ativacaoNovaSenha,
    handleConfirmarCriacaoSenhaAdmin,
    handleLoginSubmit,
    handleLoginVisitante,
    isAuthenticating,
    loginError,
    loginGmin,
    loginPassword,
    modoCriarSenhaAdmin,
    salvandoNovaSenha,
    setAtivacaoCodigo,
    setAtivacaoConfirmarSenha,
    setAtivacaoFeedback,
    setAtivacaoGmin,
    setAtivacaoNovaSenha,
    setLoginError,
    setLoginGmin,
    setLoginPassword,
    setModoCriarSenhaAdmin,
    setShowPassword,
    showPassword,
    y,
  } = ctx;
  return (
      <div className="min-h-screen bg-[#0B0C10] text-slate-200 flex items-center justify-center p-4 relative overflow-hidden">
        <KineticGrid />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md relative z-10 rounded-3xl bg-[#12141C]/80 backdrop-blur-2xl border border-white/10 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.75),inset_0_1px_2px_rgba(255,255,255,0.16)]"
        >
          <div className="flex flex-col items-center text-center mb-7">
            <AppBrandBadge className="w-16 h-16 mb-4" glow="strong" />
            <h1 className="text-2xl font-bold text-white tracking-tight">SysProd V2</h1>
            <p className="text-xs text-slate-400 mt-1">Controle de Pintura, Fila FIFO & Etiquetas ZPL</p>
          </div>

          {modoCriarSenhaAdmin ? (
            <form onSubmit={handleConfirmarCriacaoSenhaAdmin} className="space-y-4">
              <div className="p-3 rounded-xl bg-[#0072CE]/15 border border-[#0072CE]/35 text-xs text-blue-200 flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#3b82f6] shrink-0" />
                <span>Primeiro Acesso • Crie sua senha pessoal</span>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Seu GMIN
                </label>
                <input
                  type="text"
                  maxLength={30}
                  value={ativacaoGmin}
                  onChange={(e) => setAtivacaoGmin(sanitizeText(e.target.value, 30).toUpperCase())}
                  placeholder="Ex: 123456789"
                  className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3 px-4 text-sm text-white outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Código de Ativação
                </label>
                <input
                  type="text"
                  maxLength={64}
                  value={ativacaoCodigo}
                  onChange={(e) => setAtivacaoCodigo(sanitizeText(e.target.value, 64))}
                  placeholder="Cole o código do convite"
                  className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3 px-4 text-sm font-mono text-white outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Nova Senha (Mínimo 8 caracteres)
                </label>
                <input
                  type="password"
                  value={ativacaoNovaSenha}
                  onChange={(e) => setAtivacaoNovaSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3 px-4 text-sm text-white outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Confirmar Nova Senha
                </label>
                <input
                  type="password"
                  value={ativacaoConfirmarSenha}
                  onChange={(e) => setAtivacaoConfirmarSenha(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3 px-4 text-sm text-white outline-none transition-all"
                />
              </div>

              {ativacaoFeedback && (
                <div
                  className={`flex items-center gap-2 text-xs rounded-xl p-3 border ${
                    ativacaoFeedback.tipo === 'sucesso'
                      ? 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30'
                      : 'text-rose-300 bg-rose-500/15 border-rose-500/30'
                  }`}
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{ativacaoFeedback.texto}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={salvandoNovaSenha}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0072CE] to-[#00559B] hover:from-[#0080E6] hover:to-[#0062B3] disabled:opacity-50 text-white font-semibold text-sm shadow-[0_10px_25px_rgba(0,114,206,0.4)] transition-all cursor-pointer"
              >
                {salvandoNovaSenha ? 'Salvando Senha...' : 'Salvar Senha e Ativar Acesso'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setModoCriarSenhaAdmin(false);
                  setAtivacaoFeedback(null);
                }}
                className="w-full py-2 text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Voltar para o Login
              </button>
            </form>
          ) : (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  GMIN do Usuário
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    maxLength={30}
                    value={loginGmin}
                    onChange={(e) => setLoginGmin(sanitizeText(e.target.value, 30).toUpperCase())}
                    placeholder="Ex: 123456789"
                    className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3 pl-10 pr-4 text-sm font-mono text-white outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                  Senha de Acesso
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full bg-[#0C0E14]/90 border border-white/15 focus:border-[#0072CE] focus:ring-2 focus:ring-[#0072CE]/30 rounded-xl py-3 pl-10 pr-11 text-sm text-white outline-none transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="flex items-center gap-2 text-xs text-rose-300 bg-rose-500/15 border border-rose-500/30 rounded-xl p-3">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isAuthenticating}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0072CE] to-[#00559B] hover:from-[#0080E6] hover:to-[#0062B3] disabled:opacity-50 text-white font-semibold text-sm shadow-[0_10px_25px_rgba(0,114,206,0.4)] transition-all cursor-pointer"
              >
                {isAuthenticating ? 'Identificando Cargo no Banco...' : 'Entrar no Sistema'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setModoCriarSenhaAdmin(true);
                  setLoginError('');
                }}
                className="w-full py-2 text-xs text-[#3b82f6] hover:text-blue-300 font-medium transition-colors cursor-pointer"
              >
                Primeiro acesso? Criar minha senha
              </button>

              <div className="pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleLoginVisitante}
                  className="w-full py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-slate-200 hover:text-white font-semibold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#3b82f6]" />
                  <span>Entrar como Visitante (Somente Leitura)</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
  );
}
