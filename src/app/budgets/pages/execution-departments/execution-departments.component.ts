import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { ChartData } from 'chart.js';
import { ExecutionService } from 'src/app/budgets/services/execution.service';
import { executionDetail, groupedExecutionDetail } from '../../interfaces';

@Component({
  selector: 'app-execution-departments',
  templateUrl: './execution-departments.component.html',
  styleUrls: ['./execution-departments.component.scss'],
})
export class ExecutionDepartmentsComponent implements OnInit {
  searchDate: Date;
  detalis?: executionDetail[] = [];
  chartData: ChartData<'bar'> = {
    labels: [],
    datasets: [],
  };
  title = '';
  constructor(
    private executionService: ExecutionService,
    private route: ActivatedRoute,
    private _location: Location
  ) {}
  ngOnInit(): void {
    this.route.params.subscribe((params) => {
      this.searchDate = new Date(parseInt(params['date']));
      this.executionService
        .getDetailByDate(this.searchDate)
        .subscribe((data) => {
          this.chartData = this.createChartData(data);
          this.selectSecretary(1);
        });
    });
  }

  selectSecretary(dataSetPosition: number) {
    const label = this.chartData.labels[dataSetPosition] as string;
    this.title = label;
    this.executionService
      .getExecutionByDepartment(this.searchDate, `${label}`)
      .subscribe((details) => {
        this.detalis = details;
      });
  }
  createChartData(data: groupedExecutionDetail): ChartData<'bar'> {
    const labels: string[] = [];
    const values: number[][] = [[], []];
    data.execution.forEach(
      ({ presupuesto_vigente, presupuesto_ejecutado, _id }) => {
        values[0].push(presupuesto_vigente);
        values[1].push(presupuesto_ejecutado);
        labels.push(_id);
      }
    );
    return {
      labels,
      datasets: [
        { label: 'VIGENTE', data: values[0] },
        { label: 'EJECUTADO', data: values[1] },
      ],
    };
  }
  back() {
    this._location.back();
  }
}
