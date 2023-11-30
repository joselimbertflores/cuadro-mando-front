import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoadInformationComponent } from './dialogs/load-information/load-information.component';
import { ExecutionRecordsComponent } from './pages/execution-records/execution-records.component';
import { CollectionHistoryComponent } from './pages/collection-history/collection-history.component';
import { CollectionComparisonComponent } from './pages/collection-comparison/collection-comparison.component';
import { ExecutionDepartmentsComponent } from './pages/execution-departments/execution-departments.component';
import { ExecutionComponent } from './pages/execution/execution.component';
import { CollectionRecordsComponent } from './pages/collection-records/collection-records.component';
import { ExecutionRecordsSummaryComponent } from './pages/execution-records-summary/execution-records-summary.component';
import { roleGuard } from '../auth/guards/role.guard';
import { CollectionProjectionComponent } from './pages/collection-projection/collection-projection.component';

const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [roleGuard],
    data: { resource: ['officer'] },
  },
  {
    path: 'collection/records',
    component: CollectionRecordsComponent,
    canActivate: [roleGuard],
    data: { resource: ['collection'] },
  },
  {
    path: 'executions/records',
    component: ExecutionRecordsComponent,
    canActivate: [roleGuard],
    data: { resource: ['execution'] },
  },
  { path: 'executions/summary', component: ExecutionRecordsSummaryComponent },
  { path: 'collection/projection', component: CollectionProjectionComponent },
  { path: 'collection/comparation', component: CollectionComparisonComponent },
  { path: 'collection/history', component: CollectionHistoryComponent },
  { path: 'executions/comparation', component: ExecutionComponent },
  { path: 'executions/:date', component: ExecutionDepartmentsComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class BudgetRoutingModule {}
