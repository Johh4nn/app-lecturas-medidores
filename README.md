# Guía Completa de Instalación - App Lectura de Medidores DMQ

## 1. Prerrequisitos

- Node.js (v16 o superior)
- npm o yarn
- Ionic CLI: `npm install -g @ionic/cli`
- Android Studio (para desarrollo Android)
- Xcode (para desarrollo iOS - solo en Mac)

## 2. Crear y Configurar el Proyecto

### 2.1 Crear proyecto Ionic
```bash
ionic start app-lecturas-medidores blank --type=angular --no-git
cd app-lecturas-medidores
```

### 2.2 Instalar dependencias
```bash
npm install @supabase/supabase-js
npm install @capacitor/camera @capacitor/geolocation @capacitor/filesystem
npm install @ionic/storage-angular
npm install date-fns
```

### 2.3 Añadir plataformas
```bash
ionic cap add android
ionic cap add ios
```

## 3. Generar Estructura

### 3.1 Generar páginas
```bash
ionic generate page pages/login
ionic generate page pages/registro
ionic generate page pages/dashboard
ionic generate page pages/nueva-lectura
ionic generate page pages/mis-lecturas
ionic generate page pages/detalle-lectura
ionic generate page pages/todas-lecturas
```

### 3.2 Generar servicios
```bash
ionic generate service services/auth
ionic generate service services/supabase
ionic generate service services/lectura
ionic generate service services/storage
```

### 3.3 Generar guards
```bash
ionic generate guard guards/auth
ionic generate guard guards/role
```

## 4. Configurar Supabase

### 4.1 Crear cuenta en Supabase
1. Ir a https://supabase.com
2. Crear un nuevo proyecto
3. Esperar a que el proyecto esté listo

### 4.2 Ejecutar las tablas en Supabase
1. Ir a SQL Editor en Supabase
2. Copiar y ejecutar el script SQL que te proporcioné
3. Ir a Storage y ejecutar el script para crear el bucket de lecturas

### 4.3 Obtener credenciales
1. Ir a Settings > API
2. Copiar la `URL` del proyecto
3. Copiar la clave `anon/public`

### 4.4 Configurar environment.ts
En `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  supabase: {
    url: 'TU_URL_DE_SUPABASE',
    key: 'TU_CLAVE_ANON'
  }
};
```

En `src/environments/environment.prod.ts`:
```typescript
export const environment = {
  production: true,
  supabase: {
    url: 'TU_URL_DE_SUPABASE',
    key: 'TU_CLAVE_ANON'
  }
};
```

## 5. Copiar el Código

Copia todos los archivos TypeScript, HTML y SCSS proporcionados en sus respectivas ubicaciones:

- Models: `src/app/models/interfaces.ts`
- Services: `src/app/services/*.service.ts`
- Guards: `src/app/guards/*.guard.ts`
- Pages: `src/app/pages/**/*`
- App Routing: `src/app/app-routing.module.ts`
- App Module: `src/app/app.module.ts`
- Capacitor Config: `capacitor.config.ts`

## 6. Asegurar FormsModule en todos los módulos de páginas

Para cada página generada, asegúrate que su módulo tenga esta estructura:

```typescript
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    // El routing module específico
  ],
  declarations: [/* La página correspondiente */]
})
export class NombrePaginaModule {}
```

## 7. Probar en Navegador

```bash
ionic serve
```

La aplicación debería abrirse en `http://localhost:8100`

## 8. Compilar y Probar en Android

### 8.1 Compilar
```bash
ionic build
ionic cap sync
```

### 8.2 Abrir en Android Studio
```bash
ionic cap open android
```

### 8.3 Configurar permisos
Asegúrate que `android/app/src/main/AndroidManifest.xml` tenga los permisos necesarios (ya proporcionados).

### 8.4 Crear archivo file_paths.xml
Crear `android/app/src/main/res/xml/file_paths.xml`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<paths xmlns:android="http://schemas.android.com/apk/res/android">
    <external-files-path name="my_images" path="." />
    <external-path name="external_files" path="." />
    <cache-path name="cache" path="." />
</paths>
```

### 8.5 Ejecutar en dispositivo/emulador
En Android Studio:
1. Conectar un dispositivo Android o iniciar un emulador
2. Click en el botón "Run" (triángulo verde)

## 9. Compilar y Probar en iOS (Solo Mac)

### 9.1 Compilar
```bash
ionic build
ionic cap sync
```

### 9.2 Abrir en Xcode
```bash
ionic cap open ios
```

### 9.3 Configurar permisos en Info.plist
Añadir estas claves en `ios/App/App/Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>Esta aplicación necesita acceso a la cámara para tomar fotos de los medidores</string>
<key>NSLocationWhenInUseUsageDescription</key>
<string>Esta aplicación necesita acceso a la ubicación para registrar las coordenadas GPS</string>
<key>NSPhotoLibraryUsageDescription</key>
<string>Esta aplicación necesita acceso a la galería de fotos</string>
```

### 9.4 Ejecutar en dispositivo/simulador
En Xcode:
1. Seleccionar un dispositivo o simulador
2. Click en el botón "Play"

## 10. Crear Usuarios de Prueba en Supabase

### 10.1 Desde la aplicación
Usar la pantalla de registro para crear usuarios de prueba.

### 10.2 Desde Supabase Dashboard (alternativa)
1. Ir a Authentication > Users
2. Click en "Invite user" o "Add user"
3. Ingresar email y contraseña
4. El trigger automáticamente creará el perfil en la tabla `perfiles_usuario`

### 10.3 Cambiar rol de usuario
```sql
UPDATE perfiles_usuario 
SET rol = 'administrador' 
WHERE email = 'admin@example.com';
```

## 11. Funcionalidades por Rol

### Medidor:
- Registrar nuevas lecturas
- Ver sus propias lecturas
- Ver detalle de sus lecturas
- Abrir ubicaciones en Google Maps

### Administrador:
- Todo lo que hace un medidor
- Ver todas las lecturas de todos los medidores
- Buscar lecturas por medidor o usuario
- Ver estadísticas generales

## 12. Solución de Problemas Comunes

### Error de permisos de cámara
- Android: Verificar AndroidManifest.xml
- iOS: Verificar Info.plist
- Reinstalar la app después de cambios en permisos

### Error de ubicación
- Activar GPS en el dispositivo
- Verificar permisos de ubicación
- Probar en exterior para mejor señal GPS

### Error de Supabase
- Verificar URL y KEY en environment.ts
- Verificar que las políticas RLS estén activas
- Revisar console de Supabase para logs

### Error al subir fotos
- Verificar que el bucket 'lecturas' exista en Storage
- Verificar políticas del bucket
- Verificar tamaño de la foto (máximo 5MB recomendado)

## 13. Compilación para Producción

### Android
```bash
ionic build --prod
ionic cap sync
# Abrir en Android Studio y generar APK/AAB firmado
```

### iOS
```bash
ionic build --prod
ionic cap sync
# Abrir en Xcode y archivar para App Store
```

## 14. Mejoras Futuras Sugeridas

- Modo offline con sincronización
- Firma digital del medidor
- Reportes y exportación a Excel
- Notificaciones push
- Mapa con todas las lecturas
- Filtros avanzados por fecha, zona, etc.
- Dashboard con gráficos estadísticos
- Backup automático de datos
