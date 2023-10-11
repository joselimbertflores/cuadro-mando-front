import { Component } from '@angular/core';
import { GroupedEarning } from '../../interfaces/earning.model';
import { GaugeChartData } from 'src/app/shared/charts/interfaces/gauge-chart.interface';
import { CollectionService } from '../../services';
import { groupedCollection } from '../../interfaces';

@Component({
  selector: 'app-collection-comparison',
  templateUrl: './collection-comparison.component.html',
  styleUrls: ['./collection-comparison.component.scss'],
})
export class CollectionComparisonComponent {
  chartData: GaugeChartData[] = [];
  dates: Date[] = [new Date()];
  dataSource: groupedCollection[] = [];
  constructor(private collectionService: CollectionService) {
    this.get(0);
  }

  get(group: 0 | 1) {
    const date = new Date(this.dates[group]);
    this.collectionService.getCurrentCollection(date).subscribe((data) => {
      this.dataSource[group] = data;
      this.createChartData(group);
    });
  }

  detailCollection(group: 0 | 1): {
    collection: number;
    monthProjection: number;
    yearProjection: number;
    lastRecord: string;
  } {
    const {
      collection: { _id, ...values },
    } = this.dataSource[group];
    const collection = Object.values(values).reduce((a, b) => a + b, 0);
    const yearProjection = Object.values(
      this.dataSource[group].yearProjection
    ).reduce((a, b) => a + b, 0);
    const monthProjection = Object.values(
      this.dataSource[group].monthProjection
    ).reduce((a, b) => a + b, 0);
    return {
      collection,
      yearProjection,
      monthProjection,
      lastRecord: this.dataSource[group].lastRecord.date,
    };
  }

  createChartData(group: 0 | 1) {
    const { collection, monthProjection, yearProjection } =
      this.detailCollection(group);
    const currentPercent = (collection / monthProjection) * 100;
    const color =
      currentPercent >= 100
        ? '#38B000'
        : currentPercent >= 70 && currentPercent < 100
        ? '#FFCA3A'
        : '#FF595E';
    const percent = (collection * 100) / yearProjection;

    this.chartData[group] = {
      data: percent,
      label: `RECAUDACION ${this.dates[group].getFullYear()}`,
      color,
    };
  }
  get compareData(): any[] {
    if (this.dataSource.length <= 1) return [];
    const {
      collection: { _id, ...firstValues },
    } = this.dataSource[0];
    const comparationData = [];
    for (const [key, value] of Object.entries(firstValues)) {
      const secondData = this.dataSource[1].collection[key];
      const status = value - secondData;
      comparationData.push({
        label: key,
        year: this.dates[0].getFullYear(),
        amount1: value,
        amount2: secondData,
        status:
          status > 0 ? 'EXCEDENTE' : status < 0 ? 'DEFICIT' : 'SIN DIFERENCIA',
      });
    }
    return comparationData;
  }
}
