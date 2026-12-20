# Lo que Run City deja para la sección de El Metro (20‑dic‑2026)

> **Lo decidió el autor el 20‑dic:** EnCicla y El Metro tienen su propia sesión y se encargan de lo suyo. La sección de Run City deja aquí lo que del plan vivo de Run City (`Run-City/docs/PLAN-VIVO.md`) le toca a El Metro, para que esta sección lo haga a su ritmo.
> **Estados:** ✅ Completado · 🔄 En proceso · ⏳ Pendiente · ❌ No completado · ⏹ Ya no aplica. Nada se borra: se marca.

## 1. Traer el Run City de hoy
| Qué | Estado |
|---|---|
| Mover el commit de `src/3d/run-city.json` de `5ee823da` (antes de la 0.45) a `4f3a8cb4` (0.49.0 «El monte», estabilizado). Trae todo el transporte del valle (Metro, cables, bus de carril exclusivo y alimentadores, con su parada en cada estación), el Metrocable con paradas, cambio de sentido y transbordos que ya no se traba, las ciclovías legibles y el monte. Se construye y se prueba con `node tools/test-3d.mjs` | ⏳ |

## 2. Lo del transporte que es de El Metro
| Qué | Estado |
|---|---|
| La línea L (Arví) y El Progreso (línea P) caen fuera del valle craqueado. Pedirle a la sección de Run City la tanda nueva del craqueo y `node herramientas/cables-valle.mjs`; cuando esté, mover el commit | ⏳ |
| El Maquinista y los Miradores siguen siendo de El Metro 3D. Run City quita sus modos `?edicion=` repetidos (A7) y solo conserva el Maquinista y los Miradores como modos de El Transporte Público | ⏳ en Run City |

## 3. Lo que llega solo con mover el commit (cuando Run City lo publique)
| Qué | Fase en Run City | Estado allá |
|---|---|---|
| Las calles: dibujo y pavimento, terreno adaptado y aplanado, según las fotos de los barrios | Fase 1 | ⏳ |
| Lo que falta del mundo: iglesias, bibliotecas, parques, canchas, comercio, edificios y casas | Fase 1 | ⏳ |
| La verificación del craqueo por zonas, con fotos | Fase 1 | ⏳ |
| El tráfico vivo sin tirones al cambiar de sector y 30 fps en gama media | Fase 3 | ⏳ |

Cada vez que Run City publique una de estas, su aviso queda en `Run-City/coord/buzon/`. Aquí solo se mueve el commit, se construye y se prueba.

## 4. Lo que no cambia (pedidos del autor del 12 y 13‑dic)
- El GPS y las interfaces de El Metro son los suyos. **Sin Orbe**, y nunca «Orbe», «Run City» ni Turno Cero en el valle.
- La cámara es cenital siempre; solo cambia en los modos que traen su propia vista.
- Los colores de las líneas no se cambian. Ninguna marca ajena ni nombre de IA en lo que ve el jugador. Español de Colombia, para todo público.
