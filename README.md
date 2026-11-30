# Estación IAQ

Aplicación móvil para consultar las mediciones del sensor y datos meteorológicos.

## Requisitos

- Node.js y npm.
- EAS CLI (`eas-cli`) y una cuenta Expo con acceso a EAS Build.

El proyecto usa Expo SDK 58 (ver `package.json`).

## Preparación

Abre `comun/config.js` y sustituye los cuatro valores de ejemplo por los tuyos antes de ejecutar o compilar la app:

```sh
npm ci
```

No subas tus credenciales a GitHub. Los valores incluidos en la app compilada pueden extraerse del APK; usa credenciales de prueba y limita los permisos de Firebase.

## Ejecutar

```sh
npm start
```

## Compilar APK Android

El proyecto ya está vinculado a EAS. Después de editar `comun/config.js` con tus valores, inicia sesión y lanza la compilación:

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
