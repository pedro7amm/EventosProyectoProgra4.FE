import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CompraPage } from './compra.page';
import { CompraPageRoutingModule } from './compra-routing.module';

@NgModule({
  imports: [CommonModule, 
    FormsModule, 
    ReactiveFormsModule, 
    IonicModule, 
    CompraPageRoutingModule, 
    CompraPage]
})
export class CompraPageModule {}


