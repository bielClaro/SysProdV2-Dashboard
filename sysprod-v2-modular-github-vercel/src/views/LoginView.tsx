import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock, Eye, EyeOff, AlertCircle, KeyRound } from 'lucide-react';
import { AppBrandBadge } from '../components/AppBrandBadge';
import { KineticGrid } from '../components/KineticGrid';
import { UserRole } from '../types/production';
import { verificarUsuarioLogin, definirSenhaPrimeiroAcesso } from '../services/authService';
import { sanitizeText } from '../utils/sanitize';

interface LoginViewProps {
  onSuccess: (gmin: string, role: UserRole) => void;
  onVisitorLogin: () => void;
}

export function LoginView({ onSuccess, onVisitorLogin }: LoginViewProps) {
  const [loginGmin, setLoginGmin] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const [modoCriarSenha, setModoCriarSenha] = useState(false);
  const [ativacaoGmin, setAtivacaoGmin] = useState('');
  const [ativacaoCodigo, setAtivacaoCodigo] = useState('');
  const [ativacaoNovaSenha, setAtivacaoNovaSenha] = useState('');
  const [ativacaoConfirmar, setAtivacaoConfirmar] = useState('');
  const [ativacaoMsg, setAtivacaoMsg] = useState<{ tipo: 'sucesso' | 'erro'; texto: string } | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const gminLimpo = sanitizeText(loginGmin, 30).toUpperCase();
    if (!gminLimpo || !loginPassword) {
      setLoginError('Informe seu GMIN e sua Senha de acesso.');
      return;
    }

    setIsAuthenticating(true);
    try {
      const role = await verificarUsuarioLogin(gminLimpo, loginPassword);
      if (role) {
        onSuccess(gminLimpo, role);
      } else {
        setLoginError('GMIN, Senha ou Cargo inválido.');
      }
    } catch {
      setLoginError('Falha ao validar acesso no Supabase.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleAtivar = async (e: React.FormEvent) => {
    e.preventDefault();
    setAtivacaoMsg(null);
    if (ativacaoNovaSenha.length < 8 || ativacaoNovaSenha !== ativacaoConfirmar) {
      setAtivacaoMsg({ tipo: 'erro', texto: 'A senha deve ter no mínimo 8 caracteres e coincidir.' });
      return;
    }
    try {
      const ok = await definirSenhaPrimeiroAcesso(
        sanitizeText(ativacaoGmin, 30).toUpperCase(),
        sanitizeText(ativacaoCodigo, 64),
        ativacaoNovaSenha
      );
      setAtivacaoMsg(
        ok
          ? { tipo: 'sucesso', texto: 'Senha criada! Volte ao login para entrar.' }
          : { tipo: 'erro', texto: 'GMIN ou código de ativação inválido.' }
      );
    } catch {
      setAtivacaoMsg({ tipo: 'erro', texto: 'Erro ao registrar senha no servidor.' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] text-slate-200 flex items-center justify-center p-4 relative overflow-hidden">
      <KineticGrid />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10 rounded-3xl bg-[#12141C]/80 backdrop-blur-2xl border border-white/10 p-8 shadow-2xl"
      >
        <div className="flex flex-col items-center text-center mb-7">
          <AppBrandBadge className="w-16 h-16 mb-4" glow="strong" />
          <h1 className="text-2xl font-bold text-white">SysProd V2</h1>
          <p className="text-xs text-slate-400 mt-1">Controle de Pintura, Fila FIFO & Etiquetas ZPL</p>
        </div>

        {modoCriarSenha ? (
          <form onSubmit={handleAtivar} className="space-y-4">
            <div className="p-3 rounded-xl bg-[#0072CE]/15 border border-[#0072CE]/35 text-xs text-blue-200 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#3b82f6]" />
              <span>Primeiro Acesso • Crie sua senha pessoal</span>
            </div>
            <input
              type="text"
              placeholder="GMIN"
              value={ativacaoGmin}
              onChange={(e) => setAtivacaoGmin(e.target.value.toUpperCase())}
              className="w-full bg-[#0C0E14] border border-white/15 rounded-xl py-3 px-4 text-sm text-white"
            />
            <input
              type="text"
              placeholder="Código de Ativação"
              value={ativacaoCodigo}
              onChange={(e) => setAtivacaoCodigo(e.target.value)}
              className="w-full bg-[#0C0E14] border border-white/15 rounded-xl py-3 px-4 text-sm font-mono text-white"
            />
            <input
              type="password"
              placeholder="Nova Senha (mín. 8 caracteres)"
              value={ativacaoNovaSenha}
              onChange={(e) => setAtivacaoNovaSenha(e.target.value)}
              className="w-full bg-[#0C0E14] border border-white/15 rounded-xl py-3 px-4 text-sm text-white"
            />
            <input
              type="password"
              placeholder="Confirmar Nova Senha"
              value={ativacaoConfirmar}
              onChange={(e) => setAtivacaoConfirmar(e.target.value)}
              className="w-full bg-[#0C0E14] border border-white/15 rounded-xl py-3 px-4 text-sm text-white"
            />
            {ativacaoMsg && (
              <div className="text-xs p-3 rounded-xl bg-white/5 text-blue-200">{ativacaoMsg.texto}</div>
            )}
            <button type="submit" className="w-full py-3 rounded-xl bg-[#0072CE] text-white font-semibold text-sm">
              Ativar Acesso
            </button>
            <button
              type="button"
              onClick={() => setModoCriarSenha(false)}
              className="w-full text-xs text-slate-400 hover:text-white"
            >
              Voltar ao Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={loginGmin}
                onChange={(e) => setLoginGmin(e.target.value.toUpperCase())}
                placeholder="GMIN do Usuário"
                className="w-full bg-[#0C0E14] border border-white/15 rounded-xl py-3 pl-10 pr-4 text-sm font-mono text-white"
              />
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Senha de Acesso"
                className="w-full bg-[#0C0E14] border border-white/15 rounded-xl py-3 pl-10 pr-11 text-sm text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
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
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#0072CE] to-[#00559B] text-white font-semibold text-sm"
            >
              {isAuthenticating ? 'Autenticando...' : 'Entrar no Sistema'}
            </button>
            <button
              type="button"
              onClick={() => setModoCriarSenha(true)}
              className="w-full text-xs text-[#3b82f6] hover:text-blue-300"
            >
              Primeiro acesso? Criar minha senha
            </button>

            <div className="pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={onVisitorLogin}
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
