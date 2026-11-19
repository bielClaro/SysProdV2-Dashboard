import { SUPABASE_URL, getSupabaseHeaders } from '../config/supabase';
import { CatalogoPeca } from '../types/production';
import {
  normalizarChaveColuna,
  sanitizePartNumber,
  sanitizeSafeImageUrl,
  sanitizeText,
} from '../utils/sanitize';

function extrairCampoDashGm(row: Record<string, unknown>, candidatos: string[]) {
  if (!row || typeof row !== 'object') return undefined;
  for (const cand of candidatos) {
    if (row[cand] !== undefined && row[cand] !== null && String(row[cand]).trim() !== '') {
      return row[cand];
    }
  }
  const mapaNormalizado: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(row)) {
    mapaNormalizado[normalizarChaveColuna(k)] = v;
  }
  for (const cand of candidatos) {
    const val = mapaNormalizado[normalizarChaveColuna(cand)];
    if (val !== undefined && val !== null && String(val).trim() !== '') {
      return val;
    }
  }
  return undefined;
}

export function mapearLinhaDashGm(row: Record<string, unknown>): {
  pn: string;
  pnRaw: string;
  info: CatalogoPeca;
} | null {
  const pnRaw = sanitizePartNumber(
    extrairCampoDashGm(row, [
      'NÚMERO DA PEÇA',
      'NUMERO DA PECA',
      'PART NUMBER',
      'PART_NUMBER',
      'PARTNUMBER',
      'PN',
      'CODIGO PECA',
    ])
  );
  if (!pnRaw) return null;

  const pn = pnRaw.padStart(8, '0');
  const metragemRaw = extrairCampoDashGm(row, ['METRAGEM', 'METRAGEM M', 'METRAGEM M3', 'CUBICAGEM']);
  const metragemVal =
    Number(String(metragemRaw ?? '0').replace(',', '.').replace(/[^0-9.-]/g, '')) || 0;
  const pecaEquipVal = Math.max(
    1,
    Number(
      extrairCampoDashGm(row, ['PEÇA EQUIPAMENTO', 'PECA EQUIPAMENTO', 'QTD EQUIPAMENTO', 'CAPACIDADE'])
    ) || 1
  );
  const pecaSaidaVal = Number(extrairCampoDashGm(row, ['PEÇA SAIDA', 'PECA SAIDA'])) || 0;

  return {
    pn,
    pnRaw,
    info: {
      descricao: sanitizeText(
        extrairCampoDashGm(row, ['DESCRIÇÃO PEÇA', 'DESCRICAO PECA', 'DESCRIÇÃO', 'DESCRICAO', 'NOME']) ??
          'PEÇA SEM DESCRIÇÃO',
        120
      ).toUpperCase(),
      modelo: sanitizeText(
        extrairCampoDashGm(row, ['MODELO', 'VEICULO', 'CARRO', 'PLATAFORMA']) ?? 'PADRÃO',
        60
      ).toUpperCase(),
      equipamento: sanitizeText(
        extrairCampoDashGm(row, ['EQUIPAMENTO', 'RACK', 'EMBALAGEM', 'CONTENTOR']) ?? 'RACK PADRÃO',
        80
      ).toUpperCase(),
      qtdEquipamento: String(pecaEquipVal),
      metragem: metragemVal,
      pecaSaida: pecaSaidaVal,
      descLinha2: metragemVal > 0 ? `METRAGEM: ${metragemVal}m` : '',
      imagem: sanitizeSafeImageUrl(
        extrairCampoDashGm(row, ['IMAGEM', 'FOTO', 'URL IMAGEM', 'IMAGEM PECA', 'LINK IMAGEM']) ?? ''
      ),
    },
  };
}

export async function fetchCatalogoDashGm(): Promise<Record<string, CatalogoPeca>> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_DashGM?select=*&limit=5000`, {
    method: 'GET',
    headers: getSupabaseHeaders(),
  });
  if (!res.ok) {
    throw new Error(`Erro HTTP ${res.status}`);
  }
  const rows = await res.json();
  const mapaCatalogo: Record<string, CatalogoPeca> = {};

  for (const row of rows || []) {
    const mapeado = mapearLinhaDashGm(row);
    if (!mapeado) continue;
    mapaCatalogo[mapeado.pn] = mapeado.info;
    if (mapeado.pnRaw !== mapeado.pn) {
      mapaCatalogo[mapeado.pnRaw] = mapeado.info;
    }
  }

  return mapaCatalogo;
}
