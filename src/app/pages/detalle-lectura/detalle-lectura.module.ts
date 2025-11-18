import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { DetalleLecturaPageRoutingModule } from './detalle-lectura-routing.module';

import { DetalleLecturaPage } from './detalle-lectura.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DetalleLecturaPageRoutingModule
  ],
  declarations: [DetalleLecturaPage]
})
export class DetalleLecturaPageModule {}
