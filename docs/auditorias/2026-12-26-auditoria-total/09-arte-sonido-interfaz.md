# Arte (J), sonido (K), interfaz y accesibilidad (L)

Capturas: `img/arte.jpg` (16 pantallas), `img/peq.jpg` (320 px), `img/land.jpg` (acostado), `img/idiomas.jpg`, y las de `01`.

## Arte (opinión sobre capturas)
**Lo bueno:** la portada, las viñetas y las tres letras propias tienen identidad clara y colombiana. Colores de línea reconocibles. La pantalla de la red se ve seria.
**Lo que delata acabado automático o a medias:**
- La portada promete un dibujo de historieta; el juego por dentro es otro: cenital con edificios genéricos, 3D de bloques y tableros planos.
- La carrera: suelo con ruido y personaje de bloques.
- En «Al volante», un edificio llena la pantalla al arrancar.
- Los árboles en 3D parecen piedras negras.
- Despacho y Armar cable parecen prototipos (fondo liso, cajas con una letra).
- Los emblemas de botones mezclan dibujos y símbolos.
¿Dibujada y 3D parecen el mismo juego? **No.** Comparten mapa e interfaz, pero no la mano. *Alto's Odyssey* o *Mini Metro* sostienen un solo estilo en cada pantalla.

**Calificación: 6/10.** Tres cambios: (1) llevar el estilo de la portada a tableros y personaje; (2) arreglar cámara de «Al volante» y árboles 3D; (3) una sola familia de iconos.

## Sonido
**No puedo oír.** Revisé el código (`src/js/00-core.js`): todo se genera al vuelo, sin archivos; música por secuenciador; avisos de estación con la voz del teléfono (`es-CO`). Ventaja: no pesa ni tiene licencias. Riesgo (sospecha): suena sintético y la voz cambia según el aparato.
**Lo que muestra el código:** 16 efectos (toque, cambio de aguja, choque, moneda, estrella, ganar, perder, puertas, timbre, pito, aviso, freno y otros), cinco músicas (portada, conducir, puzle, tensión e historia), interruptores separados para sonido y música, y silencio al salir de la app (probado por `tools/test.mjs`). No hay control de volumen, solo encendido o apagado.
**Calificación: 5/10, provisional y solo por código.** No mide si suena bien. Tres cambios: (1) volumen regulable; (2) probarlo con tres personas y audífonos; (3) un sonido propio de tren y de cable, no solo tonos.

## Interfaz y accesibilidad
| Tema | Resultado |
|---|---|
| Botones ≥ 44 px | No: laterales 40×38, pausa 48×43, ajustes 36 de alto, «+» del bus 35×33, cerrar tarjeta 12×24 |
| 320×600 | Botones de Ciudad Libre cortados («NDUCIR»); tarjetas encima del mapa |
| Acostado | Usable; los tableros quedan diminutos |
| Zoom del navegador | **Bloqueado** (`user-scalable=no` en `src/head.html`) |
| Menos movimiento | Se respeta en menús y cinemáticas |
| Teclado | Funciona en el juego y Escape en menús; no probé recorrer todo con Tab |
| Lector de pantalla | Muchos botones tienen solo `title`; no lo probé con un lector (sospecha) |
| Contraste de colores de línea | J (amarillo) y K (lima) casi no se leen con texto blanco (1,6 y 1,7); con negro sí (12–13). B y T con blanco: 2,7 y 2,9 |
| Daltonismo | T (verde), K (lima) y B (naranja) pueden confundirse; no hay otra señal además del color en el mapa pequeño (sospecha) |
| Primer minuto | La campaña guía bien; Ciudad Libre abruma |

**Calificación: 5/10.** Tres cambios: (1) botones de 44 px y menos a la vez; (2) una sola tarjeta de aviso en pantalla; (3) permitir zoom en menús y poner nombre accesible a los botones de icono.

## Segunda pasada (accesibilidad)
| Qué probé | Resultado |
|---|---|
| Letra del sistema al 200 % (Chromium) | El juego la ignora: los textos siguen en el mismo tamaño (S3). En la app Android falta probarlo |
| Tabulador en la portada | Recorre los 12 botones en orden. No probé todas las pantallas |
| Nombres para lector de pantalla en Ciudad Libre | 19 de 19 botones visibles tienen nombre o `title`. Corrige mi sospecha anterior; falta oírlo con un lector real |
| Daltonismo (deuteranopia simulada), mapa de la red | Los cables y el tranvía quedan en tonos casi iguales (`img/daltonismo.jpg`) (S3) |
| Tableta 800×1280 | Sin errores; la portada queda con letra pequeña y mucho espacio libre |
| Conducir con la tarjeta de historia abierta | Tapa cerca de un tercio de la pantalla, sobre la vía (S3) |
