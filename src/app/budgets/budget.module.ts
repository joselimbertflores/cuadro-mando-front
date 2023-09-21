import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material/material.module';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoadInformationComponent } from './pages/load-information/load-information.component';
import { BudgetRoutingModule } from './budget-routing.module';
import { ExecutionRecordsComponent } from './pages/execution-records/execution-records.component';
import { NgChartsModule } from 'ng2-charts';
import { SharedModule } from '../shared/shared.module';
import { DetailsEarningComponent } from './dialogs/details-earning/details-earning.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RegisterComponent } from './pages/register/register.component';
import { DetailsExecutionComponent } from './dialogs/details-execution/details-execution.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { CollectionComparisonComponent } from './pages/collection-comparison/collection-comparison.component';
import { ConfigDateComponent } from './bottomSheets/config-date/config-date.component';
import { ComparationsComponent } from './pages/comparations/comparations.component';
import { ProjectionComparisonComponent } from './projection-comparison/projection-comparison.component';
import { ExecutionDepartmentsComponent } from './pages/execution-departments/execution-departments.component';
import { ComparisonEarningComponent } from './bottomSheets/comparison-earning/comparison-earning.component';
import { ExecutionComponent } from './pages/execution/execution.component';
import { ExecutionRegisterDialogComponent } from './dialogs/execution-register-dialog/execution-register-dialog.component';
import { CurrencyMaskModule } from 'ng2-currency-mask';
import { CollectionRecordsComponent } from './pages/collection-records/collection-records.component';
import { ExecutionRecordsSummaryComponent } from './pages/execution-records-summary/execution-records-summary.component';

@NgModule({
  declarations: [
    DashboardComponent,
    LoadInformationComponent,
    ExecutionRecordsComponent,
    DetailsEarningComponent,
    RegisterComponent,
    DetailsExecutionComponent,
    CollectionComparisonComponent,
    ConfigDateComponent,
    ComparationsComponent,
    ProjectionComparisonComponent,
    ExecutionDepartmentsComponent,
    ComparisonEarningComponent,
    ExecutionComponent,
    ExecutionRegisterDialogComponent,
    CollectionRecordsComponent,
    ExecutionRecordsSummaryComponent,
  ],
  imports: [
    CommonModule,
    BudgetRoutingModule,
    MaterialModule,
    NgChartsModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgApexchartsModule,
    CurrencyMaskModule
  ],
})
export class BudgetModule {}
