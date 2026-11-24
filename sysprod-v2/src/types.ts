export type UserRole = 'OPERADOR' | 'MANUSEIO' | 'GESTAO' | 'gestao_pintura' | 'visitante';

export interface ProductionItem {
  id: string;
  partNumber: string;
  description: string;
  quantity: number;
  elpoM3PerUnit: number;
  status: 'FILA_FIFO' | 'CONFINAMENTO' | 'RETRABALHO' | 'CONCLUIDO';
  shift: 'TURNO_1' | 'TURNO_2' | 'TURNO_3';
  createdAt: string;
  operatorName: string;
  imageUrl?: string;
}

export interface HistoryRecord {
  id: string;
  partNumber: string;
  quantity: number;
  elpoTotalM3: number;
  action: 'ENTRADA' | 'IMPRESSAO_ZPL' | 'CONFINAMENTO' | 'RETRABALHO' | 'EXPEDICAO_EMPILHADEIRA' | 'EXCLUSAO';
  role: UserRole;
  timestamp: string;
  notes?: string;
}

export interface AuthSessionState {
  authenticated: boolean;
  userName: string;
  role: UserRole;
  unit: string;
}
