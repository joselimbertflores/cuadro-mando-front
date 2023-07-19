import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ChartData } from 'chart.js';
import { GroupedEarning } from '../../interfaces/earning.model';

@Component({
  selector: 'app-details-earning',
  templateUrl: './details-earning.component.html',
  styleUrls: ['./details-earning.component.css']
})
export class DetailsEarningComponent {
  charData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  }
  constructor(@Inject(MAT_DIALOG_DATA) public data: GroupedEarning) {
    console.log(data);
  }
  ngAfterViewInit(): void {
    const { _id, ...values } = this.data.earning
    const projection = [0, 0, 0, 0]
    this.data.projection.months.forEach(el => {
      projection[0] = projection[0] + el.ACTIVIDADES
      projection[1] = projection[1] + el.VEHICULOS
      projection[2] = projection[2] + el.TASAS
      projection[3] = projection[3] + el.INMUEBLES
    })
    const earning = {
      ACTIVIDADES: values.ACTIVIDADES,
      VEHICULOS: values.VEHICULOS,
      TASAS: values.TASAS,
      INMUEBLES: values.INMUEBLES
    }

    this.charData = {
      labels: Object.keys(values),
      datasets: [
        { data: Object.values(projection), label: 'Proyectado' },
        { data: Object.values(earning), label: 'Recaudado' },
      ]
    }
  }







}
