export interface excelDataExecution {
  Secretaria: string;
  Programa: string;
  'tipo de gasto': string;
  DA: string;
  UE: string;
  'Cat. Prg.': string;
  'Descripción Cat. Prg.': string;
  'Presupuesto Inicial': number;
  'Mod. Aprobadas': number;
  'Presup. Vig.': number;
  Preventivo: number;
  Compromiso: number;
  Ejecutado: number;
  Pagado: number;
  'Saldo Deveng.': number;
}

export interface excelDataExecutionSummary {
  VIGENTE: number;
  EJECUTADO: number;
  FECHA: string;
}
