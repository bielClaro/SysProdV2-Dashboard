import { SUPABASE_URL, getSupabaseHeaders } from '../config/supabase';
import { UserRole, UsuarioSistema } from '../types/production';
import { sanitizeText } from '../utils/sanitize';

export function normalizarCargoBanco(cargoRaw: unknown): UserRole {
  const c = sanitizeText(cargoRaw, 40)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/\s+/g, '_');

  if (c === 'MANUSEIO' || c.includes('MANUSEIO')) return 'manuseio';
  if (c === 'OPERADOR' || c.includes('OPERADOR')) return 'operador';
  if (c === 'GESTAO' || c.includes('GESTAO') || c.includes('ADMIN')) return 'gestao_pintura';
  return null;
}

export async function verificarUsuarioLogin(gmin: string, senha: string): Promise<UserRole> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/verificar_usuario_gm`, {
    method: 'POST',
    headers: getSupabaseHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ p_gmin: gmin, p_senha: senha }),
  });
  if (!res.ok) throw new Error(`Erro RPC Login ${res.status}`);
  const cargoRetornado = await res.json();
  return normalizarCargoBanco(cargoRetornado);
}

export async function cadastrarConviteUsuario(gmin: string, email: string, cargo: string): Promise<string> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/cadastrar_convite_admin_gm`, {
    method: 'POST',
    headers: getSupabaseHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ p_gmin: gmin, p_email: email, p_cargo: cargo }),
  });
  if (!res.ok) throw new Error(`Erro RPC Convite ${res.status}`);
  const token = await res.json();
  return String(token || '').trim().toUpperCase();
}

export async function definirSenhaPrimeiroAcesso(
  gmin: string,
  token: string,
  novaSenha: string
): Promise<boolean> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/definir_senha_admin_gm`, {
    method: 'POST',
    headers: getSupabaseHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ p_gmin: gmin, p_token: token, p_nova_senha: novaSenha }),
  });
  if (!res.ok) throw new Error(`Erro RPC Senha ${res.status}`);
  return (await res.json()) === true;
}

export async function listarUsuariosCadastrados(): Promise<UsuarioSistema[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/listar_usuarios_seguros_gm`, {
    method: 'POST',
    headers: getSupabaseHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({}),
  });
  if (!res.ok) throw new Error(`Erro RPC Usuários ${res.status}`);
  const rows = await res.json();
  return (rows || []).map((r: Record<string, unknown>, idx: number): UsuarioSistema => ({
    id: `usr-${r.gmin || idx}-${idx}`,
    gmin: sanitizeText(r.gmin, 30).toUpperCase(),
    email: sanitizeText(r.email, 120).toLowerCase(),
    cargo: sanitizeText(r.cargo || 'OPERADOR', 30).toUpperCase(),
    senhaAtiva: Boolean(r.senha_ativa),
  }));
}

export async function excluirUsuarioPorGmin(gmin: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/excluir_usuario_gm`, {
    method: 'POST',
    headers: getSupabaseHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ p_gmin: gmin }),
  });
  if (!res.ok) throw new Error(`Erro RPC Exclusão ${res.status}`);
  return res.json();
}
