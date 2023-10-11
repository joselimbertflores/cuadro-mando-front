import { Component } from '@angular/core';
import { ExecutionService } from '../../services/execution.service';
import { GaugeChartData } from 'src/app/shared/charts/interfaces/gauge-chart.interface';

@Component({
  selector: 'app-execution',
  templateUrl: './execution.component.html',
  styleUrls: ['./execution.component.scss'],
})
export class ExecutionComponent {
  chartDataExecution1: GaugeChartData[] = [];
  dataSourcce = [];
  comparationData = [];

  dates = [new Date(), ''];
  constructor(private executionService: ExecutionService) {
    this.get(0);
  }

  get(group: 0 | 1) {
    const date = new Date(this.dates[group]);
    this.executionService.getByDate(date).subscribe((data) => {
      this.dataSourcce[group] = {
        ...data.execution,
        lastRecord: data.lastRecord.date,
      };
      const percent = (data.execution.ejecutado * 100) / data.execution.vigente;
      const color =
        percent >= 80
          ? '#38B000'
          : percent >= 50 && percent < 80
          ? '#FFCA3A'
          : '#FF595E';
      this.chartDataExecution1[group] = {
        label: `Ejecucion ${date.getFullYear()}`,
        data: percent,
        color,
      };
    });
  }
  get difference(): { value: number; status: string } {
    if (this.dataSourcce.length < 2) return { value: 0, status: '' };
    const value = this.dataSourcce[0].ejecutado - this.dataSourcce[1].ejecutado;
    return {
      value,
      status:
        value > 0 ? 'EXCEDENTE' : value < 0 ? 'DEFICIT' : 'SIN DIFERENCIA',
    };
  }
}
