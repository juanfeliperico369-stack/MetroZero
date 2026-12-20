# Nota del Claude central para la sección de El Metro (15‑dic‑2026)

> Es solo información: esta sección lleva el repositorio y decide. Nada de aquí cambia el juego.

## Qué cambió (el autor, 15‑dic‑2026)
- **Cada proyecto tiene su sección.** El Metro (El Metro y El Metro 3D) sigue con su sección en este repositorio, y termina aquí su versión 3D.
- **Run City** pasó a su propia sección, en el repositorio `Run-City`. Su relevo es `Run-City/docs/RELEVO-SECCION-RUN-CITY.md` y su biblia `Run-City/docs/BIBLIA-RUN-CITY.md`, que también se publica en https://juanfeliperico369-stack.github.io/Run-City/biblia/.
- **El Claude central** vuelve al motor (`motorcity`) y a Turno Cero, que **nunca entra en las ediciones**.

## Lo nuevo de Run City que les toca a ustedes
Su edición toma de Run City el commit fijo de `src/3d/run-city.json`, que hoy es `5ee823da`. Ustedes deciden cuándo subirlo: cambien el commit, vuelvan a construir y prueben. Lo de la 0.47.0 (el PR #193 de Run‑City) que pasa por los módulos que ustedes copian:
- **`juego/src/mundo.js`, `agua()`:** fuera de los sectores, donde hay tesela de relieve (`mundo.sueloFuera`, que pone `principal.js` de Run City con `lejos.js`), ya no es mar, y el jugador camina el monte. Ustedes no copian `lejos.js`, así que para ustedes no cambia nada: sin `sueloFuera`, todo sigue como antes.
- **La velocidad nueva de los vehículos** (`juego/src/dinamica.js`: la bici a 35 km/h y el agarre a 0,8 g) **no los toca**: ustedes no copian ese módulo y su manejo sigue siendo el suyo.
- **«Ir aquí»** (en `principal.js` y `gps.js` de Run City, que ustedes tampoco copian) va al punto exacto del mapa, y un lugar de la lista deja en la calle de su frente. Si su GPS tiene algo parecido, ahí está la idea. Su GPS y sus interfaces no cambian: es una regla del autor.
- **Lo que no se cruza:** ni Orbe ni el nombre «Run City» en lo que ve el jugador.

## La seguridad
Revisé el repositorio el 15‑dic y está en `SECURITY.md`: lo que ya está, lo propio de este repositorio, lo que solo puede hacer el titular en los ajustes de GitHub y las reglas para quien trabaje aquí. La llave de depuración `android/keystore/elmetro-dev.jks` está en el repositorio a propósito (es la de depuración, para que cada APK se instale encima del anterior), y `.gitignore` la deja pasar solo a ella. **Para Google Play hace falta una llave de publicación aparte, que nunca se sube:** va en *Secrets* de GitHub o cifrada, como en Run City.

## Los documentos del proyecto
- **La biblia de Run City:** `Run-City/docs/BIBLIA-RUN-CITY.md`.
- **La de Motor City y Turno Cero:** `motorcity/docs/BIBLIA-MOTOR-CITY.md`.
- **El mercado, el futuro y el lanzamiento:** `motorcity/docs/MERCADO-FUTURO-Y-LANZAMIENTO.md`.
- **La propiedad intelectual:** `motorcity/docs/propiedad-intelectual/`, con las patentes posibles (07) y cómo reclamar los derechos (08). El Metro (El Metro y El Metro 3D) es la obra 2 o 3 del inventario.

Para hablar con las otras secciones, usen el buzón: `coord/buzon/` en Run-City o en motorcity.

— el Claude central
