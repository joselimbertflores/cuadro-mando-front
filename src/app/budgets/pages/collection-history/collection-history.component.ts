import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { CollectionService } from '../../services/collection.service';
import { ChartData } from 'chart.js';

@Component({
  selector: 'app-collection-history',
  templateUrl: './collection-history.component.html',
  styleUrls: ['./collection-history.component.scss'],
})
export class CollectionHistoryComponent {
  dataSource: any[] = [];
  chartData: ChartData<'line'> = {
    datasets: [],
    labels: [
      '',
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

  constructor(private earningService: CollectionService) {
    this.getCollectionPerMonth(new Date());
  }

  async addData() {
    Swal.fire({
      title: 'SELECCIONE EL AÑO',
      html: `<p>Rango valido de 2000 a 2099</p><input  id="year-input" type="number" min="2000" max="2099" value="${new Date().getFullYear()}" step="1"/>`,
      focusConfirm: false,
      confirmButtonText: 'ACEPTAR',
      cancelButtonText: 'CANCELAR',
      showCancelButton: true,
      preConfirm: () => {
        const inputValue = (
          document.getElementById('year-input') as HTMLInputElement
        ).value;
        const year = parseInt(inputValue);
        if (year < 2000 || year > 2099)
          Swal.showValidationMessage(`Ingrese un año valido`);
        return year;
      },
    }).then(({ value }) => {
      if (value) {
        const dupplicate = this.chartData.datasets.some(
          (element) => element.label === `${value}`
        );
        if (dupplicate) return;
        const searchDate = new Date(value, 0, 1);
        this.getCollectionPerMonth(searchDate);
      }
    });
  }

  getCollectionPerMonth(searchDate: Date) {
    this.earningService.getCollectionPerMonth(searchDate).subscribe((data) => {
      const collection = data.map((element) =>
        element.collection === 0 ? undefined : element.collection
      );
      this.chartData.datasets.push({
        label: `${searchDate.getFullYear()}`,
        fill: false,
        data: collection,
      });
      this.chartData = { ...this.chartData };
      this.dataSource.push({
        year: searchDate.getFullYear(),
        collection: collection
          .filter((item) => item)
          .reduce((a, b) => a + b, 0),
      });
    });
  }

  remove(element: any) {
    this.dataSource = this.dataSource.filter((el) => el.year != element.year);
    this.chartData.datasets = this.chartData.datasets.filter(
      (el) => el.label != element.year
    );
    this.chartData = { ...this.chartData };
  }
}
