# Lanzamiento de El Metro 4.0

> Plan por escalones. Un escalón se abre cuando el anterior cumple su señal, no por fecha. Los números salen de `docs/NEGOCIO-Y-GANANCIAS.md`.

## 1. Los escalones
| # | Escalón | Cuánto | Qué se hace | Señal para seguir |
|---|---|---|---|---|
| 0 | Alistar | 2 semanas | Cuentas de las tiendas, llave de firma nueva, nombre comercial y marca (§ 4), página oficial con la 4.0 | Una persona ajena instala y juega sin ayuda |
| 1 | Cien vecinos | 3 semanas | Beta cerrada: 100 personas de Medellín (§ 2). Play exige una prueba cerrada a las cuentas personales nuevas | 40 de 100 terminan la temporada 1; ningún cierre inesperado |
| 2 | Página oficial | 2 semanas | Web gratis en español e inglés, donación y descargas. Página de Steam abierta para listas de deseos | 5 000 visitas y 300 listas de deseos |
| 3 | Play Store en Colombia | 4 semanas | Al 10 %, 50 % y 100 % de los usuarios | Nota de 4,3 o más; menos de 1 % de cierres |
| 4 | América Latina, España y App Store | 6 semanas | Misma ficha, precios regionales | 1 de cada 5 vuelve al día siguiente |
| 5 | Steam, luego Epic, Microsoft y Amazon | Según fecha de festival | Versión completa a US$ 3 con demostración gratis | 2 000 listas de deseos antes de salir |
| 6 | El resto del mundo | Continuo | Portugués, hindi, indonesio, turco, árabe y los demás idiomas, con un creador por país | |

**Si una señal no se cumple:** se corrige y se repite el escalón. No se compra publicidad para tapar un problema del juego.

## 2. Cómo empezar la comunidad (desde hoy)
**La idea que se cuenta:** «Una línea que no está en ningún mapa». Se invita a buscarla; no se pide «descargue mi juego».

**Dónde vive:** un canal de WhatsApp o Telegram para avisos, un Discord para conversar y una cuenta de video corto. No más de tres al comienzo.

| Semana | Qué se publica | Meta |
|---|---|---|
| 1 | «Busca la Línea Cien»: la postal sin explicar y un video de 15 s con la cinemática inicial | 50 personas |
| 2 | Una historia del valle por día (hay 91), con su estación. Pregunta: «¿qué falta contar de su barrio?» | 150 |
| 3 | Reto: su red en el modo «Tu red», con captura | 300 |
| 4 | Se abren los 100 cupos de la beta para quien haya participado | 100 en beta |
| 5 a 8 | Un avance cada viernes: qué se arregló por lo que dijo la gente, con el nombre de quien lo dijo | 1 000 |

**A quién invitar primero:** grupos de aficionados a trenes y buses, colegios (sociales y ciencias), casas de cultura y corporaciones de barrio, guías de turismo, personas con discapacidad que prueben los controles, creadores locales de historia.

**Reglas de la casa:** se responde todo en un día; la crítica se agradece; nadie paga para entrar; ninguna historia de un barrio se publica sin que alguien del barrio la lea.

**Lo que la comunidad gana:** su nombre en los créditos, sus historias (con permiso) en la memoria del valle y votar la siguiente línea.

## 3. Conectar las tiendas (lo hace el titular; el juego ya tiene el puente)
El juego llama a cinco funciones y no cobra ni muestra precios mientras no existan: `tienda()`, `comprar(sku)`, `restaurar()`, `anuncio()` y `abrir(url)`. Responden con `EMcompra(sku, ok)` y `EManuncio(ok)`. Están descritas al comienzo de `src/js/98d-negocio.js`.

1. **Play Console:** crear la aplicación `co.metrozero.elmetro`, subir el paquete y crear un producto por pieza y el de la versión desbloqueada, con los mismos nombres que usa el juego.
   - **Servicio en primer plano (desde la 6.0):** Play pide declarar el tipo «uso especial» en *Contenido de la aplicación*. Texto para pegar: «El jugador enciende un turno de tren y lo maneja con los botones del aviso: cierra las puertas y decide en cada estación. Empieza solo si él lo activa, no usa internet y se apaga desde el mismo aviso». Play también pide un video corto donde se vea.
2. **Compras:** añadir la biblioteca de pagos en `android/app/build.gradle.kts` y completar `tienda()` en `AndroidBridge.java`.
3. **Anuncios:** cuenta de AdMob con contenido para familias; el anuncio se pide solo al terminar un nivel.
4. **Declaraciones:** sin recolección de datos propia; si hay anuncios, se declara lo que recoge AdMob y se actualiza la política de privacidad (`src/paginas/privacidad.html`, publicada como `privacidad.html`).
5. **iOS:** hace falta un Mac y la cuenta de Apple para envolver `dist/canal-ios/`.
6. **Donaciones y enlaces:** se llenan en `src/data/enlaces.js` (donar, tiendas, descargas). Lo vacío no se muestra.

**Paquetes listos:**
| Destino | Comando | Sale en |
|---|---|---|
| Página oficial | `node tools/build.mjs` | `dist/` |
| Windows, Mac y Linux gratis, en una sola descarga | `node tools/paquetes.mjs` | `dist/descargas/` |
| Steam, Epic, Microsoft, Amazon | `node tools/paquetes.mjs --premium` | `dist/tiendas/` |
| Android | `bash tools/apk.sh` | `dist/` |

## 4. Lo legal, pendiente del titular
- Vender con los nombres y marcas de entidades públicas necesita su permiso o un nombre comercial propio. Mientras se decide, el juego se presenta como obra independiente. Vale resolverlo antes del escalón 3, que es cuando empieza a cobrar.
- Registrar la obra en la Dirección Nacional de Derecho de Autor y la marca propia en la Superintendencia de Industria y Comercio (`motorcity/docs/propiedad-intelectual/`).

## 5. Qué se mira cada semana
Niveles por persona, dónde abandonan, nota de la tienda, cierres inesperados y porcentaje que compra. Con esos cinco números se repite la simulación.
