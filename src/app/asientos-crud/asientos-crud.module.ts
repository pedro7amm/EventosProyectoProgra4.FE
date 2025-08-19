import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AsientosCrudPageRoutingModule } from './asientos-crud-routing.module';

import { AsientosCrudPage } from './asientos-crud.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AsientosCrudPageRoutingModule,
    AsientosCrudPage
  ]
})
export class AsientosCrudPageModule {}
