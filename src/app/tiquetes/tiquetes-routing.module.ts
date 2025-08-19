import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TiquetesPage } from './tiquetes.page';

const routes: Routes = [
  {
    path: '',
    component: TiquetesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TiquetesPageRoutingModule {}
