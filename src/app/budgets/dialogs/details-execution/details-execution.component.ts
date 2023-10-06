import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ChartData } from 'chart.js';
import { groupedExecutionDetail } from '../../interfaces';

@Component({
  selector: 'app-details-execution',
  templateUrl: './details-execution.component.html',
  styleUrls: ['./details-execution.component.scss'],
})
export class DetailsExecutionComponent {
  charData: ChartData<'bar'> = {
    labels: [],
    datasets: [],
  };

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public dialogData: { data: groupedExecutionDetail; date: Date }
  ) {}

  ngAfterViewInit(): void {
    let labels: string[] = [];
    let ejecutado: number[] = [];
    let vigente: number[] = [];

    this.dialogData.data.execution.forEach((element) => {
      labels.push(element._id);
      ejecutado.push(element.presupuesto_ejecutado);
      vigente.push(element.presupuesto_vigente);
    });

    this.charData = {
      labels: labels,
      datasets: [
        { data: vigente, label: 'Vigente' },
        { data: ejecutado, label: 'Ejecutado' },
      ],
    };
  }
}
