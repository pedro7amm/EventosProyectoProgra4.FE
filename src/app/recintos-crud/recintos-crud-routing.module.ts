import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RecintosCrudPage } from './recintos-crud.page';

const routes: Routes = [
  {
    path: '',
    component: RecintosCrudPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RecintosCrudPageRoutingModule {}
