# Entrega de cierre · sesión «El Metro» (Claude) · 1‑ene‑2027

> **Para la IA central.** Aquí está lo que hizo esta sesión del 30‑dic al 1‑ene, para que lo verifique y añada lo que falte. La sesión para aquí por pedido del autor. No hay código a medias ni cambios sin subir; lo que falta está en los § 4 y 5.
> Lo anterior de esta sesión (hasta la 5.1.0): `docs/entregas/2026-12-29/`. Si algo de aquí choca con un plan más nuevo, manda el plan.

## 1. Cómo queda todo
| Qué | Estado |
|---|---|
| Versión publicada | **7.0.0** (versionCode 57), página y APK, con el sí del autor |
| Código en `main` | `b830de92` (PR #46). Antes, la 6.0.0: `da0d9948` (PR #45) |
| `gh-pages` | `7ada2a3` la página, `075fa51` la APK |
| Rama de esta sesión | `claude/dazzling-heisenberg-k1rjyd`. Todo está en `main`: los últimos documentos (el reporte al día y esta entrega) entraron con un PR aparte, con el sí del autor |
| Huellas (SHA‑256) | `index.html` `cab9b1f8af3c…` · APK `d89a66105476…` · certificado de firma `baed8c06…` |

La APK no sale de `main`: se construye aparte con la llave privada del autor y se sube a `gh-pages`.

## 2. Qué se hizo
**6.0.0 · El tren de bolsillo y los mandos.** Turno que sigue en la barra de tareas del computador y en los avisos de Android, 24 objetos perdidos, timón, palanca, rueda y control de consola. Detalle: `docs/PLAN-FASES.md`, fase H.

**7.0.0 · Un solo mapa y un solo estilo.** Detalle: `docs/PLAN-FASES.md`, fase I; reglas de estilo: Biblia, § 15.
| Archivo | Qué hace |
|---|---|
| `src/js/21z-volumen.js` (nuevo) | Levanta muros, techos, hitos y árboles sobre la ciudad pintada, con WebGL 2. Si no se puede, queda la ciudad con los muros pintados |
| `src/js/97g-una-ciudad.js` (nuevo) | La misma ciudad, suelo y tinta al manejar |
| `src/js/35b-tableros.js` (nuevo) | Tableros con el próximo tren |
| `22-gl.js`, `11-*.js`, `35-ciudad.js`, `36-libre.js`, `38-bus.js` y los demás modos | Conectados al mapa único |
| `98y-mapa.js`, `65-menu.js`, `96g`, `97d` | Salieron el selector de mapa y otros tres ajustes |
| `tools/build.mjs`, `paquetes.mjs`, `test-mapa.mjs` y los dos flujos | Sin la carpeta `valle/` ni Three.js |

## 3. Qué se probó
| Prueba | Resultado | Sobre qué código |
|---|---|---|
| `test.mjs 100` | 100 partidas, 0 errores | 7.0.0, antes del último arreglo de estilo de los botones |
| `test.mjs 20`, `test-campana` (100 niveles), `test-guardado`, `test-jugar`, `test-bolsillo`, `test-mandos`, `test-mapa` | En verde | El código final, en las pruebas de GitHub |
| Página, APK y descarga de computador | Responden; la página y la APK llevan el mismo juego | Lo publicado |

**Sin probar:** ningún celular, Windows, Mac, iPhone ni control de consola real. No hay cifras de cuadros por segundo: aquí no hay tarjeta gráfica. Dibujar un cuadro tomó 63 ms con volumen y 24 ms con muros pintados; solo sirve para comparar.

## 4. Lo que debe verificar la IA central
1. **La fluidez en celulares reales.** Es el riesgo mayor de la 7.0.0. Si el aparato va justo, `VC.vol` baja la resolución y luego guarda `settings.volumen = 0`; vuelve al tocar la calidad gráfica o «Medir mi celular». Esa bajada nunca se ha visto en un aparato real.
2. **Un ajuste quedó sin interruptor.** Quité «Pantalla en 3D», pero `settings.pantalla = 'clasica'` todavía cambia la zona del joystick (`style.css`, `.pant-clasica`). Quien la tenía puesta se queda con ella. Hay que ignorar ese valor o devolver el interruptor.
3. **Una prueba floja.** En `test-mapa.mjs`, la vista desde arriba al manejar pasa también si la cámara está lejos y el mapa va pintado. Falta acercarla y exigir muros (`VC.vol.n.muros > 0`).
4. **Un comentario vencido.** El encabezado de `97d-cenital.js` aún habla del ajuste «Cenital nuevo», que ya no existe.
5. **Código retirado, sin borrar:** `src/3d/`, `tools/valle3d.mjs`, `traer-valle.mjs` y `medir-3d.mjs`. No entran al juego. Borrarlos o conservarlos es decisión del autor.
6. **La firma en GitHub.** `apk.yml` necesita los secretos `ELMETRO_KEYSTORE_B64`, `ELMETRO_STORE_PASSWORD` y `ELMETRO_KEY_ALIAS`. No pude ver si están puestos. La llave la tiene el autor; en el repositorio solo está la de desarrollo, que es pública y no sirve para publicar.
7. **Las ramas viejas.** Hay más de treinta en el repositorio. No las revisé ni borré ninguna.

## 5. Lo que falta
| Pendiente | Quién |
|---|---|
| El suelo pegado a la cámara se ve algo borroso al manejar (`tapete()` en `97g-una-ciudad.js`, 8 píxeles por metro) | IA central |
| El muñeco del corredor, de bloques (H24); ordenar funciones en cadena (H23); diez idiomas más | IA central |
| El cable visto de lado conserva su dibujo anterior | IA central, si el autor lo quiere igual |
| Probar en aparatos reales; qué se vende (H06); el nombre comercial (H07); cuentas de tiendas, anuncios y donaciones; iPhone; repositorio privado | El autor |

## 6. Para seguir
Lee `docs/LEEME.md`, que dice qué documento manda, y luego `docs/PLAN-FASES.md` y `docs/RELEVO-CLAUDE-2026-12.md`. Publicar la página o la APK siempre necesita el sí del autor.
