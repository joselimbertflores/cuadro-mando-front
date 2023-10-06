import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { CollectionService } from '../../services';
interface lineChartData {
  datasets: {
    label: string;
    fill: boolean;
    data: number[];
  }[];
  labels: string[];
}
@Component({
  selector: 'app-collection-projection',
  templateUrl: './collection-projection.component.html',
  styleUrls: ['./collection-projection.component.scss'],
})
export class CollectionProjectionComponent {
  searchDate = new Date();
  dataSource = [];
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
  constructor(private earingService: CollectionService) {
    this.getCompartion();
  }

  getCompartion() {
    this.earingService
      .getCollectionPerMonth(this.searchDate)
      .subscribe((data) => {
        this.dataSource = data;
        this.charData.datasets.push(
          {
            label: 'PROYECCION',
            fill: false,
            data: data.map(({ projection }) => projection),
          },
          {
            label: 'RECAUDACION',
            fill: false,
            data: data.map(({ collection }) =>
              collection === 0 ? null : collection
            ),
          }
        );
        this.charData = { ...this.charData };
      });
  }
  configDate() {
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
        this.searchDate.setFullYear(value);
        this.charData.datasets = [];
        this.getCompartion();
      }
    });
  }
}
