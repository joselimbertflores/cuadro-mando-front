import { AfterViewInit, Component } from '@angular/core';
import { forkJoin } from 'rxjs';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { EarningService } from '../../services/earning.service';
import { ExecutionService } from '../../services/execution.service';
import { GroupedExecution } from '../../interfaces/execution-group.model';
import { DetailsEarningComponent } from '../../dialogs/details-earning/details-earning.component';
import { DetailsExecutionComponent } from '../../dialogs/details-execution/details-execution.component';
import { ConfigDateComponent } from '../../bottomSheets/config-date/config-date.component';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { currentEarning, earning } from '../../interfaces/earning.interface';
import { GaugeChartData } from 'src/app/shared/charts/interfaces/gauge-chart.interface';

import {
  MomentDateAdapter,
  MAT_MOMENT_DATE_ADAPTER_OPTIONS,
} from '@angular/material-moment-adapter';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
} from '@angular/material/core';

import * as _moment from 'moment';
import { default as _rollupMoment } from 'moment';
const moment = _rollupMoment || _moment;
export const MY_FORMATS = {
  parse: {
    dateInput: 'LL',
  },
  display: {
    dateInput: 'LL',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS],
    },
    { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
  ],
})
export class DashboardComponent implements AfterViewInit {
  chartDataExecution: GaugeChartData;
  chartDataEarning: GaugeChartData;
  earning: currentEarning;
  execution: GroupedExecution;

  FormDates = new FormGroup({
    executionDate: new FormControl(moment()),
    earningDate: new FormControl(moment()),
  });

  constructor(
    private earingService: EarningService,
    private executionService: ExecutionService,
    public dialog: MatDialog,
    private _bottomSheet: MatBottomSheet
  ) {}
  ngAfterViewInit(): void {
    this.getCollection();
    this.getExecution();
  }

  createDataChartExecution(values: GroupedExecution) {
    this.execution = values;
    const percent =
      (this.detailExecuted.executed * 100) / this.detailExecuted.projection;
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

  createDataChartEarning(values: currentEarning) {
    this.earning = values;
    const currentPercent =
      (this.detailEarnin.earning / this.detailEarnin.monthProjection) * 100;
    const color =
      currentPercent >= 100
        ? '#38B000'
        : currentPercent >= 70 && currentPercent < 100
        ? '#FFCA3A'
        : '#FF595E';
    const percet =
      (this.detailEarnin.earning * 100) / this.detailEarnin.yearProjection;
    this.chartDataEarning = {
      data: percet > 100 ? 100 : percet,
      label: 'Recaudacion',
      color,
    };
  }
  get detailEarnin(): {
    earning: number;
    monthProjection: number;
    yearProjection: number;
  } {
    const earning = Object.values(this.earning.earning).reduce(
      (a, b) => a + b,
      0
    );
    const yearProjection = Object.values(this.earning.yearProjection).reduce(
      (a, b) => a + b,
      0
    );
    const monthProjection = Object.values(this.earning.monthProjection).reduce(
      (a, b) => a + b,
      0
    );
    return { earning, monthProjection, yearProjection };
  }

  get detailExecuted(): { executed: number; projection: number } {
    const executed = this.execution.execution.reduce(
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
    return { executed, projection };
  }

  viewDetailsExecution() {
    this.dialog.open(DetailsExecutionComponent, {
      width: '1300px',
      data: this.execution,
    });
  }
  viewDetailsEarning() {
    this.dialog.open(DetailsEarningComponent, {
      width: '1300px',
      data: this.earning,
    });
  }

  openBottomSheet(): void {
    const bottomSheetRef = this._bottomSheet.open(ConfigDateComponent);
    bottomSheetRef
      .afterDismissed()
      .subscribe((data: { dateEarning: Date; dateExecution: Date }) => {
        if (data) {
          this.executionService
            .getDetailByDate(data.dateExecution)
            .subscribe((data) => {
              this.execution = data;
              this.createDataChartExecution(this.execution);
            });
        }
      });
  }
  getExecution() {
    this.executionService
      .getDetailByDate(this.FormDates.get('executionDate')?.value.toDate())
      .subscribe((data) => {
        this.createDataChartExecution(data);
      });
  }
  getCollection() {
    this.earingService
      .getCurrentEarning(this.FormDates.get('earningDate')?.value.toDate())
      .subscribe((data) => {
        this.createDataChartEarning(data);
      });
  }
}
