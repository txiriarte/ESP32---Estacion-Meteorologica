# Firmware ESP32 de Estación IAQ

El sketch `EstacionIAQ.ino` lee un sensor BME680 con Bosch BSEC, consulta observaciones de AEMET para la estación `9263D` y envía mediciones a Firebase Realtime Database. El led parpadeante suministra corriente suficiente para que powerbank no se desconecte, al detectar baja señal.

## Hardware y software

- Placa ESP32.
- Sensor Bosch BME680 conectado por I²C, con dirección alta (`BME68X_I2C_ADDR_HIGH`).
- LED de estado en GPIO 14.
- Arduino core para ESP32, biblioteca Bosch BSEC y ArduinoJson.

### Montaje de referencia

![Prototipo con ESP32 y sensor BME680 montados en una protoboard](../../pictures/montaje.jpg)

Diagrama de conexiones del firmware:

![Diagrama de cableado del ESP32, BME680 y LED de actividad](cableado.svg)

El firmware usa el bus I²C predeterminado del ESP32 Arduino: SDA en GPIO 21 y SCL en GPIO 22. Opcionalmente, conecta CS/CSB y SDO del BME680 a 3,3 V para seleccionar I²C y la dirección alta `0x77`; esto coincide con `BME68X_I2C_ADDR_HIGH`. El LED opcional va a GPIO 14 con una resistencia en serie. La foto es una referencia del prototipo; comprueba el pinout de tu placa y módulo antes de cablear.

## Configuración

1. Copia `config.example.h` como `config.h`.
2. Rellena las URL y claves de Firebase y AEMET, además de las redes Wi-Fi.
3. Abre `EstacionIAQ.ino` en Arduino IDE, selecciona la placa ESP32 e instala las bibliotecas indicadas.
4. Compila y carga el sketch.

## Funcionamiento

- Envía las mediciones del BME680 a Firebase cada 10 minutos.
- Consulta AEMET al cambiar la hora, a partir del minuto 35.
- Usa `WiFiMulti` para intentar conectarse a dos redes configuradas.

Nota de seguridad: el sketch llama a `setInsecure()` en las conexiones HTTPS, por lo que no valida los certificados TLS. Para un despliegue real, configura la validación de la CA del servidor.
