import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RecintosCrudPageRoutingModule } from './recintos-crud-routing.module';

import { RecintosCrudPage } from './recintos-crud.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RecintosCrudPageRoutingModule,
    RecintosCrudPage
  ]
})
export class RecintosCrudPageModule {}
