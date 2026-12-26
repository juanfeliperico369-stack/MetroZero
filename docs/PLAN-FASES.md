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
| Muchos idiomas | Doce: la interfaz; la historia, en español e inglés | En proceso: traducir la historia a los otros diez |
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
| Auditoría total por otra IA | El prompt está en `docs/auditorias/PROMPT-AUDITORIA-TOTAL.md`; deja sus notas en `docs/auditorias/` | Listo para usar |
| Plan de negocios y simulación definitivos | Se hacen con lo que mida la auditoría | No completado |
| Mudar el proyecto a un repositorio privado | El código, los documentos y la historia pasan al privado; la página, la APK y las descargas siguen públicas | No completado |
