// src/app/pages/detalle-lectura/detalle-lectura.page.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LoadingController } from '@ionic/angular';
import { LecturaService } from '../../services/lectura';
import { Lectura } from '../../models/interfaces';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

@Component({
  selector: 'app-detalle-lectura',
  templateUrl: './detalle-lectura.page.html',
  styleUrls: ['./detalle-lectura.page.scss'],
  standalone: false
})
export class DetalleLecturaPage implements OnInit {
  lectura: Lectura | null = null;
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private lecturaService: LecturaService,
    private loadingController: LoadingController
  ) {}

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      await this.cargarLectura(id);
    }
  }

  async cargarLectura(id: string) {
    const loading = await this.loadingController.create({
      message: 'Cargando detalle...'
    });
    await loading.present();

    this.lectura = await this.lecturaService.obtenerLecturaPorId(id);

    await loading.dismiss();
    this.cargando = false;
  }

  abrirEnMaps() {
    if (this.lectura) {
      const url = this.lecturaService.generarEnlaceGoogleMaps(
        this.lectura.latitud,
        this.lectura.longitud
      );
      window.open(url, '_system');
    }
  }

  formatearFecha(fecha: string | undefined): string {
    if (!fecha) return 'N/A';
    try {
      return format(new Date(fecha), "dd 'de' MMMM 'de' yyyy, HH:mm", { locale: es });
    } catch {
      return 'Fecha inválida';
    }
  }

  copiarCoordenadas() {
    if (this.lectura) {
      const coordenadas = `${this.lectura.latitud}, ${this.lectura.longitud}`;
      navigator.clipboard.writeText(coordenadas);
    }
  }
}