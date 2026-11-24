import * as XLSX from 'xlsx';
import { HistoryRecord, ProductionItem } from '../types';

export function exportProductionToExcel(
  items: ProductionItem[],
  history: HistoryRecord[],
  fileName = 'sysprod-v2-relatorio-ktl.xlsx'
): void {
  const wb = XLSX.utils.book_new();

  const queueRows = items.map((item, idx) => ({
    Sequencia_FIFO: idx + 1,
    Part_Number: item.partNumber,
    Descricao: item.description,
    Quantidade: item.quantity,
    ELPO_Unitario_m3: item.elpoM3PerUnit,
    ELPO_Total_m3: Number((item.quantity * item.elpoM3PerUnit).toFixed(4)),
    Status_Operacional: item.status,
    Turno: item.shift,
    Operador: item.operatorName,
    Data_Hora: item.createdAt
  }));

  const histRows = history.map((h) => ({
    ID: h.id,
    Part_Number: h.partNumber,
    Quantidade: h.quantity,
    ELPO_Total_m3: Number(h.elpoTotalM3.toFixed(4)),
    Evento: h.action,
    Perfil: h.role,
    Data_Hora: h.timestamp,
    Observacoes: h.notes ?? ''
  }));

  const wsFila = XLSX.utils.json_to_sheet(queueRows);
  const wsHist = XLSX.utils.json_to_sheet(histRows);

  XLSX.utils.book_append_sheet(wb, wsFila, 'Fila_Producao');
  XLSX.utils.book_append_sheet(wb, wsHist, 'Historico_Operacional');

  XLSX.writeFile(wb, fileName);
}
