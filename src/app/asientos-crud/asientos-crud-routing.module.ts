import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AsientosCrudPage } from './asientos-crud.page';

const routes: Routes = [
  {
    path: '',
    component: AsientosCrudPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AsientosCrudPageRoutingModule {}
