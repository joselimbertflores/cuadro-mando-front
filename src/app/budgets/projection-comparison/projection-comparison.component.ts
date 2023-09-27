import { Component } from '@angular/core';
import { EarningService } from '../services/earning.service';
import Swal from 'sweetalert2';
interface lineChartData {
  datasets: {
    label: string;
    fill: boolean;
    data: number[];
  }[];
  labels: string[];
}
@Component({
  selector: 'app-projection-comparison',
  templateUrl: './projection-comparison.component.html',
  styleUrls: ['./projection-comparison.component.scss'],
})
export class ProjectionComparisonComponent {
  date = new Date();
  dataSource: any[] = [];
  charData: lineChartData = {
    datasets: [],
    labels: [
      'ENERO',
      'FEBRERO',
      'MARZO',
      'ABRIL',
      'MAYO',
      'JUNIO',
      'JULIO',
      'AGOSTO',
      'SEPTIEMBRE',
      'OCTUBRE',
      'NOVIEMBRE',
      'DICIEMBRE',
    ],
  };
  constructor(private earingService: EarningService) {
    this.getCompartion();
  }

  getCompartion() {
    this.earingService
      .getComparisonProjection(new Date(this.date.getFullYear(), 0, 1))
      .subscribe((data) => {
        this.charData.datasets = [];
        this.dataSource = [];
        if (!data) {
          Swal.fire({
            icon: 'info',
            title: 'Sin resultados',
            text: `No se encontraron registros para la gestion ${this.date.getFullYear()}`,
          });
          return;
        }
        const projection = data.projection.months.map(
          (el) => el.ACTIVIDADES + el.INMUEBLES + el.TASAS + el.VEHICULOS
        );
        this.charData.datasets.push({
          label: 'PROYECCION',
          fill: false,
          data: projection,
        });
        data.earning = data.earning.sort(function (a, b) {
          return a._id - b._id;
        });
        const earning = data.earning.map(
          (el) => el.ACTIVIDADES + el.INMUEBLES + el.TASAS + el.VEHICULOS
        );
        console.log(earning);
        this.charData.datasets.push({
          label: 'RECAUDACION',
          fill: false,
          data: earning,
        });
        this.charData = { ...this.charData };
        let acumulate = 0;
        data.projection.months.forEach((el, index) => {
          let earningMonth = data.earning.find((item) => item._id == index + 1);
          const totalProjection =
            el.ACTIVIDADES + el.INMUEBLES + el.TASAS + el.VEHICULOS;
          const totalEarning = earningMonth
            ? earningMonth.ACTIVIDADES +
              earningMonth.INMUEBLES +
              earningMonth.TASAS +
              earningMonth.VEHICULOS
            : 0;
          const difference =
            totalEarning !== 0 ? totalEarning - totalProjection : 0;
          const indicator =
            difference == 0
              ? 'pendiente'
              : difference > 0
              ? 'excedente'
              : 'deficit';
          acumulate = acumulate + difference;
          this.dataSource.push({
            date: new Date(2000, index, 2),
            projection: totalProjection,
            earning: totalEarning,
            dif: difference,
            acumulate,
            indicator: indicator,
          });
        });
      });
  }
}
