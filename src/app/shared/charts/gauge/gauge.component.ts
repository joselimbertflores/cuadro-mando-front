import { AfterViewInit, Component, Input, OnChanges, SimpleChanges, ViewChild } from '@angular/core';

import {
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexChart,
  ChartComponent,
  ApexDataLabels,
  ApexLegend,
  ApexFill
} from "ng-apexcharts";
import { GaugeChartData } from '../interfaces/gauge-chart.interface';

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  plotOptions: ApexPlotOptions;
  dataLabels: ApexDataLabels;
  legend: ApexLegend;
  fill: ApexFill
  colors: any[]
};


@Component({
  selector: 'app-gauge',
  templateUrl: './gauge.component.html',
  styleUrls: ['./gauge.component.scss']
})
export class GaugeComponent implements OnChanges {
  @ViewChild("chart") chart: ChartComponent | undefined;
  @Input() gaugeChartData: GaugeChartData = { data: 0, label: '', color: '' }
  public chartOptions: Partial<ChartOptions>;

  constructor() {
    this.chartOptions = {
      series: [],
      labels: [],
      chart: {
        height: 450,
        type: "radialBar",
      },
      plotOptions: {
        radialBar: {
          hollow: {
            size: '60%',
          },
          dataLabels: {
            name: {
              fontSize: "20px"
            },
            value: {
              fontSize: "35px",
            }
          }
        }
      },
      fill: {
        colors: ['']
      },
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.chartOptions.series = [parseFloat(this.gaugeChartData.data.toFixed(2))]
    this.chartOptions.labels = [this.gaugeChartData.label.toUpperCase()]
    this.chartOptions.fill = {
      colors: [this.gaugeChartData.color ? this.gaugeChartData.color : '']
    }
  }
  // dinamicColor
  // fill: {
  //   colors: [function ({ value, seriesIndex, dataPointIndex }: any) {
  //     if (value < 25) {
  //       return '#D90429'
  //     }
  //     else if (value >= 25 && value < 60)
  //       return '#FFD60A'
  //     else if (value >= 60 && value < 90)
  //       return '#38B000'
  //     else return '#4361EE'
  //   }]
  // },
}
