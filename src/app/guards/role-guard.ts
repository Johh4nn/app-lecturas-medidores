// src/app/guards/role.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    // Obtener el rol requerido de la configuración de la ruta
    const requiredRole = route.data['role'];
    
    // Obtener el usuario actual
    const user = this.authService.getCurrentUser();

    // Si no hay usuario autenticado, redirigir a login
    if (!user) {
      console.log('RoleGuard: Usuario no autenticado, redirigiendo a login');
      return this.router.createUrlTree(['/login']);
    }

    // Si se requiere un rol específico y el usuario no lo tiene, redirigir al dashboard
    if (requiredRole && user.rol !== requiredRole) {
      console.log(`RoleGuard: Usuario con rol "${user.rol}" intentó acceder a ruta que requiere rol "${requiredRole}"`);
      return this.router.createUrlTree(['/dashboard']);
    }

    // Si todo está bien, permitir el acceso
    return true;
  }
}