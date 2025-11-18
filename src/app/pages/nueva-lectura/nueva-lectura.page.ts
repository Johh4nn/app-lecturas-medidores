// src/app/pages/nueva-lectura/nueva-lectura.page.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, AlertController } from '@ionic/angular';
import { LecturaService } from '../../services/lectura';
import { LecturaForm } from '../../models/interfaces';

@Component({
  selector: 'app-nueva-lectura',
  templateUrl: './nueva-lectura.page.html',
  styleUrls: ['./nueva-lectura.page.scss'],
  standalone: false
})
export class NuevaLecturaPage implements OnInit {
  lectura: LecturaForm = {
    numero_medidor: '',
    valor_lectura: 0,
    foto_medidor: null,
    foto_fachada: null,
    latitud: 0,
    longitud: 0,
    observaciones: ''
  };

  fotoMedidorBase64: string | null = null;
  fotoFachadaBase64: string | null = null;
  ubicacionObtenida = false;

  constructor(
    private lecturaService: LecturaService,
    private router: Router,
    private loadingController: LoadingController,
    private alertController: AlertController
  ) {}

  async ngOnInit() {
    await this.verificarPermisos();
  }

  private async verificarPermisos() {
    const camaraPermitida = await this.lecturaService.verificarPermisosCamara();
    const ubicacionPermitida = await this.lecturaService.verificarPermisosUbicacion();

    if (!camaraPermitida || !ubicacionPermitida) {
      await this.mostrarAlerta(
        'Permisos necesarios',
        'La aplicación necesita permisos de cámara y ubicación para funcionar correctamente.'
      );
    }
  }

  async tomarFotoMedidor() {
    const foto = await this.lecturaService.tomarFoto();
    if (foto) {
      this.fotoMedidorBase64 = `data:image/jpeg;base64,${foto}`;
      this.lectura.foto_medidor = foto;
    }
  }

  async tomarFotoFachada() {
    const foto = await this.lecturaService.tomarFoto();
    if (foto) {
      this.fotoFachadaBase64 = `data:image/jpeg;base64,${foto}`;
      this.lectura.foto_fachada = foto;
    }
  }

  async obtenerUbicacion() {
    const loading = await this.loadingController.create({
      message: 'Obteniendo ubicación...'
    });
    await loading.present();

    const ubicacion = await this.lecturaService.obtenerUbicacion();

    await loading.dismiss();

    if (ubicacion) {
      this.lectura.latitud = ubicacion.latitud;
      this.lectura.longitud = ubicacion.longitud;
      this.ubicacionObtenida = true;
      await this.mostrarAlerta(
        'Ubicación obtenida',
        `Lat: ${ubicacion.latitud.toFixed(6)}, Lng: ${ubicacion.longitud.toFixed(6)}`
      );
    } else {
      await this.mostrarAlerta(
        'Error',
        'No se pudo obtener la ubicación. Verifique que el GPS esté activado.'
      );
    }
  }

  async guardarLectura() {
    if (!this.validarFormulario()) {
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Guardando lectura...'
    });
    await loading.present();

    const result = await this.lecturaService.crearLectura(this.lectura);

    await loading.dismiss();

    if (result.success) {
      await this.mostrarAlerta('Éxito', 'Lectura guardada correctamente');
      this.router.navigate(['/mis-lecturas']);
    } else {
      await this.mostrarAlerta('Error', result.error || 'No se pudo guardar la lectura');
    }
  }

  private validarFormulario(): boolean {
    if (!this.lectura.numero_medidor) {
      this.mostrarAlerta('Error', 'Ingrese el número de medidor');
      return false;
    }

    if (!this.lectura.valor_lectura || this.lectura.valor_lectura <= 0) {
      this.mostrarAlerta('Error', 'Ingrese un valor de lectura válido');
      return false;
    }

    if (!this.ubicacionObtenida) {
      this.mostrarAlerta('Error', 'Debe obtener la ubicación GPS');
      return false;
    }

    if (!this.lectura.foto_medidor) {
      this.mostrarAlerta('Error', 'Debe tomar una foto del medidor');
      return false;
    }

    return true;
  }

  eliminarFotoMedidor() {
    this.fotoMedidorBase64 = null;
    this.lectura.foto_medidor = null;
  }

  eliminarFotoFachada() {
    this.fotoFachadaBase64 = null;
    this.lectura.foto_fachada = null;
  }

  private async mostrarAlerta(header: string, message: string) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: ['OK']
    });
    await alert.present();
  }
}