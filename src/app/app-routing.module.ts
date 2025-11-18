// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';
import { RoleGuard } from './guards/role-guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'registro',
    loadChildren: () => import('./pages/registro/registro.module').then( m => m.RegistroPageModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./pages/dashboard/dashboard.module').then( m => m.DashboardPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'nueva-lectura',
    loadChildren: () => import('./pages/nueva-lectura/nueva-lectura.module').then( m => m.NuevaLecturaPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'mis-lecturas',
    loadChildren: () => import('./pages/mis-lecturas/mis-lecturas.module').then( m => m.MisLecturasPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'detalle-lectura/:id',
    loadChildren: () => import('./pages/detalle-lectura/detalle-lectura.module').then( m => m.DetalleLecturaPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'todas-lecturas',
    loadChildren: () => import('./pages/todas-lecturas/todas-lecturas.module').then( m => m.TodasLecturasPageModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { role: 'administrador' }
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }