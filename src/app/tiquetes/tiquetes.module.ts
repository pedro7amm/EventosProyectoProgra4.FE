import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TiquetesPageRoutingModule } from './tiquetes-routing.module';

import { TiquetesPage } from './tiquetes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TiquetesPageRoutingModule,
    TiquetesPage
  ]
})
export class TiquetesPageModule {}
