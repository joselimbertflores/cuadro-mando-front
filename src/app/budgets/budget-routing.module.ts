import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoadInformationComponent } from './pages/load-information/load-information.component';
import { RecordsComponent } from './pages/records/records.component';
import { CollectionComparisonComponent } from './pages/collection-comparison/collection-comparison.component';
import { ComparationsComponent } from './pages/comparations/comparations.component';
import { ProjectionComparisonComponent } from './projection-comparison/projection-comparison.component';
import { ExecutionDepartmentsComponent } from './pages/execution-departments/execution-departments.component';
import { ExecutionComponent } from './pages/execution/execution.component';
import { CollectionRecordsComponent } from './pages/collection-records/collection-records.component';

const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'execution', component: ExecutionComponent },
  { path: 'records', component: RecordsComponent },
  { path: 'collection-records', component: CollectionRecordsComponent },
  { path: 'comparations', component: ComparationsComponent },
  { path: 'history', component: CollectionComparisonComponent },
  { path: 'projections', component: ProjectionComparisonComponent },
  { path: 'execution/departments', component: ExecutionDepartmentsComponent },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class BudgetRoutingModule {}
