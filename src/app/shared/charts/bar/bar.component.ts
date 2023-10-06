import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {
  ChartConfiguration,
  ChartData,
  Chart,
  ChartEvent,
  ActiveElement,
} from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import ChartDataLabels from 'chartjs-plugin-datalabels';
Chart.register(ChartDataLabels);
@Component({
  selector: 'app-bar',
  templateUrl: './bar.component.html',
  styleUrls: ['./bar.component.scss'],
})
export class BarComponent implements OnChanges {
  @Input() public barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [],
  };
  @Output() eventSelectChartNode = new EventEmitter<number>();
  @ViewChild(BaseChartDirective) chart: BaseChartDirective | undefined;
  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    indexAxis: 'x',
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
      },
      datalabels: {
        // font: {
        //   weight: 'bold'
        // },
        // anchor: 'end',
        // align: 'end',
        // formatter: function (value: number, context) {
        //   return `${value.toLocaleString()} Bs.`;
        // },
        labels: {
          // index: {
          //   align: 'bottom',
          //   anchor: 'end',
          //   // font: { size: 18 },
          //   formatter: function (value, ctx) {
          //     const fullMoney = ctx.chart.data.datasets[0].data[ctx.dataIndex] as number
          //     const currentMoney = ctx.chart.data.datasets[1].data[ctx.dataIndex] as number
          //     const percent = (currentMoney / fullMoney) * 100
          //     if (ctx.datasetIndex === 0) {
          //       return '100 %'
          //     }
          //     if (percent > 100) return '100 %'
          //     return `${percent.toFixed(2)} %`
          //   },
          //   // offset: 8,
          //   font: { size: 14 },
          //   color: 'white',
          //   opacity: 1
          //   // opacity: function (ctx) {
          //   //   return ctx.active ? 1 : 0.5;
          //   // }
          // },
          value: {
            align: 'top',
            anchor: 'end',
            font: {
              size: 16,
            },
            formatter: function (value, ctx) {
              const fullMoney = ctx.chart.data.datasets[0].data[
                ctx.dataIndex
              ] as number;
              const currentMoney = ctx.chart.data.datasets[1].data[
                ctx.dataIndex
              ] as number;
              const percent = (currentMoney / fullMoney) * 100;
              if (ctx.datasetIndex === 0) {
                return '100 %';
              }
              if (percent > 100) return '100 %';
              return `${percent.toFixed(2)} %`;
            },
          },
        },
      },
    },
  };
  public barChartLabels: string[] = [];

  constructor() {}

  ngOnChanges(): void {
    this.chart?.update();
  }

  public chartClicked({
    event,
    active,
  }: {
    event?: ChartEvent;
    active?: any[];
  }): void {
    if (!active) return;
    if (active.length > 0) {
      this.eventSelectChartNode.emit(active[0]['index']);
    }
  }
}
