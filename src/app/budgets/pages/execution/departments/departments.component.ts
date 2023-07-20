import { Component } from '@angular/core';
import { bounceInAnimation, bounceInOnEnterAnimation, bounceInUpOnEnterAnimation, bounceOnEnterAnimation, fadeInUpOnEnterAnimation } from 'angular-animations';
import { ChartData } from 'chart.js';
import { departmentExecution } from 'src/app/budgets/interfaces/execution.model';
import { detailDepartment } from 'src/app/budgets/interfaces/execution/deparments.interface';
import { ExecutionService } from 'src/app/budgets/services/execution.service';
import { BarChartData } from 'src/app/shared/charts/interfaces/bar-chart.interface';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css'],
  animations: [
    fadeInUpOnEnterAnimation({ duration: 1000 })
  ]
})
export class DepartmentsComponent {
  date = new Date()
  execution: departmentExecution[] = []
  detalis?: detailDepartment
  chartData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  }
  title: string = ''
  constructor(private executionService: ExecutionService) {
    this.executionService.getExecutionByDepartments(this.date).subscribe(data => {
      this.execution = data
      console.log(data);
      const values: number[] = []
      const labels: string[] = []
      const projections: number[] = []
      // data[0] = data.find(el => el._id === 'SMFA')!
      // data[1] = data.find(el => el._id === 'SMIS')!
      // data[2] = data.find(el => el._id === 'CM')!
      // data[3] = data.find(el => el._id === 'SMPDT')!
      // data[4] = data.find(el => el._id === 'SMFA')!
      // data[5] = data.find(el => el._id === 'SMFA')!
      // data[5] = data.find(el => el._id === 'SMFA')!
      data.forEach(el => {
        values.push(el.presupuesto_vigente)
        labels.push(el._id)
        projections.push(el.presupuesto_ejecutado)
      })
      this.chartData = {
        labels: labels,
        datasets: [{ label: 'VIGENTE', data: values }, { label: 'EJECUTADO', data: projections }]
      }

    })
  }

  selectSecretary(position: number) {
    this.detalis = undefined
    this.title = this.execution[position]._id
    this.executionService.getDetailsExecutionDepartment(this.date, this.execution[position]._id).subscribe(details => {
      this.detalis = details
    })
  }
  getPercent(initial: number, project: number): { value: string, progressClass: string } {
    if (project === 0) return { value: '0', progressClass: 'bg-danger' }
    const percent = (initial * 100) / project
    if (percent < 40) return { value: '0', progressClass: 'bg-danger' }
    else if (percent >= 40 && percent < 80) return { value: percent.toFixed(2), progressClass: 'bg-warning' }
    else return { value: percent.toFixed(2), progressClass: 'bg-success' }
  }
}
