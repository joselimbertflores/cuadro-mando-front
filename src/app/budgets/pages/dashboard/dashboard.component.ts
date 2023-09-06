import { AfterViewInit, Component } from '@angular/core';
import { forkJoin } from 'rxjs';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { EarningService } from '../../services/earning.service';
import { ExecutionService } from '../../services/execution.service';
import { GroupedExecution } from '../../interfaces/execution.model';
import { DetailsEarningComponent } from '../../dialogs/details-earning/details-earning.component';
import { DetailsExecutionComponent } from '../../dialogs/details-execution/details-execution.component';
import { ConfigDateComponent } from '../../bottomSheets/config-date/config-date.component';
import { MatBottomSheet, MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { currentEarning, earning } from '../../interfaces/earning.interface';
import { GaugeChartData } from 'src/app/shared/charts/interfaces/gauge-chart.interface';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements AfterViewInit {

  chartDataExecution: GaugeChartData
  chartDataEarning: GaugeChartData
  earning: currentEarning
  execution: GroupedExecution

  FormDates = new FormGroup({
    executionDate: new FormControl<Date | null>(new Date()),
    earningDate: new FormControl<Date | null>(new Date()),
  });


  constructor(
    private earingService: EarningService,
    private executionService: ExecutionService,
    public dialog: MatDialog,
    private _bottomSheet: MatBottomSheet
  ) {

  }
  ngAfterViewInit(): void {
    forkJoin(
      [
        this.earingService.getCurrentEarning(this.FormDates.get('earningDate')?.value!),
        this.executionService.getByDate(this.FormDates.get('executionDate')?.value!)
      ]
    ).subscribe(data => {
      this.createDataChartEarning(data[0])
      this.createDataChartExecution(data[1])
    })
  }

  createDataChartExecution(values: GroupedExecution) {
    this.execution = values
    const percent = (this.detailExecuted.executed * 100) / this.detailExecuted.projection
    const color = percent >= 80 ? "#38B000" : percent >= 50 && percent < 80 ? "#FFCA3A" : "#FF595E";
    this.chartDataExecution = {
      data: percent,
      label: 'Ejecucion',
      color
    }
  }

  createDataChartEarning(values: currentEarning) {
    this.earning = values
    const currentPercent = (this.detailEarnin.earning / this.detailEarnin.monthProjection) * 100
    const color = currentPercent >= 100 ? "#38B000" : currentPercent >= 70 && currentPercent < 100 ? "#FFCA3A" : "#FF595E";
    const percet = (this.detailEarnin.earning * 100) / this.detailEarnin.yearProjection
    this.chartDataEarning = {
      data: percet > 100 ? 100 : percet,
      label: 'Recaudacion',
      color
    }
  }
  get detailEarnin(): { earning: number, monthProjection: number, yearProjection: number } {
    const earning = Object.values(this.earning.earning).reduce((a, b) => a + b, 0);
    const yearProjection = Object.values(this.earning.yearProjection).reduce((a, b) => a + b, 0);
    const monthProjection = Object.values(this.earning.monthProjection).reduce((a, b) => a + b, 0);
    return { earning, monthProjection, yearProjection }
  }

  get detailExecuted(): { executed: number, projection: number } {
    const executed = this.execution.execution.reduce((accumulator, currentValue) => {
      return accumulator + currentValue.presupuesto_ejecutado;
    }, 0);
    const projection = this.execution.execution.reduce((accumulator, currentValue) => {
      return accumulator + currentValue.presupuesto_vigente;
    }, 0);
    return { executed, projection }
  }

  viewDetailsExecution() {
    this.dialog.open(DetailsExecutionComponent, {
      width: '1300px',
      data: this.execution
    })
  }
  viewDetailsEarning() {
    this.dialog.open(DetailsEarningComponent, {
      width: '1300px',
      data: this.earning
    })
  }


  openBottomSheet(): void {
    const bottomSheetRef = this._bottomSheet.open(ConfigDateComponent);
    bottomSheetRef.afterDismissed().subscribe((data: { dateEarning: Date, dateExecution: Date }) => {
      if (data) {
        this.earingService.getCurrentEarning(data.dateEarning).subscribe(data => {
          this.earning = data
          this.createDataChartEarning(this.earning)
        })
        this.executionService.getByDate(data.dateExecution).subscribe(data => {
          this.execution = data
          this.createDataChartExecution(this.execution)
        })
      }
    });
  }
}
