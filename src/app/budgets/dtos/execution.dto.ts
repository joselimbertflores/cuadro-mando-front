export class ExecutionDto {
  static fromForm(values: any) {
    return new ExecutionDto(
      parseFloat(values['vigente']),
      parseFloat(values['ejecutado']),
      new Date(values['date'])
    );
  }
  constructor(
    public vigente: number,
    public ejecutado: number,
    public date: Date
  ) {}
}
