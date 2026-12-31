# Plan por fases · El Metro (vivo, no estricto)

> Lo usan las cuatro IAs que se relevan en este proyecto como si fueran una. Cada fila: lo pedido, lo que se hará y su estado.
> Estados: **Completado** · **En proceso** · **No completado** · **Idea**. Las fases se pueden reabrir: lo que quede atrás se pule
> antes de seguir. La prueba completa (`node tools/test.mjs 100`, APK, links) solo al cerrar una versión grande o cuando el autor lo pida.

## Reglas de trabajo del autor (20‑dic‑2026)
- Trabajo quirúrgico y sin gastar de más: revisar sintaxis y conexiones para jugar y ver rápido si sirve; pruebas largas solo si el autor las pide o al cerrar.
- Tres propósitos de cada versión: **profesional y completa** (nada de demos), **diseño original** (inspiración, nunca copia ni material ajeno dentro del juego), **divertida, atractiva, intuitiva y profunda**.
- Sin auditarse entre IAs: lo nuevo se suma de inmediato; las fallas las avisa el autor y se corrigen.
- Registrar todo de forma breve con estado; actualizar el relevo y compartir skills/plugins con instrucciones por IA.
- Investigar proyectos parecidos para inspirarse (nunca copiar).

## Fase A · Estabilizar (20‑dic‑2026)
| Pedido | Qué se hace | Estado |
|---|---|---|
| Unir lo de las otras secciones | La rama `ccr-2a67f935-oat714` trae `main` (3.17.0, El Metro 3D, seguridad del 15‑dic) | Completado |
| Fase 0 del ecosistema (22‑dic) | La 3.18.0 unida a `main` con los PR #32 a #36 y las skills compartidas; 100 partidas con 0 errores. Relevo común: `motorcity/docs/RELEVO-ECOSISTEMA-22DIC.md` | Completado |
| Seguridad sin fugas | `SECURITY.md` (15‑dic). Falta lo del titular: llave privada nueva, secretos en GitHub, secret scanning, Dependabot, ramas protegidas | En proceso (necesita al autor) |
| Dos ediciones del mismo juego | `node tools/build.mjs --edicion claude` → `dist/edicion-claude/` (comparte el guardado en la web); APK `co.metrozero.elmetro.claude` «El Metro EC» (`-Pelmetro.applicationId`/`appName`, también en `apk.yml`); `src/js/98z-edicion.js`: sello, acento verde y barra más limpia | Completado (base) |
| Edición Claude con mejoras propias | Ver fase B | En proceso |
| Biblia del proyecto | `docs/BIBLIA-EL-METRO.md` | Completado |
| Derechos de autor, patentes y marcas | En `motorcity/docs/propiedad-intelectual/` (07 patentes, 08 cómo reclamar; El Metro es obra del inventario). Riesgo de marcas: resumido en la biblia § 9 | Completado (en motorcity) |
| Mercado, futuro y lanzamiento | `motorcity/docs/MERCADO-FUTURO-Y-LANZAMIENTO.md`; lo propio de El Metro en la biblia § 10 | Completado (en motorcity) |
| Estabilizar el ecosistema (22‑dic) | Rama de trabajo `claude/dazzling-heisenberg-k1rjyd` = `main` + `ccr-2a67f935-oat714` (3.18.0); compila las dos ediciones; prueba corta 0 errores; CI verde en los 5 repos; skill `plan-vivo-y-relevo` repartida a motorcity, BicicletasUno, MetroZero y RunRunZero | Completado |
| Versión 3D con Run City y EnCicla | El Metro 3D 3.17.0 (Run City `5ee823da`) ya está; la adaptación de EnCicla la lleva su repositorio (`bicicletasuno`) | En proceso |

## Fase B · Edición Claude con su forma de jugar (siguiente)
| Pedido | Qué se hará | Estado |
|---|---|---|
| Skills y plugins en los otros repositorios | Ya existe: `node motor-city/motor.mjs skills --integrar --agente <ia>` (también en `bicicletasuno`) | Completado |
| Calendario real en la ciudad | `src/js/96l-calendario.js`: Feria de las Flores, Velitas, Novena, Alumbrados y Ciclovía (domingos y festivos, 7–13 h, rodando) con 8 cosas para recoger, flecha, 100 🎫 y un dato conocido y uno poco conocido (`?fecha=` para probar) | Completado (3.18.0) |
| Calidad por defecto con el celular del autor | `?medir` en su teléfono y fijar la calidad inicial | No completado (esperando cifras) |
| Prueba `05-red` | La captura de La Red falla solo dentro de la prueba larga (desde 3.8.0); fuera de ella, con la misma secuencia de pantallas, sale bien | No completado (no se reproduce aparte) |
| Primer minuto que enseña jugando | `src/js/96n-primer-viaje.js`: camina a la estación (flecha y aro), súbete a un vehículo, rueda 250 m; 30 🎫; para quien casi no ha jugado, en las dos ediciones | Completado (3.18.0) |
| Barra de arriba con dos fichas (Edición Claude) | `src/style.css` `.ed-claude #gChips` | Completado (3.18.0) |
| Música propia de cada fiesta | Melodías procedurales en `Snd` | Idea |
| Marcas del calendario en el 3D con flecha | Hoy en 3D hay faros sin flecha | Idea |

## Fase C · Cierre y publicación (cuando el autor diga)
| Pedido | Qué se hará | Estado |
|---|---|---|
| Prueba completa | `node tools/test.mjs 100`, auditoría de jugabilidad, medición 3D | No completado |
| Publicar | 3.18.0 en `gh-pages` (25‑dic): raíz (Original), `/edicion-claude/` y las APK de las dos ediciones (release `v3.18.0`); `/3d/` la publica su flujo. Se repite con cada versión | Completado (3.18.0) |

## Fase D · La versión 4.0, completa (25‑dic‑2026)
| Pedido del autor | Qué se hizo | Estado |
|---|---|---|
| Campaña de 100 niveles que une todos los modos, con historia y decisiones, turista o de acá | «La Línea Cien»; el bot gana los 100 (`tools/test-campana.mjs`) | Completado |
| Cinemáticas en la historia | Doce (`src/data/cine.js`) | Completado |
| Estética de novela gráfica, ruda y cambiante | Viñetas en tinta y paleta por temporada | Completado |
| Editor y administrador del metro | «Tu red» (`49-gestor.js`) | Completado |
| Guía que acompaña y muestra las estaciones | `98h-guia.js`: cuatro guías, rutas por línea, pasaporte | Completado |
| Historia, arte y cultura de Medellín sin exclusiones | 91 historias en 12 temas (es y en); en las estaciones, al conducir y en la campaña | Completado; los datos por confirmar quedaron con fuente (`docs/FUENTES.md`) |
| Diseños de la ciudad modernos y más fieles | Fachadas, azoteas, árboles por especie, río y horizonte por zona real | Completado en 2D. En 3D solo cambia la paleta |
| Muchos idiomas | Español e inglés, completos. Los otros diez están empezados y no se ofrecen hasta terminarlos | En proceso |
| Unir lo de la otra IA | Unido el 25‑dic | Completado |
| Todo se vende y todo se gana; 100 anuncios por persona | `98d-negocio.js`, puente nativo listo | Falta conectar las cuentas del titular (`docs/LANZAMIENTO.md` § 3) |
| Descargas para Windows, Mac y Linux y versión completa | `tools/paquetes.mjs` | Completado. Windows y Mac sin probar en un equipo real |
| Versión iOS | `--canal ios` arma la web | No completado: requiere Mac y cuenta de Apple |
| Simulación, lanzamiento y comunidad | `docs/NEGOCIO-Y-GANANCIAS.md`, `docs/LANZAMIENTO.md` | Completado |
| Documento de historia para leer | `docs/HISTORIA-PARA-LEER.md` (`node tools/historia.mjs`) | Completado, espera los comentarios del autor |
| Historias de amigos, editor de carreras y comida en EnCicla | Es de la sección de EnCicla; queda avisada | Pasado a su sección |
| Publicar la 4.0 en la página | 25‑dic, con el visto bueno del autor: raíz, `/edicion-claude/`, `/descargas/` y las dos APK | Completado |

## Fase E · La 4.1, hecha a mano (25‑dic‑2026)
| Pedido del autor | Qué se hizo | Estado |
|---|---|---|
| Que los diseños no parezcan hechos por una IA | Fuera las láminas y los íconos sueltos: todo sale de un mismo trazo de tinta, dibujado por código | Completado |
| Tipografías nuevas | Tres propias (rótulo, viñeta y 162 señales en lugar de emojis) y Alegreya Sans para leer (licencia OFL). `tools/tipografia/` | Completado |
| Dibujos más originales, detallando y no cambiando todo | Gente y retratos con cara de medio perfil (`98a1-gente-tinta.js`); portada viva con la luz de la hora y tu personaje; ocho escenas nuevas de Medellín (`98b-vinetas.js`); medallas como fichas de pasaje (`98b1-atlas-tinta.js`) | Completado |
| Interfaz con carácter propio | Tiquetes de cartón, cenefa de chiva, placas con filete (`src/style.css`, bloque «4.1») | Completado |
| Optimizar | 590 KB menos de láminas; portada lista en 1,6 s con el procesador 4 veces más lento; multitudes con estampillas | Completado |
| Publicar la 4.1 | 25‑dic, con el visto bueno del autor: raíz, `/edicion-claude/`, `/descargas/` y las dos APK | Completado |
| Unir la 4.1 a `main` | PR n.º 41, con el visto bueno del autor | Completado |
| Los diez repositorios del reel (JoltPhysics, Terrain3D, Effekseer, godot_voxel, recastnavigation, material-maker, ozz-animation, meshoptimizer, FastNoise2, The‑Forge) | Son para motores nativos o Godot; El Metro va sin dependencias. El único útil es meshoptimizer, como herramienta para aligerar los modelos 3D de Run City (licencia MIT) | Revisado: ninguno entra en El Metro |
| Historia en los otros diez idiomas | Espera los comentarios del autor a la historia, para no traducir dos veces | No completado |
| Personajes del 3D con el mismo trazo | El corredor y El Metro 3D conservan sus modelos | Idea |
| Llave privada de firma | Creada y entregada solo al autor; las APK 4.1.0 (versionCode 53) ya están firmadas con ella. `SECURITY.md` | Completado; falta que el autor guarde los secretos en GitHub y decida cuándo cambiar las APK de la página |

## Fase F · Un solo juego (5.0, pedido del 26‑dic)
| Tarea | Detalle | Estado |
|---|---|---|
| Unir la original, El Metro 3D y la Edición Claude | `98y-mapa.js`, `tools/valle3d.mjs`, `src/3d/`. Se retiran `--edicion`, `build-3d.mjs` y las dos APK aparte | Completado |
| Elegir cómo se ve la ciudad | Portada, Ajustes y Pausa; cambia sin salir de la partida (`settings.mapa`) | Completado |
| Todo dentro del proyecto | La ciudad 3D vive aquí (25 MB); ya no se construye con otro repositorio | Completado |
| El 3D con la tinta del juego | Firma `vineta`, cámara a 84 m, ventanas y faroles de noche | Completado |
| Una APK y una descarga de computador | 46 MB y 43 MB, con el 3D adentro | Completado |
| Publicar la 5.0 | 26‑dic, con el visto bueno del autor: PR n.º 42; `el-metro.yml` publica la página y la APK se sube aparte | Completado |
| Probar en un celular, un Windows y un Mac reales | Aquí se probó en Chromium | No completado |
| Auditoría total por otra IA | Hecha el 26‑dic; sus notas se aplicaron en la fase G | Completado |
| Plan de negocios y simulación definitivos | Se hacen con lo que mida la auditoría | No completado |
| Mudar el proyecto a un repositorio privado | El código, los documentos y la historia pasan al privado; la página, la APK y las descargas siguen públicas | No completado |

## Fase G · La versión definitiva (5.1, pedido del 26‑dic: recursos de render + notas de la auditoría)
### G1 · Los recursos de render (`src/3d/render3d.js` para la ciudad; `src/js/22-gl.js` para conducir)
| Recurso pedido | Cómo quedó | Estado |
|---|---|---|
| Ruido procedural · geometría procedural | Todas las texturas nacen de ruido al abrir; matas, partículas y edificios se generan por código | Completado |
| Texturas PBR · normales · rugosidad | Cuatro materiales (asfalto y concreto, ladrillo, teja, follaje) con relieve y brillo propios | Completado |
| Oclusión ambiental | A media resolución, en esquinas y bajo los árboles | Completado |
| Sombras direccionales suaves | Siguen al sol y a la luna según la hora; borde blando | Completado |
| Cielo HDRI y alto contraste panorámico | Panorama propio con sol, luna, estrellas, nubes y la cordillera encendida de noche; alumbra y se refleja | Completado |
| Reflejos planares | En el río y en los charcos | Completado |
| Dispersión subsuperficial | Hojas, toldos y piel a contraluz | Completado |
| Luz de borde (fresnel) · resplandor emisivo | Filo de luz; ventanas y faroles brillan | Completado |
| Partículas | Lluvia, hojas, polvo, luciérnagas | Completado |
| Luz y niebla volumétricas · día y noche | Rayos de sol y faroles; neblina de la mañana y de la lluvia | Completado |
| Nubes volumétricas | Bajas, al alejar la cámara; su sombra corre por el suelo | Completado |
| Desenfoque de movimiento | Suave; se apaga si el aparato pide menos movimiento | Completado |
| Cáustica | En el río | Completado |
| Dispersión atmosférica · ACES · etalonaje | Lejanías azules y tonos de papel y tinta, los mismos en las dos vistas | Completado |
| Sin perder el arte propio | La tinta sigue encima de todo; la cámara sigue cenital; nada pintado en el suelo | Completado |
| Celulares modestos | La calidad baja sola por escalones; «Celular modesto» usa el camino de antes | Completado; falta medir en teléfonos reales |

### G2 · Las notas de la auditoría (`docs/auditorias/2026-12-26-auditoria-total/`)
| Hallazgo | Qué se hizo | Estado |
|---|---|---|
| H01, H03, H04 guardado | Copias de la última partida buena, avisos y números corregidos | Completado |
| H02 llave de desarrollo pública | Ya no publica nada: hay que pedirla a propósito y el flujo no la adjunta. La página usa la llave privada | Completado; el autor guarda los secretos en GitHub |
| H05 pruebas que pasaban solas | `tools/test-jugar.mjs` (camina, conduce, guarda y vuelve; falla si algo de eso se rompe) y las 12 misiones de la campaña jugadas con joystick; las dos corren al publicar | Completado |
| H06 la página regala lo que se vende · H07 nombre y marcas | No son cosas del código | Los decide el autor |
| H08 idiomas a medias | Solo se ofrecen español e inglés; lo avanzado de los otros diez se conserva | Completado |
| H09 edificio delante de la cámara | La cámara retrocede hasta donde haya calle y sube si está cerca; el techo de la estación se abre sobre tu bus | Completado |
| H10 tienda vacía · H11 compra editable | No se muestra nada sin conectar; cuando haya tienda, manda ella | Completado; faltan las cuentas |
| H12 inglés incompleto | 480 frases y todas las fichas de estaciones y líneas (`idiomas_mas.js`) | Completado |
| H13 a H16 interfaz | Cuatro botones con nombre y «más»; un aviso a la vez; 44 px como mínimo; nada cortado; zoom permitido | Completado |
| H17 tableros sin explicar | Una línea la primera vez en cada modo | Completado |
| H18 caminatas largas | Las metas lejanas empiezan a 600 m | Completado |
| H19, H20 el 3D en equipos flojos | Avisa antes, avisa si va lento y dice cómo volver; explica si falta internet | Completado; falta medir en teléfonos |
| H21 correo en el historial | No se reescribe la historia (es la prueba de autoría); lo nuevo va sin correo personal | Completado |
| H22 qué documento manda | `docs/LEEME.md` | Completado |
| H23 funciones en cadena | Lo de la 5.1 se escribió en los archivos originales. Reescribir lo anterior es un trabajo aparte | No completado |
| H24 cuatro estilos | Despacho y Alimentadores con montañas, techos y tinta; el 3D y el manejo comparten tonos | En proceso: el corredor conserva su muñeco de bloques |
| H25, H26, H33 textos · H32 datos de la red | Corregidos | Completado; confirmar con el Metro las paradas de la Línea O y de Metroplús 2 |
| H27 reloj · H28 verbo · H29 pasajes por adelantar el reloj | Corregidos | Completado |
| H30 letra grande | Tamaño de letra en Ajustes; por defecto, el del aparato | Completado |
| H31 daltonismo | Letra en cada punta y trazo propio para cable, tranvía y Metroplús | Completado |
| H34 documentos | Corregidos | Completado |
| H35 tarjeta al manejar | En marcha, una línea; el cuento completo, al parar | Completado |
| Volumen, política de privacidad | En Ajustes; `privacidad.html` | Completado |

## Fase H · La 6.0: el tren de bolsillo y los mandos (pedido del 30‑dic)
| Pedido | Qué se hizo | Estado |
|---|---|---|
| Volver a las referencias y ver partidas reales | `docs/investigacion/2026-12-30-partidas-reales.md`: siete juegos, qué se ve y qué se adaptó | Completado con capturas y cuadros públicos; los videos completos no se pudieron reproducir |
| Jugar desde la barra de tareas del PC | **Turno de bolsillo**: una franja que queda encima de las otras ventanas, y el lanzador «El Metro en la barra» en la descarga de Windows, Mac y Linux | Completado; falta verlo en un Windows y un Mac reales |
| Jugar en segundo plano desde los avisos del celular | En Android, `BolsilloService.java`: el tren sigue en los avisos con sus botones, y en Android 16 pide salir como actualización en vivo. En la web y en iPhone, con los controles de música del sistema | Completado y compila; falta verlo en un teléfono real |
| Mecánicas nuevas y divertidas | Cierre justo, ritmo, vías libres, ocho decisiones a bordo, 24 objetos perdidos que se devuelven caminando, mejoras y seis líneas | Completado |
| Mandos más detallados, originales e intuitivos | `src/js/98j-mandos.js`: timón con aguja a la meta, palanca de una pieza, botón que cambia de dibujo, rueda de herramientas, control de consola, acomodar mandos y la hoja «Así se maneja» | Completado |
| Reporte completo y entrega de todo | `docs/REPORTE-EL-METRO-6.0.md` (el PDF con imágenes va en la entrega); APK, computador, tiendas y código | Completado |
| Publicar | Página y APK 6.0.0 (el autor, 31‑dic: «Si fue») | Completado |

**Pendientes que siguen:** H23 (funciones en cadena), H24 (el muñeco del corredor), los otros diez idiomas, medir el 3D en un celular, y lo que decide el autor (H06, H07, cuentas, secretos de firma, repositorio privado).

## Fase I · La 7.0: un solo mapa y un solo estilo (pedido del 31‑dic: «Unifica el mapa y estilos»)
| Pedido | Qué se hizo | Estado |
|---|---|---|
| Un solo mapa | Se retiraron el selector «Dibujada / En 3D» y la carpeta de 5.000 archivos. La ciudad dibujada pone el suelo, los techos y las fachadas; `src/js/21z-volumen.js` les levanta el volumen bajo la misma cámara cenital | Completado |
| Un solo estilo | Conducir, Al volante, la carrera y las vistas desde arriba usan los mismos edificios, árboles, suelo, luz y tinta (`src/js/97g-una-ciudad.js`) | Completado; el cable de lado conserva su dibujo de siempre |
| Técnicas mezcladas con oficio (documentos del autor) | 3D para el espacio, dibujo a mano para suelo y fachadas, vector para rótulos, píxel para los tableros de las estaciones, que dicen de verdad cuánto falta para el tren (`35b-tableros.js`) | Completado |
| Que funcione en celulares modestos | Tres escalones con la misma identidad: volumen completo, volumen a menos resolución y muros pintados. Baja solo | Completado; falta medirlo en un celular real |
| Menos ajustes | Salieron cuatro que ya no hacían nada o partían el estilo: mapa, cenital nuevo, pantalla en 3D, y luz y materiales | Completado |
| Publicar | Página y APK 7.0.0 | No completado: espera el sí del autor |

**Retirado, sin borrar:** `src/3d/` y `tools/valle3d.mjs`, `traer-valle.mjs` y `medir-3d.mjs` quedan en el repositorio, fuera del juego.
