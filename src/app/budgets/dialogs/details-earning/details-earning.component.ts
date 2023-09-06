import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ChartData } from 'chart.js';
import { GroupedEarning } from '../../interfaces/earning.model';
import { currentEarning } from '../../interfaces/earning.interface';

@Component({
  selector: 'app-details-earning',
  templateUrl: './details-earning.component.html',
  styleUrls: ['./details-earning.component.scss']
})
export class DetailsEarningComponent {
  charData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  }
  constructor(@Inject(MAT_DIALOG_DATA) public data: currentEarning) {
    console.log(data);
  }
  ngAfterViewInit(): void {
    this.charData = {
      labels: ['INMUEBLES', 'VEHICULOS', 'TASAS', 'ACTIVIDADES'],
      datasets: [
        { data: [this.data.yearProjection.INMUEBLES, this.data.yearProjection.VEHICULOS, this.data.yearProjection.TASAS, this.data.yearProjection.ACTIVIDADES], label: 'Proyectado' },
        { data: [this.data.earning.INMUEBLES, this.data.earning.VEHICULOS, this.data.earning.TASAS, this.data.earning.ACTIVIDADES], label: 'Recaudado' },
      ]
    }
  }







}
