# Biblia de El Metro

> Documento madre del proyecto (20‑dic‑2026). Resume visión, mundo, juego, arte, técnica y negocio. El detalle vive en los
> documentos que cita. Las cuatro IAs que se relevan lo mantienen al día de forma breve.

## 1. Visión
- **Qué es:** un videojuego familiar, sin internet y liviano, para conocer y cuidar Medellín y su sistema de transporte: metro, tranvía, metrocables, Metroplús, alimentadores y bici pública.
- **Para quién:** familias, estudiantes y visitantes de cualquier edad. Corre en celulares modestos y en la web.
- **Promesa:** manejar, recorrer y operar la red real del Valle de Aburrá, y aprender en el camino lo que todos saben y lo que pocos saben de cada lugar.
- **Tres propósitos de cada versión:** profesional y completa; diseño original; divertida, atractiva, intuitiva y profunda.

## 2. El mundo
- **Mapa:** el Valle de Aburrá con relieve, río, calles con nombre (3411), barrios (502), edificios con su huella (más de 600 mil), puentes y 30 piezas de arquitectura icónica (Coltejer, Basílica de la Candelaria, Biblioteca España, Atanasio Girardot…).
- **La red:** 31 líneas y 159 estaciones, con su fecha de apertura y sus colores:

| Línea | Color | Línea | Color |
|---|---|---|---|
| A | `#1C5C9C` | B | `#E38835` |
| Tranvía T‑A | `#59AB42` | H | `#EB318E` |
| J | `#F6C538` | K | `#B8CF40` |
| L (Arví) | `#8E612A` | M | `#743D90` |
| P (Picacho) | `#EC343A` | Metroplús 1 | `#0E6F76` |

- **Épocas:** la red como era en 1995, 1996, 2004, 2008, 2011, 2016 y hoy.
- **Ciudad viva:** la gente reacciona, conversa según la hora y el clima, espera en paraderos y se sienta en bancas. Hay ciclorrutas y zonas de skate.

## 3. Personajes
- **Rosalba:** conductora mayor, pelo canoso recogido, uniforme azul, pañoleta y termo. Protagoniza «La última vuelta», su último viaje antes de jubilarse.
- **La nieta (tú), Don Efraín, Doña Marleny, Wílmar y el agente de tránsito**, con retratos y estados de ánimo.
- **Seis personajes de EnCicla con sus fragmentos**, y seis subtramas con huellas en un diario y reputación por barrio.

## 4. El juego
- **Ciudad Libre (mundo abierto)** es la puerta: caminar, montar bici EnCicla, moto, patinetas, skate o patines; oficios, fotos, crónicas e historia. Desde 🎮 se juega cada modo en su estación y luego se vuelve al mismo punto.
- **Modos:**
  - Metro;
  - Tranvía de Ayacucho;
  - Al volante (3D);
  - Bus;
  - Metroplús;
  - Alimentadores;
  - Metrocable y su viaje;
  - Despacho (puesto de control);
  - Un día de operación (estrategia con hora pico);
  - Ciclovías · Carrera sin fin (con trucos y domingo zen);
  - multijugador en el mismo celular o en red.
- **Progreso y retos:**
  - pasajes 🎫 que se gastan en pintura;
  - reto del día con racha;
  - fantasmas con marca diaria;
  - logros con medallas;
  - taller de la bici (llanta y cadena).
- **Arcade por defecto y realista como opción.** Nunca se amarra el control con un diálogo.
- **Un solo mapa (7.0):** la ciudad dibujada con volumen de verdad, bajo una sola cámara cenital, la misma en todos los modos. Ver § 15.

## 5. Un solo juego (desde la 5.0)
| Qué | Dónde |
|---|---|
| Página | raíz de `gh-pages`. `/3d/` y `/edicion-claude/` llevan allá con su opción puesta |
| APK | `co.metrozero.elmetro` «El Metro» |
| Computador | `descargas/El-Metro-Computador.zip` (Windows, Mac y Linux) |
| Interfaz limpia | Ajustes: menos fichas arriba y el reto del día primero (era la otra edición) |

## 6. Arte
- **Paleta:** papel `#f1ece0`, tinta `#154a80` y los colores de línea.
- **Luz y fondo:** luz arriba a la izquierda, sin sombra proyectada, fondo transparente o magenta `#FF00FF`, sin texto ni logos en las imágenes.
- **Encargos:** Gemini hace los **G‑** y ChatGPT los **C‑**. Todo arte entra con respaldo procedural (`tools/arte_juego.py`, `Atlas`).
- **Inspiración, nunca copia:** referencias del autor y proyectos parecidos sirven para aprender; ningún material ajeno entra al juego.
- **Detalle:** `arte/06-guia-unica-ia.md`, `arte/entregas/INVENTARIO.md`.

**Desde la 4.1 (manda sobre lo anterior de esta sección):** tinta gruesa con dos pasadas, color un poco fuera de registro y trama de puntos, como un afiche de imprenta popular. Letra de rótulo pintado y letra de historieta propias. La interfaz usa tiquetes de cartón, la cenefa de las chivas y placas con filete. Los colores de las líneas no cambian. Todo se dibuja por código.

## 7. Técnica
- **Un solo HTML** sin internet (`node tools/build.mjs`). Sin librerías ni archivos al lado (7.0). WebGL propio con recorte por cámara y regulador automático.
- **Guardado:** `elmetro.v1`. Los campos nuevos llevan valor por defecto; lo pesado va en otra clave, como `elmetro.v1.fantasmas`.
- **Pruebas:** autotest interno y `node tools/test.mjs 100`, con 0 errores.
- **Android:** WebView con lector QR (`tools/apk.sh`).
- **Coordinación:** `.ai-coord/`; plan en `docs/PLAN-FASES.md`; relevo en `docs/RELEVO-CLAUDE-2026-12.md`.

## 8. Historial corto
| Versión | Qué trajo |
|---|---|
| 0.x | Prototipo |
| 1.x | Ciudad con curvas, arquitectura icónica, vistas 3D |
| 2.0 | Taller de arte y carrera |
| 3.0–3.1 | Motor City adaptado, fluidez y tranvía |
| 3.2 | Todo abierto y modos en el mundo abierto |
| 3.4–3.7 | Jugo, ciclovías, ciudad viva, reto del día, épocas, pintura |
| 3.8–3.9 | Unión de las IAs, 3D recortado, operación, taller de la bici |
| 3.10–3.17 | El Metro 3D con Run City y su firma |
| 3.18 | Calendario real y primer viaje |
| 4.0 | La Línea Cien, cinemáticas, Tu red, el guía y la memoria del valle, doce idiomas, ciudad modernizada y canales de tienda |
| 4.1 | Hecha a mano: letras propias y dibujo a tinta por código |
| 5.0 | Un solo juego: la ciudad dibujada o en 3D, a elección |
| 5.1 | Luz, clima y materiales nuevos; notas de la auditoría |
| 6.0 | Turno de bolsillo (barra de tareas y avisos) y mandos nuevos |

Detalle en `docs/BITACORA.md`.

## 9. Propiedad intelectual y marcas
- **Derechos de autor:**
  - el software y el arte se protegen desde su creación (Ley 23 de 1982 y Decisión Andina 351);
  - el registro en la Dirección Nacional de Derecho de Autor (DNDA) es en línea, gratuito y sirve de prueba;
  - la guía paso a paso está en `motorcity/docs/propiedad-intelectual/08`.
- **Patentes:** en la Comunidad Andina el software «como tal» y las mecánicas de juego no son patentables (Decisión 486, art. 15). Lo realista es el derecho de autor y la marca propia ante la SIC (`…/07`).
- **Riesgo de marcas:** «Metro de Medellín», «Metroplús» y «EnCicla» pertenecen a entidades públicas. Para vender o anunciar el juego hace falta licencia o un nombre comercial propio, y debe consultarse a un abogado.

## 10. Mercado y lanzamiento
- **Modelo:** un juego, cuatro canales. Gratis en la web y en los celulares, US$ 3 una vez por la versión desbloqueada, y la completa en las tiendas de computador.
- **Topes que son promesa:** cien anuncios en toda la vida de una partida; nada se vende que no se gane jugando.
- **La cuenta:** `docs/NEGOCIO-Y-GANANCIAS.md`. **El plan y la comunidad:** `docs/LANZAMIENTO.md`. El panorama general: `motorcity/docs/MERCADO-FUTURO-Y-LANZAMIENTO.md`.

## 11. La versión 4.0
| Pieza | Qué es | Dónde |
|---|---|---|
| La Línea Cien | Campaña de 10 temporadas y 100 niveles; turista o persona de acá; decisiones y tres finales | `src/data/campana.js`, `98f-campana.js` |
| Cinemáticas | Doce momentos con planos animados | `src/data/cine.js`, `98ba-cine.js` |
| Viñetas | Novela gráfica en tinta, con paleta que cambia por temporada | `98b-vinetas.js` |
| Colección | Cien piezas, una por nivel, cada una con su causa en la historia | `src/data/coleccion.js`, `98c-coleccion.js` |
| Tu red | Trazar rutas y manejar el transporte del valle | `49-gestor.js` |
| El guía | Nube, Rosalba, Doña Marleny o Don Efraín caminan contigo, muestran cada estación y sellan tu pasaporte | `98h-guia.js` |
| La memoria del valle | 91 historias de Medellín en 12 temas, en español e inglés | `src/data/memoria.js` |
| La ciudad, modernizada | Balcones, locales, azoteas, árboles por especie, río y horizonte por zona | `20b-ciudad-moderna.js`, `23b-lado-moderno.js` |
| Idiomas | Español e inglés, completos (interfaz, historia y fichas). Otros diez están empezados y no se ofrecen hasta terminarlos | `src/data/idiomas.js`, `idiomas_mas.js`, `historia_en.js` |
| Negocio y canales | Web, Android, iOS y versión completa | `98d-negocio.js` |

**La historia completa para leer:** `docs/HISTORIA-PARA-LEER.md` (se genera con `node tools/historia.mjs`).

## 12. La versión 4.1
El mismo juego, con cara propia: tipografías hechas para él, retratos y gente a tinta, portada viva y ocho escenas nuevas de Medellín. No cambia el guardado ni la historia. Detalle: `docs/PLAN-FASES.md`, fase E.

## 13. La versión 5.1, la definitiva
La misma ciudad y el mismo guardado, con luz de verdad y con las notas de la auditoría aplicadas.
- **La luz y los materiales:** `src/3d/render3d.js` (ciudad en 3D) y `src/js/22-gl.js` (conducir). Todo se calcula en el aparato, sin imágenes ajenas. La tinta va siempre encima.
- **La interfaz:** cuatro botones con nombre y «más», un aviso a la vez, letra y volumen a tu medida, una línea de ayuda la primera vez.
- **Lo que decide el autor:** qué se vende y qué se regala, el nombre, y las cuentas de tiendas, anuncios y donaciones.
- Detalle y estados: `docs/PLAN-FASES.md`, fase G.

## 14. La versión 6.0
**Turno de bolsillo.** Un tren que sigue su línea mientras haces otra cosa. Las puertas se abren solas; cuando el botón se pone verde ya subió todo el mundo y ahí se cierra.
- **Las reglas** (`98i-bolsillo-nucleo.js`, iguales en `BolsilloNucleo.java`): solo enteros y la hora, así que el turno es el mismo en el juego, en la franja y en los avisos. `tools/test-bolsillo.mjs` compara las dos versiones.
- **Lo que paga:** cada cierre justo sube el ritmo (hasta 9); cada tres seguidos regalan una vía libre. Bien jugado rinde unos 800 pasajes por hora; sin tocarlo, unos 200. Nada se pierde por no mirar, y atrasar el reloj no paga.
- **A bordo:** ocho situaciones con dos salidas y 24 objetos perdidos con dueño, estación y su frase. Devolverlos se hace en la ciudad, a pie o como uno quiera, y deja una mejora para siempre.
- **Dónde vive:** pantalla propia, franja en el computador (`?franja=1` para los lanzadores), controles de música del sistema y avisos de Android.
- **Guardado:** `Save.d.bols`, y el turno en marcha en `elmetro.bolsillo`.

**Los mandos** (`98j-mandos.js`). A la izquierda, el timón: siempre a la vista, con una aguja hacia la meta; pasar el aro es correr. A la derecha, la palanca y el botón grande, que dibuja lo que va a hacer. Lo demás está en la rueda. Todo se mueve, se agranda o se aclara en «Acomodar mandos» (`settings.mando`). Funciona igual con teclado y con control de consola.

## 15. La versión 7.0: un solo mapa y un solo estilo
**La idea.** El dibujo es la piel y el volumen es el cuerpo. Nada se alterna: en el mismo cuadro conviven el suelo pintado, los muros de verdad, los rótulos y los tableros.

**La cámara.** Cenital, mirando hacia abajo, con la lente corrida al sur: `pantalla = centro + (x − mx, y − my − ob·h)·k / (1 − h·q)`. Lo que está a ras de piso no se mueve, así que carros, gente y vías siguen exactos; lo alto se abre al pasar. De lejos `q` baja a 0 y empata con el mapa pintado.

**Reglas que se miden**
| Regla | Valor |
|---|---|
| Tinta | `#13121d`, 1 a 2,4 px en la pantalla a cualquier distancia; en los techos, 0,34 a 0,8 m del dibujo |
| Dos tonos | sombra morada (0,60 · 0,565 · 0,70) y luz de papel (1,03 · 1 · 0,95) |
| Noche | azul `rgb(20,32,80)` al 55 %, igual en el mapa y al manejar; ventanas `#ffb857` a `#ffe09e` |
| Suelo | 8 px por metro de cerca, 4, 2 y 0,8 al alejarse |
| Fachada | módulo de 3,2 m por ventana y 3,05 m por piso; ninguna ventana queda cortada |
| Viento en los árboles | 12 poses por segundo |
| Tablero | letra de 5 filas, píxel de 1,7 puntos, ámbar `#ffb52e` sobre `#0d0d12` |
| Lo que te tapa | se abre un círculo a tu alrededor, solo en lo que está delante de ti |

**De qué está hecha cada cosa**
| Familia | Cómo se dibuja | Cómo se ve al jugar | Si el aparato no puede |
|---|---|---|---|
| Suelo, calles y parques | a mano, en trozos (`VC.trozo`) | plano pintado | igual |
| Casas y edificios | huella real; fachada pintada por tipo (22) | muros y tejados de verdad | muros pintados en el suelo |
| Hitos | el dibujo de siempre, que ahora también anota sus muros, puntas y cúpulas | volumen propio | pintados |
| Árboles | copa dibujada por especie | tres capas y tronco; de lado, una copa que mira a la cámara | copa pintada |
| Vehículos y gente | sprites en el mapa; volumen al manejar | siempre encima del piso | igual |
| Puentes, viaducto y cables | vector, por niveles | suben con la misma lente | igual |
| Rótulos y tableros | letra propia y píxel | encima de todo, sin efectos | igual |

El choque, las rutas y la partida no dependen de nada de esto: cambiar la calidad no cambia el juego.
