# El negocio de El Metro 4.0 · simulación de ganancias

> 25‑dic‑2026. Es una hipótesis con supuestos escritos, no un pronóstico. Se repite con `node tools/simular-negocio.mjs`; los supuestos están juntos en el objeto `S`.

## 1. El modelo, como lo pidió el autor
| Canal | Precio | Qué trae |
|---|---|---|
| Página oficial (web) | Gratis | Todo abierto si el jugador quiere, un anuncio por nivel, donaciones, descargas para Windows, Mac y Linux |
| Play Store y App Store | Gratis | Se abre jugando. Piezas sueltas (US$ 0,49 y 0,99), donación y la versión desbloqueada |
| Versión desbloqueada | US$ 3, una vez | Todo abierto y sin anuncios, para siempre |
| Steam, Epic, Microsoft, Amazon | US$ 3 | La versión completa |

Reglas que cumple el código (`src/js/98d-negocio.js`):
- todo lo que se vende también se gana jugando, y quien termina la campaña queda con las cien piezas;
- un anuncio por nivel y una sola vez: **100 en toda la vida de una partida**. Sale al terminar el nivel, no a la mitad;
- sin cuentas ni servidores: la partida es del jugador.

## 2. El primer año, en tres futuros
20 000 repeticiones de cada uno. Dólares, ya sin la comisión de las tiendas y **antes de impuestos**. Bajo = uno de cada diez queda por debajo; alto = uno de cada diez lo supera.

| | Sin comunidad | Con comunidad antes de lanzar | Un video lo hace viral |
|---|---|---|---|
| Instalaciones (bajo · medio · alto) | 677 · 6 961 · 70 122 | 4 172 · 34 947 · 295 038 | 40 205 · 232 236 · 1 356 725 |
| Ingresos | 190 · 848 · 4 495 | 1 054 · 4 241 · 20 211 | 5 830 · 19 690 · 73 802 |
| Costos (medio) | 1 268 | 2 592 | 3 302 |
| **Lo que queda** | −1 122 · **−407** · 3 238 | −1 681 · **1 619** · 17 584 | 2 440 · **16 330** · 70 629 |
| Futuros en que se gana dinero | 37 % | 67 % | 97 % |

**De dónde sale el dinero** (caso medio, con comunidad): computador 1 360 · anuncios 475 · versión desbloqueada 448 · piezas 175 · donaciones 103. Cada cifra es la mediana de su renglón, por eso no suman el total.

## 3. Lo que enseña la cuenta
1. **Los anuncios no pagan el juego.** Con el tope de 100, una persona deja como máximo unos US$ 0,18. Una versión desbloqueada deja US$ 2,55: lo mismo que 1 417 anuncios.
2. **El tope es un argumento de venta, no una fuente de dinero.** «Cien anuncios en toda la vida» se recuerda y se comparte. Conviene decirlo en la ficha de la tienda.
3. **La comunidad decide.** Con el mismo juego, llegar con gente esperando pasa de perder a ganar.
4. **El computador pesa más de lo que parece.** Vale la pena abrir la página de Steam temprano para reunir listas de deseos.
5. **La vía que no está en la cuenta:** una licencia o un patrocinio (colegios, cultura ciudadana, turismo). Un solo convenio puede superar un año de tiendas.

## 4. Supuestos y fuentes
| Supuesto | Valor (bajo · probable · alto) | De dónde sale |
|---|---|---|
| Niveles que termina cada instalación | 5 · 9 · 16 | Estimación propia; se corrige con la beta |
| Pago por mil anuncios, Android en Latinoamérica | 0,8 · 1,8 · 3 | [Adapty](https://adapty.io/blog/mobile-interstitial-ads); rebajado porque el juego es para toda la familia |
| Compran la versión desbloqueada | 0,2 % · 0,6 % · 1,5 % | Estimación propia |
| Comisión de Play y App Store | 15 % | [Play](https://support.google.com/googleplay/android-developer/answer/112622), [cambios de 2026](https://android-developers.googleblog.com/2026/03/a-new-era-for-choice-and-openness.html) |
| Comisión en computador | 30 % | La habitual de Steam |
| Costos | cuentas 324, marca propia 300 a 700, difusión 150 a 5 000 | Tarifas públicas y estimación propia |

**Reglas de anuncios de Google** que se respetan: el anuncio no interrumpe, se puede cerrar y es apto para familias ([política](https://support.google.com/googleplay/android-developer/answer/9900633), [familias](https://support.google.com/googleplay/android-developer/answer/9859768)).

**Cómo se vuelve pronóstico:** tras dos semanas de beta, cambiar en `S` los niveles por persona y el porcentaje que compra por los medidos.

## 5. Lo que añadió la auditoría (26‑dic‑2026)
**Una contradicción por resolver (la decide el autor):** la página ofrece gratis «Abrir todo» y la descarga completa para computador, y el modelo cuenta con vender esa misma versión a US$ 3. En el caso medio con comunidad, el computador es la tercera parte del ingreso.

| Opción | A favor | En contra |
|---|---|---|
| Dejarlo todo gratis en la página y vivir de donaciones y convenios | Más gente, menos fricción | Casi no se vende en computador |
| **En la página, las temporadas 1 y 2; el juego completo, de pago** (la que recomienda la auditoría) | Lo que se vende no se regala | Menos alcance, y hay que cumplirles a quienes ya lo tienen completo |
| Página gratis y tiendas con extras (logros, nube) | Nadie pierde nada | Hay que construir los extras |

**Costos que la cuenta no incluye:** las horas del autor, impuestos, abogado, soporte, traducciones, teléfonos de prueba y el registro de la marca (cerca de $1.441.000 por una clase en 2027, según Valora Analitik).

**Lo que hay que medir antes de creerle a la cuenta**
| Dato | Cómo medirlo |
|---|---|
| Niveles por persona y cuántas vuelven al día 1, 7 y 30 | Beta de 100 personas, con permiso |
| Cuántas compran | Ventas entre instalaciones, dos semanas |
| Listas de deseos | Página de Steam abierta temprano |
| Horas del autor | Un registro sencillo |

Los porcentajes de «futuros en que se gana dinero» salen de supuestos propios: sirven para comparar caminos, no para decidir una inversión.
