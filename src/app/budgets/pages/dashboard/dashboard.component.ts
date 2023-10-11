import { AfterViewInit, Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DetailsEarningComponent } from '../../dialogs/details-earning/details-earning.component';
import { DetailsExecutionComponent } from '../../dialogs/details-execution/details-execution.component';
import { GaugeChartData } from 'src/app/shared/charts/interfaces/gauge-chart.interface';
import { CollectionService, ExecutionService } from '../../services';
import { groupedCollection, groupedExecutionDetail } from '../../interfaces';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements AfterViewInit {
  chartDataExecution: GaugeChartData = {
    data: 0,
    label: 'Recaudacion',
    color: '#38B000',
  };
  chartDataEarning: GaugeChartData = {
    data: 0,
    label: 'Ejecucion',
    color: '#38B000',
  };
  collection: groupedCollection;
  execution: groupedExecutionDetail;
  collectionDate = new Date();
  executionDate = new Date();

  constructor(
    private earingService: CollectionService,
    private executionService: ExecutionService,
    public dialog: MatDialog,
    private router: Router
  ) {}
  ngAfterViewInit(): void {
    this.getCollection();
    this.getExecution();
  }

  createDataChartExecution() {
    const percent =
      (this.detailExecution.execution * 100) / this.detailExecution.projection;
    const color =
      percent >= 80
        ? '#38B000'
        : percent >= 50 && percent < 80
        ? '#FFCA3A'
        : '#FF595E';
    this.chartDataExecution = {
      data: percent,
      label: 'Ejecucion',
      color,
    };
  }
  createDataChartCollection() {
    const currentPercent =
      (this.detailCollection.collection /
        this.detailCollection.monthProjection) *
      100;
    const color =
      currentPercent >= 100
        ? '#38B000'
        : currentPercent >= 70 && currentPercent < 100
        ? '#FFCA3A'
        : '#FF595E';
    const percet =
      (this.detailCollection.collection * 100) /
      this.detailCollection.yearProjection;
    this.chartDataEarning = {
      data: percet > 100 ? 100 : percet,
      label: 'Recaudacion',
      color,
    };
  }

  viewDetailsExecution() {
    this.router.navigate([
      'executions',
      new Date(this.execution.lastRecord.date).getTime(),
    ]);
  }
  viewDetailsEarning() {
    this.dialog.open(DetailsEarningComponent, {
      width: '1300px',
      data: {
        collection: this.collection,
        date: this.collection.lastRecord.date,
      },
    });
  }

  getExecution() {
    this.executionService
      .getDetailByDate(this.executionDate)
      .subscribe((data) => {
        this.execution = data;
        this.createDataChartExecution();
      });
  }
  getCollection() {
    this.earingService
      .getCurrentCollection(this.collectionDate)
      .subscribe((data) => {
        this.collection = data;
        this.createDataChartCollection();
      });
  }

  get detailCollection(): {
    collection: number;
    monthProjection: number;
    yearProjection: number;
  } {
    const {
      collection: { _id, ...values },
    } = this.collection;
    const collection = Object.values(values).reduce((a, b) => a + b, 0);
    const yearProjection = Object.values(this.collection.yearProjection).reduce(
      (a, b) => a + b,
      0
    );
    const monthProjection = Object.values(
      this.collection.monthProjection
    ).reduce((a, b) => a + b, 0);
    return { collection, monthProjection, yearProjection };
  }

  get detailExecution(): { execution: number; projection: number } {
    const execution = this.execution.execution.reduce(
      (accumulator, currentValue) => {
        return accumulator + currentValue.presupuesto_ejecutado;
      },
      0
    );
    const projection = this.execution.execution.reduce(
      (accumulator, currentValue) => {
        return accumulator + currentValue.presupuesto_vigente;
      },
      0
    );
    return { execution, projection };
  }
}
