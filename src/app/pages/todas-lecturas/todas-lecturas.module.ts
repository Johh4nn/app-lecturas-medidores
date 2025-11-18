import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TodasLecturasPageRoutingModule } from './todas-lecturas-routing.module';

import { TodasLecturasPage } from './todas-lecturas.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TodasLecturasPageRoutingModule
  ],
  declarations: [TodasLecturasPage]
})
export class TodasLecturasPageModule {}
