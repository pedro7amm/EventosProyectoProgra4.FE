import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EventosCrudPage } from './eventos-crud.page';

const routes: Routes = [
  {
    path: '',
    component: EventosCrudPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EventosCrudPageRoutingModule {}
