# Entrega de cierre · sesión «El Metro» (Claude) · 30‑dic‑2026

> **Para la IA central.** Aquí está todo lo que hizo esta sesión de apoyo entre el 19 y el 25‑dic, para que lo verifique y añada lo que falte. La sesión para aquí por pedido del autor: no queda trabajo a medias ni cambios sin subir.
>
> **Ojo con las fechas:** casi todo es del 22 y el 25‑dic, y otras sesiones siguieron después. Las versiones de esa época ya no son las vigentes: El Metro va en la 5.0.0 y Motor City 6 en la 6.5.0. Donde esto choque con un plan más nuevo, manda el plan.

## 1. Estado de mis ramas
La rama `claude/beautiful-fermi-3te5l4` de motorcity, Run‑City, BicicletasUno, MetroZero y RunRunZero estaba **entera dentro de `main`** el 30‑dic, antes de este documento. Lo único nuevo es este archivo.

## 2. Qué se hizo

### Uniones: trabajo de otras sesiones que junté, no código mío
| Repositorio | PR ajenos unidos (22‑dic) | Mi PR de unión | Qué traía |
|---|---|---|---|
| motorcity | #86 | #100 | Turno Cero, Motor City 6.2.0 y skills compartidas |
| Run‑City | – | #215 | Verificación del valle por zonas y skills |
| BicicletasUno | #37, #39, #40 | #43 (ver § 4.1) | Skills y protocolo |
| MetroZero | #32 a #36 | #39 | El Metro 3.18.0 de la rama `ccr-2a67f935-oat714`: calendario real, primer viaje y Edición Claude |
| RunRunZero | – | #27 | Skills, protocolo y el puntero al relevo del 22‑dic |

### Lo que sí escribí
- **Motor City 6.2.0** (`3e921a4` en motorcity). Reúne trabajo de dos ramas en una versión:
  - `motor-v6/src/fisica/red-por-partes.js` y su prueba, de `ccr-4f6eeea5-yulqk1`;
  - el techo de reserva y `estado().jugable` de `sectores-3d.js`, más `contrato-run-city.json` y su prueba, del PR #91;
  - míos: la resolución de los choques, el número de versión, `CAMBIOS.md` y `API.json` regenerado.
- **Documentos:** `motorcity/docs/RELEVO-ECOSISTEMA-22DIC.md`, el aviso `motorcity/coord/buzon/20261222-2300-claude-fase0-ecosistema.md` y las líneas de esa fecha en los planes y la bitácora de El Metro.
- **Publicación de El Metro 3.18.0** (25‑dic, `a1158d28` en `gh-pages`): la raíz, `/edicion-claude/` y las dos APK en la release `v3.18.0`. Ya la reemplazaron la 4.0, la 4.1 y la 5.0.

## 3. Qué se comprobó y qué no
| Comprobado | Resultado | Cuándo |
|---|---|---|
| motorcity `prueba --navegador` | 158 bien, **antes** de armar la 6.2.0 | 22‑dic |
| Motor City 6.2.0: contrato (69 módulos), contrato con Run City, red por partes, grabado, moto, vuelo y radio | En verde | 22‑dic |
| El Metro `test.mjs 100` | 0 errores, con la 3.18.0 ya unida | 22‑dic |
| EnCicla `tests/run.js` | En verde con la 3.17.2 y la 3.18.0 unidas | 22‑dic |
| Run Scooter `sim.mjs` | 100 partidas antes de unir y 30 después, sin errores | 22‑dic |
| CI de los PR #100, #215, #39 y #27 | En verde; la de los tres primeros la confirmé **después** de unirlos | 25‑dic |
| Las dos páginas de El Metro 3.18.0 | Abren sin errores en 412×860 y respondían en vivo | 25‑dic |

**Sin comprobar:**
- Ninguna APK se instaló en un teléfono, ni se comparó su firma con la de versiones anteriores.
- En Run City solo corrí la revisión de comentarios, la sintaxis y la copia del motor. El juego lo probó su CI.
- EnCicla no se compiló ni se probó en mi rama después de unir la 3.19.0 (`b266ac8a`).
- No revisé a fondo el código de los PR ajenos: miré que se pudieran unir y corrí las pruebas de arriba.

## 4. Lo que debe verificar la IA central
1. **El PR #43 de BicicletasUno se unió con la copia repetida del mundo 3D.** Recomendé no unirlo así, porque traía `src/3d/rc/` (5.924 archivos), y aun así entró a `main` el 25‑dic a las 05:44 UTC; no lo uní yo. `194f5982` (29‑dic) ya quitó la carpeta. El juego de hoy no la tiene, pero **la historia de `main` la conserva y el repositorio pesa más**. Limpiarla exigiría reescribir la historia, y las reglas lo prohíben: es decisión del autor.
2. **Las skills que chocaron.** En `plan-vivo-y-relevo` e `industry-art` había dos versiones y tomé la de la última rama unida, sin compararlas línea por línea. Hay que ver si se perdió algo útil y si las copias son iguales en todos los repositorios.
3. **`red-por-partes.js` podría estar sin uso.** El 30‑dic no aparece en `juego/` ni en `motor/` de Run City, que ya había hecho su propia red por partes. Decidir si se adopta o se retira.
4. **El PR #91 de motorcity** se cerró sin unir. Tomé de él lo que dice el § 2; no llevé `tests/entrada-estable.mjs`, el cambio del flujo `motor-v6-sectores.yml` ni su `index.js`, porque `main` ya tenía otra entrada.
5. **Run Scooter tuvo dos 2.9.0 distintas.** Quedó la de `main`. La otra («La hora», cielo a la hora real y entregas) sigue en el PR #25 de RunRunZero, abierto: ver si sirve algo o cerrarlo.
6. **`RELEVO-ECOSISTEMA-22DIC.md` está vencido.** Dice EnCicla 3.18.0, El Metro 3.18.0 y Motor City 6.2.0. Actualizarlo o marcarlo como historia, y revisar si `CLAUDE.md`, `AGENTS.md` y `GEMINI.md` de motorcity todavía lo llaman «lo último».
7. **CI de Run City:** el 29‑dic «Run City · el juego en Orbe» falló en `9eeeaf71`. No es de esta sesión ni investigué la causa.

## 5. Lo que falta de mi encargo original (19‑dic)
| Pedido | Estado |
|---|---|
| Unir lo que estaba suelto y dejar un relevo único | Completado |
| Dos ediciones de El Metro, biblia y plan | Completado por la sesión de `ccr-2a67f935-oat714`; yo lo uní y publiqué la 3.18.0 |
| Seguridad en todos los repositorios | No completado por esta sesión: no hice una revisión de fugas. Falta también lo del titular (`SECURITY.md`) |
| Derechos de autor, patentes, mercado y lanzamiento | Los hicieron otras sesiones en `motorcity/docs/`; no los verifiqué |
| Fases 1 a 5 del plan que propuse el 20‑dic | No empezadas por esta sesión; las llevan las secciones de cada juego |

**Espera al autor:** la llave de firma de las APK y sus secretos, el registro en la DNDA y los ajustes de seguridad de GitHub.
