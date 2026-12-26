# Derechos (área N), tiendas y negocio (área O)

**No soy abogado ni asesor financiero.** Esto sirve para saber qué preguntarle a uno. Consultas web del 26 de diciembre de 2026.

## Antes de cobrar un peso
1. **El nombre.** «El Metro» describe justo el servicio de la empresa Metro de Medellín, y el juego usa sus líneas, *Metrocable*, *Metroplús*, *Cívica*. La empresa sí se opone a marcas parecidas: [frenó «Metro Cycles»](https://www.asuntoslegales.com.co/pleitos/metro-de-medellin-freno-el-registro-de-metro-cycles-ante-la-superindustria-y-comercio-3627384) y [«Cívicos»](https://www.asuntoslegales.com.co/pleitos/el-metro-de-medellin-le-cerro-el-paso-al-registro-de-la-marca-civicos-en-colombia-4542611). También perdió un caso porque [«metro» es palabra de uso común](https://www.asuntoslegales.com.co/metro-de-medellin). Nadie puede prometer el resultado (**sospecha de riesgo alto**). Lo más barato: un nombre propio (por ejemplo «La Línea Cien», que ya es suyo en la historia) y escribir al Metro pidiendo permiso o alianza.
2. **La llave de firma** nueva, fuera del repositorio.
3. **Arte hecho con IA** (ChatGPT, Gemini): revisar las condiciones de cada servicio y saber que la protección por derecho de autor de esas imágenes es incierta.
4. **Datos abiertos:** los créditos a OpenStreetMap (ODbL), Catastro, Three.js (MIT) y Alegreya (OFL) **están dentro del juego. Bien hecho.** La ODbL además puede pedir compartir la base de datos derivada: que lo confirme el abogado.
5. No hay archivo `LICENSE`; `AVISO-LEGAL.md` reserva los derechos. Con el repositorio público cualquiera puede descargar y jugar todo.

## ¿Pasaría hoy las tiendas?
| Tienda | Hoy | Falta |
|---|---|---|
| Google Play | **No** | llave de publicación; las compras y anuncios no existen (`AndroidBridge.java` responde `compras:false, anuncios:false`); ficha, política de privacidad, clasificación. Cuentas personales nuevas: [prueba cerrada con 12 personas durante 14 días](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) |
| App Store | **No** | no encontré proyecto de iOS; Apple [rechaza a veces envoltorios web](https://developer.apple.com/forums/thread/806726) por «función mínima» |
| Steam | **No comprobado** | hay paquetes de computador; no los probé en Windows ni Mac; falta página, demostración y 100 USD |

## El modelo (opinión)
- **El problema grave:** la página regala «Abrir todo» y la descarga completa para computador. El modelo cuenta con vender esa misma versión a 3 USD. En su caso medio con comunidad, «computador» es 1 360 de 4 241 USD: la tercera parte está en riesgo.
- Un anuncio por nivel con tope de 100 deja como máximo unos 0,18 USD por persona (su propia cuenta). Da poco y molesta en una historia bonita. Yo lo quitaría y dejaría: demostración (temporadas 1 y 2) gratis, juego completo de pago, donación.
- **Faltan en la cuenta:** su trabajo, impuestos, abogado, soporte, traducciones, revisión de nativos, teléfonos de prueba.

## Datos para el plan de negocios
| Supuesto (`tools/simular-negocio.mjs`) | Bajo | Probable | Alto | Fuente | Cómo medirlo de verdad |
|---|---|---|---|---|---|
| Instalaciones Android, sin comunidad | — | 6 000 | 60 000 | **sin dato** (supuesto del proyecto; optimista para un autor desconocido) | contador de la tienda, 90 días |
| Niveles jugados por instalación | 5 | 9 | 16 | **sin dato** | contar nivel alcanzado en la beta |
| Vuelven al día 1 / 7 / 30 (no está en el modelo) | — | 22 % / 4 % / 0,7 % | 40 % / 12 % / 4 % | medianas y 10 % mejor de [GameAnalytics](https://investgame.net/wp-content/uploads/2026/01/2026-01-20-Mobile_retention_benchmarks_2026.pdf) | beta de 100 personas |
| Anuncios que se llenan | 55 % | 75 % | 90 % | **sin dato** | panel de la red de anuncios |
| Pago por mil anuncios (banner/intersticial) | 0,8 / 1,5 | 1,8 / 2,6 | 3 / 4 | el proyecto cita a Adapty; no lo verifiqué | panel de la red |
| Compran la desbloqueada | 0,2 % | 0,6 % | 1,5 % | **sin dato** | ventas / instalaciones |
| Compran piezas | 0,2 % | 0,5 % | 1,2 % | **sin dato** | igual |
| Comisión celular / computador | | 15 % / 30 % | | el proyecto enlaza condiciones de Play; Steam 30 % es lo habitual | contratos |
| Ventas por lista de deseos (año 1) | 0,08 | 0,2 | 0,5 | referencia distinta: mediana de [0,15 en la primera semana, juegos con +25 000 listas](https://gamedevreports.substack.com/p/gamediscoverco-the-state-of-steam) | informe de Steam |
| Listas de deseos | 500 | (según caso) | 60 000 | **sin dato** | página de Steam abierta pronto |
| Donan | 0,005 % | 0,03 % | 0,1 % | **sin dato** | pasarela |
| Cuentas de tiendas | | 324 USD | | Play 25, Apple 99/año, Steam 100, Epic 100 | facturas |
| Registro de marca (Colombia, 1 clase, en línea, 2027) | | 1 441 000 COP | | [Valora Analitik](https://www.valoraanalitik.com/registrar-una-marca-sera-mas-costoso-en-colombia-estas-son-las-nuevas-tarifas-de-2027/); hay descuentos | recibo SIC |
| Horas del autor, abogado, impuestos, soporte | **no están** | | | **sin dato** | llevar registro de horas |

Los resultados de `docs/NEGOCIO-Y-GANANCIAS.md` coinciden con lo que hoy imprime el programa. Eso prueba la cuenta, no los supuestos. **No use las probabilidades «37 / 67 / 97 % de ganar» para decidir:** salen de rangos inventados por el propio proyecto.

**Calificación derechos: 5/10.** Tres cambios: nombre propio; concepto de un abogado; carta al Metro.
**Calificación negocio: 3/10.** Tres cambios: dejar de regalar lo que quiere vender; medir con 100 personas antes de gastar; buscar un patrocinador o convenio.
