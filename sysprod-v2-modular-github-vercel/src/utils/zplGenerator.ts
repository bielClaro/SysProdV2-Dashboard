import { CatalogoPeca } from '../types/production';

export interface EtiquetaAvulsaData {
  codigo: string;
  partNumber: string;
  quantidade: number;
  dataImpressao: string;
  horaAmPm: string;
}

export function gerarCodigoZpl(
  peca: EtiquetaAvulsaData | null,
  catalogo: Record<string, CatalogoPeca>
): string {
  if (!peca) {
    return '^XA\n^CI28\n^FO50,50^A0N,30,30^FDAguardando Part Number de 8 digitos...^FS\n^XZ';
  }

  const info = catalogo[peca.partNumber] || {
    descricao: 'PECA NAO CATALOGADA',
    modelo: 'PADRAO',
    descLinha2: '',
  };

  return `^XA
^CI28
^FT088,130^A0B,020,020^FD${peca.dataImpressao}^FS
^FT115,130^A0B,020,020^FD${peca.horaAmPm}^FS
^FT142,130^A0B,020,020^FDCOD:${peca.codigo}^FS
^FO005,080^B3B,N,050,N^FD${peca.partNumber}^FS
^FT098,470^A0B,035,035^FDP/N# ^FS
^FT098,390^A0B,050,057^FD${peca.partNumber}^FS
^FT140,470^A0B,025,025^FDQuant/Cant/Qty:^FS
^FT140,300^A0B,050,057^FD1^FS
^FT167,470^A0B,022,022^FD${info.descricao}^FS
^FT188,470^A0B,022,022^FD${info.modelo}^FS
^FT210,470^A0B,022,022^FD${info.descLinha2 || ''}^FS
^PQ${peca.quantidade}^FS
^XZ`;
}
