import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TodasLecturasPage } from './todas-lecturas.page';

const routes: Routes = [
  {
    path: '',
    component: TodasLecturasPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TodasLecturasPageRoutingModule {}
