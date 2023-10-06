import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ChartData } from 'chart.js';
import { groupedCollection } from '../../interfaces';

@Component({
  selector: 'app-details-earning',
  templateUrl: './details-earning.component.html',
  styleUrls: ['./details-earning.component.scss'],
})
export class DetailsEarningComponent {
  charData: ChartData<'bar'> = {
    labels: [],
    datasets: [],
  };
  constructor(
    @Inject(MAT_DIALOG_DATA)
    public dialogData: { collection: groupedCollection; date: Date }
  ) {}
  ngAfterViewInit(): void {
    const { collection } = this.dialogData;
    this.charData = {
      labels: ['INMUEBLES', 'VEHICULOS', 'TASAS', 'ACTIVIDADES'],
      datasets: [
        {
          data: [
            collection.yearProjection.INMUEBLES,
            collection.yearProjection.VEHICULOS,
            collection.yearProjection.TASAS,
            collection.yearProjection.ACTIVIDADES,
          ],
          label: 'Proyectado',
        },
        {
          data: [
            collection.collection.INMUEBLES,
            collection.collection.VEHICULOS,
            collection.collection.TASAS,
            collection.collection.ACTIVIDADES,
          ],
          label: 'Recaudado',
        },
      ],
    };
  }
}
