// ─── Configuração Segura do Cliente Supabase (Zero Dependências Externas) ──
const SUPABASE_URL = 'https://xvqhoucznxvubrnjfges.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_YeC7RGDU8tFAQ0wQbbAbZA_e4vmCgZE';

export async function supabaseSelectDashGm() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/Base_DashGM?select=*&limit=5000`, {
    method: 'GET',
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      Accept: 'application/json',
    },
  });
  if (!res.ok) {
    throw new Error(`Erro HTTP ${res.status}`);
  }
  return res.json();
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

export function mapearLinhaDashGm(row) {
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
    Number(extrairCampoDashGm(row, ['PEÇA EQUIPAMENTO', 'PECA EQUIPAMENTO', 'QTD EQUIPAMENTO', 'CAPACIDADE'])) || 1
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
