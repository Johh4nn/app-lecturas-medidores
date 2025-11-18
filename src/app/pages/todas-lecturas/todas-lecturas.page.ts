// src/app/pages/todas-lecturas/todas-lecturas.page.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { LecturaService } from '../../services/lectura';
import { Lectura } from '../../models/interfaces';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

@Component({
  selector: 'app-todas-lecturas',
  templateUrl: './todas-lecturas.page.html',
  styleUrls: ['./todas-lecturas.page.scss'],
  standalone: false
})
export class TodasLecturasPage implements OnInit {
  lecturas: Lectura[] = [];
  lecturasFiltradas: Lectura[] = [];
  cargando = true;
  terminoBusqueda = '';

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

    this.lecturas = await this.lecturaService.obtenerTodasLasLecturas();
    this.lecturasFiltradas = [...this.lecturas];

    await loading.dismiss();
    this.cargando = false;
  }

  buscarLecturas(event: any) {
    const termino = event.target.value.toLowerCase();
    this.terminoBusqueda = termino;

    if (!termino) {
      this.lecturasFiltradas = [...this.lecturas];
      return;
    }

    this.lecturasFiltradas = this.lecturas.filter(lectura => {
      return (
        lectura.numero_medidor.toLowerCase().includes(termino) ||
        lectura.perfil_usuario?.nombre?.toLowerCase().includes(termino) ||
        lectura.observaciones?.toLowerCase().includes(termino)
      );
    });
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

  obtenerEstadisticas() {
    return {
      total: this.lecturas.length,
      hoy: this.lecturas.filter(l => {
        if (!l.creado_en) return false;
        const fecha = new Date(l.creado_en);
        const hoy = new Date();
        return fecha.toDateString() === hoy.toDateString();
      }).length
    };
  }
}