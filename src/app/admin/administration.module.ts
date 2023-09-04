import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersComponent } from './pages/users/users.component';
import { AdministrationRoutingModule } from './administration-routing.module';

@NgModule({
  declarations: [UsersComponent],
  imports: [CommonModule, AdministrationRoutingModule],
})
export class AdministrationModule {}
