// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { SupabaseService } from './supabase';
import { StorageService } from './storage';
import { PerfilUsuario, LoginCredentials, RegistroData } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<PerfilUsuario | null>(null);
  public currentUser$: Observable<PerfilUsuario | null> = this.currentUserSubject.asObservable();

  constructor(
    private supabase: SupabaseService,
    private storage: StorageService,
    private router: Router
  ) {
    this.initializeAuth();
  }

  private async initializeAuth() {
    const session = await this.supabase.getSession();
    if (session?.user) {
      await this.loadUserProfile(session.user.id);
    }

    // Escuchar cambios de autenticación
    this.supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        await this.loadUserProfile(session.user.id);
      } else {
        this.currentUserSubject.next(null);
        await this.storage.remove('userProfile');
      }
    });
  }

  private async loadUserProfile(userId: string) {
    try {
      const { data, error } = await this.supabase.client
        .from('perfiles_usuario')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;

      if (data) {
        this.currentUserSubject.next(data);
        await this.storage.set('userProfile', data);
      }
    } catch (error) {
      console.error('Error al cargar perfil:', error);
    }
  }

  async login(credentials: LoginCredentials) {
    try {
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password
      });

      if (error) throw error;

      if (data.user) {
        await this.loadUserProfile(data.user.id);
        return { success: true, data: data.user };
      }

      return { success: false, error: 'No se pudo iniciar sesión' };
    } catch (error: any) {
      console.error('Error en login:', error);
      return { success: false, error: error.message || 'Error al iniciar sesión' };
    }
  }

  async registro(registroData: RegistroData) {
    try {
      const { data, error } = await this.supabase.auth.signUp({
        email: registroData.email,
        password: registroData.password,
        options: {
          data: {
            nombre: registroData.nombre,
            rol: registroData.rol
          }
        }
      });

      if (error) throw error;

      return { success: true, data: data.user };
    } catch (error: any) {
      console.error('Error en registro:', error);
      return { success: false, error: error.message || 'Error al registrar usuario' };
    }
  }

  async logout() {
    try {
      const { error } = await this.supabase.auth.signOut();
      if (error) throw error;

      this.currentUserSubject.next(null);
      await this.storage.clear();
      this.router.navigate(['/login']);
      return { success: true };
    } catch (error: any) {
      console.error('Error en logout:', error);
      return { success: false, error: error.message };
    }
  }

  getCurrentUser(): PerfilUsuario | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  isAdmin(): boolean {
    const user = this.currentUserSubject.value;
    return user?.rol === 'administrador';
  }

  isMedidor(): boolean {
    const user = this.currentUserSubject.value;
    return user?.rol === 'medidor';
  }
}