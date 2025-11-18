// src/app/services/lectura.service.ts
import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Geolocation } from '@capacitor/geolocation';
import { SupabaseService } from './supabase';
import { AuthService } from './auth';
import { Lectura, LecturaForm } from '../models/interfaces';

@Injectable({
  providedIn: 'root'
})
export class LecturaService {
  constructor(
    private supabase: SupabaseService,
    private auth: AuthService
  ) {}

  // Tomar foto
  async tomarFoto(): Promise<string | null> {
    try {
      const image = await Camera.getPhoto({
        quality: 80,
        allowEditing: false,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera
      });

      return image.base64String || null;
    } catch (error) {
      console.error('Error al tomar foto:', error);
      return null;
    }
  }

  // Obtener ubicación actual
  async obtenerUbicacion(): Promise<{ latitud: number; longitud: number } | null> {
    try {
      const coordinates = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000
      });

      return {
        latitud: coordinates.coords.latitude,
        longitud: coordinates.coords.longitude
      };
    } catch (error) {
      console.error('Error al obtener ubicación:', error);
      return null;
    }
  }

  // Subir foto a Supabase Storage
  async subirFoto(base64String: string, tipo: 'medidor' | 'fachada'): Promise<string | null> {
    try {
      const user = this.auth.getCurrentUser();
      if (!user) throw new Error('Usuario no autenticado');

      const fileName = `${user.id}/${tipo}_${Date.now()}.jpg`;
      
      // Convertir base64 a blob
      const byteCharacters = atob(base64String);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'image/jpeg' });

      const { data, error } = await this.supabase.storage
        .from('lecturas')
        .upload(fileName, blob, {
          contentType: 'image/jpeg',
          upsert: false
        });

      if (error) throw error;

      // Obtener URL pública
      const { data: urlData } = this.supabase.storage
        .from('lecturas')
        .getPublicUrl(fileName);

      return urlData.publicUrl;
    } catch (error) {
      console.error('Error al subir foto:', error);
      return null;
    }
  }

  // Crear nueva lectura
  async crearLectura(lecturaForm: LecturaForm): Promise<{ success: boolean; error?: string; data?: Lectura }> {
    try {
      const user = this.auth.getCurrentUser();
      if (!user) {
        return { success: false, error: 'Usuario no autenticado' };
      }

      let fotoMedidorUrl = null;
      let fotoFachadaUrl = null;

      // Subir fotos si existen
      if (lecturaForm.foto_medidor) {
        fotoMedidorUrl = await this.subirFoto(lecturaForm.foto_medidor, 'medidor');
      }

      if (lecturaForm.foto_fachada) {
        fotoFachadaUrl = await this.subirFoto(lecturaForm.foto_fachada, 'fachada');
      }

      // Insertar lectura
      const { data, error } = await this.supabase.client
        .from('lecturas')
        .insert({
          usuario_id: user.id,
          numero_medidor: lecturaForm.numero_medidor,
          valor_lectura: lecturaForm.valor_lectura,
          foto_medidor_url: fotoMedidorUrl,
          foto_fachada_url: fotoFachadaUrl,
          latitud: lecturaForm.latitud,
          longitud: lecturaForm.longitud,
          observaciones: lecturaForm.observaciones
        })
        .select()
        .single();

      if (error) throw error;

      return { success: true, data: data };
    } catch (error: any) {
      console.error('Error al crear lectura:', error);
      return { success: false, error: error.message || 'Error al guardar lectura' };
    }
  }

  // Obtener lecturas del usuario actual
  async obtenerMisLecturas(): Promise<Lectura[]> {
    try {
      const user = this.auth.getCurrentUser();
      if (!user) return [];

      const { data, error } = await this.supabase.client
        .from('lecturas')
        .select('*, perfil_usuario:perfiles_usuario(*)')
        .eq('usuario_id', user.id)
        .order('creado_en', { ascending: false });

      if (error) throw error;

      return data || [];
    } catch (error) {
      console.error('Error al obtener lecturas:', error);
      return [];
    }
  }

  // Obtener todas las lecturas (solo administradores)
  async obtenerTodasLasLecturas(): Promise<Lectura[]> {
    try {
      const { data, error } = await this.supabase.client
        .from('lecturas')
        .select('*, perfil_usuario:perfiles_usuario(*)')
        .order('creado_en', { ascending: false });

      if (error) throw error;

      return data || [];
    } catch (error) {
      console.error('Error al obtener todas las lecturas:', error);
      return [];
    }
  }

  // Obtener lectura por ID
  async obtenerLecturaPorId(id: string): Promise<Lectura | null> {
    try {
      const { data, error } = await this.supabase.client
        .from('lecturas')
        .select('*, perfil_usuario:perfiles_usuario(*)')
        .eq('id', id)
        .single();

      if (error) throw error;

      return data;
    } catch (error) {
      console.error('Error al obtener lectura:', error);
      return null;
    }
  }

  // Generar enlace de Google Maps
  generarEnlaceGoogleMaps(latitud: number, longitud: number): string {
    return `https://www.google.com/maps?q=${latitud},${longitud}`;
  }

  // Verificar permisos de cámara
  async verificarPermisosCamara(): Promise<boolean> {
    try {
      const permissions = await Camera.checkPermissions();
      if (permissions.camera === 'granted') {
        return true;
      }

      const request = await Camera.requestPermissions({ permissions: ['camera'] });
      return request.camera === 'granted';
    } catch (error) {
      console.error('Error al verificar permisos de cámara:', error);
      return false;
    }
  }

  // Verificar permisos de ubicación
  async verificarPermisosUbicacion(): Promise<boolean> {
    try {
      const permissions = await Geolocation.checkPermissions();
      if (permissions.location === 'granted') {
        return true;
      }

      const request = await Geolocation.requestPermissions({ permissions: ['location'] });
      return request.location === 'granted';
    } catch (error) {
      console.error('Error al verificar permisos de ubicación:', error);
      return false;
    }
  }
}