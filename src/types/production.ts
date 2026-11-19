export type UserRole = 'manuseio' | 'operador' | 'gestao_pintura' | 'visitante' | null;

export type ViewId =
  | 'cadastro'
  | 'fila'
  | 'impressao'
  | 'equipamentos'
  | 'movimentacao'
  | 'historico'
  | 'entrada'
  | 'graficos'
  | 'usuarios_lista';

export interface CatalogoPeca {
  descricao: string;
  modelo: string;
  equipamento: string;
  qtdEquipamento: string;
  metragem: number;
  pecaSaida: number;
  descLinha2?: string;
  imagem?: string;
}

export interface ItemFila {
  id: string;
  partNumber: string;
  quantidade: number;
  dataHora: string;
  status: string;
  isRetrabalho?: boolean;
  motivoRetrabalho?: string;
  dataHoraRetrabalho?: string;
  imagem?: string;
}

export interface ItemPintado {
  id: string;
  codigo: string;
  partNumber: string;
  quantidade: number;
  dataPintura: string;
  horaPintura: string;
  dataValidade: string;
  impresso: boolean;
  statusAlocacao: 'apta' | 'confinamento';
  quantidadeSeparada: number;
  alocacao: string;
}

export interface MovimentacaoPeca {
  id: string;
  historicoId: string;
  codigo: string;
  partNumber: string;
  quantidade: number;
  quantidadeTotalLote: number;
  localExato: string;
  status: 'apta' | 'confinamento';
  observacao: string;
  ultimaAtualizacao: string;
}

export interface EquipamentoCalculado {
  partNumber: string;
  descricao: string;
  modelo: string;
  equipamento: string;
  qtdEquipamento: string;
  totalPecas: number;
  racksNecessarios: number;
}

export interface UsuarioSistema {
  id: string;
  gmin: string;
  email: string;
  cargo: string;
  senhaAtiva: boolean;
}
