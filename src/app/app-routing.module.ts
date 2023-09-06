import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AppLayoutComponent } from './layout/app.layout.component';

const routes: Routes = [
  { path: '', redirectTo: '/budgets/dashboard', pathMatch: 'full' },
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      {
        path: 'budgets',
        loadChildren: () =>
          import('./budgets/budget.module').then((m) => m.BudgetModule),
      },
      {
        path: 'admin',
        loadChildren: () =>
          import('./admin/administration.module').then(
            (m) => m.AdministrationModule
          ),
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
