import React, { useState, useEffect, useMemo } from 'react';
import {
  PlusCircle,
  ListOrdered,
  Printer,
  Truck,
  MapPin,
  History,
  ArrowDownToLine,
  BarChart3,
  Users,
  LogOut,
  ShieldCheck,
  Pin,
  PinOff,
} from 'lucide-react';
import {
  CatalogoPeca,
  ItemFila,
  ItemPintado,
  MovimentacaoPeca,
  UserRole,
  ViewId,
} from './types/production';
import { fetchCatalogoDashGm } from './services/catalogService';
import {
  fetchHistoricoBaseHist,
  insertBaseHist,
} from './services/historyService';
import {
  fetchFilaFifo,
  insertFilaFifo,
  deleteFilaFifoById,
} from './services/fifoService';
import { formatarDataBr, formatarHoraBr } from './utils/dateHelpers';
import { AppBrandBadge } from './components/AppBrandBadge';
import { KineticGrid } from './components/KineticGrid';
import { LoginView } from './views/LoginView';
import { LancamentoView } from './views/LancamentoView';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [loginGmin, setLoginGmin] = useState('');
  const [currentView, setCurrentView] = useState<ViewId>('cadastro');
  const [isSidebarPinned, setIsSidebarPinned] = useState(false);
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);

  const [catalogoDb, setCatalogoDb] = useState<Record<string, CatalogoPeca>>({});
  const [filaPecas, setFilaPecas] = useState<ItemFila[]>([]);
  const [pecasPintadas, setPecasPintadas] = useState<ItemPintado[]>([]);
  const [movimentacoesPecas, setMovimentacoesPecas] = useState<MovimentacaoPeca[]>([]);

  const isSidebarExpanded = isSidebarPinned || isSidebarHovered;
  const isVisitante = userRole === 'visitante';
  const hojeBr = formatarDataBr(new Date());

  const sincronizarDados = async () => {
    try {
      const cat = await fetchCatalogoDashGm();
      setCatalogoDb(cat);
      const [hist, fila] = await Promise.all([
        fetchHistoricoBaseHist(),
        fetchFilaFifo(cat),
      ]);
      setPecasPintadas(hist);
      setFilaPecas(fila);
      setMovimentacoesPecas(
        hist
          .filter((item) => item.alocacao || item.statusAlocacao === 'confinamento')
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
          }))
      );
    } catch (err) {
      console.error('Falha ao sincronizar com Supabase:', err);
    }
  };

  useEffect(() => {
    sincronizarDados();
  }, []);

  const totalPintadasHoje = useMemo(() => {
    return pecasPintadas
      .filter((p) => p.dataPintura === hojeBr)
      .reduce((acc, cur) => acc + cur.quantidade, 0);
  }, [pecasPintadas, hojeBr]);

  const handleLancarPeca = async (partNumber: string, quantidade: number) => {
    if (isVisitante) {
      return { tipo: 'erro' as const, texto: 'Modo Visitante: novos cadastros estão bloqueados.' };
    }
    const agora = new Date();
    const id = `fila-${Date.now()}`;
    try {
      await insertFilaFifo({
        ID: id,
        'PART NUMBER': partNumber,
        QUANTIDADE: quantidade,
        DATA_HORA: `${formatarDataBr(agora)} ${formatarHoraBr(agora)}`,
        STATUS: 'Aguardando Pintura',
        IS_RETRABALHO: false,
        MOTIVO_RETRABALHO: '',
        CRIADO_EM: agora.toISOString(),
      });
      await sincronizarDados();
      return { tipo: 'sucesso' as const, texto: `Part Number ${partNumber} (${quantidade} un.) salvo na Fila FIFO!` };
    } catch {
      return { tipo: 'erro' as const, texto: 'Erro ao gravar na Base_FilaFIFO.' };
    }
  };

  if (!isAuthenticated) {
    return (
      <LoginView
        onSuccess={(gmin, role) => {
          setLoginGmin(gmin);
          setUserRole(role);
          setIsAuthenticated(true);
          if (role === 'manuseio') setCurrentView('movimentacao');
          else if (role === 'operador') setCurrentView('cadastro');
          else setCurrentView('graficos');
          sincronizarDados();
        }}
        onVisitorLogin={() => {
          setLoginGmin('VISITANTE');
          setUserRole('visitante');
          setIsAuthenticated(true);
          setCurrentView('graficos');
          sincronizarDados();
        }}
      />
    );
  }

  const navItems: { id: ViewId; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'cadastro', label: 'Lançamento de Peças', icon: PlusCircle },
    { id: 'fila', label: 'Fila FIFO', icon: ListOrdered, badge: filaPecas.length },
    { id: 'impressao', label: 'Impressão ZPL', icon: Printer },
    { id: 'equipamentos', label: 'Equipamentos', icon: Truck },
    { id: 'movimentacao', label: 'Local & Status', icon: MapPin },
    { id: 'historico', label: 'Histórico', icon: History, badge: pecasPintadas.length },
    ...(userRole === 'gestao_pintura' || isVisitante
      ? [
          { id: 'entrada' as ViewId, label: 'Status Pintura', icon: ArrowDownToLine },
          { id: 'graficos' as ViewId, label: 'Gráficos de Produção', icon: BarChart3 },
          { id: 'usuarios_lista' as ViewId, label: 'Usuários Cadastrados', icon: Users },
        ]
      : []),
  ];

  return (
    <div className="min-h-screen bg-[#0B0C10] text-slate-200 flex relative">
      <KineticGrid />

      <aside
        onMouseEnter={() => setIsSidebarHovered(true)}
        onMouseLeave={() => setIsSidebarHovered(false)}
        style={{ width: isSidebarExpanded ? 272 : 84 }}
        className="fixed top-0 left-0 h-screen z-40 flex flex-col justify-between bg-[#12141C]/90 backdrop-blur-2xl border-r border-white/10 transition-all duration-200 overflow-x-hidden overflow-y-auto p-4"
      >
        <div>
          <div className="flex items-center justify-between mb-6 pl-1">
            <div className="flex items-center gap-3">
              <AppBrandBadge className="w-10 h-10" />
              {isSidebarExpanded && (
                <div>
                  <h1 className="text-base font-bold text-white">SysProd V2</h1>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-[#3b82f6]" />
                    <span>{loginGmin}</span>
                  </p>
                </div>
              )}
            </div>
            {isSidebarExpanded && (
              <button
                type="button"
                onClick={() => setIsSidebarPinned((p) => !p)}
                className="p-2 rounded-lg bg-white/5 text-slate-300 hover:text-white"
              >
                {isSidebarPinned ? <PinOff className="w-4 h-4" /> : <Pin className="w-4 h-4" />}
              </button>
            )}
          </div>

          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`w-full flex items-center justify-between pl-4 pr-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#0072CE]/25 text-white border border-[#0072CE]/45'
                      : 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <Icon className="w-5 h-5 shrink-0" />
                    {isSidebarExpanded && <span className="whitespace-nowrap">{item.label}</span>}
                  </div>
                  {isSidebarExpanded && typeof item.badge === 'number' && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-slate-200">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-4 border-t border-white/10 space-y-2.5">
          {isSidebarExpanded && (
            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
              <div className="text-[11px] text-slate-400">Pintadas Hoje ({hojeBr})</div>
              <div className="text-2xl font-bold text-white">{totalPintadasHoje} un.</div>
            </div>
          )}
          <button
            onClick={() => {
              setIsAuthenticated(false);
              setUserRole(null);
            }}
            className="w-full flex items-center gap-3 pl-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-300 text-xs font-semibold"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {isSidebarExpanded && <span>Sair</span>}
          </button>
        </div>
      </aside>

      <main
        style={{ marginLeft: isSidebarExpanded ? 272 : 84 }}
        className="flex-1 min-w-0 relative z-10 p-6 lg:p-8 transition-all duration-200"
      >
        {isVisitante && (
          <div className="max-w-5xl mx-auto mb-5 px-4 py-3 rounded-2xl bg-amber-500/15 border border-amber-500/35 text-amber-200 text-xs flex items-center justify-between gap-2">
            <span>
              <strong>Modo Visitante Ativo:</strong> Visualização completa liberada; novos cadastros e alterações estão bloqueados.
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-[10px] font-bold uppercase">
              Somente Leitura
            </span>
          </div>
        )}
        {currentView === 'cadastro' && (
          <LancamentoView
            catalogoDb={catalogoDb}
            isReadOnly={isVisitante}
            onLancarPeca={handleLancarPeca}
          />
        )}
        {currentView !== 'cadastro' && (
          <div className="max-w-5xl mx-auto rounded-3xl bg-[#12141C]/75 border border-white/10 p-8">
            <h2 className="text-xl font-bold text-white capitalize mb-2">Módulo: {currentView}</h2>
            <p className="text-xs text-slate-400">
              Conectado aos serviços modulares em <code>src/services/</code> ({pecasPintadas.length} registros no histórico e {filaPecas.length} na fila FIFO).
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
