export interface ZplLabelPayload {
  partNumber: string;
  quantity: number;
  shift: string;
  operator: string;
  elpoM3: number;
}

export function generateZplLabel(payload: ZplLabelPayload): string {
  const cleanPart = payload.partNumber.replace(/[^A-Za-z0-9-]/g, '').slice(0, 12);
  const formattedElpo = payload.elpoM3.toFixed(4);
  return [
    '^XA',
    '^CI28',
    '^PW812',
    '^LL0406',
    '^FO30,25^A0N,36,36^FDGM MOGI - PINTURA KTL^FS',
    `^FO30,72^A0N,28,28^FDPART NUMBER: ${cleanPart}^FS`,
    `^FO30,110^A0N,26,26^FDQTD: ${payload.quantity} UN | TURNO: ${payload.shift}^FS`,
    `^FO30,145^A0N,22,22^FDELPO: ${formattedElpo} m3 | OP: ${payload.operator}^FS`,
    `^FO30,185^BY3,2,90^BCN,90,Y,N,N^FD${cleanPart}^FS`,
    '^XZ'
  ].join('\n');
}
