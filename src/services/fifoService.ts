import { SUPABASE_URL, getSupabaseHeaders } from '../config/supabase';
import { CatalogoPeca, ItemFila } from '../types/production';
import { formatarDataBr } from '../utils/dateHelpers';
import { sanitizePartNumber, sanitizeText } from '../utils/sanitize';

export async function fetchFilaFifo(catalogo: Record<string, CatalogoPeca>): Promise<ItemFila[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_FilaFIFO?select=*&order=CRIADO_EM.asc&limit=5000`, {
    method: 'GET',
    headers: getSupabaseHeaders(),
  });
  if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
  const rows = await res.json();
  const hojeBr = formatarDataBr(new Date());

  return (rows || []).map((r: Record<string, unknown>, idx: number): ItemFila => {
    const pnRaw = sanitizePartNumber(r['PART NUMBER'] ?? r['part_number'] ?? '');
    const pn = pnRaw ? pnRaw.padStart(8, '0') : '00000000';
    const isRet = Boolean(r['IS_RETRABALHO'] ?? r['is_retrabalho'] ?? false);

    return {
      id: sanitizeText(r['ID'] ?? r['id'] ?? `fila-db-${idx}`, 60),
      partNumber: pn,
      quantidade: Math.max(1, Number(r['QUANTIDADE'] ?? r['quantidade'] ?? 1) || 1),
      dataHora: sanitizeText(r['DATA_HORA'] ?? r['data_hora'] ?? '', 40) || `${hojeBr} 00:00:00`,
      status: sanitizeText(r['STATUS'] ?? (isRet ? 'Retrabalho' : 'Aguardando Pintura'), 40),
      isRetrabalho: isRet,
      motivoRetrabalho: sanitizeText(r['MOTIVO_RETRABALHO'] ?? r['motivo_retrabalho'] ?? '', 160),
      dataHoraRetrabalho: sanitizeText(r['DATA_HORA_RETRABALHO'] ?? '', 40),
      imagem: catalogo[pn]?.imagem || '',
    };
  });
}

export async function insertFilaFifo(payload: Record<string, unknown>) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_FilaFIFO`, {
    method: 'POST',
    headers: getSupabaseHeaders({
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=representation',
    }),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
  return res.json();
}

export async function deleteFilaFifoById(id: string) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/Base_FilaFIFO?ID=eq.${encodeURIComponent(id)}`,
    {
      method: 'DELETE',
      headers: getSupabaseHeaders({ Prefer: 'return=representation' }),
    }
  );
  if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
  return res.json();
}
