import React, { createContext, useContext, useMemo, useState } from 'react';
import { AuthSessionState, HistoryRecord, ProductionItem, UserRole } from '../types';

export type ActiveTab = 'dashboard' | 'cadastro' | 'fila' | 'empilhadeira' | 'graficos' | 'historico';

export interface DashboardContextValue {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  session: AuthSessionState;
  setRole: (role: UserRole) => void;
  queueItems: ProductionItem[];
  historyRecords: HistoryRecord[];
  addProductionItem: (input: {
    partNumber: string;
    description: string;
    quantity: number;
    elpoM3PerUnit: number;
    shift: 'TURNO_1' | 'TURNO_2' | 'TURNO_3';
    imageUrl?: string;
  }) => void;
  updateItemStatus: (id: string, status: ProductionItem['status'], note?: string) => void;
  removeItem: (id: string) => void;
  recordAction: (
    partNumber: string,
    quantity: number,
    elpoTotalM3: number,
    action: HistoryRecord['action'],
    notes?: string
  ) => void;
  totalElpoM3: number;
  totalUnits: number;
}

const INITIAL_QUEUE: ProductionItem[] = [
  {
    id: 'PRD-1001',
    partNumber: '52194830',
    description: 'Longarina Dianteira KTL LH',
    quantity: 48,
    elpoM3PerUnit: 0.0185,
    status: 'FILA_FIFO',
    shift: 'TURNO_1',
    createdAt: '2026-11-24 06:15',
    operatorName: 'Gabriel Santos'
  },
  {
    id: 'PRD-1002',
    partNumber: '52194831',
    description: 'Longarina Dianteira KTL RH',
    quantity: 48,
    elpoM3PerUnit: 0.0185,
    status: 'FILA_FIFO',
    shift: 'TURNO_1',
    createdAt: '2026-11-24 06:42',
    operatorName: 'Gabriel Santos'
  },
  {
    id: 'PRD-1003',
    partNumber: '94781205',
    description: 'Travessa Painel Estrutural',
    quantity: 32,
    elpoM3PerUnit: 0.024,
    status: 'CONFINAMENTO',
    shift: 'TURNO_1',
    createdAt: '2026-11-24 07:10',
    operatorName: 'Gabriel Santos'
  },
  {
    id: 'PRD-1004',
    partNumber: '26309418',
    description: 'Reforco Coluna Central KTL',
    quantity: 60,
    elpoM3PerUnit: 0.014,
    status: 'RETRABALHO',
    shift: 'TURNO_1',
    createdAt: '2026-11-24 07:38',
    operatorName: 'Gabriel Santos'
  }
];

const INITIAL_HISTORY: HistoryRecord[] = [
  {
    id: 'HST-9001',
    partNumber: '52194830',
    quantity: 48,
    elpoTotalM3: 0.888,
    action: 'ENTRADA',
    role: 'OPERADOR',
    timestamp: '2026-11-24 06:15',
    notes: 'Entrada sequencial FIFO linha KTL'
  },
  {
    id: 'HST-9002',
    partNumber: '94781205',
    quantity: 32,
    elpoTotalM3: 0.768,
    action: 'CONFINAMENTO',
    role: 'MANUSEIO',
    timestamp: '2026-11-24 07:12',
    notes: 'Item direcionado para confinamento temporario'
  }
];

const DashboardContext = createContext<DashboardContextValue | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [queueItems, setQueueItems] = useState<ProductionItem[]>(INITIAL_QUEUE);
  const [historyRecords, setHistoryRecords] = useState<HistoryRecord[]>(INITIAL_HISTORY);
  const [session, setSession] = useState<AuthSessionState>({
    authenticated: true,
    userName: 'Gabriel Claro dos Santos',
    role: 'GESTAO',
    unit: 'GM Mogi das Cruzes — Linha KTL'
  });

  const setRole = (role: UserRole) => {
    setSession((prev) => ({ ...prev, role }));
  };

  const recordAction = (
    partNumber: string,
    quantity: number,
    elpoTotalM3: number,
    action: HistoryRecord['action'],
    notes?: string
  ) => {
    const newEntry: HistoryRecord = {
      id: `HST-${Date.now().toString().slice(-6)}`,
      partNumber,
      quantity,
      elpoTotalM3,
      action,
      role: session.role,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16),
      notes
    };
    setHistoryRecords((prev) => [newEntry, ...prev]);
  };

  const addProductionItem: DashboardContextValue['addProductionItem'] = (input) => {
    const newItem: ProductionItem = {
      id: `PRD-${Date.now().toString().slice(-6)}`,
      partNumber: input.partNumber.trim(),
      description: input.description.trim() || `Componente KTL ${input.partNumber.trim()}`,
      quantity: input.quantity,
      elpoM3PerUnit: input.elpoM3PerUnit,
      status: 'FILA_FIFO',
      shift: input.shift,
      createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
      operatorName: session.userName,
      imageUrl: input.imageUrl
    };
    setQueueItems((prev) => [...prev, newItem]);
    recordAction(
      newItem.partNumber,
      newItem.quantity,
      newItem.quantity * newItem.elpoM3PerUnit,
      'ENTRADA',
      `Cadastro em fila FIFO (${newItem.shift})`
    );
  };

  const updateItemStatus = (id: string, status: ProductionItem['status'], note?: string) => {
    setQueueItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const actionMap: Record<ProductionItem['status'], HistoryRecord['action']> = {
          FILA_FIFO: 'ENTRADA',
          CONFINAMENTO: 'CONFINAMENTO',
          RETRABALHO: 'RETRABALHO',
          CONCLUIDO: 'EXPEDICAO_EMPILHADEIRA'
        };
        recordAction(
          item.partNumber,
          item.quantity,
          item.quantity * item.elpoM3PerUnit,
          actionMap[status],
          note ?? `Status alterado para ${status}`
        );
        return { ...item, status };
      })
    );
  };

  const removeItem = (id: string) => {
    setQueueItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) {
        recordAction(
          target.partNumber,
          target.quantity,
          target.quantity * target.elpoM3PerUnit,
          'EXCLUSAO',
          'Removido da fila de producao'
        );
      }
      return prev.filter((i) => i.id !== id);
    });
  };

  const totalUnits = useMemo(
    () => queueItems.reduce((acc, item) => acc + item.quantity, 0),
    [queueItems]
  );

  const totalElpoM3 = useMemo(
    () => queueItems.reduce((acc, item) => acc + item.quantity * item.elpoM3PerUnit, 0),
    [queueItems]
  );

  const value: DashboardContextValue = {
    activeTab,
    setActiveTab,
    sidebarOpen,
    setSidebarOpen,
    session,
    setRole,
    queueItems,
    historyRecords,
    addProductionItem,
    updateItemStatus,
    removeItem,
    recordAction,
    totalElpoM3,
    totalUnits
  };

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
};

export function useDashboard(): DashboardContextValue {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error('useDashboard deve ser utilizado dentro de DashboardProvider');
  }
  return ctx;
}
