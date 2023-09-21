import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoadInformationComponent } from './pages/load-information/load-information.component';
import { ExecutionRecordsComponent } from './pages/execution-records/execution-records.component';
import { CollectionComparisonComponent } from './pages/collection-comparison/collection-comparison.component';
import { ComparationsComponent } from './pages/comparations/comparations.component';
import { ProjectionComparisonComponent } from './projection-comparison/projection-comparison.component';
import { ExecutionDepartmentsComponent } from './pages/execution-departments/execution-departments.component';
import { ExecutionComponent } from './pages/execution/execution.component';
import { CollectionRecordsComponent } from './pages/collection-records/collection-records.component';
import { ExecutionRecordsSummaryComponent } from './pages/execution-records-summary/execution-records-summary.component';
import { roleGuard } from '../auth/guards/role.guard';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [roleGuard],
    data: { resource: ['officer'] },
  },
  // { path: 'records', component: RecordsComponent },
  { path: 'collection/records', component: CollectionRecordsComponent },
  { path: 'execution/records', component: ExecutionRecordsComponent },
  { path: 'execution/summary', component: ExecutionRecordsSummaryComponent },
  { path: 'collection/projection', component: ProjectionComparisonComponent },
  { path: 'collection/comparation', component: ComparationsComponent },
  { path: 'collection/history', component: CollectionComparisonComponent },
  { path: 'execution/departments', component: ExecutionDepartmentsComponent },
  { path: 'execution/comparation', component: ExecutionComponent },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class BudgetRoutingModule {}
