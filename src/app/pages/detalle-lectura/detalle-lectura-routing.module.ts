import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { DetalleLecturaPage } from './detalle-lectura.page';

const routes: Routes = [
  {
    path: '',
    component: DetalleLecturaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DetalleLecturaPageRoutingModule {}
