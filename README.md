# Estación IAQ

Aplicación móvil para consultar las mediciones del sensor y datos meteorológicos.

## Requisitos

- Node.js y npm.
- EAS CLI (`eas-cli`) y una cuenta Expo con acceso a EAS Build.

El proyecto usa Expo SDK 58 (ver `package.json`).

## Preparación

Prepara el archivo local y edítalo con tus valores:

```sh
npm ci
cp .env.example .env
```

Configura en `.env` las variables del archivo de ejemplo.

`.env` está excluido de Git. Las variables `EXPO_PUBLIC_*` se incluyen en la app compilada y pueden extraerse del APK; usa credenciales de prueba y limita los permisos de Firebase.

## Ejecutar

```sh
npm start
```

## Compilar APK Android

Inicia sesión en Expo, vincula el proyecto EAS y crea estas cuatro variables en **Project settings → Environment variables**, en el entorno `preview`. Usa visibilidad `Sensitive` para que EAS pueda insertarlas durante el bundle. Sus valores seguirán siendo accesibles desde la app compilada.

```sh
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest build --profile preview --platform android
```

Al terminar, EAS proporciona un enlace para descargar el APK e instalarlo en un dispositivo Android.

## Firmware ESP32

El firmware ESP32 y su documentación de hardware están en [`firmware/EstacionIAQ`](firmware/EstacionIAQ/README.md).

## Grafana

La app puede abrir un dashboard de Grafana Cloud, fuente de datos y dashboard. Consulta la [guía de configuración de Grafana](grafana/README.md).
