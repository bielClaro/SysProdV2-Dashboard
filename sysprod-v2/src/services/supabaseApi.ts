// ─── Configuração Segura do Cliente Supabase (Zero Dependências Externas) ──
const SUPABASE_URL = 'https://xvqhoucznxvubrnjfges.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_YeC7RGDU8tFAQ0wQbbAbZA_e4vmCgZE';

export async function supabaseSelectDashGm() {
  const url = `${SUPABASE_URL}/rest/v1/Base_DashGM?select=*&limit=2000`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Accept: 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error(`Erro HTTP ${response.status} ao consultar Base_DashGM`);
  }
  return response.json();
}

export async function supabaseSelectBaseHist() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_Hist?select=*&order=CODIGO.asc&limit=5000`, {
    method: 'GET',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Accept: 'application/json',
    },
  });
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseInsertBaseHist(payload) {
  const headers = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=representation',
  };

  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_Hist`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (res.ok) {
    return res.json();
  }

  // Fallback caso as colunas opcionais (ALOCACAO, STATUS, QUANTIDADE_SEPARADA) ainda não existam na tabela de histórico
  const payloadBasico = {
    CODIGO: payload.CODIGO,
    'PART NUMBER': payload['PART NUMBER'],
    QUANTIDADE: payload.QUANTIDADE,
    DATA: payload.DATA,
  };

  const resFallback = await fetch(`${SUPABASE_URL}/rest/v1/Base_Hist`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payloadBasico),
  });

  if (!resFallback.ok) {
    let detalhe = `HTTP ${resFallback.status}`;
    try {
      const errBody = await resFallback.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }

  return resFallback.json();
}

export async function supabaseUpdateBaseHistByCodigo(codigo, payload) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/Base_Hist?CODIGO=eq.${encodeURIComponent(codigo)}`,
    {
      method: 'PATCH',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(payload),
    }
  );
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseSelectBaseFila() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_FilaFIFO?select=*&order=CRIADO_EM.asc&limit=5000`, {
    method: 'GET',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Accept: 'application/json',
    },
  });
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseInsertBaseFila(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_FilaFIFO`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=representation',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseUpdateBaseFilaById(id, payload) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/Base_FilaFIFO?ID=eq.${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify(payload),
    }
  );
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseDeleteBaseFilaById(id) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/Base_FilaFIFO?ID=eq.${encodeURIComponent(id)}`,
    {
      method: 'DELETE',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        Prefer: 'return=representation',
      },
    }
  );
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseDispararEmailAtivacao(email, dados) {
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/otp`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        create_user: false,
        data: {
          codigo_ativacao: dados.codigoAtivacao,
          gmin: dados.gmin,
          cargo: dados.cargo,
          sistema: 'SysProd V2',
        },
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function normalizarChaveColuna(chave) {
  return String(chave || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

export function extrairCampoDashGm(row, candidatos) {
  if (!row || typeof row !== 'object') return undefined;
  for (const cand of candidatos) {
    if (row[cand] !== undefined && row[cand] !== null && String(row[cand]).trim() !== '') {
      return row[cand];
    }
  }
  const mapaNormalizado = {};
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

export function mapearLinhaDashGm(row: any) {
  if (!row || typeof row !== 'object') return null;

  // Normaliza chaves removendo acentos, espaços e underscores para achar a coluna exata
  const normalizarChave = (k: string) =>
    String(k)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');

  const mapaChaves: Record<string, any> = {};
  for (const [k, v] of Object.entries(row)) {
    mapaChaves[normalizarChave(k)] = v;
  }

  const pnBruto =
    mapaChaves['PARTNUMBER'] ??
    mapaChaves['PN'] ??
    mapaChaves['CODIGO'] ??
    '';
  const pnDigits = String(pnBruto).replace(/\D/g, '');
  if (!pnDigits) return null;

  const pn = pnDigits.padStart(8, '0');

  const metragemBruta =
    mapaChaves['METRAGEM'] ??
    mapaChaves['ELPO'] ??
    mapaChaves['METRAGEMELPO'] ??
    mapaChaves['M3'] ??
    mapaChaves['AREA'] ??
    mapaChaves['VOLUME'] ??
    0;

  const metragemNum =
    typeof metragemBruta === 'number'
      ? metragemBruta
      : parseFloat(String(metragemBruta).replace(',', '.').replace(/[^\d.-]/g, '')) || 0;

  const descricao = String(
    mapaChaves['DESCRICAO'] ??
      mapaChaves['DESC'] ??
      mapaChaves['NOME'] ??
      mapaChaves['PECA'] ??
      'PEÇA CATALOGADA'
  ).trim();

  const modelo = String(
    mapaChaves['MODELO'] ??
      mapaChaves['VEICULO'] ??
      mapaChaves['CARRO'] ??
      mapaChaves['PROGRAMA'] ??
      'PADRÃO'
  ).trim();

  const equipamento = String(
    mapaChaves['EQUIPAMENTO'] ??
      mapaChaves['RACK'] ??
      mapaChaves['EMBALAGEM'] ??
      'RACK PADRÃO'
  ).trim();

  const qtdEquipamento = String(
    mapaChaves['QTDEQUIPAMENTO'] ??
      mapaChaves['QTD'] ??
      mapaChaves['CAPACIDADE'] ??
      '1'
  ).trim();

  const imagem = String(
    mapaChaves['IMAGEM'] ??
      mapaChaves['FOTO'] ??
      mapaChaves['URL'] ??
      mapaChaves['IMAGE'] ??
      ''
  ).trim();

  return {
    pn,
    pnRaw: pnDigits,
    info: {
      descricao: descricao || 'PEÇA CATALOGADA',
      modelo: modelo || 'PADRÃO',
      equipamento: equipamento || 'RACK PADRÃO',
      qtdEquipamento: qtdEquipamento || '1',
      metragem: metragemNum,
      imagem,
    },
  };
}
export async function supabaseRpcVerificarAdmin(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/verificar_usuario_gm`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Erro RPC Login ${res.status}`);
  }
  return res.json();
}

export async function supabaseRpcCadastrarConviteAdmin(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/cadastrar_convite_admin_gm`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseDeleteBaseHistByCodigo(codigo) {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/Base_Hist?CODIGO=eq.${encodeURIComponent(codigo)}`,
    {
      method: 'DELETE',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        Prefer: 'return=representation',
      },
    }
  );
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseDeleteBaseHistByPartNumber(partNumber) {
  const pnSemZero = String(Number(partNumber));
  const filtro =
    pnSemZero && pnSemZero !== partNumber
      ? `or=(%22PART%20NUMBER%22.eq.${encodeURIComponent(partNumber)},%22PART%20NUMBER%22.eq.${encodeURIComponent(pnSemZero)})`
      : `%22PART%20NUMBER%22=eq.${encodeURIComponent(partNumber)}`;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_Hist?${filtro}`, {
    method: 'DELETE',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Prefer: 'return=representation',
    },
  });
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseRpcDefinirSenhaAdmin(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/definir_senha_admin_gm`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Erro RPC Senha ${res.status}`);
  }
  return res.json();
}

export async function supabaseRpcListarUsuariosSeguros() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/listar_usuarios_seguros_gm`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({}),
  });
  if (!res.ok) {
    throw new Error(`Erro RPC Usuários ${res.status}`);
  }
  return res.json();
}

export async function supabaseRpcExcluirUsuario(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/excluir_usuario_gm`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseSelectBaseLogs() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_Logs?select=*&order=CRIADO_EM.desc&limit=2000`, {
    method: 'GET',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Accept: 'application/json',
    },
  });
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}

export async function supabaseInsertBaseLogs(payload) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_Logs`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    let detalhe = `HTTP ${res.status}`;
    try {
      const errBody = await res.json();
      if (errBody?.message) detalhe = errBody.message;
    } catch {}
    throw new Error(detalhe);
  }
  return res.json();
}
