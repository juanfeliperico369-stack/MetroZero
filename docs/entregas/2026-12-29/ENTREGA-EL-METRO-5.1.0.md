# Entrega de la sección de El Metro · 5.1.0 · 29‑dic‑2026

> Para la IA central. El autor pidió parar, entregar lo hecho y cerrar las secciones de apoyo. Este archivo dice qué hay, qué se probó, qué no, y qué falta. **La sección de El Metro queda cerrada: no tiene nada corriendo ni programado.**

## 1. Dónde está
| Qué | Valor |
|---|---|
| Repositorio y rama | `MetroZero`, `claude/dazzling-heisenberg-k1rjyd` (el código termina en `9accc2b2`; después solo viene esta entrega) |
| Base | `main` en `16665119`; la rama la contiene completa. 80 archivos cambiados: 2.748 líneas nuevas y 109 quitadas, documentos incluidos |
| Versión | 5.1.0, versionCode 55 |
| Publicado hoy | **La 5.0.0** (versionCode 54), página y APK. La 5.1.0 **no** está en `main` ni en la página, y no tiene PR abierto |
| Guardado | `elmetro.v1`, compatible. Campos nuevos: `settings.vol`, `settings.letra`, `pistas`, `red.tope` |

**Cuidado al unir:** un cambio en `main` publica la página sola (`el-metro.yml`). La APK no: se sube aparte a `gh-pages`. Las dos cosas necesitan el sí del autor.

## 2. Lo que se hizo
| Parte | Dónde mirar | Estado |
|---|---|---|
| Los recursos de render en la ciudad 3D (materiales, cielo, sombras, agua, nubes, partículas, luz volumétrica, desenfoque, ACES y etalonaje) | `src/3d/render3d.js` (nuevo), `mundo3d.js`, `metro3d.js` | Completado |
| Los que aplican al conducir (luz, tonos, relieve, asfalto mojado, borde de luz, atmósfera, cielo) | `src/js/22-gl.js` | Completado |
| Cámara de manejo que no se mete en edificios; techo de estación que se abre sobre el bus | `11-ciudad2.js` (`enCaja`, `detras`), `32-volante.js` | Completado |
| Guardado con copias y avisos (H01, H03, H04), de la rama `arreglo/guardado-20261226` | `00-core.js`, `tools/test-guardado.mjs` | Completado y unido |
| Interfaz: botones con nombre, un aviso a la vez, 44 px, barra que no corta fichas, volumen, tamaño de letra | `style.css`, `36-libre.js`, `65-menu.js`, `98-relevo-z1.js` | Completado |
| Inglés | `src/data/idiomas_mas.js` (nuevo), `98g-idiomas.js` | Completado; quedan fragmentos, nombres propios y créditos |
| Campaña: metas lejanas a 600 m, hora fija en las misiones, pasajes que no se ganan adelantando el reloj | `98f-campana.js`, `18-mundo.js`, `60-mapa.js` | Completado |
| Firma: la llave de desarrollo ya no publica | `tools/apk.sh`, `apk.yml`, `SECURITY.md` | Completado en el código |
| Privacidad y aviso de no afiliación | `src/paginas/privacidad.html`, `65-menu.js` | Completado; que lo revise un abogado |
| Tres fallas halladas al final: el cable que no salía con tormenta, el bus trabado frente a un carro, las fichas cortadas de la barra | `52-cableviaje.js`, `32-volante.js`, `98-relevo-z1.js` | Completado |

El detalle de cada recurso y de cada hallazgo de la auditoría está en `docs/PLAN-FASES.md`, fase G.

## 3. Qué se probó, y sobre qué versión
| Prueba | Resultado | ¿Sobre el código final? |
|---|---|---|
| `test.mjs 20` | 0 errores | Sí |
| `test-guardado.mjs`, `test-jugar.mjs`, `comentarios-tragados.mjs` | En verde | Sí |
| `test-mapa.mjs` (página, carpeta y sin la ciudad 3D) | En verde | Sí |
| `test.mjs 100` | 100 partidas, 0 errores | No: antes de los últimos arreglos (cable, bus, barra y dibujo del bus) |
| `test-campana.mjs`, los 100 niveles con tormenta fija | 100 de 100 | Casi: después solo cambiaron la barra de arriba y el dibujo de la vista de manejo |
| `test-jugar.mjs` sobre dos copias dañadas a propósito | Falla, como debe | Se hizo al crearla |
| APK, descarga de computador y página | Llevan el mismo `index.html` | Sí |

**No se probó**
- En ningún celular, Windows ni Mac reales. Todo corrió en Chromium, sin tarjeta gráfica.
- La velocidad de la ciudad 3D con el render nuevo: `tools/medir-3d.mjs` no se corrió en esta versión.
- Los dos flujos de GitHub cambiados (`el-metro.yml`, `apk.yml`) no han corrido todavía. El primero ahora incluye la campaña completa, que lo alarga.

## 4. Lo que falta
| Pendiente | Quién |
|---|---|
| Verificar esta rama, abrir el PR y publicar la 5.1.0 (página y APK) | IA central, con el sí del autor |
| Medir el 3D en un celular modesto y, si va lento, bajar la calidad inicial | IA central y el autor |
| H23: ordenar las funciones reemplazadas en cadena | IA central |
| H24: el muñeco de bloques del corredor | IA central |
| Los otros diez idiomas: empezados, no se ofrecen (`VISTOS` en `98g-idiomas.js`) | IA central |
| Paradas de la Línea O y de Metroplús 2 contra una fuente oficial (H32) | IA central |
| H06 qué se vende y qué se regala · H07 el nombre | El autor |
| Secretos de firma en GitHub; cuentas de tiendas, anuncios y donaciones | El autor |
| Mudanza a un repositorio privado: está hablada, no hecha | El autor la confirma |
| Versión de iPhone: solo existe la web de ese canal; falta un Mac y la cuenta de Apple | El autor |

H21 (el correo en el historial) no se tocó: reescribir la historia borraría la prueba de autoría.

## 5. Cómo verificarlo
```bash
git fetch origin claude/dazzling-heisenberg-k1rjyd && git diff origin/main...FETCH_HEAD
node tools/build.mjs
node tools/test.mjs 100
node tools/test-campana.mjs 1 50      # y 51 100, en otra terminal
node tools/test-guardado.mjs && node tools/test-jugar.mjs && node tools/comentarios-tragados.mjs
node tools/test-mapa.mjs --solo=web   # y luego --solo=carpeta,sola
node tools/medir-3d.mjs               # pendiente en esta versión
```
**Mirar con ojo crítico:** `render3d.js` (rendimiento), la compatibilidad del guardado con partidas viejas, y que `node tools/todo.mjs` quita de `AGENTS.md`, `CLAUDE.md` y `GEMINI.md` la línea del protocolo del autor: no subir ese cambio.

## 6. Los archivos entregados al autor
No están en el repositorio por su tamaño; los tiene él y se pueden volver a construir.

| Archivo | SHA‑256 (inicio) |
|---|---|
| `El-Metro-5.1.0.apk` | `42e1d3ab9adbc326` |
| `El-Metro-5.1.0-Computador.zip` | `b8c353317280b194` |
| `El-Metro-5.1.0-Tiendas.zip` | `3800781660f97bc9` |
| `El-Metro-5.1.0-Documentos.zip` | `42e5f0df902d7bfb` |
| `El-Metro-5.1.0-Codigo.zip` (hasta `9accc2b2`) | `5db82b932bd60002` |

La APK está firmada con la llave privada del autor, la misma de la 5.0.0 publicada (`BA:ED:8C:06…`), así que se puede instalar encima de ella. Esa llave solo la tiene el autor: no está en el repositorio y hay que pedírsela para firmar la siguiente.
