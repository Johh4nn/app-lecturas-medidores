// capacitor.config.ts
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'ec.gob.quito.lecturamedidores',
  appName: 'Lectura Medidores DMQ',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    Camera: {
      permissions: {
        camera: "Esta aplicación necesita acceso a la cámara para tomar fotos de los medidores"
      }
    },
    Geolocation: {
      permissions: {
        location: "Esta aplicación necesita acceso a la ubicación para registrar las coordenadas GPS"
      }
    }
  }
};

export default config;