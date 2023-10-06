export class ExecutionSummaryDto {
  static fromExcel(excelData: any) {
    const uploadDate = excelData['FECHA'] as Date;
    return new ExecutionSummaryDto(
      parseFloat(excelData['VIGENTE']),
      parseFloat(excelData['EJECUTADO']),
      new Date(uploadDate.getTime() + uploadDate.getTimezoneOffset() * 60000)
    );
  }
  constructor(
    public vigente: number,
    public ejecutado: number,
    public date: Date
  ) {}
}
