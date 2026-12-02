# Estación IAQ

Aplicación móvil para consultar las mediciones del sensor ESP32 y datos meteorológicos. Sensor envía datos a firebase (creada por usuario) autenticado con clave secreta. Está pensada para que usuario tenga acceso a panel de grafana creado por él. De momento, la referencia de ubicación está configurada para Pamplona y en caso de usar GPS, busca estación más cercana de Navarra.

## Capturas de la app

<p align="center">
  <img src="pictures/app1.jpg" alt="Pantalla de estación con mediciones IAQ e interior" width="180">
  <img src="pictures/app11.jpg" alt="Mediciones interiores y datos meteorológicos exteriores" width="180">
  <img src="pictures/app2.jpg" alt="Pantalla con criterios y rangos IAQ" width="180">
  <img src="pictures/app3.jpg" alt="Explicación de las métricas IAQ y acceso al histórico de Grafana" width="180">
</p>

## Requisitos

- Node.js y npm.
- EAS CLI (`eas-cli`) y una cuenta Expo con acceso a EAS Build.

El proyecto usa Expo SDK 58 (ver `package.json`).

## Preparación

Abre `comun/config.js` y sustituye los cuatro valores de ejemplo por los tuyos antes de ejecutar o compilar la app:

```sh
npm ci
```

## Ejecutar

Para comprobar app en desarrollo o para uso sin instalación se puede instalar Expo Go en android o ios y escanear el código QR lanzando:

```sh
npm start
```
En máquina virtual puede que sea necesario configurar un adaptador de red en puente o equivalente, verificando que el host tiene conectividad con el guest. Para lanzar, pueden hacer falta comandos de este tipo:

```sh
REACT_NATIVE_PACKAGER_HOSTNAME= "dir_ip_vm" npx expo start --lan --clear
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
