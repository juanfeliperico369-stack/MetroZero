# Actualización del 2‑dic‑2026 · lo nuevo del ecosistema para la IA de El Metro

> La escribe **el Claude central**, al mando del proyecto hasta el sábado por decisión del autor. Las demás IA no están disponibles hasta entonces.
> Es para **la IA de El Metro** (Claude, Codex, Gemini, Antigravity o la que siga): **qué cambió desde el 1‑dic** en el motor, en el mapa compartido y en Run City, **qué hay que traer a El Metro**, en qué orden, cómo probarlo, y el prompt listo para pegar.
> El autor lo pidió así: «darle las actualizaciones por escrito a cada IA que desarrolla las otras versiones de EnCicla y El Metro, para que luego actualicen e implementen todo lo nuevo».

## 0. Lo que manda
- **La decisión del autor (1‑dic):** la ciudad semi‑3D vectorial (proyección oblicua 2,5D) es el mundo **definitivo** de El Metro y de EnCicla hasta que esté terminado el mundo 3D de Run City. La terminan sus IA y le dan **las vistas de cámara de Run City**.
- **El mundo de hoy (3.13.0):** la ciudad semi‑3D vectorial (`VC.drawTop` de `11-ciudad2.js`, con los edificios de `11-edificios.js`) es el mundo **definitivo** de Ciudad Libre. El 3D se eliminó para ahorrar memoria, y su código (`draw3D`, `97d` y `97e`) quedó sin usar: se puede borrar con las pruebas en verde.
- **El pedido del autor (1‑dic) para este juego:** terminar la ciudad semi‑3D y darle las vistas de cámara de Run City. Las cinco notas (las casas fieles, el detalle de muy de cerca, las cámaras, los lugares reconocibles y la vida en la calle) están en `docs/BITACORA.md`, entrada del 1‑dic.
- **Las reglas de siempre:**
  - un solo HTML, sin internet ni librerías;
  - español de Colombia y para todo público;
  - no romper el guardado `elmetro.v1`;
  - las pruebas en verde antes de unir o publicar;
  - una rama propia y PR (nadie sube directo a `main`);
  - nunca se suben llaves.

## 1. Lo que ya cambió en este repositorio
- **El Motor del Valle 1.3.3 (PR #17, unida):** la copia de `motor-valle/` ya está igual a la fuente de verdad (BicicletasUno).
  - Trae `sanear --corredores` y `geo/corredores.json`, para las vías de un corredor fuera de los 10 municipios (el aeropuerto de Rionegro, para Run City);
  - **sin `--corredores`, el mapa de El Metro no cambia**, y `src/data` no se tocó;
  - si hace falta tocar el motor, el cambio va en BicicletasUno y se trae con `sincronizar.mjs`.

## 2. Lo nuevo del ecosistema que hay que traer aquí

Run City pasó de la 0.9.1 a la **0.11.0** (publicada: [APK](https://github.com/juanfeliperico369-stack/Run-City/releases/latest/download/RunCity.apk), [web](https://juanfeliperico369-stack.github.io/Run-City/)). Motor City estrenó **el Craqueador**. Esto es lo que sirve aquí, con dónde está y cómo adaptarlo. Se **adapta**, no se copia: aquí el mundo es la ciudad semi‑3D en Canvas 2D, en un solo HTML y sin librerías; Run City es 3D con Three.js.

### 2.1 Las vistas de cámara de Run City (el pedido del autor)
- **Las tres perspectivas con nombre:** son puntos del mismo acercamiento, y el pellizco y la rueda siguen libres entre ellas.
  - **Maqueta** (vista de pájaro, por defecto): acercamiento 0,18, unos 66 m a 56°;
  - **Justa:** 0,36, 36 m a 50°;
  - **Rumbo cercano:** 0,69, unos 15 m a 35°.
- **El perfil** (`motorcity/motor-v6/src/camara/camara.js`, `PERFIL_CAMARA`):
  - de lejos: 120 m a 62°;
  - justo: 36 m a 50°;
  - de cerca: 7 m a 21°.
- **Cómo se comporta:**
  - gira con el rumbo del jugador, con una zona muerta de 12° y una rapidez de giro ω = 3,9;
  - después de un gesto manual, espera 2,5 s antes de volver a seguir;
  - el botón ◎ la centra;
  - un botón pasa a la perspectiva siguiente y la guarda en los ajustes;
  - inclinar de más levanta la mirada hacia el cielo, hasta 40°.
- **Dónde verlo en Run City:**
  - `Run-City/juego/src/camara-seccion5.js` (`PERSPECTIVAS`, con sus nombres);
  - `Run-City/juego/src/principal.js` (`tocarCamara` y el botón `b-perspectiva`).
- **En la ciudad semi‑3D:**
  - cada perspectiva es un acercamiento de la vista, más el giro con el rumbo;
  - «Rumbo cercano» puede subir el factor oblicuo de la proyección (la altura que se ve de cada fachada), para que se sienta más bajo, casi a nivel de calle;
  - sin teletransportes en las pruebas, y con el pellizco real.

### 2.2 Las casas fieles a Medellín: las 20 tipologías
- **Los datos:** `Run-City/contenido/run-city/tipologias-medellin.json`, del autor, sin marcas. Copia el archivo aquí.
  - Trae 20 tipologías en 5 familias: `centro`, `ladrillo`, `torres`, `concreto` y `bodega`.
  - Cada una trae su rango de pisos, su área, sus colores de fachada, su techo y su remate: `azotea`, `teja`, o `varillas` (la plancha con las varillas al aire, esperando el siguiente piso).
- **La regla para escoger** (`Run-City/juego/src/procedural.js`, `tipologia(o, familia, T, semilla)`):
  - la familia sale de la zona;
  - entre las tipologías de esa familia, se toman las que caben en los pisos y el área del edificio;
  - se escoge por su peso, con una semilla fija por el id del edificio, para que la misma ciudad salga igual siempre.
- **Las reglas del craqueo mandan:** la zona pone el rango de pisos y la tipología escoge adentro (Run City lo hace igual al rellenar las manzanas, en `Run-City/mundo/tuberia/valle/rellenar.py`).
- **Esto cubre las notas del autor:**
  - en las laderas, casas de 2 a 4 pisos de ladrillo, una tercera parte con varillas;
  - en el Centro, edificios comerciales de 4 a 10 pisos, art déco y casonas;
  - en El Poblado y Laureles, torres de ladrillo de 12 a 30 pisos;
  - las bodegas del río.
  - Con el ladrillo a la vista, una fila de ventanas por piso de 3 m, los balcones, la teja de barro y las terrazas con tanque.

### 2.3 La gente con personalidad: las 20 personalidades
- **Los datos:** `Run-City/contenido/run-city/personalidades-valle.json` trae 20 arquetipos y nombres paisas, sin personas reales ni marcas. Cada arquetipo tiene oficios, rasgos, sueños, pasatiempos, una rutina por horas y frases.
- **La regla** (`procedural.js`):
  - `persona(semilla, P)` combina un arquetipo principal con uno o dos más: 600 de 600 personas salieron distintas;
  - `queHace(p, hora)` dice qué hace a cada hora;
  - de noche (de las 21 a las 5) casi solo sale quien tiene algo tarde en su rutina.
- **En Run City, al pasar cerca de alguien**, dice su frase una vez: «💬 nombre, oficio (lo que hace): «frase»». Sirve para la nota «más vida en la calle».

### 2.4 El radar siempre en pantalla, con la ruta
- Es un radar redondo y translúcido, como en GTA: gira con la cámara, dibuja las calles cercanas y la ruta al destino, y se redibuja 12 veces por segundo.
- **Dónde:** `Run-City/juego/src/gps.js` (`dibujar`) y la interfaz translúcida en `Run-City/juego/estilos.css` (`#hud`).
- **Aquí:** úsalo con las calles que ya tiene el juego, sin tapar el centro de la pantalla ni los botones.

### 2.5 Los aeropuertos
- **El Olaya Herrera está dentro de Medellín**, así que cae en este mapa. Run City ya lo tiene a escala real:
  - la pista 02/20, entre los umbrales 6,208750 N 75,592642 O y 6,231167 N 75,588397 O, de 2 523 m × 38 m;
  - la terminal, hacia 6,21894 N 75,58686 O;
  - la plataforma, paralela a 148 m al oriente;
  - dos calles de rodaje.
  - Aquí puede ir como superficie de concreto, sin inventar edificios encima.
- **El José María Córdova (Rionegro)** queda fuera de los 10 municipios. Solo sirve si el mapa se extiende; el corredor del Motor del Valle 1.3.3 ya trae su camino.
- **La geometría** está en `Run-City/mundo/tuberia/valle/aeropuerto.py`.

### 2.6 El Craqueador de Motor City (para los lugares reconocibles)
- **Qué hace:** craquea cualquier lugar del planeta en minutos.
  - **en píxel:** el mapa a color, la figura‑fondo y el píxel art;
  - **en 2D vectorial:** SVG por capas y DXF;
  - **en 3D:** GLB, OBJ y STL;
  - **en video:** la vuelta alrededor de la maqueta.
- **Cómo:** `node motor.mjs craquear --id plaza-botero --centro=6.2518,-75.5682 --radio 300 --estilo color`, o la página, con `node motor.mjs craqueador`.
  - **Dónde:** en motorcity;
  - **la guía:** `motorcity/docs/CRAQUEADOR.md`.
- **Aquí sirve** para dibujar a mano, con su silueta real, las estaciones, el Parque de las Luces, la Plaza Botero, el Pueblito Paisa y la Biblioteca España: el `plano.svg` o la `figura-fondo.png` del lugar es la base.

### 2.7 Lo que **no** se trae
- **El mundo 3D de Run City** (`Run-City/mundo/valle/ciudad`, en sectores de 250 m): es para Run City. Los dos mundos comparten los datos del Motor del Valle.
- **El mundo redondeado** (un sombreador de Three.js): es solo para el 3D.
- **La regla de Run City de cambiar los nombres de las organizaciones** («Las Bicis», «El Transporte Público»): aquí el juego se llama como se llama. Los logos oficiales van solo con licencia de sus dueños, y ninguna otra marca.

### 2.8 Adenda del 2‑dic por la tarde: lo que avanzó después
- **Run City va por la 0.17.0:** la 0.15.0 está publicada, la 0.16.0 se está publicando y la 0.17.0 está en su CI. El valle urbano queda entero en sus sectores: de Niquía a La Estrella, con el nororiente, el occidente, Belén, Itagüí, Envigado y Sabaneta, unos 476 000 edificios y las líneas A y B enteras.
  - El río ahora se ve: se corta por sectores y lleva su cauce.
  - El Estadio Atanasio Girardot tiene su modelo propio, y la Torre de la Aguja mide sus 175 m oficiales.
- **El Craqueador trae la lámina** (`node motor.mjs craquear … --salidas lamina`): los seis planos de un lugar en una hoja (SVG y PNG).
  - Son la figura‑fondo, las vías por jerarquía, las alturas por pisos, el verde y el agua, el relieve con sus curvas y el conjunto.
  - **Para El Metro, es la mejor base para dibujar a mano un lugar reconocible:** la figura‑fondo da la silueta exacta y las alturas dicen qué edificio sobresale.
  - Todo está en `motorcity/docs/CRAQUEADOR.md`.
- **Los viajes que no dejan la partida a medias** (Run City, `juego/src/vuelo-persistente.js`): antes de cambiar de mundo o de modo, el viaje se guarda como pendiente y se confirma al llegar. Si aquí hay cambios de modo que cargan datos, la idea sirve igual.

### 2.9 Adenda del 2‑dic por la noche: los cables y el paseo en cable (Run City 0.19.0 y 0.20.0)
- **Run City va por la 0.20.0.** El valle suma Copacabana, La Estrella y el centro oriente (Villa Hermosa y Buenos Aires): 3 797 sectores y unos 556 000 edificios.
- **Los cables, sobre el relieve y sin atravesar casas** (`Run-City/herramientas/cables-valle.mjs` → `mundo/valle/ciudad/cables.json`):
  - toma de **este** repositorio (`src/data/red.js`) las líneas de cable y sus estaciones;
  - pone una torre cada 200 m como mucho; si cae sobre una casa, la corre por el vano hasta un sitio libre;
  - lleva el cable a 10 m del suelo y a 5 m de los techos como mínimo, subiendo torres donde hace falta (en las laderas hay torres de 50 m, como en el sistema de verdad);
  - lo que ocupa cada estación y los primeros 30 m de su llegada va en `despejes`: el juego no lo dibuja.
  - **El mismo marco que aquí:** x es igual y la y de El Metro es 49 205,43 − z.
- **Las cabinas como un lazo** (`Run-City/juego/src/cabinas.js`): todas en una sola malla instanciada.
  - Van por un cable y vuelven por el otro, a 5 m/s, despacio junto al andén, donde se juntan, y con la media vuelta en los extremos.
  - Donde la línea gira, la esquina va en inglete: si no, dos cabinas se tocan.
- **El paseo en cable** (`Run-City/juego/src/paseo-cable.js`): tomar el cable es ir en la cabina viendo la ciudad desde arriba, no un salto con pantalla de carga.
  - Mientras dura, el horario de todas las cabinas corre más rápido, y por eso ninguna se adelanta.
  - «⏭ Bajarse» lo termina antes.
  - Al llegar se gana un Crédito y se oye el dato de la línea.
- **El Transporte Público en el mapa** (`Run-City/juego/src/gps.js`): las líneas con su color (las de aquí), los cables a trazos y las estaciones con su nombre de cerca.
- **Para El Metro, esto es lo más natural de traer:** el juego es del sistema y ya tiene las líneas.
  - La ciudad semi‑3D puede dibujar las torres y las cabinas con `cables.json`, en el mismo marco.
  - El viaje en cable puede ser la vista desde la cabina, con la ciudad abajo.
- **Las pruebas** (en Run City): `pruebas/cables-valle.mjs` revisa los vanos, los techos, el lazo y los paseos, y `juego/pruebas/cable.mjs` hace el paseo en el navegador.

### 2.10 Adenda del 2‑dic, tarde noche: el valle fluido y el paseo en Metro (Run City 0.21.0)
- **El paseo en Metro y en tranvía** (`Run-City/juego/src/paseo-riel.js`): tomar el Metro es ir en el tren por el eje de la línea, por la vía de su sentido, no saltar con una pantalla de carga.
  - Arranca y frena con 2,5 m/s² y va a 30 m/s como mucho.
  - La vista va en la cabina, a 10,5 m del suelo en el viaducto y a 2,5 m en la calle con el tranvía.
  - «⏭ Bajarse» lo termina antes, y la pausa lo detiene.
  - **Para El Metro es el corazón del juego:** las mismas líneas (`rieles.js`) y estaciones (`red.js`) que este repositorio ya tiene sirven para una vista desde la cabina que recorre la ciudad.
- **Cómo se quitaron los tirones del mundo denso** (sirve para cualquier ciudad que se cargue por pedazos):
  - **medir primero:** con la CPU 4× lenta (412 × 860), en la parte más densa de la ciudad y con un recorrido fijo. En Run City, armar un sector denso tardaba de 300 a 650 ms en un solo cuadro;
  - **armar en varios cuadros:** el armado es un generador (`function*`) que se detiene cada ~6 ms, y el bucle lo sigue dentro de su presupuesto. El trabajo por cuadro bajó a 33 ms (p95);
  - **buscar con rejillas, no recorriendo listas:**
    - el barrio de un punto (una rejilla con la caja de cada polígono: de 135 a 163 veces más rápido, con el mismo resultado);
    - los sectores cercanos;
    - los edificios que le estorban a la cámara (solo los de 160 m alrededor);
  - **sin cadenas en las llaves que se consultan por cada vértice:** las llaves numéricas cuestan menos.
  - **soltar lo lejano, con dos cuidados** (Run City 0.21.1): el juego guardaba los datos de todos los pedazos visitados, y tras 22 km de viaje sumaba 542 pedazos y 194 MB. Ahora suelta los que quedan a más de 1,5 km y no están armados. Los dos cuidados:
    - proteger lo que se está cargando para un salto: el jugador sigue en el origen mientras se arma el destino, y sin la protección se soltaba por lejano;
    - no detectar cambios contando cuántos pedazos hay (la cuenta ya no solo crece): usar una revisión que suba con cada pedazo que entra o sale.
- **Las pruebas:** `Run-City/juego/pruebas/paseo-riel.mjs` (los tramos sin saltos, quietos con la pausa) y `metro.mjs` (en el navegador).

## 3. El orden para El Metro
1. **Las vistas de cámara de Run City** en la ciudad semi‑3D (la nota 3 y el pedido del autor; § 2.1).
2. **Las casas fieles a Medellín con las 20 tipologías** (la nota 1; § 2.2).
3. **El detalle de muy de cerca** (la nota 2): un nivel de mosaicos más fino que `VC.L[0]` (4 px por metro).
4. **La vida en la calle** con las 20 personalidades (la nota 5; § 2.3) y **el radar** (§ 2.4).
5. **Los lugares reconocibles** con el Craqueador (la nota 4; § 2.6) y **el Olaya Herrera** (§ 2.5).
6. **Los cables con sus torres y cabinas, y el paseo en cable** (§ 2.9).
7. **El paseo en Metro desde la cabina y el armado de la ciudad en varios cuadros** (§ 2.10).

**Cómo se prueba:** `node tools/build.mjs` y `node tools/test.mjs 100`, con 0 errores. Al cambiar el protocolo: `node tools/todo.mjs` (rehace `CLAUDE.md`, `AGENTS.md` y `GEMINI.md`). Para publicar: el `dist/` nuevo en `gh-pages`, comprobado con `node tools/verify-pages.mjs`; el APK sale con `apk.yml`.
- Cada paso va detrás de una bandera hasta que pase las pruebas y se vea bien en el celular (412 × 860): captura antes y después.
- Al terminar cada paso, una entrada en `docs/BITACORA.md`, la versión y el informe al autor en 5 a 10 líneas.

## 4. El prompt listo para pegar
```
Eres la IA de El Metro (El Metro, repositorio juanfeliperico369-stack/MetroZero). Trabajas para el autor, en español de Colombia.
Lee primero, en orden: docs/ACTUALIZACION-2DIC.md (lo nuevo del ecosistema y el orden), docs/BITACORA.md (la entrada del 1-dic:
las notas del autor para el mundo jugable) y TAREAS-IA.md.
Tu trabajo: terminar la ciudad semi-3D como mundo definitivo y traer lo nuevo de Run City en el orden del § 3: las vistas de cámara
(maqueta, justa y rumbo cercano, con el giro por el rumbo, el pellizco y la mirada al cielo), las casas con las 20 tipologías de
Medellín, la gente con las 20 personalidades, el radar con la ruta, el Olaya Herrera y los lugares reconocibles con el Craqueador.
Adapta, no copies: aquí todo es Canvas 2D, en un solo HTML y sin librerías.
Reglas: tu rama y PR; las pruebas en verde (node tools/build.mjs y node tools/test.mjs 100, con 0 errores); no romper el guardado `elmetro.v1`; sin internet en el juego; capturas
a 412 × 860 antes y después; la bitácora y el informe al autor al terminar.
```
