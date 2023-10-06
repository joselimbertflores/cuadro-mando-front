import { executionDetail, excelDataExecution } from '../interfaces';

export class ExecutionDetailDto {
  static fromExcel(excelData: excelDataExecution[], dateUpload: Date) {
    const execution: executionDetail[] = excelData.map((element) => ({
      secretaria: element.Secretaria,
      tipoDeGasto: element['tipo de gasto'],
      programa: element['Programa'],
      DA: element['DA'],
      UE: element['UE'],
      catPrg: element['Cat. Prg.'],
      descripcionCatPrg: element['Descripción Cat. Prg.'],
      presupuestoInicial: element['Presupuesto Inicial'],
      modAprobadas: element['Mod. Aprobadas'],
      presupVig: element['Presup. Vig.'],
      preventivo: element['Preventivo'],
      compromiso: element['Compromiso'],
      ejecutado: element['Ejecutado'],
      pagado: element['Pagado'],
      saldoDeveng: element['Saldo Deveng.'],
    }));
    return new ExecutionDetailDto(execution, dateUpload);
  }
  constructor(public data: executionDetail[], public date: Date) {}
}
