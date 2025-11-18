// src/app/pages/registro/registro.page.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, AlertController } from '@ionic/angular';
import { AuthService } from '../../services/auth';
import { RegistroData } from '../../models/interfaces';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false
})
export class RegistroPage {
  registroData: RegistroData = {
    email: '',
    password: '',
    nombre: '',
    rol: 'medidor'
  };

  confirmarPassword = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private loadingController: LoadingController,
    private alertController: AlertController
  ) {}

  async registro() {
    if (!this.validarFormulario()) {
      return;
    }

    const loading = await this.loadingController.create({
      message: 'Registrando usuario...'
    });
    await loading.present();

    const result = await this.authService.registro(this.registroData);

    await loading.dismiss();

    if (result.success) {
      await this.mostrarAlerta(
        'Éxito',
        'Usuario registrado correctamente. Por favor verifica tu email.'
      );
      this.router.navigate(['/login']);
    } else {
      await this.mostrarAlerta('Error', result.error || 'No se pudo registrar el usuario');
    }
  }

  private validarFormulario(): boolean {
    if (!this.registroData.email || !this.registroData.password || !this.registroData.nombre) {
      this.mostrarAlerta('Error', 'Por favor complete todos los campos');
      return false;
    }

    if (this.registroData.password !== this.confirmarPassword) {
      this.mostrarAlerta('Error', 'Las contraseñas no coinciden');
      return false;
    }

    if (this.registroData.password.length < 6) {
      this.mostrarAlerta('Error', 'La contraseña debe tener al menos 6 caracteres');
      return false;
    }

    return true;
  }

  volverALogin() {
    this.router.navigate(['/login']);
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