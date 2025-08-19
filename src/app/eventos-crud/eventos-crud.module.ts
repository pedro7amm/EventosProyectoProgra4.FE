import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EventosCrudPageRoutingModule } from './eventos-crud-routing.module';

import { EventosCrudPage } from './eventos-crud.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EventosCrudPageRoutingModule,
    EventosCrudPage
  ]
})
export class EventosCrudPageModule {}
