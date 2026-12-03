import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  PlusCircle,
  ListOrdered,
  Printer,
  Truck,
  MapPin,
  History,
  ArrowDownToLine,
  BarChart3,
  Users,
  ScrollText,
} from 'lucide-react';
import {
  supabaseSelectDashGm,
  supabaseSelectBaseHist,
  supabaseInsertBaseHist,
  supabaseUpdateBaseHistByCodigo,
  supabaseSelectBaseFila,
  supabaseInsertBaseFila,
  supabaseUpdateBaseFilaById,
  supabaseDeleteBaseFilaById,
  supabaseDispararEmailAtivacao,
  mapearLinhaDashGm,
  supabaseRpcVerificarAdmin,
  supabaseRpcCadastrarConviteAdmin,
  supabaseDeleteBaseHistByCodigo,
  supabaseDeleteBaseHistByPartNumber,
  supabaseRpcDefinirSenhaAdmin,
  supabaseRpcListarUsuariosSeguros,
  supabaseRpcExcluirUsuario,
  supabaseSelectBaseLogs,
  supabaseInsertBaseLogs,
} from './services/supabaseApi';
import {
  sanitizeText,
  sanitizePartNumber,
  sanitizeSafeImageUrl,
} from './utils/sanitize';
import { KineticGrid } from './components/KineticGrid';
import { SidebarNav } from './components/SidebarNav';
import { LoginView } from './views/LoginView';
import { CadastroView } from './views/CadastroView';
import { FilaFifoView } from './views/FilaFifoView';
import { EntradaPinturaView } from './views/EntradaPinturaView';
import { ImpressaoZplView } from './views/ImpressaoZplView';
import { EquipamentosView } from './views/EquipamentosView';
import { MovimentacaoView } from './views/MovimentacaoView';
import { HistoricoView } from './views/HistoricoView';
import { GraficosView } from './views/GraficosView';
import { UsuariosListaView } from './views/UsuariosListaView';
import { LogsView } from './views/LogsView';

const INITIAL_CATALOGO_PECAS_DB = {};

// ─── App Principal ────────────────────────────────────────────────────────
export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [isSandboxMode, setIsSandboxMode] = useState(false);
  const [loginGmin, setLoginGmin] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lockoutUntil, setLockoutUntil] = useState(0);

  const [novoAdminGmin, setNovoAdminGmin] = useState('');
  const [novoAdminEmail, setNovoAdminEmail] = useState('');
  const [novoUsuarioRole, setNovoUsuarioRole] = useState('OPERADOR');

  const [logsSistema, setLogsSistema] = useState(() => {
    try {
      const saved = localStorage.getItem('sysprod_v2_audit_logs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [carregandoLogs, setCarregandoLogs] = useState(false);
  const [erroLogs, setErroLogs] = useState('');
  const [buscaLogs, setBuscaLogs] = useState('');
  const [filtroModuloLogs, setFiltroModuloLogs] = useState('TODOS');
  const [filtroNivelLogs, setFiltroNivelLogs] = useState('TODOS');
  const [enviandoConviteAdmin, setEnviandoConviteAdmin] = useState(false);
  const [conviteAdminFeedback, setConviteAdminFeedback] = useState(null);
  const [adminsConvidadosSessao, setAdminsConvidadosSessao] = useState([]);

  const [usuariosCadastrados, setUsuariosCadastrados] = useState([]);
  const [carregandoUsuarios, setCarregandoUsuarios] = useState(false);
  const [erroUsuarios, setErroUsuarios] = useState('');
  const [buscaUsuarios, setBuscaUsuarios] = useState('');
  const [filtroCargoUsuarios, setFiltroCargoUsuarios] = useState('TODOS');
  const [confirmandoExclusaoGmin, setConfirmandoExclusaoGmin] = useState(null);
  const [excluindoGmin, setExcluindoGmin] = useState(null);

  const [modoCriarSenhaAdmin, setModoCriarSenhaAdmin] = useState(false);
  const [ativacaoGmin, setAtivacaoGmin] = useState('');
  const [ativacaoCodigo, setAtivacaoCodigo] = useState('');
  const [ativacaoNovaSenha, setAtivacaoNovaSenha] = useState('');
  const [ativacaoConfirmarSenha, setAtivacaoConfirmarSenha] = useState('');
  const [ativacaoFeedback, setAtivacaoFeedback] = useState(null);
  const [salvandoNovaSenha, setSalvandoNovaSenha] = useState(false);

  const [catalogoDb, setCatalogoDb] = useState(INITIAL_CATALOGO_PECAS_DB);
  const [dbStatus, setDbStatus] = useState({ connected: false, loading: true, totalPecas: 0 });

  const [currentView, setCurrentView] = useState('cadastro');
  const [isSidebarPinned, setIsSidebarPinned] = useState(false);
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [isLogoHovered, setIsLogoHovered] = useState(false);

  const isSidebarExpanded = isSidebarPinned || isSidebarHovered;
  const isSidebarCollapsed = !isSidebarExpanded;

  const [filaPecas, setFilaPecas] = useState([]);
  const [pecasPintadas, setPecasPintadas] = useState([]);
  const [entradasPintura, setEntradasPintura] = useState([]);
  const [equipamentosSnapshot, setEquipamentosSnapshot] = useState([]);
  const [ultimaAtualizacaoEquipamentos, setUltimaAtualizacaoEquipamentos] = useState('--:--:--');
  const [filaPrintFeedback, setFilaPrintFeedback] = useState(null);
  const [confirmandoExclusaoFilaId, setConfirmandoExclusaoFilaId] = useState(null);

  const [movimentacoesPecas, setMovimentacoesPecas] = useState([]);
  const [movPnInput, setMovPnInput] = useState('');
  const [movQtdInput, setMovQtdInput] = useState('');
  const [movLocalInput, setMovLocalInput] = useState('');
  const [movStatusInput, setMovStatusInput] = useState('apta');
  const [movObsInput, setMovObsInput] = useState('');
  const [movFeedback, setMovFeedback] = useState(null);
  const [movFiltroStatus, setMovFiltroStatus] = useState('todos');
  const [movBusca, setMovBusca] = useState('');
  const [editandoLocalId, setEditandoLocalId] = useState(null);
  const [novoLocalTemp, setNovoLocalTemp] = useState('');
  const [movItemArrastado, setMovItemArrastado] = useState(null);
  const [isDropZoneActive, setIsDropZoneActive] = useState(false);

  const [partNumberInput, setPartNumberInput] = useState('');
  const [quantidadeInput, setQuantidadeInput] = useState('');
  const [cadastroFeedback, setCadastroFeedback] = useState(null);
  const [buscandoPecaLancamento, setBuscandoPecaLancamento] = useState(false);

  const [buscaHistorico, setBuscaHistorico] = useState('');
  const [ordenacaoHistorico, setOrdenacaoHistorico] = useState('recentes');
  const [expandedHistoricoPns, setExpandedHistoricoPns] = useState({});
  const [confirmandoExclusaoHist, setConfirmandoExclusaoHist] = useState(null);
  const [excluindoHistId, setExcluindoHistId] = useState(null);
  const [historicoFeedback, setHistoricoFeedback] = useState(null);

  const [avulsaPn, setAvulsaPn] = useState('');
  const [avulsaQtd, setAvulsaQtd] = useState('1');
  const [copiadoZpl, setCopiadoZpl] = useState(false);
  const [printSuccessMsg, setPrintSuccessMsg] = useState(null);

  const [periodoGrafico, setPeriodoGrafico] = useState('diario');
  const [metas, setMetas] = useState({
    diario: 1200,
    semanal: 6000,
    mensal: 24000,
    anual: 288000,
  });
  const [modalMetaAberto, setModalMetaAberto] = useState(false);
  const [novaMetaValor, setNovaMetaValor] = useState('');

  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarMode, setCalendarMode] = useState('single');
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [filtroDataUnica, setFiltroDataUnica] = useState('');
  const [filtroDataInicio, setFiltroDataInicio] = useState('');
  const [filtroDataFim, setFiltroDataFim] = useState('');
  const calendarRef = useRef(null);

  const [zipModalOpen, setZipModalOpen] = useState(false);
  const [selectedPreviewFile, setSelectedPreviewFile] = useState('src/data/bancoDadosPecas.json');

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        setCalendarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const normalizarLinhaCatalogoDashGm = (row) => {
    const mapeado = mapearLinhaDashGm(row);
    if (!row || typeof row !== 'object') return mapeado;

    const normKey = (k) =>
      String(k || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '');

    const mapaNorm = {};
    for (const [k, v] of Object.entries(row)) {
      mapaNorm[normKey(k)] = v;
    }

    const pnBruto =
      mapeado?.pnRaw ||
      sanitizePartNumber(
        mapaNorm['NUMERODAPECA'] ??
          mapaNorm['PARTNUMBER'] ??
          mapaNorm['PN'] ??
          mapaNorm['CODIGOPECA'] ??
          mapaNorm['CODIGO'] ??
          ''
      );
    if (!pnBruto) return null;

    const pn = pnBruto.padStart(8, '0');
    const metragemBruta =
      mapaNorm['METRAGEM'] ??
      mapaNorm['METRAGEMM'] ??
      mapaNorm['METRAGEMM3'] ??
      mapaNorm['CUBICAGEM'] ??
      mapaNorm['ELPO'] ??
      mapaNorm['METRAGEMELPO'] ??
      mapaNorm['M3'] ??
      mapaNorm['AREA'] ??
      mapaNorm['VOLUME'];

    const metragemFallback =
      typeof metragemBruta === 'number'
        ? metragemBruta
        : parseFloat(String(metragemBruta ?? '0').replace(',', '.').replace(/[^\d.-]/g, '')) || 0;

    const metragemFinal =
      mapeado?.info?.metragem && Number(mapeado.info.metragem) > 0
        ? Number(mapeado.info.metragem)
        : metragemFallback;

    const descricaoFallback = sanitizeText(
      mapaNorm['DESCRICAOPECA'] ??
        mapaNorm['DESCRICAO'] ??
        mapaNorm['DESC'] ??
        mapaNorm['NOME'] ??
        mapaNorm['PECA'] ??
        'PEÇA CATALOGADA',
      120
    ).toUpperCase();

    return {
      pn,
      pnRaw: pnBruto,
      info: {
        descricao:
          mapeado?.info?.descricao && mapeado.info.descricao !== 'PEÇA SEM DESCRIÇÃO'
            ? mapeado.info.descricao
            : descricaoFallback || 'PEÇA CATALOGADA',
        modelo:
          mapeado?.info?.modelo ||
          sanitizeText(mapaNorm['MODELO'] ?? mapaNorm['VEICULO'] ?? mapaNorm['CARRO'] ?? 'PADRÃO', 60).toUpperCase(),
        equipamento:
          mapeado?.info?.equipamento ||
          sanitizeText(mapaNorm['EQUIPAMENTO'] ?? mapaNorm['RACK'] ?? mapaNorm['EMBALAGEM'] ?? 'RACK PADRÃO', 80).toUpperCase(),
        qtdEquipamento: mapeado?.info?.qtdEquipamento || '1',
        metragem: metragemFinal,
        pecaSaida: mapeado?.info?.pecaSaida || 0,
        descLinha2: metragemFinal > 0 ? `METRAGEM: ${metragemFinal}m` : '',
        imagem: mapeado?.info?.imagem || '',
      },
    };
  };

  const carregarCatalogoDashGm = async () => {
    if (isSandboxMode) return;
    try {
      const data = await supabaseSelectDashGm();
      const mapaCatalogo = {};
      for (const row of data || []) {
        const mapeado = normalizarLinhaCatalogoDashGm(row);
        if (!mapeado) continue;
        mapaCatalogo[mapeado.pn] = mapeado.info;
        if (mapeado.pnRaw !== mapeado.pn) {
          mapaCatalogo[mapeado.pnRaw] = mapeado.info;
        }
        const pnSemZero = String(Number(mapeado.pn));
        if (pnSemZero && pnSemZero !== 'NaN') {
          mapaCatalogo[pnSemZero] = mapeado.info;
        }
      }

      setCatalogoDb(mapaCatalogo);
      setDbStatus({
        connected: true,
        loading: false,
        totalPecas: Object.keys(mapaCatalogo).length,
      });
    } catch (err) {
      setDbStatus({ connected: false, loading: false, totalPecas: 0 });
    }
  };

  useEffect(() => {
    carregarCatalogoDashGm();
  }, []);

  useEffect(() => {
    if (isSandboxMode) {
      setBuscandoPecaLancamento(false);
      return;
    }
    const pnLimpo = sanitizePartNumber(partNumberInput);
    if (pnLimpo.length !== 8) {
      setBuscandoPecaLancamento(false);
      return;
    }

    if (catalogoDb[pnLimpo]) {
      setBuscandoPecaLancamento(false);
      return;
    }

    let ativo = true;
    setBuscandoPecaLancamento(true);

    supabaseSelectDashGm()
      .then((rows) => {
        if (!ativo) return;
        const mapaAtualizado = { ...catalogoDb };
        for (const row of rows || []) {
          const mapeado = mapearLinhaDashGm(row);
          if (!mapeado) continue;
          mapaAtualizado[mapeado.pn] = mapeado.info;
          if (mapeado.pnRaw !== mapeado.pn) {
            mapaAtualizado[mapeado.pnRaw] = mapeado.info;
          }
        }
        setCatalogoDb(mapaAtualizado);
        setDbStatus({
          connected: true,
          loading: false,
          totalPecas: Object.keys(mapaAtualizado).length,
        });
      })
      .catch(() => {})
      .finally(() => {
        if (ativo) setBuscandoPecaLancamento(false);
      });

    return () => {
      ativo = false;
    };
  }, [partNumberInput, isSandboxMode]);

  const carregarHistoricoSupabase = async () => {
    if (isSandboxMode) return;
    try {
      const rows = await supabaseSelectBaseHist();
      if (!Array.isArray(rows)) return;

      const mapped = rows
        .map((r, idx) => {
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

      setPecasPintadas(mapped);

      const movsSincronizadas = mapped
        .filter((item) => item.alocacao || item.statusAlocacao === 'confinamento' || item.quantidadeSeparada < item.quantidade)
        .map((item) => ({
          id: `mov-db-${item.codigo}`,
          historicoId: item.id,
          codigo: item.codigo,
          partNumber: item.partNumber,
          quantidade: item.quantidadeSeparada,
          quantidadeTotalLote: item.quantidade,
          localExato: item.alocacao || 'A DEFINIR',
          status: item.statusAlocacao,
          observacao: '',
          ultimaAtualizacao: `${item.dataPintura} ${item.horaPintura}`,
        }));

      setMovimentacoesPecas(movsSincronizadas);
    } catch (err) {
      setHistoricoFeedback({
        tipo: 'erro',
        texto: `Aviso ao consultar Base_Hist: ${err?.message || 'verifique a política SELECT no Supabase.'}`,
      });
    }
  };

  useEffect(() => {
    carregarHistoricoSupabase();
  }, []);

  const carregarFilaFifoSupabase = async () => {
    if (isSandboxMode) return;
    try {
      const rows = await supabaseSelectBaseFila();
      if (!Array.isArray(rows)) return;

      const mapped = rows.map((r, idx) => {
        const pnRaw = sanitizePartNumber(r['PART NUMBER'] ?? r['part_number'] ?? '');
        const pn = pnRaw ? pnRaw.padStart(8, '0') : '00000000';
        const dataHoraRaw = sanitizeText(r['DATA_HORA'] ?? r['data_hora'] ?? '', 40);
        const isRet = Boolean(r['IS_RETRABALHO'] ?? r['is_retrabalho'] ?? false);

        return {
          id: sanitizeText(r['ID'] ?? r['id'] ?? `fila-db-${idx}`, 60),
          partNumber: pn,
          quantidade: Math.max(1, Number(r['QUANTIDADE'] ?? r['quantidade'] ?? 1) || 1),
          dataHora: dataHoraRaw || `${hojeBr} 00:00:00`,
          status: sanitizeText(r['STATUS'] ?? (isRet ? 'Retrabalho' : 'Aguardando Pintura'), 40),
          isRetrabalho: isRet,
          motivoRetrabalho: sanitizeText(r['MOTIVO_RETRABALHO'] ?? r['motivo_retrabalho'] ?? '', 160),
          dataHoraRetrabalho: sanitizeText(r['DATA_HORA_RETRABALHO'] ?? '', 40),
          imagem: catalogoDb[pn]?.imagem || '',
        };
      });

      setFilaPecas(mapped);
    } catch {}
  };

  useEffect(() => {
    carregarFilaFifoSupabase();
  }, []);

  useEffect(() => {
    if (isSandboxMode) return;
    if (isAuthenticated && (currentView === 'graficos' || Object.keys(catalogoDb).length === 0)) {
      carregarCatalogoDashGm();
    }
    if (
      isAuthenticated &&
      (currentView === 'graficos' ||
        currentView === 'historico' ||
        currentView === 'entrada' ||
        currentView === 'movimentacao')
    ) {
      carregarHistoricoSupabase();
    }
    if (
      isAuthenticated &&
      (currentView === 'fila' ||
        currentView === 'cadastro' ||
        currentView === 'equipamentos' ||
        currentView === 'entrada' ||
        currentView === 'graficos')
    ) {
      carregarFilaFifoSupabase();
    }
  }, [isAuthenticated, currentView, isSandboxMode]);

  const formatarDataBr = (dateObj) => {
    const d = String(dateObj.getDate()).padStart(2, '0');
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const y = dateObj.getFullYear();
    return `${d}/${m}/${y}`;
  };

  const formatarHoraBr = (dateObj) => {
    const h = String(dateObj.getHours()).padStart(2, '0');
    const min = String(dateObj.getMinutes()).padStart(2, '0');
    const s = String(dateObj.getSeconds()).padStart(2, '0');
    return `${h}:${min}:${s}`;
  };

  const formatarHoraAmPm = (dateObj) => {
    let hours = dateObj.getHours();
    const minutes = String(dateObj.getMinutes()).padStart(2, '0');
    const seconds = String(dateObj.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${String(hours).padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
  };

  const isoParaBr = (iso) => {
    if (!iso || !iso.includes('-')) return iso;
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  };

  const brParaIso = (br) => {
    if (!br || !br.includes('/')) return br;
    const [d, m, y] = br.split('/');
    return `${y}-${m}-${d}`;
  };

  const hojeBr = formatarDataBr(new Date());

  const totalPintadasHoje = useMemo(() => {
    return pecasPintadas
      .filter((p) => p.dataPintura === hojeBr)
      .reduce((acc, cur) => acc + cur.quantidade, 0);
  }, [pecasPintadas, hojeBr]);

  const normalizarCargoBanco = (cargoRaw) => {
    const c = sanitizeText(cargoRaw, 40)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toUpperCase()
      .replace(/\s+/g, '_');
    if (c === 'DEV' || c.includes('DEV') || c.includes('DESENVOLV')) return 'dev';
    if (c === 'MANUSEIO' || c.includes('MANUSEIO')) return 'manuseio';
    if (c === 'OPERADOR' || c.includes('OPERADOR')) return 'operador';
    if (c === 'GESTAO' || c.includes('GESTAO') || c.includes('ADMIN')) return 'gestao_pintura';
    return null;
  };

  const obterLabelCargoAtual = (roleVal = userRole) => {
    if (isSandboxMode) return 'VISITANTE';
    if (roleVal === 'dev') return 'DEV';
    if (roleVal === 'gestao_pintura') return 'GESTAO';
    if (roleVal === 'manuseio') return 'MANUSEIO';
    if (roleVal === 'operador') return 'OPERADOR';
    return 'SISTEMA';
  };

  const registrarLogSistema = async ({
    modulo,
    acao,
    detalhes,
    nivel = 'info',
    gminOverride,
    cargoOverride,
  }: {
    modulo: string;
    acao: string;
    detalhes: string;
    nivel?: 'info' | 'sucesso' | 'alerta' | 'critico';
    gminOverride?: string;
    cargoOverride?: string;
  }) => {
    const agora = new Date();
    const dataHora = `${formatarDataBr(agora)} ${formatarHoraBr(agora)}`;
    const criadoEm = agora.toISOString();
    const gminRegistro = sanitizeText(gminOverride || loginGmin || 'SISTEMA', 30).toUpperCase();
    const cargoRegistro = sanitizeText(cargoOverride || obterLabelCargoAtual(), 30).toUpperCase();

    const novoLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      dataHora,
      criadoEm,
      gmin: gminRegistro,
      cargo: cargoRegistro,
      modulo: sanitizeText(modulo, 40).toUpperCase(),
      acao: sanitizeText(acao, 50).toUpperCase(),
      detalhes: sanitizeText(detalhes, 260),
      nivel,
    };

    setLogsSistema((prev) => {
      const atualizados = [novoLog, ...prev].slice(0, 1000);
      if (!isSandboxMode) {
        try {
          localStorage.setItem('sysprod_v2_audit_logs', JSON.stringify(atualizados));
        } catch {}
      }
      return atualizados;
    });

    if (!isSandboxMode) {
      try {
        await supabaseInsertBaseLogs({
          DATA_HORA: novoLog.dataHora,
          CRIADO_EM: novoLog.criadoEm,
          GMIN: novoLog.gmin,
          CARGO: novoLog.cargo,
          MODULO: novoLog.modulo,
          ACAO: novoLog.acao,
          DETALHES: novoLog.detalhes,
          NIVEL: novoLog.nivel,
        });
      } catch {}
    }
  };

  const carregarLogsSistema = async () => {
    if (isSandboxMode) {
      setCarregandoLogs(false);
      return;
    }
    setCarregandoLogs(true);
    setErroLogs('');
    try {
      const rows = await supabaseSelectBaseLogs();
      if (Array.isArray(rows)) {
        const mapped = rows.map((r, idx) => ({
          id: sanitizeText(r['ID'] ?? r['id'] ?? `log-db-${idx}`, 60),
          dataHora: sanitizeText(r['DATA_HORA'] ?? r['data_hora'] ?? '', 40),
          criadoEm: sanitizeText(r['CRIADO_EM'] ?? r['criado_em'] ?? '', 40),
          gmin: sanitizeText(r['GMIN'] ?? r['gmin'] ?? 'SISTEMA', 30).toUpperCase(),
          cargo: sanitizeText(r['CARGO'] ?? r['cargo'] ?? 'SISTEMA', 30).toUpperCase(),
          modulo: sanitizeText(r['MODULO'] ?? r['modulo'] ?? 'GERAL', 40).toUpperCase(),
          acao: sanitizeText(r['ACAO'] ?? r['acao'] ?? 'EVENTO', 50).toUpperCase(),
          detalhes: sanitizeText(r['DETALHES'] ?? r['detalhes'] ?? '', 260),
          nivel: sanitizeText(r['NIVEL'] ?? r['nivel'] ?? 'info', 20).toLowerCase(),
        }));
        setLogsSistema((prev) => {
          const chavesDb = new Set(mapped.map((m) => `${m.dataHora}|${m.gmin}|${m.acao}|${m.detalhes}`));
          const locaisExtras = prev.filter(
            (l) => !chavesDb.has(`${l.dataHora}|${l.gmin}|${l.acao}|${l.detalhes}`)
          );
          return [...mapped, ...locaisExtras].slice(0, 1000);
        });
      }
    } catch {
      setErroLogs('Exibindo logs locais da sessão (tabela Base_Logs no Supabase ainda não configurada ou sem permissão SELECT).');
    } finally {
      setCarregandoLogs(false);
    }
  };

  const handleExportarLogsCsv = () => {
    const linhasCsv = [
      ['DATA_HORA', 'GMIN', 'CARGO', 'MODULO', 'ACAO', 'NIVEL', 'DETALHES'].join(';'),
      ...logsSistema.map((l) =>
        [
          l.dataHora,
          l.gmin,
          l.cargo,
          l.modulo,
          l.acao,
          l.nivel,
          `"${String(l.detalhes || '').replace(/"/g, '""')}"`,
        ].join(';')
      ),
    ].join('\n');

    const blob = new Blob(['\uFEFF' + linhasCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `logs_auditoria_${hojeBr.replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');

    if (Date.now() < lockoutUntil) {
      const segundosRestantes = Math.ceil((lockoutUntil - Date.now()) / 1000);
      setLoginError(`Muitas tentativas. Aguarde ${segundosRestantes}s para tentar novamente.`);
      return;
    }

    const gminLimpo = sanitizeText(loginGmin, 30).toUpperCase();
    if (!gminLimpo || !loginPassword) {
      setLoginError('Informe seu GMIN e sua Senha de acesso.');
      return;
    }

    if (gminLimpo === '123456789' && loginPassword === '123') {
      const agora = new Date();
      const dataHoje = formatarDataBr(agora);
      const horaAgora = formatarHoraBr(agora);

      setLoginAttempts(0);
      setLoginGmin('123456789');
      setUserRole('dev');
      setNovoUsuarioRole('GESTAO');
      setIsSandboxMode(true);
      setIsAuthenticated(true);
      setCurrentView('graficos');
      setErroLogs('');
      setErroUsuarios('');

      setCatalogoDb({
        '26289104': {
          descricao: 'PAINEL LATERAL ESQUERDO ONIX',
          modelo: 'ONIX / TRACKER',
          equipamento: 'RACK METÁLICO A-12',
          qtdEquipamento: '20',
          metragem: 1.45,
          pecaSaida: 1,
          descLinha2: 'METRAGEM: 1.45m',
          imagem: '',
        },
        '52168490': {
          descricao: 'CAPÔ DIANTEIRO ESTAMPADO',
          modelo: 'TRACKER',
          equipamento: 'RACK TUBULAR B-04',
          qtdEquipamento: '12',
          metragem: 2.1,
          pecaSaida: 1,
          descLinha2: 'METRAGEM: 2.1m',
          imagem: '',
        },
        '94751238': {
          descricao: 'PORTA DIANTEIRA DIREITA',
          modelo: 'SPIN',
          equipamento: 'RACK VERTICAL C-08',
          qtdEquipamento: '16',
          metragem: 1.75,
          pecaSaida: 1,
          descLinha2: 'METRAGEM: 1.75m',
          imagem: '',
        },
      });

      setFilaPecas([
        {
          id: 'demo-fila-1',
          partNumber: '26289104',
          quantidade: 40,
          dataHora: `${dataHoje} 08:15:00`,
          status: 'Aguardando Pintura',
          isRetrabalho: false,
          motivoRetrabalho: '',
          imagem: '',
        },
        {
          id: 'demo-fila-2',
          partNumber: '52168490',
          quantidade: 24,
          dataHora: `${dataHoje} 09:05:12`,
          status: 'Aguardando Pintura',
          isRetrabalho: false,
          motivoRetrabalho: '',
          imagem: '',
        },
      ]);

      setPecasPintadas([
        {
          id: 'demo-hist-1',
          codigo: '00101',
          partNumber: '26289104',
          quantidade: 120,
          dataPintura: dataHoje,
          horaPintura: '07:40:10',
          dataValidade: '',
          impresso: true,
          statusAlocacao: 'apta',
          quantidadeSeparada: 120,
          alocacao: 'CORREDOR A • BOX 02',
        },
        {
          id: 'demo-hist-2',
          codigo: '00102',
          partNumber: '52168490',
          quantidade: 84,
          dataPintura: dataHoje,
          horaPintura: '08:50:22',
          dataValidade: '',
          impresso: true,
          statusAlocacao: 'confinamento',
          quantidadeSeparada: 84,
          alocacao: 'ÁREA QUARENTENA Q-01',
        },
        {
          id: 'demo-hist-3',
          codigo: '00103',
          partNumber: '94751238',
          quantidade: 96,
          dataPintura: dataHoje,
          horaPintura: '10:12:45',
          dataValidade: '',
          impresso: true,
          statusAlocacao: 'apta',
          quantidadeSeparada: 96,
          alocacao: 'EXPEDIÇÃO D-05',
        },
      ]);

      setMovimentacoesPecas([
        {
          id: 'demo-mov-1',
          historicoId: 'demo-hist-1',
          codigo: '00101',
          partNumber: '26289104',
          quantidade: 120,
          quantidadeTotalLote: 120,
          localExato: 'CORREDOR A • BOX 02',
          status: 'apta',
          observacao: 'Liberado para montagem',
          ultimaAtualizacao: `${dataHoje} 07:45:00`,
        },
        {
          id: 'demo-mov-2',
          historicoId: 'demo-hist-2',
          codigo: '00102',
          partNumber: '52168490',
          quantidade: 84,
          quantidadeTotalLote: 84,
          localExato: 'ÁREA QUARENTENA Q-01',
          status: 'confinamento',
          observacao: 'Inspeção visual de camada KTL',
          ultimaAtualizacao: `${dataHoje} 09:00:00`,
        },
      ]);

      setUsuariosCadastrados([
        { id: 'demo-u1', gmin: '123456789', email: 'visitante.demo@sysprod.local', cargo: 'DEV', senhaAtiva: true },
        { id: 'demo-u2', gmin: '900100201', email: 'gestao.ktl@empresa.com', cargo: 'GESTAO', senhaAtiva: true },
        { id: 'demo-u3', gmin: '900100202', email: 'operador.linha@empresa.com', cargo: 'OPERADOR', senhaAtiva: true },
        { id: 'demo-u4', gmin: '900100203', email: 'manuseio.log@empresa.com', cargo: 'MANUSEIO', senhaAtiva: false },
      ]);

      setLogsSistema([
        {
          id: 'demo-log-1',
          dataHora: `${dataHoje} ${horaAgora}`,
          criadoEm: agora.toISOString(),
          gmin: '123456789',
          cargo: 'VISITANTE',
          modulo: 'AUTENTICAÇÃO',
          acao: 'LOGIN_VISITANTE',
          detalhes: 'Acesso completo liberado em ambiente de demonstração isolado do banco de dados.',
          nivel: 'sucesso',
        },
        {
          id: 'demo-log-2',
          dataHora: `${dataHoje} 09:00:00`,
          criadoEm: agora.toISOString(),
          gmin: '900100203',
          cargo: 'MANUSEIO',
          modulo: 'LOCAL & STATUS',
          acao: 'REGISTRO_ALOCACAO',
          detalhes: 'Lote #00102 (P/N 52168490 • 84 un.) alocado em "ÁREA QUARENTENA Q-01" com status CONFINAMENTO.',
          nivel: 'alerta',
        },
        {
          id: 'demo-log-3',
          dataHora: `${dataHoje} 07:40:10`,
          criadoEm: agora.toISOString(),
          gmin: '900100202',
          cargo: 'OPERADOR',
          modulo: 'FILA FIFO',
          acao: 'IMPRESSAO_TRANSFERENCIA',
          detalhes: 'Etiqueta #00101 (P/N 26289104 • 120 un.) impressa e transferida para o Histórico.',
          nivel: 'sucesso',
        },
      ]);

      return;
    }

    setIsAuthenticating(true);
    try {
      const cargoRetornado = await supabaseRpcVerificarAdmin({
        p_gmin: gminLimpo,
        p_senha: loginPassword,
      });

      const roleDetectada = normalizarCargoBanco(cargoRetornado);

      if (roleDetectada) {
        setLoginAttempts(0);
        setLoginGmin(gminLimpo);
        setUserRole(roleDetectada);
        setNovoUsuarioRole(roleDetectada === 'dev' ? 'GESTAO' : 'OPERADOR');
        setIsSandboxMode(false);
        setIsAuthenticated(true);
        carregarHistoricoSupabase();
        carregarFilaFifoSupabase();
        if (roleDetectada === 'dev') {
          carregarLogsSistema();
        }
        registrarLogSistema({
          modulo: 'AUTENTICAÇÃO',
          acao: 'LOGIN_SUCESSO',
          detalhes: `Acesso autenticado no sistema com perfil ${obterLabelCargoAtual(roleDetectada)}.`,
          nivel: 'sucesso',
          gminOverride: gminLimpo,
          cargoOverride: obterLabelCargoAtual(roleDetectada),
        });

        if (roleDetectada === 'manuseio') {
          setCurrentView('movimentacao');
        } else if (roleDetectada === 'operador') {
          setCurrentView('cadastro');
        } else {
          setCurrentView('graficos');
        }
      } else {
        const novasTentativas = loginAttempts + 1;
        setLoginAttempts(novasTentativas);
        registrarLogSistema({
          modulo: 'AUTENTICAÇÃO',
          acao: 'LOGIN_FALHA',
          detalhes: `Tentativa de login inválida (${novasTentativas}/5) para o GMIN ${gminLimpo}.`,
          nivel: 'alerta',
          gminOverride: gminLimpo,
          cargoOverride: 'NÃO AUTENTICADO',
        });
        if (novasTentativas >= 5) {
          setLockoutUntil(Date.now() + 30000);
          setLoginError('Limite de tentativas atingido. Acesso bloqueado por 30 segundos.');
        } else {
          setLoginError('GMIN, Senha ou Cargo inválido, ou senha ainda não ativada.');
        }
      }
    } catch (err) {
      setLoginError('Falha ao validar acesso no Supabase.');
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = () => {
    const wasSandbox = isSandboxMode;
    if (isAuthenticated && loginGmin) {
      registrarLogSistema({
        modulo: 'AUTENTICAÇÃO',
        acao: 'LOGOUT',
        detalhes: `Encerramento de sessão pelo usuário ${loginGmin}.`,
        nivel: 'info',
      });
    }
    setIsAuthenticated(false);
    setUserRole(null);
    setIsSandboxMode(false);
    setLoginPassword('');
    setLoginError('');
    if (wasSandbox) {
      try {
        const saved = localStorage.getItem('sysprod_v2_audit_logs');
        setLogsSistema(saved ? JSON.parse(saved) : []);
      } catch {
        setLogsSistema([]);
      }
      setUsuariosCadastrados([]);
      carregarCatalogoDashGm();
      carregarHistoricoSupabase();
      carregarFilaFifoSupabase();
    }
  };

  const isVisitante = false;

  const handleCadastrarNovoAdmin = async (e) => {
    e.preventDefault();
    if (isVisitante) return;
    setConviteAdminFeedback(null);

    const gminLimpo = sanitizeText(novoAdminGmin, 30).toUpperCase();
    const emailLimpo = sanitizeText(novoAdminEmail, 120).toLowerCase();
    const cargoAlvo = sanitizeText(novoUsuarioRole, 30).toUpperCase();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo);

    if ((cargoAlvo === 'GESTAO' || cargoAlvo === 'DEV') && userRole !== 'dev') {
      registrarLogSistema({
        modulo: 'USUÁRIOS',
        acao: 'BLOQUEIO_PERMISSAO_CADASTRO',
        detalhes: `Tentativa bloqueada de cadastrar GMIN ${gminLimpo || 'N/I'} com cargo ${cargoAlvo} sem perfil DEV.`,
        nivel: 'critico',
      });
      setConviteAdminFeedback({
        tipo: 'erro',
        texto: 'Apenas usuários com perfil DEV podem cadastrar contas de GESTAO ou DEV.',
      });
      return;
    }

    if (!gminLimpo || gminLimpo.length < 3) {
      setConviteAdminFeedback({ tipo: 'erro', texto: 'Informe um GMIN válido para o novo usuário.' });
      return;
    }
    if (!emailValido) {
      setConviteAdminFeedback({ tipo: 'erro', texto: 'Informe um endereço de e-mail válido.' });
      return;
    }

    if (isSandboxMode) {
      const codigoAtivacao = Math.random().toString(36).substring(2, 8).toUpperCase();
      setAdminsConvidadosSessao((prev) => [
        {
          id: `adm-${Date.now()}`,
          gmin: gminLimpo,
          email: emailLimpo,
          role: novoUsuarioRole,
          token: codigoAtivacao,
          dataHora: `${formatarDataBr(new Date())} ${formatarHoraBr(new Date())}`,
        },
        ...prev,
      ]);
      setUsuariosCadastrados((prev) => [
        {
          id: `usr-sim-${Date.now()}`,
          gmin: gminLimpo,
          email: emailLimpo,
          cargo: novoUsuarioRole,
          senhaAtiva: false,
        },
        ...prev,
      ]);
      setNovoAdminGmin('');
      setNovoAdminEmail('');
      registrarLogSistema({
        modulo: 'USUÁRIOS',
        acao: 'CADASTRO_USUARIO',
        detalhes: `Novo acesso cadastrado para GMIN ${gminLimpo} (${emailLimpo}) com cargo ${novoUsuarioRole} (sessão).`,
        nivel: 'sucesso',
      });
      setConviteAdminFeedback({
        tipo: 'sucesso',
        token: codigoAtivacao,
        email: emailLimpo,
        gmin: gminLimpo,
        texto: `Usuário ${gminLimpo} (${novoUsuarioRole}) cadastrado nesta sessão! Código de Ativação: ${codigoAtivacao}.`,
      });
      return;
    }

    setEnviandoConviteAdmin(true);
    try {
      const tokenGerado = await supabaseRpcCadastrarConviteAdmin({
        p_gmin: gminLimpo,
        p_email: emailLimpo,
        p_cargo: novoUsuarioRole,
      });

      const codigoAtivacao = String(tokenGerado || '').trim().toUpperCase();

      setAdminsConvidadosSessao((prev) => [
        {
          id: `adm-${Date.now()}`,
          gmin: gminLimpo,
          email: emailLimpo,
          role: novoUsuarioRole,
          token: codigoAtivacao,
          dataHora: `${formatarDataBr(new Date())} ${formatarHoraBr(new Date())}`,
        },
        ...prev,
      ]);

      setNovoAdminGmin('');
      setNovoAdminEmail('');

      const assuntoEmail = encodeURIComponent(`SysProd V2 - Código de Ativação de Conta (GMIN ${gminLimpo})`);
      const corpoEmail = encodeURIComponent(
        `Olá,\n\nSeu acesso ao SysProd V2 foi cadastrado com sucesso.\n\n` +
          `• GMIN: ${gminLimpo}\n` +
          `• Cargo: ${novoUsuarioRole}\n` +
          `• Código de Ativação: ${codigoAtivacao}\n\n` +
          `Como ativar sua conta:\n` +
          `1. Abra o sistema SysProd V2;\n` +
          `2. Na tela de login, clique em "Primeiro acesso? Criar minha senha";\n` +
          `3. Informe seu GMIN (${gminLimpo}), digite o Código de Ativação (${codigoAtivacao}) e defina sua senha pessoal.\n`
      );

      const enviadoViaSupabase = await supabaseDispararEmailAtivacao(emailLimpo, {
        codigoAtivacao,
        gmin: gminLimpo,
        cargo: novoUsuarioRole,
      });

      if (typeof window !== 'undefined') {
        const mailtoAnchor = document.createElement('a');
        mailtoAnchor.href = `mailto:${emailLimpo}?subject=${assuntoEmail}&body=${corpoEmail}`;
        mailtoAnchor.style.display = 'none';
        document.body.appendChild(mailtoAnchor);
        mailtoAnchor.click();
        document.body.removeChild(mailtoAnchor);
      }

      registrarLogSistema({
        modulo: 'USUÁRIOS',
        acao: 'CADASTRO_USUARIO',
        detalhes: `Novo acesso cadastrado para GMIN ${gminLimpo} (${emailLimpo}) com cargo ${novoUsuarioRole}.`,
        nivel: 'sucesso',
      });
      setConviteAdminFeedback({
        tipo: 'sucesso',
        token: codigoAtivacao,
        email: emailLimpo,
        gmin: gminLimpo,
        texto: enviadoViaSupabase
          ? `Usuário ${gminLimpo} (${novoUsuarioRole}) cadastrado! Código de Ativação (${codigoAtivacao}) enviado para ${emailLimpo}.`
          : `Usuário ${gminLimpo} (${novoUsuarioRole}) cadastrado! E-mail com o Código de Ativação (${codigoAtivacao}) preparado para ${emailLimpo}.`,
      });
      carregarUsuariosCadastrados();
    } catch (err) {
      setConviteAdminFeedback({
        tipo: 'erro',
        texto: `Erro ao cadastrar usuário: ${err?.message || 'verifique a função RPC no Supabase.'}`,
      });
    } finally {
      setEnviandoConviteAdmin(false);
    }
  };

  const handleConfirmarCriacaoSenhaAdmin = async (e) => {
    e.preventDefault();
    setAtivacaoFeedback(null);

    const gminLimpo = sanitizeText(ativacaoGmin, 30).toUpperCase();
    const codigoLimpo = sanitizeText(ativacaoCodigo, 64);

    if (!gminLimpo || !codigoLimpo) {
      setAtivacaoFeedback({ tipo: 'erro', texto: 'Informe seu GMIN e o código/token recebido no e-mail.' });
      return;
    }
    if (ativacaoNovaSenha.length < 8) {
      setAtivacaoFeedback({ tipo: 'erro', texto: 'A nova senha deve ter no mínimo 8 caracteres.' });
      return;
    }
    if (ativacaoNovaSenha !== ativacaoConfirmarSenha) {
      setAtivacaoFeedback({ tipo: 'erro', texto: 'A confirmação de senha não confere.' });
      return;
    }

    setSalvandoNovaSenha(true);
    try {
      const ok = await supabaseRpcDefinirSenhaAdmin({
        p_gmin: gminLimpo,
        p_token: codigoLimpo,
        p_nova_senha: ativacaoNovaSenha,
      });

      if (ok === true) {
        setAtivacaoFeedback({
          tipo: 'sucesso',
          texto: 'Senha criada com sucesso! Volte ao login e entre com seu GMIN e nova senha.',
        });
        setAtivacaoCodigo('');
        setAtivacaoNovaSenha('');
        setAtivacaoConfirmarSenha('');
      } else {
        setAtivacaoFeedback({
          tipo: 'erro',
          texto: 'GMIN ou código de ativação inválido ou já utilizado.',
        });
      }
    } catch {
      setAtivacaoFeedback({
        tipo: 'erro',
        texto: 'Erro ao registrar nova senha no servidor.',
      });
    } finally {
      setSalvandoNovaSenha(false);
    }
  };

  const carregarUsuariosCadastrados = async () => {
    if (isSandboxMode) {
      setCarregandoUsuarios(false);
      return;
    }
    setCarregandoUsuarios(true);
    setErroUsuarios('');
    try {
      const rows = await supabaseRpcListarUsuariosSeguros();
      const lista = (rows || []).map((r, idx) => ({
        id: `usr-${r.gmin || idx}-${idx}`,
        gmin: sanitizeText(r.gmin, 30).toUpperCase(),
        email: sanitizeText(r.email, 120).toLowerCase(),
        cargo: sanitizeText(r.cargo || 'OPERADOR', 30).toUpperCase(),
        senhaAtiva: Boolean(r.senha_ativa),
      }));
      setUsuariosCadastrados(lista);
    } catch {
      setErroUsuarios('Não foi possível carregar a lista de usuários cadastrados.');
    } finally {
      setCarregandoUsuarios(false);
    }
  };

  const handleExcluirUsuario = async (gminAlvo) => {
    if (isVisitante) return;
    const gminLimpo = sanitizeText(gminAlvo, 30).toUpperCase();
    if (!gminLimpo || gminLimpo === loginGmin) return;

    const usuarioAlvoObj = usuariosCadastrados.find((u) => u.gmin === gminLimpo);
    const cargoAlvo = sanitizeText(usuarioAlvoObj?.cargo || '', 30).toUpperCase();
    if ((cargoAlvo === 'GESTAO' || cargoAlvo === 'DEV') && userRole !== 'dev') {
      registrarLogSistema({
        modulo: 'USUÁRIOS',
        acao: 'BLOQUEIO_PERMISSAO_EXCLUSAO',
        detalhes: `Tentativa bloqueada de remover o usuário ${gminLimpo} (${cargoAlvo}) sem perfil DEV.`,
        nivel: 'critico',
      });
      setErroUsuarios('Apenas usuários com perfil DEV podem remover contas de GESTAO ou DEV.');
      setConfirmandoExclusaoGmin(null);
      return;
    }

    if (isSandboxMode) {
      registrarLogSistema({
        modulo: 'USUÁRIOS',
        acao: 'EXCLUSAO_USUARIO',
        detalhes: `Usuário GMIN ${gminLimpo}${cargoAlvo ? ` (${cargoAlvo})` : ''} removido nesta sessão.`,
        nivel: 'critico',
      });
      setUsuariosCadastrados((prev) => prev.filter((u) => u.gmin !== gminLimpo));
      setConfirmandoExclusaoGmin(null);
      setConviteAdminFeedback({
        tipo: 'sucesso',
        texto: `Usuário GMIN ${gminLimpo} removido nesta sessão.`,
      });
      return;
    }

    setExcluindoGmin(gminLimpo);
    setErroUsuarios('');
    try {
      await supabaseRpcExcluirUsuario({ p_gmin: gminLimpo });
      registrarLogSistema({
        modulo: 'USUÁRIOS',
        acao: 'EXCLUSAO_USUARIO',
        detalhes: `Usuário GMIN ${gminLimpo}${cargoAlvo ? ` (${cargoAlvo})` : ''} removido do sistema.`,
        nivel: 'critico',
      });
      setUsuariosCadastrados((prev) => prev.filter((u) => u.gmin !== gminLimpo));
      setConfirmandoExclusaoGmin(null);
      setConviteAdminFeedback({
        tipo: 'sucesso',
        texto: `Usuário GMIN ${gminLimpo} removido com sucesso.`,
      });
    } catch (err) {
      setErroUsuarios(`Erro ao excluir usuário: ${err?.message || 'verifique a função RPC no Supabase.'}`);
    } finally {
      setExcluindoGmin(null);
    }
  };

  useEffect(() => {
    if (userRole && userRole !== 'dev' && (novoUsuarioRole === 'GESTAO' || novoUsuarioRole === 'DEV')) {
      setNovoUsuarioRole('OPERADOR');
    }
    if (isSandboxMode) return;
    if (
      isAuthenticated &&
      (userRole === 'gestao_pintura' || userRole === 'dev') &&
      currentView === 'usuarios_lista'
    ) {
      carregarUsuariosCadastrados();
    }
    if (isAuthenticated && userRole === 'dev' && currentView === 'logs') {
      carregarLogsSistema();
    }
  }, [isAuthenticated, userRole, currentView, isSandboxMode]);

  useEffect(() => {
    if (!conviteAdminFeedback) return;
    const timer = setTimeout(() => {
      setConviteAdminFeedback(null);
    }, 8000);
    return () => clearTimeout(timer);
  }, [conviteAdminFeedback]);

  const handleCadastrarPeca = async (e) => {
    e.preventDefault();
    if (isVisitante) {
      setCadastroFeedback({
        tipo: 'erro',
        texto: 'Modo Visitante: você está apenas visualizando e não pode fazer novos cadastros.',
      });
      return;
    }
    const pnLimpo = partNumberInput.replace(/\D/g, '');
    const qtd = parseInt(quantidadeInput, 10);

    if (pnLimpo.length !== 8) {
      setCadastroFeedback({ tipo: 'erro', texto: 'O Part Number deve conter exatamente 8 dígitos numéricos.' });
      return;
    }
    if (!qtd || qtd <= 0) {
      setCadastroFeedback({ tipo: 'erro', texto: 'Informe uma quantidade válida maior que zero.' });
      return;
    }

    const agora = new Date();
    const dataHoraFormatada = `${formatarDataBr(agora)} ${formatarHoraBr(agora)}`;
    const novoItem = {
      id: `fila-${Date.now()}`,
      partNumber: pnLimpo,
      quantidade: qtd,
      dataHora: dataHoraFormatada,
      status: 'Aguardando Pintura',
      isRetrabalho: false,
      motivoRetrabalho: '',
      imagem: catalogoDb[pnLimpo]?.imagem || '',
    };

    setPartNumberInput('');
    setQuantidadeInput('');

    if (isSandboxMode) {
      setFilaPecas((prev) => [...prev, novoItem]);
      registrarLogSistema({
        modulo: 'FILA FIFO',
        acao: 'CADASTRO_LOTE',
        detalhes: `Lote P/N ${pnLimpo} (${qtd} un.) lançado na Fila FIFO (sessão).`,
        nivel: 'sucesso',
      });
      setCadastroFeedback({
        tipo: 'sucesso',
        texto: `Part Number ${pnLimpo} (${qtd} un.) adicionado na Fila FIFO desta sessão!`,
      });
      return;
    }

    try {
      await supabaseInsertBaseFila({
        ID: novoItem.id,
        'PART NUMBER': novoItem.partNumber,
        QUANTIDADE: novoItem.quantidade,
        DATA_HORA: novoItem.dataHora,
        STATUS: novoItem.status,
        IS_RETRABALHO: false,
        MOTIVO_RETRABALHO: '',
        CRIADO_EM: agora.toISOString(),
      });
      await carregarFilaFifoSupabase();
      registrarLogSistema({
        modulo: 'FILA FIFO',
        acao: 'CADASTRO_LOTE',
        detalhes: `Lote P/N ${pnLimpo} (${qtd} un.) lançado na Fila FIFO.`,
        nivel: 'sucesso',
      });
      setCadastroFeedback({
        tipo: 'sucesso',
        texto: `Part Number ${pnLimpo} (${qtd} un.) salvo na Fila FIFO do banco de dados!`,
      });
    } catch (err) {
      setFilaPecas((prev) => [...prev, novoItem]);
      setCadastroFeedback({
        tipo: 'erro',
        texto: `Adicionado na tela, mas houve erro ao salvar na Base_FilaFIFO: ${err?.message || 'verifique a tabela no Supabase.'}`,
      });
    }
  };

  const handleImprimirETransferirFila = async (itemId) => {
    if (isVisitante) return;
    const item = filaPecas.find((f) => f.id === itemId);
    if (!item) return;

    const agora = new Date();
    const validade = new Date(agora);
    validade.setDate(validade.getDate() + 30);

    const dataPinturaStr = formatarDataBr(agora);
    const horaPinturaStr = formatarHoraBr(agora);
    const dataIsoBanco = agora.toISOString();

    if (isSandboxMode) {
      const maiorCodigoLocal = pecasPintadas.reduce((maxVal, reg) => {
        const num = parseInt(String(reg.codigo || '').replace(/\D/g, ''), 10) || 0;
        return num > maxVal ? num : maxVal;
      }, 0);
      const proximoSeqLocal = String(maiorCodigoLocal + 1).padStart(5, '0');
      const novaPintadaLocal = {
        id: `pint-${Date.now()}`,
        codigo: proximoSeqLocal,
        partNumber: item.partNumber,
        quantidade: item.quantidade,
        dataPintura: dataPinturaStr,
        horaPintura: horaPinturaStr,
        dataValidade: formatarDataBr(validade),
        impresso: true,
        statusAlocacao: 'apta',
        quantidadeSeparada: item.quantidade,
        alocacao: '',
      };
      setFilaPecas((prev) => prev.filter((f) => f.id !== itemId));
      setPecasPintadas((prev) => [novaPintadaLocal, ...prev]);
      registrarLogSistema({
        modulo: 'FILA FIFO',
        acao: 'IMPRESSAO_TRANSFERENCIA',
        detalhes: `Etiqueta #${proximoSeqLocal} (P/N ${item.partNumber} • ${item.quantidade} un.) impressa e transferida para o Histórico (sessão).`,
        nivel: 'sucesso',
      });
      setFilaPrintFeedback({
        tipo: 'sucesso',
        texto: `Etiqueta #${proximoSeqLocal} (P/N ${item.partNumber} • ${item.quantidade} un.) gerada nesta sessão!`,
      });
      setTimeout(() => setFilaPrintFeedback(null), 7000);
      return;
    }

    let listaAtualBanco = pecasPintadas;
    try {
      const rowsAtuais = await supabaseSelectBaseHist();
      if (Array.isArray(rowsAtuais) && rowsAtuais.length > 0) {
        listaAtualBanco = rowsAtuais.map((r) => ({
          codigo: String(r['CODIGO'] ?? r['codigo'] ?? '0'),
        }));
      }
    } catch {}

    const maiorCodigoNum = listaAtualBanco.reduce((maxVal, reg) => {
      const num = parseInt(String(reg.codigo || '').replace(/\D/g, ''), 10) || 0;
      return num > maxVal ? num : maxVal;
    }, 0);

    const proximoSeq = String(maiorCodigoNum + 1).padStart(5, '0');
    const novaPintada = {
      id: `pint-${Date.now()}`,
      codigo: proximoSeq,
      partNumber: item.partNumber,
      quantidade: item.quantidade,
      dataPintura: dataPinturaStr,
      horaPintura: horaPinturaStr,
      dataValidade: formatarDataBr(validade),
      impresso: true,
      statusAlocacao: 'apta',
      quantidadeSeparada: item.quantidade,
      alocacao: '',
    };

    try {
      await supabaseInsertBaseHist({
        CODIGO: novaPintada.codigo,
        'PART NUMBER': novaPintada.partNumber,
        QUANTIDADE: novaPintada.quantidade,
        DATA: dataIsoBanco,
        ALOCACAO: '',
        STATUS: 'apta',
        QUANTIDADE_SEPARADA: novaPintada.quantidade,
      });

      try {
        await supabaseDeleteBaseFilaById(itemId);
      } catch {}

      setFilaPecas((prev) => prev.filter((f) => f.id !== itemId));
      await carregarHistoricoSupabase();
      registrarLogSistema({
        modulo: 'FILA FIFO',
        acao: 'IMPRESSAO_TRANSFERENCIA',
        detalhes: `Etiqueta #${proximoSeq} (P/N ${item.partNumber} • ${item.quantidade} un.) impressa e transferida para o Histórico.`,
        nivel: 'sucesso',
      });
      setFilaPrintFeedback({
        tipo: 'sucesso',
        texto: `Etiqueta #${proximoSeq} (P/N ${item.partNumber} • ${item.quantidade} un.) salva no banco de dados!`,
      });
    } catch (err) {
      setFilaPecas((prev) => prev.filter((f) => f.id !== itemId));
      setPecasPintadas((prev) => [novaPintada, ...prev]);
      setFilaPrintFeedback({
        tipo: 'erro',
        texto: `Erro ao salvar no Supabase (Base_Hist): ${err?.message || 'verifique as políticas RLS de INSERT/UPDATE.'}`,
      });
    }
    setTimeout(() => setFilaPrintFeedback(null), 7000);
  };

  const handleExcluirItemFila = async (itemId) => {
    if (isVisitante) return;
    const item = filaPecas.find((f) => f.id === itemId);
    if (!item) return;
    setFilaPecas((prev) => prev.filter((f) => f.id !== itemId));
    setConfirmandoExclusaoFilaId(null);
    if (!isSandboxMode) {
      try {
        await supabaseDeleteBaseFilaById(itemId);
      } catch {}
    }
    registrarLogSistema({
      modulo: 'FILA FIFO',
      acao: 'EXCLUSAO_LOTE_FILA',
      detalhes: `Lote P/N ${item.partNumber} (${item.quantidade} un.) removido da Fila FIFO.`,
      nivel: 'alerta',
    });
    setFilaPrintFeedback(`Lote P/N ${item.partNumber} (${item.quantidade} un.) removido da Fila FIFO.`);
    setTimeout(() => setFilaPrintFeedback(null), 4500);
  };

  const handleAtualizarEquipamentos = () => {
    const agrupado = {};
    for (const item of filaPecas) {
      const info = catalogoDb[item.partNumber] || {
        descricao: 'PEÇA NÃO CATALOGADA',
        modelo: 'PADRÃO',
        equipamento: 'RACK PADRÃO',
        qtdEquipamento: '1',
      };
      if (!agrupado[item.partNumber]) {
        agrupado[item.partNumber] = {
          partNumber: item.partNumber,
          descricao: info.descricao,
          modelo: info.modelo,
          equipamento: info.equipamento || 'RACK PADRÃO',
          qtdEquipamento: info.qtdEquipamento || '1',
          totalPecas: 0,
        };
      }
      agrupado[item.partNumber].totalPecas += item.quantidade;
    }

    const lista = Object.values(agrupado).map((reg) => {
      const cap = Math.max(1, parseInt(reg.qtdEquipamento, 10) || 1);
      return {
        ...reg,
        racksNecessarios: Math.ceil(reg.totalPecas / cap),
      };
    });

    setEquipamentosSnapshot(lista);
    setUltimaAtualizacaoEquipamentos(formatarHoraBr(new Date()));
  };

  const handleRegistrarMovimentacaoPeca = async (e) => {
    e.preventDefault();
    if (isVisitante) return;
    setMovFeedback(null);

    if (!movItemArrastado) {
      setMovFeedback({ tipo: 'erro', texto: 'Arraste ou selecione uma peça da lista do Histórico acima.' });
      return;
    }

    const pnLimpo = sanitizePartNumber(movItemArrastado.partNumber);
    const qtd = parseInt(movQtdInput, 10);
    const localLimpo = sanitizeText(movLocalInput, 80).toUpperCase();
    const obsLimpa = sanitizeText(movObsInput, 160);

    if (pnLimpo.length !== 8) {
      setMovFeedback({ tipo: 'erro', texto: 'Part Number inválido.' });
      return;
    }
    if (!qtd || qtd <= 0 || qtd > movItemArrastado.quantidade) {
      setMovFeedback({
        tipo: 'erro',
        texto: `Informe uma quantidade válida entre 1 e ${movItemArrastado.quantidade} un.`,
      });
      return;
    }
    if (!localLimpo) {
      setMovFeedback({ tipo: 'erro', texto: 'Informe a localização exata onde a peça será posicionada.' });
      return;
    }

    const agora = new Date();
    const novoRegistro = {
      id: `mov-${Date.now()}`,
      historicoId: movItemArrastado.id,
      codigo: movItemArrastado.codigo,
      partNumber: pnLimpo,
      quantidade: qtd,
      quantidadeTotalLote: movItemArrastado.quantidade,
      localExato: localLimpo,
      status: movStatusInput,
      observacao: obsLimpa,
      ultimaAtualizacao: `${formatarDataBr(agora)} ${formatarHoraBr(agora)}`,
    };

    setMovimentacoesPecas((prev) => {
      const semAnterior = prev.filter((m) => m.historicoId !== movItemArrastado.id && m.codigo !== movItemArrastado.codigo);
      return [novoRegistro, ...semAnterior];
    });

    setPecasPintadas((prev) =>
      prev.map((p) =>
        p.id === movItemArrastado.id || p.codigo === movItemArrastado.codigo
          ? {
              ...p,
              alocacao: localLimpo,
              statusAlocacao: movStatusInput,
              quantidadeSeparada: qtd,
            }
          : p
      )
    );

    const codigoAlvo = movItemArrastado.codigo;
    setMovItemArrastado(null);
    setMovPnInput('');
    setMovQtdInput('');
    setMovLocalInput('');
    setMovStatusInput('apta');
    setMovObsInput('');

    if (isSandboxMode) {
      registrarLogSistema({
        modulo: 'LOCAL & STATUS',
        acao: 'REGISTRO_ALOCACAO',
        detalhes: `Lote #${codigoAlvo} (P/N ${pnLimpo} • ${qtd} un.) alocado em "${localLimpo}" com status ${movStatusInput.toUpperCase()} (sessão).`,
        nivel: movStatusInput === 'confinamento' ? 'alerta' : 'sucesso',
      });
      setMovFeedback({
        tipo: 'sucesso',
        texto: `Lote #${codigoAlvo} (P/N ${pnLimpo} • ${qtd} un.) atualizado em "${localLimpo}" nesta sessão.`,
      });
      return;
    }

    try {
      await supabaseUpdateBaseHistByCodigo(codigoAlvo, {
        ALOCACAO: localLimpo,
        STATUS: movStatusInput,
        QUANTIDADE_SEPARADA: qtd,
      });
      registrarLogSistema({
        modulo: 'LOCAL & STATUS',
        acao: 'REGISTRO_ALOCACAO',
        detalhes: `Lote #${codigoAlvo} (P/N ${pnLimpo} • ${qtd} un.) alocado em "${localLimpo}" com status ${movStatusInput.toUpperCase()}.`,
        nivel: movStatusInput === 'confinamento' ? 'alerta' : 'sucesso',
      });
      setMovFeedback({
        tipo: 'sucesso',
        texto: `Lote #${codigoAlvo} (P/N ${pnLimpo} • ${qtd} un.) salvo na Base_Hist em "${localLimpo}".`,
      });
    } catch (err) {
      setMovFeedback({
        tipo: 'erro',
        texto: `Atualizado na tela, mas houve aviso na Base_Hist: ${err?.message || 'verifique política UPDATE e as novas colunas.'}`,
      });
    }
  };

  const handleSelecionarPecaParaMovimentacao = (pecaHist) => {
    if (!pecaHist) return;
    const existente = movimentacoesPecas.find(
      (m) => m.historicoId === pecaHist.id || m.codigo === pecaHist.codigo
    );
    setMovFeedback(null);
    setMovItemArrastado(pecaHist);
    setMovPnInput(pecaHist.partNumber);
    setMovQtdInput(String(existente ? existente.quantidade : pecaHist.quantidade));
    setMovLocalInput(existente && existente.localExato !== 'A DEFINIR' ? existente.localExato : '');
    setMovStatusInput(existente ? existente.status : 'apta');
    setMovObsInput(existente ? existente.observacao : '');
  };

  const handleAtualizarLocalExato = async (itemId) => {
    if (isVisitante) return;
    const localLimpo = sanitizeText(novoLocalTemp, 80).toUpperCase();
    if (!localLimpo) return;
    const agora = new Date();
    const alvo = movimentacoesPecas.find((item) => item.id === itemId);

    setMovimentacoesPecas((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              localExato: localLimpo,
              ultimaAtualizacao: `${formatarDataBr(agora)} ${formatarHoraBr(agora)}`,
            }
          : item
      )
    );
    if (alvo?.codigo) {
      setPecasPintadas((prev) =>
        prev.map((p) => (p.codigo === alvo.codigo ? { ...p, alocacao: localLimpo } : p))
      );
      if (!isSandboxMode) {
        try {
          await supabaseUpdateBaseHistByCodigo(alvo.codigo, { ALOCACAO: localLimpo });
        } catch {}
      }
    }
    setEditandoLocalId(null);
    setNovoLocalTemp('');
  };

  const handleAlterarStatusIntegridade = async (itemId, novoStatus) => {
    if (isVisitante) return;
    const agora = new Date();
    const alvo = movimentacoesPecas.find((item) => item.id === itemId);

    setMovimentacoesPecas((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              status: novoStatus,
              ultimaAtualizacao: `${formatarDataBr(agora)} ${formatarHoraBr(agora)}`,
            }
          : item
      )
    );
    if (alvo?.codigo) {
      setPecasPintadas((prev) =>
        prev.map((p) => (p.codigo === alvo.codigo ? { ...p, statusAlocacao: novoStatus } : p))
      );
      if (!isSandboxMode) {
        try {
          await supabaseUpdateBaseHistByCodigo(alvo.codigo, { STATUS: novoStatus });
        } catch {}
      }
    }
  };

  const handleExcluirGrupoHistorico = async (partNumber) => {
    if (isVisitante) return;
    if (isSandboxMode) {
      registrarLogSistema({
        modulo: 'HISTÓRICO',
        acao: 'EXCLUSAO_GRUPO_PN',
        detalhes: `Todos os registros do Part Number ${partNumber} foram excluídos do Histórico (sessão).`,
        nivel: 'critico',
      });
      setPecasPintadas((prev) => prev.filter((p) => p.partNumber !== partNumber));
      setMovimentacoesPecas((prev) => prev.filter((m) => m.partNumber !== partNumber));
      setConfirmandoExclusaoHist(null);
      setHistoricoFeedback({
        tipo: 'sucesso',
        texto: `Todos os registros do P/N ${partNumber} foram removidos do histórico desta sessão.`,
      });
      setTimeout(() => setHistoricoFeedback(null), 4000);
      return;
    }

    const chaveGrupo = `pn:${partNumber}`;
    setExcluindoHistId(chaveGrupo);
    setHistoricoFeedback(null);
    try {
      await supabaseDeleteBaseHistByPartNumber(partNumber);
      registrarLogSistema({
        modulo: 'HISTÓRICO',
        acao: 'EXCLUSAO_GRUPO_PN',
        detalhes: `Todos os registros do Part Number ${partNumber} foram excluídos do Histórico.`,
        nivel: 'critico',
      });
      setPecasPintadas((prev) => prev.filter((p) => p.partNumber !== partNumber));
      setConfirmandoExclusaoHist(null);
      setHistoricoFeedback({
        tipo: 'sucesso',
        texto: `Todos os registros do P/N ${partNumber} foram removidos do histórico.`,
      });
    } catch (err) {
      setPecasPintadas((prev) => prev.filter((p) => p.partNumber !== partNumber));
      setConfirmandoExclusaoHist(null);
      setHistoricoFeedback({
        tipo: 'erro',
        texto: `Removido localmente (aviso Base_Hist: ${err?.message || 'verifique permissão DELETE'}).`,
      });
    } finally {
      setExcluindoHistId(null);
      setTimeout(() => setHistoricoFeedback(null), 4000);
    }
  };

  const toggleExpandirHistoricoPn = (partNumber) => {
    setExpandedHistoricoPns((prev) => ({
      ...prev,
      [partNumber]: !prev[partNumber],
    }));
  };

  const handleExcluirItemHistorico = async (item) => {
    if (isVisitante || !item) return;
    if (isSandboxMode) {
      registrarLogSistema({
        modulo: 'HISTÓRICO',
        acao: 'EXCLUSAO_ETIQUETA',
        detalhes: `Etiqueta #${item.codigo} (P/N ${item.partNumber} • ${item.quantidade} un.) excluída do Histórico (sessão).`,
        nivel: 'critico',
      });
      setPecasPintadas((prev) => prev.filter((p) => p.id !== item.id && p.codigo !== item.codigo));
      setMovimentacoesPecas((prev) => prev.filter((m) => m.historicoId !== item.id && m.codigo !== item.codigo));
      setConfirmandoExclusaoHist(null);
      setHistoricoFeedback({
        tipo: 'sucesso',
        texto: `Etiqueta #${item.codigo} (P/N ${item.partNumber}) removida do histórico desta sessão.`,
      });
      setTimeout(() => setHistoricoFeedback(null), 4000);
      return;
    }

    setExcluindoHistId(item.id);
    setHistoricoFeedback(null);
    try {
      await supabaseDeleteBaseHistByCodigo(item.codigo);
      registrarLogSistema({
        modulo: 'HISTÓRICO',
        acao: 'EXCLUSAO_ETIQUETA',
        detalhes: `Etiqueta #${item.codigo} (P/N ${item.partNumber} • ${item.quantidade} un.) excluída do Histórico.`,
        nivel: 'critico',
      });
      setPecasPintadas((prev) => prev.filter((p) => p.id !== item.id && p.codigo !== item.codigo));
      setConfirmandoExclusaoHist(null);
      setHistoricoFeedback({
        tipo: 'sucesso',
        texto: `Etiqueta #${item.codigo} (P/N ${item.partNumber}) removida do histórico.`,
      });
    } catch (err) {
      setPecasPintadas((prev) => prev.filter((p) => p.id !== item.id && p.codigo !== item.codigo));
      setConfirmandoExclusaoHist(null);
      setHistoricoFeedback({
        tipo: 'erro',
        texto: `Removido localmente (aviso Base_Hist: ${err?.message || 'verifique permissão DELETE'}).`,
      });
    } finally {
      setExcluindoHistId(null);
      setTimeout(() => setHistoricoFeedback(null), 4000);
    }
  };

  const handleExportarHistoricoExcel = () => {
    const linhasCsv = [
      ['CODIGO', 'PART NUMBER', 'DESCRICAO', 'MODELO', 'QUANTIDADE', 'DATA', 'HORA', 'STATUS', 'ALOCACAO', 'QTD_SEPARADA'].join(';'),
      ...historicoFiltrado.map((item) => {
        const info = catalogoDb[item.partNumber] || {};
        const movReg = movimentacoesPecas.find(
          (m) => m.historicoId === item.id || m.codigo === item.codigo
        );
        return [
          item.codigo,
          item.partNumber,
          `"${(info.descricao || 'PECA NAO CATALOGADA').replace(/"/g, '""')}"`,
          `"${(info.modelo || 'PADRAO').replace(/"/g, '""')}"`,
          item.quantidade,
          item.dataPintura,
          item.horaPintura,
          movReg?.status === 'confinamento' ? 'EM CONFINAMENTO' : 'APTA',
          `"${(movReg?.localExato || item.alocacao || '').replace(/"/g, '""')}"`,
          movReg?.quantidade ?? item.quantidadeSeparada ?? item.quantidade,
        ].join(';');
      }),
    ].join('\n');

    const blob = new Blob(['\uFEFF' + linhasCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `historico_producao_${hojeBr.replace(/\//g, '-')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const pecaAvulsa = useMemo(() => {
    const pnLimpo = sanitizePartNumber(avulsaPn);
    if (pnLimpo.length !== 8) return null;
    const agora = new Date();
    const qtdCopias = Math.max(1, parseInt(avulsaQtd, 10) || 1);
    return {
      codigo: String(pecasPintadas.length + 1).padStart(5, '0'),
      partNumber: pnLimpo,
      quantidade: qtdCopias,
      dataImpressao: formatarDataBr(agora),
      horaAmPm: formatarHoraAmPm(agora),
    };
  }, [avulsaPn, avulsaQtd, pecasPintadas.length]);

  const zplCode = useMemo(() => {
    if (!pecaAvulsa) {
      return '^XA\n^CI28\n^FO50,50^A0N,30,30^FDAguardando Part Number de 8 digitos...^FS\n^XZ';
    }
    const info = catalogoDb[pecaAvulsa.partNumber] || {
      descricao: 'PECA NAO CATALOGADA',
      modelo: 'PADRAO',
      descLinha2: '',
    };
    return `^XA
^CI28
^FT088,130^A0B,020,020^FD${pecaAvulsa.dataImpressao}^FS
^FT115,130^A0B,020,020^FD${pecaAvulsa.horaAmPm}^FS
^FT142,130^A0B,020,020^FDCOD:${pecaAvulsa.codigo}^FS
^FO005,080^B3B,N,050,N^FD${pecaAvulsa.partNumber}^FS
^FT098,470^A0B,035,035^FDP/N# ^FS
^FT098,390^A0B,050,057^FD${pecaAvulsa.partNumber}^FS
^FT140,470^A0B,025,025^FDQuant/Cant/Qty:^FS
^FT140,300^A0B,050,057^FD1^FS
^FT167,470^A0B,022,022^FD${info.descricao}^FS
^FT188,470^A0B,022,022^FD${info.modelo}^FS
^FT210,470^A0B,022,022^FD${info.descLinha2 || ''}^FS
^PQ${pecaAvulsa.quantidade}^FS
^XZ`;
  }, [pecaAvulsa, catalogoDb]);

  const handleConfirmarImpressao = () => {
    if (isVisitante || !pecaAvulsa) return;
    registrarLogSistema({
      modulo: 'IMPRESSÃO ZPL',
      acao: 'IMPRESSAO_AVULSA',
      detalhes: `Etiqueta avulsa P/N ${pecaAvulsa.partNumber} (${pecaAvulsa.quantidade} cópia(s)) enviada para impressão.`,
      nivel: 'info',
    });
    setPrintSuccessMsg(
      `Etiqueta avulsa P/N ${pecaAvulsa.partNumber} (${pecaAvulsa.quantidade} cópia(s)) enviada para impressão!`
    );
    setTimeout(() => setPrintSuccessMsg(null), 4000);
  };

  const handleCopiarZpl = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(zplCode);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = zplCode;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopiadoZpl(true);
      setTimeout(() => setCopiadoZpl(false), 2500);
    } catch {}
  };

  const historicoFiltrado = useMemo(() => {
    const termo = buscaHistorico.toLowerCase().trim();
    const filtrado = pecasPintadas.filter((p) => {
      const desc = (catalogoDb[p.partNumber]?.descricao || '').toLowerCase();
      return (
        p.partNumber.toLowerCase().includes(termo) ||
        p.codigo.toLowerCase().includes(termo) ||
        desc.includes(termo)
      );
    });

    return [...filtrado].sort((a, b) => {
      if (ordenacaoHistorico === 'maior_qtd') return b.quantidade - a.quantidade;
      if (ordenacaoHistorico === 'menor_qtd') return a.quantidade - b.quantidade;
      if (ordenacaoHistorico === 'antigos') return a.codigo.localeCompare(b.codigo);
      return b.codigo.localeCompare(a.codigo);
    });
  }, [pecasPintadas, buscaHistorico, ordenacaoHistorico, catalogoDb]);

  const historicoAgrupado = useMemo(() => {
    const gruposMap = new Map();

    for (const item of historicoFiltrado) {
      if (!gruposMap.has(item.partNumber)) {
        gruposMap.set(item.partNumber, {
          partNumber: item.partNumber,
          totalQuantidade: 0,
          itens: [],
          codigoMaisRecente: item.codigo,
          codigoMaisAntigo: item.codigo,
          ultimaDataHora: `${item.dataPintura} • ${item.horaPintura}`,
        });
      }
      const grupo = gruposMap.get(item.partNumber);
      grupo.totalQuantidade += item.quantidade;
      grupo.itens.push(item);
      if (item.codigo.localeCompare(grupo.codigoMaisRecente) > 0) {
        grupo.codigoMaisRecente = item.codigo;
        grupo.ultimaDataHora = `${item.dataPintura} • ${item.horaPintura}`;
      }
      if (item.codigo.localeCompare(grupo.codigoMaisAntigo) < 0) {
        grupo.codigoMaisAntigo = item.codigo;
      }
    }

    const listaGrupos = Array.from(gruposMap.values()).map((grupo) => {
      let totalConfinado = 0;
      let lotesConfinados = 0;
      for (const item of grupo.itens) {
        const movReg = movimentacoesPecas.find(
          (m) => m.historicoId === item.id || m.codigo === item.codigo
        );
        if (movReg?.status === 'confinamento') {
          totalConfinado += Math.min(item.quantidade, movReg.quantidade || item.quantidade);
          lotesConfinados += 1;
        }
      }
      return {
        ...grupo,
        totalConfinado,
        lotesConfinados,
        temConfinamento: lotesConfinados > 0,
      };
    });

    return listaGrupos.sort((a, b) => {
      if (ordenacaoHistorico === 'maior_qtd') return b.totalQuantidade - a.totalQuantidade;
      if (ordenacaoHistorico === 'menor_qtd') return a.totalQuantidade - b.totalQuantidade;
      if (ordenacaoHistorico === 'antigos') return a.codigoMaisAntigo.localeCompare(b.codigoMaisAntigo);
      return b.codigoMaisRecente.localeCompare(a.codigoMaisRecente);
    });
  }, [historicoFiltrado, ordenacaoHistorico, movimentacoesPecas]);

  const temFiltroDataAtivo = Boolean(filtroDataUnica || (filtroDataInicio && filtroDataFim));

  const calcularElpoPeca = (peca) => {
    const pnNorm = sanitizePartNumber(peca.partNumber).padStart(8, '0');
    const info = catalogoDb[peca.partNumber] || catalogoDb[pnNorm];
    const metragemUnit = Number(info?.metragem) || 0;
    return Number((peca.quantidade * metragemUnit).toFixed(3));
  };

  const dadosGrafico = useMemo(() => {
    if (filtroDataUnica) {
      const dataBrAlvo = isoParaBr(filtroDataUnica);
      const horasTurno = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];
      return horasTurno.map((horaLabel) => {
        const prefixoHora = horaLabel.slice(0, 2);
        const pecasHora = pecasPintadas.filter(
          (p) => p.dataPintura === dataBrAlvo && p.horaPintura.startsWith(prefixoHora)
        );
        const saidaHora = pecasHora.reduce((acc, cur) => acc + cur.quantidade, 0);
        const elpoHora = Number(
          pecasHora.reduce((acc, cur) => acc + calcularElpoPeca(cur), 0).toFixed(2)
        );
        return { label: horaLabel, elpo: elpoHora, saida: saidaHora };
      });
    }

    if (filtroDataInicio && filtroDataFim) {
      const mapaDias = {};
      const inicio = new Date(`${filtroDataInicio}T00:00:00`);
      const fim = new Date(`${filtroDataFim}T00:00:00`);
      const cursor = new Date(inicio);
      let guard = 0;
      while (cursor <= fim && guard < 62) {
        const br = formatarDataBr(cursor);
        mapaDias[br] = { label: br.slice(0, 5), elpo: 0, saida: 0 };
        cursor.setDate(cursor.getDate() + 1);
        guard++;
      }

      pecasPintadas.forEach((p) => {
        if (mapaDias[p.dataPintura]) {
          mapaDias[p.dataPintura].saida += p.quantidade;
          mapaDias[p.dataPintura].elpo = Number(
            (mapaDias[p.dataPintura].elpo + calcularElpoPeca(p)).toFixed(2)
          );
        }
      });

      return Object.values(mapaDias);
    }

    if (periodoGrafico === 'diario') {
      const horasTurno = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];
      return horasTurno.map((horaLabel) => {
        const prefixoHora = horaLabel.slice(0, 2);
        const pecasHora = pecasPintadas.filter(
          (p) => p.dataPintura === hojeBr && p.horaPintura.startsWith(prefixoHora)
        );
        const saidaHora = pecasHora.reduce((acc, cur) => acc + cur.quantidade, 0);
        const elpoHora = Number(
          pecasHora.reduce((acc, cur) => acc + calcularElpoPeca(cur), 0).toFixed(2)
        );
        return { label: horaLabel, elpo: elpoHora, saida: saidaHora };
      });
    }

    if (periodoGrafico === 'semanal') {
      const agora = new Date();
      const diaSemana = agora.getDay(); // 0 = Dom, 1 = Seg, ..., 6 = Sáb
      const diffSegunda = diaSemana === 0 ? -6 : 1 - diaSemana;
      const segundaFeira = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate() + diffSegunda);
      const nomesDias = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];

      return nomesDias.map((nome, idx) => {
        const diaAtual = new Date(
          segundaFeira.getFullYear(),
          segundaFeira.getMonth(),
          segundaFeira.getDate() + idx
        );
        const dataBrDia = formatarDataBr(diaAtual);

        const pecasDia = pecasPintadas.filter((p) => p.dataPintura === dataBrDia);
        const saidaDia = pecasDia.reduce((acc, cur) => acc + cur.quantidade, 0);
        const elpoDia = Number(
          pecasDia.reduce((acc, cur) => acc + calcularElpoPeca(cur), 0).toFixed(2)
        );

        return {
          label: `${nome} (${dataBrDia.slice(0, 5)})`,
          elpo: elpoDia,
          saida: saidaDia,
        };
      });
    }

    if (periodoGrafico === 'mensal') {
      const agora = new Date();
      const mesAtual = agora.getMonth();
      const anoAtual = agora.getFullYear();
      const semanas = [
        { label: 'Sem 1', minDia: 1, maxDia: 7, elpo: 0, saida: 0 },
        { label: 'Sem 2', minDia: 8, maxDia: 14, elpo: 0, saida: 0 },
        { label: 'Sem 3', minDia: 15, maxDia: 21, elpo: 0, saida: 0 },
        { label: 'Sem 4', minDia: 22, maxDia: 31, elpo: 0, saida: 0 },
      ];

      pecasPintadas.forEach((p) => {
        if (!p.dataPintura || !p.dataPintura.includes('/')) return;
        const [dStr, mStr, yStr] = p.dataPintura.split('/');
        const dia = parseInt(dStr, 10);
        const mes = parseInt(mStr, 10) - 1;
        const ano = parseInt(yStr, 10);
        if (mes === mesAtual && ano === anoAtual) {
          const sem = semanas.find((s) => dia >= s.minDia && dia <= s.maxDia);
          if (sem) {
            sem.saida += p.quantidade;
            sem.elpo = Number((sem.elpo + calcularElpoPeca(p)).toFixed(2));
          }
        }
      });

      return semanas.map(({ label, elpo, saida }) => ({ label, elpo, saida }));
    }

    const agora = new Date();
    const anoAtual = agora.getFullYear();
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'].map(
      (label) => ({ label, elpo: 0, saida: 0 })
    );

    pecasPintadas.forEach((p) => {
      if (!p.dataPintura || !p.dataPintura.includes('/')) return;
      const [, mStr, yStr] = p.dataPintura.split('/');
      const mesIdx = parseInt(mStr, 10) - 1;
      const ano = parseInt(yStr, 10);
      if (ano === anoAtual && mesIdx >= 0 && mesIdx < 12) {
        meses[mesIdx].saida += p.quantidade;
        meses[mesIdx].elpo = Number((meses[mesIdx].elpo + calcularElpoPeca(p)).toFixed(2));
      }
    });

    return meses;
  }, [periodoGrafico, filtroDataUnica, filtroDataInicio, filtroDataFim, pecasPintadas, hojeBr, catalogoDb]);

  const maxValorGrafico = useMemo(() => {
    const maior = Math.max(10, ...dadosGrafico.map((d) => Math.max(d.elpo, d.saida)));
    return Math.ceil(maior * 1.15);
  }, [dadosGrafico]);

  const totalSaidaPeriodo = useMemo(() => {
    return dadosGrafico.reduce((acc, item) => acc + item.saida, 0);
  }, [dadosGrafico]);

  const totalElpoPeriodo = useMemo(() => {
    return Number(dadosGrafico.reduce((acc, item) => acc + item.elpo, 0).toFixed(2));
  }, [dadosGrafico]);

  const metaAtualPeriodo = metas[periodoGrafico] || 1200;
  const percentualMeta = Math.min(100, Math.round((totalSaidaPeriodo / Math.max(1, metaAtualPeriodo)) * 100));

  const topPecasPintadas = useMemo(() => {
    const mapa = {};
    pecasPintadas.forEach((p) => {
      if (filtroDataUnica && p.dataPintura !== isoParaBr(filtroDataUnica)) return;
      if (filtroDataInicio && filtroDataFim) {
        const iso = brParaIso(p.dataPintura);
        if (iso < filtroDataInicio || iso > filtroDataFim) return;
      }
      mapa[p.partNumber] = (mapa[p.partNumber] || 0) + p.quantidade;
    });

    return Object.entries(mapa)
      .map(([pn, total]) => ({
        partNumber: pn,
        descricao: catalogoDb[pn]?.descricao || 'PEÇA NÃO CATALOGADA',
        total,
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }, [pecasPintadas, filtroDataUnica, filtroDataInicio, filtroDataFim, catalogoDb]);

  const diasCalendario = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ day: d, iso });
    }
    return cells;
  }, [calendarMonth]);

  const handleSelecionarDiaCalendario = (iso) => {
    if (calendarMode === 'single') {
      setFiltroDataUnica(iso);
      setFiltroDataInicio('');
      setFiltroDataFim('');
      setCalendarOpen(false);
    } else {
      setFiltroDataUnica('');
      if (!filtroDataInicio || (filtroDataInicio && filtroDataFim)) {
        setFiltroDataInicio(iso);
        setFiltroDataFim('');
      } else if (iso < filtroDataInicio) {
        setFiltroDataFim(filtroDataInicio);
        setFiltroDataInicio(iso);
        setCalendarOpen(false);
      } else {
        setFiltroDataFim(iso);
        setCalendarOpen(false);
      }
    }
  };

  const limparFiltroData = () => {
    setFiltroDataUnica('');
    setFiltroDataInicio('');
    setFiltroDataFim('');
  };


  const roleLabelMap = {
    manuseio: `MANUSEIO • ${loginGmin}`,
    operador: `OPERADOR • ${loginGmin}`,
    gestao_pintura: `GESTAO • ${loginGmin}`,
    dev: isSandboxMode ? `VISITANTE • ${loginGmin}` : `DEV • ${loginGmin}`,
  };

  const allOperationalItems = [
    {
      id: 'cadastro',
      label: 'Lançamento de Peças',
      icon: PlusCircle,
      roles: ['operador', 'gestao_pintura', 'dev', 'visitante'],
    },
    {
      id: 'fila',
      label: 'Fila FIFO',
      icon: ListOrdered,
      badge: filaPecas.length,
      roles: ['manuseio', 'operador', 'gestao_pintura', 'dev', 'visitante'],
    },
    {
      id: 'impressao',
      label: 'Impressão ZPL',
      icon: Printer,
      roles: ['operador', 'gestao_pintura', 'dev', 'visitante'],
    },
    {
      id: 'equipamentos',
      label: 'Equipamentos',
      icon: Truck,
      roles: ['manuseio', 'gestao_pintura', 'dev', 'visitante'],
    },
    {
      id: 'movimentacao',
      label: 'Local & Status',
      icon: MapPin,
      badge: movimentacoesPecas.filter((m) => m.status === 'confinamento').length || undefined,
      roles: ['manuseio', 'gestao_pintura', 'dev', 'visitante'],
    },
    {
      id: 'historico',
      label: 'Histórico',
      icon: History,
      badge: pecasPintadas.length,
      roles: ['operador', 'gestao_pintura', 'dev', 'visitante'],
    },
  ];

  const operatorNavItems = allOperationalItems.filter((item) => item.roles.includes(userRole));

  const adminNavItems =
    userRole === 'dev'
      ? [
          { id: 'entrada', label: 'Status Pintura', icon: ArrowDownToLine },
          { id: 'graficos', label: 'Gráficos de Produção', icon: BarChart3 },
          { id: 'usuarios_lista', label: 'Usuários Cadastrados', icon: Users },
          { id: 'logs', label: 'Logs do Sistema', icon: ScrollText },
        ]
      : userRole === 'gestao_pintura' || userRole === 'visitante'
      ? [
          { id: 'entrada', label: 'Status Pintura', icon: ArrowDownToLine },
          { id: 'graficos', label: 'Gráficos de Produção', icon: BarChart3 },
          { id: 'usuarios_lista', label: 'Usuários Cadastrados', icon: Users },
        ]
      : [];

  const ctx = {
    adminNavItems,
    ativacaoCodigo,
    ativacaoConfirmarSenha,
    ativacaoFeedback,
    ativacaoGmin,
    ativacaoNovaSenha,
    avulsaPn,
    avulsaQtd,
    buscaHistorico,
    buscaLogs,
    buscaUsuarios,
    carregandoLogs,
    carregarLogsSistema,
    buscandoPecaLancamento,
    cadastroFeedback,
    calendarMonth,
    calendarOpen,
    calendarRef,
    carregandoUsuarios,
    carregarUsuariosCadastrados,
    catalogoDb,
    confirmandoExclusaoFilaId,
    confirmandoExclusaoGmin,
    confirmandoExclusaoHist,
    conviteAdminFeedback,
    copiadoZpl,
    currentView,
    dadosGrafico,
    diasCalendario,
    editandoLocalId,
    entradasPintura,
    enviandoConviteAdmin,
    equipamentosSnapshot,
    erroLogs,
    erroUsuarios,
    excluindoGmin,
    excluindoHistId,
    expandedHistoricoPns,
    filaPecas,
    filaPrintFeedback,
    filtroCargoUsuarios,
    filtroModuloLogs,
    filtroNivelLogs,
    filtroDataFim,
    filtroDataInicio,
    filtroDataUnica,
    handleAlterarStatusIntegridade,
    handleAtualizarEquipamentos,
    handleAtualizarLocalExato,
    handleCadastrarNovoAdmin,
    handleCadastrarPeca,
    handleConfirmarCriacaoSenhaAdmin,
    handleConfirmarImpressao,
    handleCopiarZpl,
    handleExcluirGrupoHistorico,
    handleExcluirItemFila,
    handleExcluirItemHistorico,
    handleExcluirUsuario,
    handleExportarHistoricoExcel,
    handleExportarLogsCsv,
    handleImprimirETransferirFila,
    handleLoginSubmit,
    handleLogout,
    handleRegistrarMovimentacaoPeca,
    handleSelecionarDiaCalendario,
    handleSelecionarPecaParaMovimentacao,
    historicoAgrupado,
    historicoFeedback,
    hojeBr,
    isAuthenticating,
    isDropZoneActive,
    isLogoHovered,
    isSandboxMode,
    isSidebarCollapsed,
    isSidebarExpanded,
    isSidebarPinned,
    isVisitante,
    isoParaBr,
    limparFiltroData,
    loginError,
    loginGmin,
    loginPassword,
    logsSistema,
    maxValorGrafico,
    metaAtualPeriodo,
    modoCriarSenhaAdmin,
    movBusca,
    movFeedback,
    movFiltroStatus,
    movItemArrastado,
    movLocalInput,
    movObsInput,
    movQtdInput,
    movStatusInput,
    movimentacoesPecas,
    novoAdminEmail,
    novoAdminGmin,
    novoLocalTemp,
    novoUsuarioRole,
    operatorNavItems,
    ordenacaoHistorico,
    partNumberInput,
    pecaAvulsa,
    pecasPintadas,
    percentualMeta,
    periodoGrafico,
    printSuccessMsg,
    quantidadeInput,
    roleLabelMap,
    salvandoNovaSenha,
    setAtivacaoCodigo,
    setAtivacaoConfirmarSenha,
    setAtivacaoFeedback,
    setAtivacaoGmin,
    setAtivacaoNovaSenha,
    setAvulsaPn,
    setAvulsaQtd,
    setBuscaHistorico,
    setBuscaLogs,
    setBuscaUsuarios,
    setCalendarMode,
    setCalendarMonth,
    setCalendarOpen,
    setConfirmandoExclusaoFilaId,
    setConfirmandoExclusaoGmin,
    setConfirmandoExclusaoHist,
    setConviteAdminFeedback,
    setCurrentView,
    setEditandoLocalId,
    setFiltroCargoUsuarios,
    setFiltroModuloLogs,
    setFiltroNivelLogs,
    setIsDropZoneActive,
    setIsLogoHovered,
    setIsSidebarHovered,
    setIsSidebarPinned,
    setLoginError,
    setLoginGmin,
    setLoginPassword,
    setModalMetaAberto,
    setModoCriarSenhaAdmin,
    setMovBusca,
    setMovFeedback,
    setMovFiltroStatus,
    setMovItemArrastado,
    setMovLocalInput,
    setMovObsInput,
    setMovQtdInput,
    setMovStatusInput,
    setNovaMetaValor,
    setNovoAdminEmail,
    setNovoAdminGmin,
    setNovoLocalTemp,
    setNovoUsuarioRole,
    setOrdenacaoHistorico,
    setPartNumberInput,
    setPeriodoGrafico,
    setQuantidadeInput,
    setShowPassword,
    showPassword,
    temFiltroDataAtivo,
    toggleExpandirHistoricoPn,
    topPecasPintadas,
    totalElpoPeriodo,
    totalPintadasHoje,
    totalSaidaPeriodo,
    ultimaAtualizacaoEquipamentos,
    userRole,
    usuariosCadastrados,
    zplCode,
  };

  if (!isAuthenticated) {
    return <LoginView ctx={ctx} />;
  }

  return (
    <div className="min-h-screen bg-[#0B0C10] text-slate-200 flex flex-col md:flex-row relative">
      <KineticGrid />

      <SidebarNav ctx={ctx} />
      <main className="flex-1 min-w-0 relative z-10 p-4 sm:p-6 lg:p-8 flex flex-col items-center">
        <div className="max-w-7xl w-full mx-auto">
        <AnimatePresence mode="wait">
          <CadastroView ctx={ctx} />
          <FilaFifoView ctx={ctx} />
          <EntradaPinturaView ctx={ctx} />
          <ImpressaoZplView ctx={ctx} />
          <EquipamentosView ctx={ctx} />
          <MovimentacaoView ctx={ctx} />
          <HistoricoView ctx={ctx} />
          <GraficosView ctx={ctx} />
          <UsuariosListaView ctx={ctx} />
          <LogsView ctx={ctx} />
        </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {modalMetaAberto && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm rounded-3xl bg-[#12141C] border border-white/15 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-white capitalize">
                  Alterar Meta ({periodoGrafico})
                </h3>
                <button
                  onClick={() => setModalMetaAberto(false)}
                  className="p-1 rounded-lg text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <input
                type="number"
                min="1"
                value={novaMetaValor}
                onChange={(e) => setNovaMetaValor(e.target.value)}
                className="w-full bg-[#0C0E14] border border-white/15 rounded-xl py-3 px-4 text-lg font-mono text-white outline-none mb-4"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setModalMetaAberto(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white/[0.06] text-xs font-semibold text-slate-300"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const val = parseInt(novaMetaValor, 10);
                    if (val > 0) {
                      setMetas((prev) => ({ ...prev, [periodoGrafico]: val }));
                      registrarLogSistema({
                        modulo: 'METAS',
                        acao: 'ALTERACAO_META',
                        detalhes: `Meta do período "${periodoGrafico}" atualizada para ${val} peças.`,
                        nivel: 'info',
                      });
                    }
                    setModalMetaAberto(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#0072CE] text-xs font-semibold text-white"
                >
                  Salvar Meta
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
