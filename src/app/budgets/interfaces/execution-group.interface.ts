import { user } from 'src/app/admin/interfaces/user.interface';

export interface groupedExecutionDetail {
  lastRecord: {
    user: user;
    date: string;
  };
  execution: {
    _id: string;
    presupuesto_vigente: number;
    presupuesto_ejecutado: number;
  }[];
}



export interface ExcelDataExecution {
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
