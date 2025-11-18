// src/app/models/interfaces.ts

export interface PerfilUsuario {
  id: string;
  email: string;
  nombre: string;
  rol: 'administrador' | 'medidor';
  activo: boolean;
  creado_en?: string;
  actualizado_en?: string;
}

export interface Lectura {
  id?: string;
  usuario_id: string;
  numero_medidor: string;
  valor_lectura: number;
  foto_medidor_url?: string;
  foto_fachada_url?: string;
  latitud: number;
  longitud: number;
  observaciones?: string;
  creado_en?: string;
  perfil_usuario?: PerfilUsuario;
}

export interface LecturaForm {
  numero_medidor: string;
  valor_lectura: number;
  foto_medidor: string | null;
  foto_fachada: string | null;
  latitud: number;
  longitud: number;
  observaciones: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegistroData {
  email: string;
  password: string;
  nombre: string;
  rol: 'administrador' | 'medidor';
}