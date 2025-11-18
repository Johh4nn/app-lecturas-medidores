// src/app/pages/mis-lecturas/mis-lecturas.page.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { LecturaService } from '../../services/lectura';
import { Lectura } from '../../models/interfaces';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

@Component({
  selector: 'app-mis-lecturas',
  templateUrl: './mis-lecturas.page.html',
  styleUrls: ['./mis-lecturas.page.scss'],
  standalone: false
})
export class MisLecturasPage implements OnInit {
  lecturas: Lectura[] = [];
  cargando = true;

  constructor(
    private lecturaService: LecturaService,
    private router: Router,
    private loadingController: LoadingController
  ) {}

  ngOnInit() {
    this.cargarLecturas();
  }

  ionViewWillEnter() {
    this.cargarLecturas();
  }

  async cargarLecturas() {
    this.cargando = true;

    const loading = await this.loadingController.create({
      message: 'Cargando lecturas...'
    });
    await loading.present();

    this.lecturas = await this.lecturaService.obtenerMisLecturas();

    await loading.dismiss();
    this.cargando = false;
  }

  verDetalle(lectura: Lectura) {
    this.router.navigate(['/detalle-lectura', lectura.id]);
  }

  abrirEnMaps(lectura: Lectura) {
    const url = this.lecturaService.generarEnlaceGoogleMaps(
      lectura.latitud,
      lectura.longitud
    );
    window.open(url, '_system');
  }

  formatearFecha(fecha: string | undefined): string {
    if (!fecha) return 'N/A';
    try {
      return format(new Date(fecha), "dd/MM/yyyy HH:mm", { locale: es });
    } catch {
      return 'Fecha inválida';
    }
  }

  async refrescar(event: any) {
    await this.cargarLecturas();
    event.target.complete();
  }
}