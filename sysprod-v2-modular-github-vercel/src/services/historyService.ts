import { SUPABASE_URL, getSupabaseHeaders } from '../config/supabase';
import { ItemPintado } from '../types/production';
import { formatarDataBr } from '../utils/dateHelpers';
import { sanitizePartNumber, sanitizeText } from '../utils/sanitize';

export async function fetchHistoricoBaseHist(): Promise<ItemPintado[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_Hist?select=*&order=CODIGO.asc&limit=5000`, {
    method: 'GET',
    headers: getSupabaseHeaders(),
  });
  if (!res.ok) {
    throw new Error(`Erro HTTP ${res.status} ao carregar Base_Hist`);
  }
  const rows = await res.json();
  const hojeBr = formatarDataBr(new Date());

  return (rows || [])
    .map((r: Record<string, unknown>, idx: number): ItemPintado => {
      const pnRaw = sanitizePartNumber(r['PART NUMBER'] ?? r['part_number'] ?? '');
      const dataRaw = sanitizeText(r['DATA'] ?? r['data'] ?? '', 40);
      let dataSomente = hojeBr;
      let horaSomente = '00:00:00';

      if (dataRaw) {
        const parsedDate = new Date(dataRaw);
        if (!Number.isNaN(parsedDate.getTime()) && dataRaw.includes('-')) {
          const d = String(parsedDate.getDate()).padStart(2, '0');
          const m = String(parsedDate.getMonth() + 1).padStart(2, '0');
          const y = parsedDate.getFullYear();
          const hh = String(parsedDate.getHours()).padStart(2, '0');
          const mm = String(parsedDate.getMinutes()).padStart(2, '0');
          const ss = String(parsedDate.getSeconds()).padStart(2, '0');
          dataSomente = `${d}/${m}/${y}`;
          horaSomente = `${hh}:${mm}:${ss}`;
        } else if (dataRaw.includes(' ')) {
          const [dPart, hPart] = dataRaw.split(' ');
          dataSomente = dPart || hojeBr;
          horaSomente = hPart || '00:00:00';
        } else {
          dataSomente = dataRaw;
        }
      }

      const codigoLimpo = sanitizeText(
        r['CODIGO'] ?? r['codigo'] ?? String(idx + 1).padStart(5, '0'),
        20
      );
      const statusDb = sanitizeText(r['STATUS'] ?? r['status'] ?? 'apta', 30).toLowerCase();
      const qtdTotal = Math.max(1, Number(r['QUANTIDADE'] ?? r['quantidade'] ?? 1) || 1);
      const qtdSeparadaRaw = r['QUANTIDADE_SEPARADA'] ?? r['quantidade_separada'];
      const qtdSeparada =
        qtdSeparadaRaw !== undefined && qtdSeparadaRaw !== null && Number(qtdSeparadaRaw) > 0
          ? Math.min(qtdTotal, Number(qtdSeparadaRaw))
          : qtdTotal;
      const alocacaoDb = sanitizeText(r['ALOCACAO'] ?? r['alocacao'] ?? '', 80).toUpperCase();

      return {
        id: `hist-db-${codigoLimpo}-${idx}`,
        codigo: codigoLimpo,
        partNumber: pnRaw ? pnRaw.padStart(8, '0') : '00000000',
        quantidade: qtdTotal,
        dataPintura: dataSomente,
        horaPintura: horaSomente,
        dataValidade: '',
        impresso: true,
        statusAlocacao: statusDb === 'confinamento' ? 'confinamento' : 'apta',
        quantidadeSeparada: qtdSeparada,
        alocacao: alocacaoDb,
      };
    })
    .reverse();
}

export async function insertBaseHist(payload: Record<string, unknown>) {
  const headers = getSupabaseHeaders({
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  });

  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_Hist`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  if (res.ok) return res.json();

  const resFallback = await fetch(`${SUPABASE_URL}/rest/v1/Base_Hist`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      CODIGO: payload.CODIGO,
      'PART NUMBER': payload['PART NUMBER'],
      QUANTIDADE: payload.QUANTIDADE,
      DATA: payload.DATA,
    }),
  });
  if (!resFallback.ok) {
    throw new Error(`Erro HTTP ${resFallback.status} ao inserir na Base_Hist`);
  }
  return resFallback.json();
}

export async function updateBaseHistByCodigo(codigo: string, payload: Record<string, unknown>) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/Base_Hist?CODIGO=eq.${encodeURIComponent(codigo)}`,
    {
      method: 'PATCH',
      headers: getSupabaseHeaders({
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      }),
      body: JSON.stringify(payload),
    }
  );
  if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
  return res.json();
}

export async function deleteBaseHistByCodigo(codigo: string) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/Base_Hist?CODIGO=eq.${encodeURIComponent(codigo)}`,
    {
      method: 'DELETE',
      headers: getSupabaseHeaders({ Prefer: 'return=representation' }),
    }
  );
  if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
  return res.json();
}

export async function deleteBaseHistByPartNumber(partNumber: string) {
  const pnSemZero = String(Number(partNumber));
  const filtro =
    pnSemZero && pnSemZero !== partNumber
      ? `or=(%22PART%20NUMBER%22.eq.${encodeURIComponent(partNumber)},%22PART%20NUMBER%22.eq.${encodeURIComponent(pnSemZero)})`
      : `%22PART%20NUMBER%22=eq.${encodeURIComponent(partNumber)}`;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_Hist?${filtro}`, {
    method: 'DELETE',
    headers: getSupabaseHeaders({ Prefer: 'return=representation' }),
  });
  if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
  return res.json();
}
