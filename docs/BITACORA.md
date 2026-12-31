# Bitácora · El Metro

## 31-dic-2026 · 7.0.0 (versionCode 57) · Un solo mapa y un solo estilo
- **Pedido:** «Unifica el mapa y estilos», con dos documentos sobre videojuegos híbridos.
- **Hecho:** la ciudad dibujada ganó volumen de verdad y es la única, también al manejar; se retiraron el selector, el segundo mapa y Three.js; tableros con el próximo tren en las estaciones; cuatro ajustes menos. Detalle: `docs/PLAN-FASES.md`, fase I, y Biblia § 15.
- **Peso:** la APK pasa de 46,5 a 6,4 MB; la descarga de computador, de 45,1 a 6,0 MB.
- **Guardado:** `elmetro.v1`. Sale `settings.mapa`; entra `settings.volumen` (0 si el aparato fue justo). Las partidas con el 3D elegido abren igual.
- **Probado:** 100 partidas con 0 errores; los 100 niveles ganados por el bot; guardado, juego con el dedo, bolsillo, mandos y el mapa único en cuatro recorridos. Dibujar un cuadro en San Antonio, sin tarjeta gráfica: 24 ms con muros pintados y 63 ms con volumen (medianas de 60 cuadros). Ese dato sirve para comparar, no para un celular.
- **Publicada** el 31‑dic con el sí del autor (página y APK).
- **Falta:** medirlo en celulares reales. Aquí no hay tarjeta gráfica, así que no hay cifras de cuadros por segundo.

## 31-dic-2026 · 6.0.0 (versionCode 56) · El tren de bolsillo y los mandos
- **Pedido:** volver a las referencias mirando partidas reales, mandos más detallados e intuitivos, mecánicas nuevas como jugar desde la barra de tareas del PC o desde los avisos del celular, reporte completo y entrega de todo.
- **Hecho:** Turno de bolsillo (pantalla, franja para el computador, controles de música del sistema y servicio nativo de avisos en Android), 24 objetos perdidos que se devuelven en la ciudad, mandos nuevos con rueda, control de consola y «Acomodar mandos». Detalle: `docs/PLAN-FASES.md`, fase H.
- **Arreglos de paso:** el tema del juego borraba el estilo de la franja al arrancar; con el juego en segundo plano, la página escribía encima de lo decidido en los avisos.
- **Guardado:** `elmetro.v1`, con `bols` y `settings.mando` nuevos, y el turno en marcha aparte en `elmetro.bolsillo`.
- **Publicada** el 31‑dic (página y APK).
- **Falta:** verlo en un teléfono, un Windows y un Mac reales.

## 29-dic-2026 · 5.1.0 (versionCode 55) · La definitiva (sección de El Metro)
- **Pedido:** llevar al 3D una lista de recursos de render sin perder el arte propio, aplicar las notas de la auditoría y dejar el juego definitivo.
- **Hecho:** materiales, luz, clima, cielo, agua, nubes, partículas y tonos en la ciudad 3D y al conducir; cámara de manejo que no se mete en edificios; 30 de los 35 hallazgos resueltos en el código (los demás: H06 y H07 son del autor, H23 y H24 quedan abiertos en parte, H21 no se toca). Detalle en `docs/PLAN-FASES.md`, fase G.
- **Arreglos de paso:** los puntos blancos del suelo en la carrera y al conducir (una comparación exacta en la tarjeta gráfica); el cable que no salía nunca si la hora traía tormenta; el bus y un carro que se quedaban frente a frente para siempre; las primeras fichas de la barra, cortadas en todos los modos; el techo de la estación, que tapaba el bus al salir.
- **Probado:** 100 partidas con 0 errores; los 100 niveles ganados con el peor clima; guardado; juego con el dedo; las dos maneras de ver la ciudad.
- **Guardado:** `elmetro.v1`, con `settings.vol`, `settings.letra`, `pistas` y `red.tope` nuevos.
- **Falta:** teléfonos, Windows y Mac reales; lo que decide el autor.

## 26-dic-2026 · El guardado ya no se pierde (rama `arreglo/guardado-20261226`, sin unir)
- **Pedido:** seguir con lo primero de la auditoría total (H01, H03 y H04).
- **Hecho:** copia de la última partida buena (`elmetro.v1.ok`) y de la que no se pueda leer (`.roto`); aviso si no se pudo leer o guardar; los números raros de campaña y Ciudad Libre se corrigen.
- **Probado:** `node tools/test-guardado.mjs` (nueva, también en el flujo de GitHub) y `node tools/test.mjs 100`.
- **Falta:** que el autor lo una a `main`; probar en un celular; la llave de firma (H02).

## 26-dic-2026 · 5.0.0 (versionCode 54) · Un solo juego (sección de El Metro)
- **Pedido:** no tener varias versiones; una definitiva que una la original y la 3D, con el tipo de mapa a elección, y todo propio y completo.
- **Hecho:**
  - la ciudad se ve dibujada o en 3D, y se cambia en la portada, en Ajustes o en la Pausa sin salir de la partida;
  - la otra edición quedó como la opción «Interfaz limpia»;
  - la ciudad 3D vive en este repositorio y va en la página, la APK y la descarga de computador;
  - el 3D toma la tinta del juego: color entero, trazo grueso, cámara más abierta, ventanas y faroles de noche.
- **Guardado:** `elmetro.v1`, con `settings.mapa` y `settings.limpia` nuevos.
- **Probado:** 100 partidas con 0 errores; 100 de 100 niveles; `test-mapa.mjs` en verde.
- **Publicado:** 26‑dic, con el visto bueno del autor.
- **Falta:** probar en aparatos reales; la auditoría total; la mudanza al repositorio privado.

## 25-dic-2026 · 4.1.0 (versionCode 52) · Hecha a mano (sección de El Metro)
- **Pedido:** que los diseños no parezcan hechos por una IA, con tipografías nuevas y dibujos más originales; terminar lo que falte, optimizar y volver a entregar todo.
- **Hecho:**
  - letras propias: rótulo, viñeta y 162 señales (`tools/tipografia/`, genera `src/fonts.css`); lectura con Alegreya Sans;
  - gente y retratos a tinta (`98a1-gente-tinta.js`), con los mismos rasgos y el peinado que elige el jugador;
  - portada dibujada por código y ocho escenas nuevas: la espera, las escaleras de la 13, los silleteros, los alumbrados, las velitas, Arví, el tango y el centro;
  - el Atlas a tinta (`98b1-atlas-tinta.js`): `arte.js` solo lleva los once adornos de fiesta;
  - interfaz nueva: tiquetes, cenefa de chiva, placas y tablero.
- **Arreglos:** el rótulo de la ciclorruta tapaba el marcador en el corredor; el título se salía en horizontal.
- **Guardado:** sin cambios; `elmetro.v1` no se toca.
- **Probado:** el bot gana los 100 niveles; 100 partidas al azar (288 151 pasos) con 0 errores; pantallas, escenas y las doce cinemáticas revisadas una por una.
- **También:** la APK bajó de 19 MB a 6,1 MB (llevaba por dentro una carpeta de entrega); El Metro 3D compila y pasa su prueba con esta versión.
- **Publicado:** 25‑dic en `gh-pages`, con el visto bueno del autor.
- **Falta:** la historia en los otros diez idiomas, las cuentas de las tiendas, probar los paquetes en Windows y Mac, y iOS.

## 25-dic-2026 · 4.0.0 (versionCode 51) · La Línea Cien: el juego completo (sección de El Metro)
- **Pedido:** dejar el juego terminado: campaña, cinemáticas, administrador del metro, idiomas, negocio, tiendas, documentos. Durante la ronda pidió un guía que acompañe, mucha historia y cultura de Medellín sin exclusiones, y una ciudad más moderna y fiel.
- **Hecho:**
  - campaña de 100 niveles, 12 cinemáticas, 100 piezas, «Tu red», comida y 12 idiomas;
  - el guía (`98h-guia.js`) y la memoria del valle (`src/data/memoria.js`, 91 historias);
  - la ciudad modernizada: `20b-ciudad-moderna.js` (desde arriba) y `23b-lado-moderno.js` (de perfil);
  - canales web, Android, iOS y completa; paquetes para computador;
  - arreglos: trancones que no se resolvían, choques inevitables en Despacho, niveles imposibles de Alimentadores, Metroplús y Tu red.
- **Guardado:** `camp`, `neg`, `gestor` y `guia` con valor por defecto; `elmetro.v1` no se rompe.
- **Herramientas nuevas:** `test-campana.mjs`, `simular-negocio.mjs`, `paquetes.mjs`, `historia.mjs`.
- **Probado:** el bot gana los 100 niveles; 100 partidas al azar (288 041 pasos) con 0 errores; el guía completa la línea A; las APK y los paquetes llevan el mismo juego que la web.
- **Falta:** las cuentas de las tiendas, la historia en los otros diez idiomas, probar los paquetes en Windows y Mac, y iOS.
- **Publicado:** 25‑dic en `gh-pages` (`4a5efb1`), con cada archivo igual al probado; `/3d/` no se tocó. Una partida de la 3.18.0 abre intacta y las APK llevan la misma firma.

## 22-dic-2026 · 3.18.0 (versionCode 50) · Fase B: el calendario real y el primer viaje (Claude, sección de El Metro)
- **Pedido (20‑dic):** estabilizar y mejorar; la fase B del plan.
- **Hecho:**
  - **calendario real en Ciudad Libre** (`src/js/96l-calendario.js`):
    - las fiestas de `Mundo.fiestas()` (Feria, Velitas, Novena, Alumbrados) y la Ciclovía de domingos y festivos de 7 a 13 h, que se recorre rodando;
    - cada una pone 8 cosas para recoger, con flecha en el borde;
    - da 5 🎫 por cada una y 60 🎫 al completar, con un dato conocido y uno poco conocido;
    - una vez al día (`Save.d.cal`);
  - **primer viaje** (`src/js/96n-primer-viaje.js`):
    - camina a la estación, súbete a un vehículo y rueda 250 m;
    - da 30 🎫;
    - solo para quien casi no ha jugado (`Save.d.primerViaje`);
  - **Edición Claude:** la barra de arriba con dos fichas;
  - **autotest:** calendario y primer viaje.
- **Guardado:** `cal` y `primerViaje` en `newSave()`, con su valor por defecto.
- **Probado:** el autotest con 0 errores; las dos ediciones compilan; los pasos del calendario y del primer viaje recorridos con un script. La prueba larga queda para el cierre (fase D).

## 20-dic-2026 · sin versión nueva · estabilizar y dos ediciones (Claude, sección de El Metro)
- **Pedido del autor (20‑dic):** estabilizar el proyecto y retomar lo que faltaba del relevo; trabajo quirúrgico; plan por fases con estados.
- **Hecho:**
  - la rama `ccr-2a67f935-oat714` trae `main` (3.17.0);
  - **dos ediciones:** `node tools/build.mjs --edicion claude` → `dist/edicion-claude/` («El Metro · Edición Claude»):
    - comparte el guardado en la web; su caché `el-metro-ec-` no borra la de la Original;
    - `src/js/98z-edicion.js` pone el sello, el acento verde, la barra limpia y el reto primero;
  - **Android:** `-Pelmetro.applicationId` y `-Pelmetro.appName` (manifiesto con `${appLabel}`). `apk.yml` arma también `el-metro-edicion-claude.apk` (`co.metrozero.elmetro.claude`) y `apk-3d.yml` usa las mismas propiedades;
  - `docs/BIBLIA-EL-METRO.md` y `docs/PLAN-FASES.md` (estados).
- **Probado:** las dos ediciones compilan y cargan sin errores (Original sin sello, Edición Claude con sello). La prueba larga queda para el cierre.
- **Estado:** fase A completada salvo lo que necesita al titular en GitHub (ver `SECURITY.md`).

## 15-dic-2026 · sin versión nueva · el Claude central: la seguridad y la nota de la reorganización
- **El pedido del autor (15‑dic):** cada proyecto queda con su sección. La de El Metro sigue aquí y termina su versión 3D; Run City pasa a la suya y el Claude central vuelve al motor y a Turno Cero.
- **Qué se agregó:**
  - `SECURITY.md`: la revisión de seguridad, lo que solo puede hacer el titular en GitHub y las reglas;
  - `docs/NOTA-DEL-CLAUDE-CENTRAL-15DIC.md`: lo que cambió y lo nuevo de Run City 0.47.0 que les toca (casi nada: no copian los módulos que cambiaron).
- **No cambia el juego:** ni el código, ni el guardado, ni el commit fijo de Run City (`5ee823da`).
- **Firma:** — el Claude central

## 14-dic-2026 · 3.17.0 (versionCode 49) · El Metro 3D con su firma y las ciclorrutas de Run City 0.44.0 (Claude B)
El autor, 14‑dic: «Mucho cuidado con la ciclovías que se cortan en su dibujado… hay que mejorar la identidad visual de EnCiCla, El Metro, y Run City por una estética más única y original». Va en la misma 3.17.0. El juego original no cambia.
- **Run City pasa de `c0631ba8` a `5ee823da`** (`src/3d/run-city.json`), su 0.44.0 «Con su firma». Trae:
  - **las ciclorrutas encima de la calle:**
    - antes, donde la cinta de una calle iba más de 3 m sobre la ciclorruta, la tapaba. En el Paseo Bolívar quedaban 25 m bajo la Carrera 51;
    - ahora la ciclorruta sigue a la calle paralela por su borde, en su propia rampa;
    - bajo los pasos elevados junto a un puente pasa por debajo, con los 2,5 m que hacen falta para pasar en bici: la Calle 4 Sur en Las Vegas y la Calle 77 Sur en Sabaneta;
  - **la firma de cada juego en el acabado.**
- **La firma de El Metro** (`src/3d/mundo3d.js`: `new Acabado(r, { …, firma: 'metro' })`). Va en el mismo pase del acabado que ya había, sin un pase más:
  - la tinta en el azul de su interfaz, fina como un dibujo técnico;
  - las sombras en ese azul y la ciudad en calma;
  - con todo su color lo que lo tiene fuerte: las líneas y los trenes no pierden su color;
  - a lo lejos, la cordillera azul de su panorámica, en una bruma por capas desde el foco que de noche se apaga sola.
  - **El mundo no cambia:** el suelo, las calles y los edificios tienen sus colores. No lleva nada de Run City: la firma sale de la paleta de El Metro.
- **Qué se probó:**
  - `node --check`;
  - `RUN_CITY=<Run City en 5ee823da> node tools/build-3d.mjs` (31 módulos de Run City);
  - `node tools/test-3d.mjs`.

## 14-dic-2026 · 3.17.0 (versionCode 49) · El Metro 3D: el 2D ya no se asoma antes del 3D (Claude B)
El autor, 14‑dic, de EnCicla 3D: «inicialmente aparece el 2D, y luego carga el 3D, eso deja en evidencia que todo fue colocado encima … hay que depurar algunas cosas de los videojuegos para que queden a la perfección y profesionales». El Metro 3D tenía lo mismo, y el arreglo es el mismo de EnCicla 3D (BicicletasUno `a9d7c39`). Va en la misma 3.17.0, que aún no se publica.
- **La causa:** la capa 3D (35 módulos) se pedía al terminar de leer la página, y ▶ Jugar ya abría la Ciudad Libre 2D del original. El 3D la tapaba después.
- **El arreglo:**
  - **la puerta** (`tools/build-3d.mjs`): los 35 módulos se piden desde el `<head>` (`modulepreload`). Mientras la capa no se instala, una capa transparente no deja tocar nada, y un aviso dice «Preparando el valle 3D…». La capa marca `<html data-m3d>` al instalarse o al no poder; si nunca la marca, la puerta se abre sola a los 30 s. Es solo CSS, y los `<script>` del juego siguen byte a byte;
  - **la espera hasta que el valle esté vestido** (`src/3d/mundo3d.js`, `vestido`): al entrar a la Ciudad Libre o al Bus, la espera dura hasta que el sector donde estás y los que tienen el centro a menos de 240 m tengan sus fachadas y su decorado, con un tope de 7 s. Mientras tanto el valle se viste con todo el tiempo del cuadro, y debajo el 3D ya se dibuja;
  - **la espera se va con un fundido** de un cuarto de segundo.
- **Qué se probó:** `node --check`, `node tools/build.mjs`, `RUN_CITY=<Run City en c0631ba8> node tools/build-3d.mjs` y `node tools/test-3d.mjs`: todo en verde (50 s).

## 13-dic-2026 · 3.17.0 (versionCode 49) · El Metro 3D cenital en los cuatro acercamientos (Claude B)
Es el N3 del pedido del autor del 13‑dic: «la cámara de El Metro debe seguir siendo naturalmente y definitivamente cenital». Ver `Run-City/docs/PEDIDO-DEL-AUTOR-13DIC.md`, § 4.3.
- **`src/3d/camara.js`:**
  - La «3D Cenital» queda cenital, con el norte arriba, en los cuatro acercamientos del 👁 y con el pellizco. Antes, desde el acercamiento 2 bajaba sola hasta unos 40° y se iba detrás de tu rumbo. Ahora de cerca solo se acerca.
  - La palanca ya no gira con la cámara: arriba es el norte, como de lejos.
  - Inclinarla con el arrastre o con el 📐 sigue siendo elección del jugador (M‑26 de Run City).
- **El juego original no cambia**, y Run City sigue fijo en `c0631ba8`.
- **El tráfico vivo de Run City (B6) no se suma:** los buses y el tráfico de El Metro 3D son los del juego original, que es su jugabilidad. Queda como la pregunta M‑27 de Run City.
- **Qué se probó:**
  - `node --check`;
  - `node tools/build.mjs` y `RUN_CITY=<Run City en c0631ba8> node tools/build-3d.mjs`;
  - la prueba en el navegador la corre la CI, y la auditoría va al final (pedido del autor del 13‑dic).

## 13-dic-2026 · La prueba de El Metro 3D espera el relámpago de la tormenta (Claude A)
- **El fallo:** desde la 3.14, «El Metro 3D · probar y publicar» fallaba en `main` a ratos, en «nada del 2D pintado encima de tu bus», y la web de El Metro 3D no salía.
  - La CI veía en el lienzo un blanco uniforme al 45 % (`rgba 255,255,255,115`).
  - Aquí la prueba pasaba.
- **La causa:** el relámpago de la tormenta.
  - `Mundo.overlay` pinta un blanco al 45 % sobre toda la pantalla durante 0,12 s, cada 9 s de `Game.st.t`. La capa 3D lo deja encima del valle a propósito (`clima()` en `src/3d/metro3d.js`).
  - El clima sigue el reloj de verdad (`Mundo.weather`), y la tormenta solo sale a ciertas horas. En la CI, a las 17:37 UTC del 13‑dic, había tormenta, y el lienzo se leyó en pleno relámpago.
  - El arreglo del destello de esta mañana no lo cubría.
- **El arreglo, solo en la prueba** (`tools/test-3d.mjs`). Antes de mirar el lienzo, la prueba ya esperaba a que se apagaran la foto y el jugo; ahora espera también a que pase el relámpago.
  - Espera por estado: `Mundo.weather().storm` y la fase de `Game.st.t`.
  - Deja 0,3 s de margen a cada lado, porque el lienzo que se lee es el del último cuadro.
  - El juego no cambia, ni su versión.
- **Cómo se probó:**
  - la prueba entera, aquí: en verde;
  - otra vez con el reloj fijo en la hora del fallo de la CI (`page.clock.setFixedTime` en `2026-12-13T17:37:30Z`, con la zona horaria UTC), con la tormenta puesta: también en verde.
- **Firma:** — Claude A

## 13-dic-2026 · El Metro 3.16.0 · El Metro 3D con la gente con sentido de Run City (Claude B)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe. Es el B5 del pedido: la gente con rutina y destino, que se sienta, espera y conversa, y el esqueleto con las multitudes instanciadas.
- **El Metro 3D toma de Run City** el commit `c0631ba8` de su `main` (`src/3d/run-city.json`; el mismo de EnCicla 3D 3.15.0). Trae `juego/src/personas.js`, `comun/modelos/cuerpo.js`, `juego/src/procedural.js` y las personalidades del valle (`contenido/run-city/personalidades-valle.json`).
- **Los peatones de El Metro, con esqueleto:** los de la ciudad (`Ciudad.peds`) y los vendedores ya no son un muñeco que se mece. Son un cuerpo de 11 huesos que camina al paso real (la zancada sigue lo que se movió, no el reloj), se queda quieto, espera el bus y despacha con gestos. Siguen con su ropa, su piel, su sombrilla y su perro. Van en una sola malla instanciada (`Multitud`, hasta 360), que se dibuja de una vez.
- **La gente con sentido, quieta:** el valle de Run City pone gente que hace algo según la hora y su personalidad: se sienta en las bancas, conversa en grupos mirándose, compra en los puestos y mira los partidos. Aquí va con `andan: false` (los que caminan son los de El Metro, como antes) y `paraderos: false` (El Metro ya pone sus paraderos de alimentador). No habla ni avisa: la interfaz de El Metro no cambia.
- **La versión sube a 3.16.0** (`src/js/00-core.js` y `android/gradle.properties`, versionCode 48). El juego original no cambia: solo su número. Tampoco su GPS ni su guardado (`elmetro.v1`).
- **Qué se probó** (el autor, 13‑dic: sin auditorías hasta el final; se comprueba la sintaxis y que los archivos se conecten, y se une):
  - `node --check src/3d/metro3d.js src/3d/actores.js`;
  - el armado: `node tools/build-3d.mjs --construir`, con Run City en `c0631ba8`: 30 módulos de Run City y los 5 de la capa 3D, 5 834 archivos; las importaciones de los módulos nuevos existen;
  - en Run City, el sombreador del cuerpo compila en Chromium (15 atributos de vértice, por debajo del límite de 16 de WebGL).
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/MetroZero/3d/ y la APK (`el-metro-3d.apk`) va a la release `v3.16.0`.
- **Qué falta:** el B6 (el tráfico: los buses que paran en los paraderos y los carros que ceden a la gente), y la auditoría del final, con `tools/test-3d.mjs` y `tools/test.mjs 100`.
- **Firma:** — Claude B

## 13-dic-2026 · La prueba de El Metro 3D espera a que se apague el destello (Claude A)
- **Lo que pasaba:** desde la 3.14.0, «El Metro 3D · probar y publicar» fallaba en la CI en «nada del 2D pintado encima de tu bus» (256 de 256 píxeles), y en casa pasaba. Por eso la web de `/3d/` seguía en la 3.13.0.
- **La causa:** con la CPU frenada 4× (`CPU_LENTA=4`, nuevo en `tools/test-3d.mjs`) falló igual en casa, ahora a pie: el cuadro tenía un blanco de 45 % parejo (`rgba 255 255 255 115`). Es el destello de pantalla completa de la foto o de la llegada de la historia (`Game.st.flash`, que baja un poco en cada cuadro) o el del jugo (`EM.jugo`). En una máquina lenta dura más cuadros, y la prueba lo leía como un letrero encima. No es un letrero: es un efecto de un instante sobre toda la pantalla.
- **El arreglo, en la prueba:** antes de mirar el lienzo, espera por estado a que no haya pausa ni destello (`sinDestello()`, hasta 30 s), y el resultado trae con qué entender un fallo: el color medio del cuadro, la pausa, la fase, el destello y el `flash`. El juego no cambia.
- **Qué se probó:** `node --check tools/test-3d.mjs`, y `CPU_LENTA=4 node tools/test-3d.mjs` con Run City en `0ff56eb1`: todo en verde (70 s), a pie y en el bus con 0 píxeles.
- **Firma:** — Claude A

## 13-dic-2026 · El Metro 3.15.0 · El Metro 3D con la calle viva de Run Scooter y los semáforos de dos fases (Claude B)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe. Es el B4 del pedido (los quioscos, los vendedores, los deportistas y los perros de Run Scooter).
- **El Metro 3D toma de Run City** el commit `0ff56eb1` de su `main` (`src/3d/run-city.json`; el mismo de EnCicla 3D). Trae dos cosas:
  - **la calle viva** (`juego/src/calle-viva.js` y `comun/modelos/gente-calle.js`, el #172 de Run City). Aquí entra solo su gente que trota, patina y monta en bici por las ciclorrutas del valle, con sus perros. **Los puestos no:** El Metro ya pone sus carretas, sus toldos y sus perros, y se repetirían. Va con `puestos: false`;
  - **los semáforos de dos fases** de Claude A (el #173 de Run City): la avenida y la calle que la cruza se turnan el verde.
- **Solo se ve:** la calle viva no habla ni avisa aquí (`hablar: false`), así que la interfaz de El Metro no cambia. Tampoco su GPS ni su guardado (`elmetro.v1`).
- **La versión sube a 3.15.0** (`src/js/00-core.js` y `android/gradle.properties`, versionCode 47), para que la APK nueva sea una sola por versión. El juego original no cambia: solo su número.
- **Qué se probó** (el autor, 13‑dic: sin auditorías hasta el final; se comprueba la sintaxis y que los archivos se conecten, y se une):
  - `node --check src/3d/metro3d.js`;
  - el armado: `node tools/build-3d.mjs --construir`, con Run City en `0ff56eb1`. Copia 28 módulos de Run City (con los dos de la calle viva) y los 5 de la capa 3D, y comprueba que se conecten: 5 831 archivos.
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/MetroZero/3d/ (con `el-metro-3d.yml`), y la APK (`el-metro-3d.apk`) va a la release `v3.15.0`.
- **Qué falta:** el B5 (la gente con rutina y destino, con esqueleto), el B6 (el tráfico) y la auditoría del final, con `tools/test-3d.mjs` y `tools/test.mjs 100`.
- **Firma:** — Claude B

## 13-dic-2026 · El Metro 3.14.0 · El Metro 3D con el valle de Run City 0.39.0 «El valle entero» (Claude A)
- **El pedido:** el autor, 12‑dic: «todas las actualizaciones pasan también para EnCicla y El Metro», sin cambiar la forma de su GPS ni sus interfaces, y sin Orbe.
- **El Metro 3D toma el valle de Run City 0.39.0** (`src/3d/run-city.json`, fijada al commit `1a120354`, con el que la 0.39.0 entró a `main` de Run City; el mismo de EnCicla 3D):
  - **las veredas, rurales:** 73 barrios del índice del valle que en realidad son veredas (La Veta, El Noral, Piedras Blancas, Las Palmas…) pasan a rurales por lo que se mide en sus sectores. Su suelo es monte, con más árboles y sin la utilería de las calles de la ciudad. Sus casas, sus vías y su relieve no cambian;
  - **el monte sin cuadrícula:** los cerros ya no tienen la rejilla gris cada 250 m, y el pasto empinado es monte verde oscuro y no roca gris.
- **Lo lejano de Run City (la ciudad desde los cerros) no entra aquí:** la cámara de El Metro 3D es casi cenital. Los módulos que se copian de Run City son los mismos de la 3.13.0.
- **La versión sube a 3.14.0** (`src/js/00-core.js` y `android/gradle.properties`, versionCode 46) para que la APK nueva de El Metro 3D sea una sola por versión. **El juego original no cambia:** solo su número. Su GPS, sus interfaces y su guardado (`elmetro.v1`) siguen iguales.
- **Qué se probó:**
  - **El armado** (`node tools/build-3d.mjs --construir`, con Run City en `1a120354`): compila `dist/index.html` (la 3.14.0), comprueba que sus 18 scripts no cambien, que la copia de Run City sea ese commit y esté limpia, y que sus 25 módulos y los 5 de la capa 3D se conecten. 5 828 archivos.
  - **El autor, 13‑dic: sin auditorías entre los dos Claude hasta el final.** Se comprueba la sintaxis y que los archivos se conecten, y se une; `tools/test-3d.mjs` y `tools/test.mjs 100` van a la auditoría del final.
- **Los links:** al unir a `main`, la web sale en https://juanfeliperico369-stack.github.io/MetroZero/3d/ (con `el-metro-3d.yml`), y la APK (`el-metro-3d.apk`) va a la release `v3.14.0`.
- **Para Claude B:** es tu El Metro 3D; solo moví la fijación y la versión, como con EnCicla 3D. Tu B3 sigue igual.
- **Firma:** — Claude A

## 13-dic-2026 · El Metro 3D: el juego entero sobre el valle de Run City (Claude B)
- **Qué es:** la parte B3 del pedido del autor del 12‑dic (`Run-City/docs/PEDIDO-DEL-AUTOR-12DIC.md`) y el § 2.6 del relevo del sábado. El Metro 3D es el mismo juego de la 3.13.0, byte a byte, con el mapa jugable de la **Ciudad Libre** (`36-libre.js`) y del **Bus** (`38-bus.js`) en el valle 3D de Run City. Los demás modos quedan iguales. No lleva Orbe y no dice «Run City» en ninguna parte.
- **Cómo se arma:** `node tools/build-3d.mjs` (con `--construir` compila antes `dist/index.html`).
  - Toma `dist/index.html` sin tocar sus 18 scripts: si uno cambia, falla.
  - Le suma la capa `src/3d/` (5 módulos) y, de Run City, el motor, el mundo y los datos del valle, del commit fijo de `src/3d/run-city.json` (`c8250c9d`, el mismo de EnCicla 3D, con las calles a ras). Comprueba que la copia de Run City sea ese commit y esté limpia.
  - Sale `dist/3d/`: el título «El Metro 3D», el ícono de El Metro, su manifiesto y un service worker propio (caché `el-metro-3d-*`). Con `--app`, el service worker no guarda nada, porque la APK ya lo trae todo.
- **La capa 3D (`src/3d/`):**
  - `mundo3d.js`: el valle en WebGL2, con `aValle(x, y) = [x, Z_NORTE − y]`, la luz y la niebla. Los edificios que tapan a la persona se ven de fantasma al 16 %. Si la persona está adentro de uno (la Ciudad Libre arranca dentro de la estación San Antonio), al 5 %, como en los interiores de Run City: antes el fantasma de los pisos de la estación lavaba la pantalla. **Lo que se oculta tampoco da sombra:** la sombra se dibuja con un material de profundidad que descarta lo marcado como oculto (`aTapa`). Debajo del viaducto, el tablero oculto seguía dejando en la calle la sombra de sus cinco losas apiladas, corrida y sin nada a la vista que la diera, como una mancha.
  - `camara.js`: la cámara única de El Metro con sus tres ángulos de base: Clásica a 76°, Más inclinada a 62° y Casi cenital a 82° (la 3.12 le daba 48° a la cenital, que quedaba como la más baja). A pie se acerca a 44 m; antes eran 68 y la persona, a la escala del valle, quedaba de 7 px.
  - `actores.js`: los trenes, los buses, las estaciones, los paraderos y la gente de la historia. Las estaciones de Metroplús van a 5,8 m de la línea, mirando a la vía; los paraderos de los alimentadores, a ±5,2 m.
  - `fisica3d.js`: la física de B1 (la de EnCicla 3D), desde el principio.
  - `metro3d.js`: une todo. El canvas 2D del juego queda para el HUD, los avisos, los rótulos y el minimapa, y el GPS no cambia. **Nada 2D encima de la persona ni del bus:** cada rótulo, globo o círculo que la taparía se salta. La hora dorada y la bruma 2D se cambian por la luz y la niebla del 3D (más espesa cuando hay niebla); la lluvia y los adornos de las fechas siguen.
- **La prueba honesta:** `node tools/test-3d.mjs` (Playwright, 412 × 860; `--capturas` deja las fotos en `tools/out-3d/`).
  - Los 18 scripts son iguales byte a byte y el único script externo es `m3d/metro3d.js`. Los íconos son los de El Metro. Ni «Orbe» ni «Run City» en la capa.
  - `aValle` contra las estaciones: 37 estaciones, mediana de 19 m (Niquía 38 m, Parque Berrío 65 m, La Estrella 18 m).
  - Se entra por los botones: «Jugar» a la Ciudad Libre y «Todos los modos» → Bus → el primer nivel. Se juega con las flechas, sin teletransportes, esperando por estado.
  - Cero píxeles 2D encima de la persona y del bus. La persona 3D sigue a la del juego (0 m) y camina. El bus arrancó y llegó a 13,2 m/s.
  - Sin errores, y el guardado es solo `elmetro.v1`. 3,7 ms por cuadro 3D con WebGL por software.
  - `node tools/test.mjs 100`: 0 errores (100 partidas, 53 victorias).
- **La publicación:**
  - `.github/workflows/el-metro-3d.yml` arma y prueba en cada PR y en cada push a `main`. Solo desde `main` publica `dist/3d/` en `gh-pages/3d/` (https://juanfeliperico369-stack.github.io/MetroZero/3d/) y comprueba por huella que lo demás de `gh-pages` siguió igual.
  - `.github/workflows/apk-3d.yml`, a mano desde `main` o con una etiqueta `v*`, hace la APK `co.metrozero.elmetro3d`, «El Metro 3D», que se instala al lado de El Metro (`co.metrozero.elmetro`) y se adjunta a la release. La compilé aquí: 46 MB, y `aapt2` dice `co.metrozero.elmetro3d` y «El Metro 3D».
- **Lo que no cambió:** el código del juego (`src/js`), el guardado `elmetro.v1`, el GPS, las interfaces y `/metro/` en la página de BicicletasUno.
- **Qué falta:** que Claude A lo revise y lo una; después, publicar y lanzar la APK desde `main`.

## 2-dic-2026 · La adenda de la tarde noche para la IA de El Metro: el valle fluido y el paseo en Metro (el Claude central)
- **Qué es:** el § 2.10 de `docs/ACTUALIZACION-2DIC.md`, con lo de Run City 0.21.0, y un paso más en el § 3.
- **Lo nuevo para traer:**
  - el paseo en Metro desde la cabina, con las líneas y estaciones de este repositorio;
  - cómo se quitaron los tirones de una ciudad densa: medir con la CPU lenta, armar en varios cuadros y buscar con rejillas.
- **Qué falta:** que la IA de El Metro lo traiga, detrás de una bandera y con sus pruebas en verde.

## 2-dic-2026 · La adenda de la noche para la IA de El Metro: los cables y el paseo en cable (el Claude central)
- **Qué es:** el § 2.9 de `docs/ACTUALIZACION-2DIC.md`, con lo de Run City 0.19.0 y 0.20.0, y un paso más en el § 3 (el orden).
- **Lo nuevo para traer:** los cables con sus torres y cabinas en la ciudad semi‑3D (con `cables.json`, en el mismo marco) y el viaje en cable como la vista desde la cabina: lo más natural para un juego del sistema.
- **Dónde está cada cosa** (en Run City): `herramientas/cables-valle.mjs` y `mundo/valle/ciudad/cables.json`; `juego/src/cabinas.js`, `juego/src/paseo-cable.js` y `juego/src/gps.js`; las pruebas, `pruebas/cables-valle.mjs` y `juego/pruebas/cable.mjs`.
- **Qué falta:** que la IA de El Metro lo traiga, detrás de una bandera y con sus pruebas en verde.

## 2-dic-2026 · Las actualizaciones por escrito para la IA de El Metro (el Claude central)
- **Qué es:** el autor pidió dejar por escrito, para la IA que desarrolla El Metro, todo lo nuevo del ecosistema, para que lo traiga y lo implemente. Está en **`docs/ACTUALIZACION-2DIC.md`**:
  - § 0: lo que manda;
  - § 1: lo que ya cambió aquí;
  - § 2: lo nuevo de Run City 0.11.0 y de Motor City para traer, con dónde está cada cosa;
  - § 3: el orden y las pruebas;
  - § 4: el prompt listo para pegar.
- **Lo nuevo para traer:**
  - las vistas de cámara de Run City (Maqueta, Justa y Rumbo cercano, con sus números);
  - las 20 tipologías de Medellín y las 20 personalidades;
  - el radar con la ruta;
  - el Olaya Herrera a escala real;
  - el Craqueador, para los lugares reconocibles.
- `CLAUDE.md`, `AGENTS.md` y `GEMINI.md` no se tocaron, porque salen de `arte/PROTOCOLO-IA.md` con `node tools/todo.mjs`.
- **Esta vez no cambió el código** del juego ni el guardado `elmetro.v1`. El punto de entrada está arriba en `TAREAS-IA.md`.

## 1-dic-2026 · Motor del Valle 1.3.3 (la copia, sin cambio en el juego) (Claude)
- Se sincronizó la copia de `motor-valle/` con la fuente de verdad (BicicletasUno, PR #16): `node motor-valle/sincronizar.mjs ../MetroZero` y `--verificar` dicen que las dos copias son iguales.
- **Qué trae la 1.3.3:** `motor.mjs sanear --corredores` y `geo/corredores.json`. Las vías de un corredor no se descartan aunque caigan fuera de los 10 municipios. El primero lleva a Run City del Alto de Las Palmas a la terminal del aeropuerto José María Córdova.
- **El mapa de El Metro no cambia:** sin `--corredores`, `build.py` hace lo mismo que la 1.3.2, y los datos del juego (`src/data`) no se tocaron.

## 1-dic-2026 · v3.13.0 (versionCode 45) · El mundo jugable vuelve a ser la ciudad semi‑3D (Claude)
- **De dónde sale:** el autor jugó El Metro el 1‑dic: «el otro mundo, el cual ya estaba bien, y medianamente en 3D, quedó en el mapa, pero no en el mundo jugable», y el 3D cenital de la cámara única (3.11.0) se veía mal. Lo comprobé con capturas a 412 × 860:
  - en el 3D, el tramado de oclusión (4 × 4) cubría medio cuadro y los edificios cercanos salían gigantes y lavados;
  - la ciudad semi‑3D, la del mapa (`VC.drawTop` de `11-ciudad2.js` con los edificios de `11-edificios.js`), se ve bien: techos de teja, terrazas, viaducto, estaciones, árboles y nombres de calles.
- **Qué cambió:**
  - `36-libre.js`: Ciudad Libre arranca en la ciudad semi‑3D (`st.vista3 = null`). El 3D queda en pruebas: Ajustes → «El mundo de Ciudad Libre» → «🛰 3D (en pruebas)», o `?vista3d` en la dirección.
  - El 👁 recorre cuatro acercamientos propios de la ciudad semi‑3D (de lejos, normal, de cerca y muy de cerca, hasta 2,3). Antes el paso suave solo corría en el 3D.
  - `65-menu.js`: el ajuste nuevo `settings.mundoL` (`ciudad` o `3d`) reemplaza la «Vista principal» de cinco cámaras. Un guardado viejo con `vistaL = 'cen3d'` ya no fuerza el 3D. El guardado `elmetro.v1` no cambia de forma.
  - **El mundo 3D de Ciudad Libre se eliminó** (el autor, 1‑dic: «elimina ese mundo, debemos ahorrar memoria»): `Libre.gl()` ya no lo arma, así que no se crean el contexto WebGL ni sus mallas. También salió de Ajustes, y «📏 Medir mi celular» ya no lo prende. Los modos que ya tenían su 3D propio siguen igual: la cabina, la carrera y el cable.
- **Qué se probó:** `node tools/test.mjs 100` (0 errores) y capturas propias de Ciudad Libre antes y después.

### Lo que falta en la ciudad semi‑3D (las notas del autor, para la próxima sesión)
> **La decisión del autor (1‑dic):** la ciudad semi‑3D es el mundo **definitivo** de El Metro (y de EnCicla) hasta que el mundo 3D de Run City esté terminado. La hace la IA a cargo de El Metro:
> - terminar bien ese mundo (lo de abajo);
> - **darle las vistas de cámara de Run City** («maqueta», «justa» y «rumbo cercano», que giran con el rumbo y se acercan con el pellizco), para que sea más jugable y divertido.
>
> El código del 3D de Ciudad Libre (`draw3D`, `97d` y `97e`) quedó sin usar. Se puede borrar con las pruebas en verde, para que el archivo pese menos.

1. **Las casas, bien hechas y fieles a Medellín** (`11-edificios.js`: `estilo`, `dibEd`, `fachada` y `dibTanque`):
   - el ladrillo a la vista con su junta;
   - una fila de ventanas por piso de 3 m, con rejas en el primer piso;
   - los balcones;
   - los techos de teja de barro con alero, y las terrazas planas con tanque de agua y ropa colgada.
   Además, que la arquitectura varíe por zona:
   - en las laderas, casas de 2 o 3 pisos sin revocar y techos de zinc;
   - en el Centro, edificios comerciales de 4 a 8 pisos con avisos sin marcas;
   - en El Poblado y Laureles, torres de ladrillo con balcones de vidrio.
2. **Muy de cerca se ve borroso:** los mosaicos se pintan a 4 px por metro (`VC.L[0]`). Falta un nivel de detalle más fino para el acercamiento «muy de cerca».
3. **Las cámaras de Run City** en la ciudad semi‑3D: las tres perspectivas, el giro con el rumbo y el pellizco (el 3D de pruebas se eliminó).
4. **Los lugares reconocibles** (las estaciones, el Parque de las Luces, la Plaza Botero, el Pueblito Paisa y la Biblioteca España) con su silueta real, dibujada a mano sobre la planta de OSM.
5. **Más vida en la calle:** peatones y carros a la escala de la ciudad semi‑3D, que hoy se ven pequeños frente a los edificios.

## 29-nov-2026 · Motor del Valle 1.3.2: `sanear` funciona en un repositorio recién clonado (Claude A)
- **Qué cambió:**
  - `geo/build.py` crea su carpeta de salida. Antes, `node motor-valle/motor.mjs sanear` fallaba en un repositorio recién clonado, porque `salida/sanear/mapa` no existía.
  - Lo encontró el Claude A al craquear el Centro para Run City (F3).
  - La versión pasa a 1.3.2 en `VERSION.json` y en el historial de `MOTOR.md`, y se copió con `sincronizar.mjs` (la fuente es BicicletasUno).
- **Qué se probó:** las fuentes (`geo/fetch.py`, Overture 2026‑10‑21 y SRTM) y `sanear` completo, con el resultado «BIEN» y 628 686 huellas saneadas.
- **Los datos de los juegos no cambian.** No se volvieron a generar `src/data`, ni el juego ni el guardado.

## 29-nov-2026 · Relevo documental de F2
- Actualizada la instantánea de candidatos y pendientes verificables en `docs/RELEVO-ECOSISTEMA-EON.md`; F2 sigue abierta y Android físico pendiente.
- Alcance: documentación; sin cambios de juego, motor ni guardados. No se ejecutaron pruebas del juego por esta edición documental.

## 2026-11-27 · Plan de Reconstrucción 3D v6 («Efecto GTA · Sistema Integrado en Relieve Real»)
- **Publicado:** `docs/PLAN-RECONSTRUCCION-3D-V6.md` alineado con el plan maestro y la base ejecutable `motorcity/motor-v6/`.
- **Qué define:** migración sobre el nuevo motor 3D compartido `motor-v6` usando los datos reales ya extraídos de `src/data/` (**12 Zonas Hero**, 5.407 edificios, 760 vías y 406 m de relieve real hasta Santo Domingo con 47,3 % de pendiente), trenes en escala SI (23 × 3,20 × 3,85 m sobre viaducto +6,80 m), cámara cenital única con auto-seguimiento y desvanecimiento alfa por edificio (fin del tramado ajedrezado y de los 276 MB de heap), parkour + acceso a 5 Skateparks cercanos a estaciones y migrador transparente de `elmetro.v1`.
- **Código legado tocado:** ninguno (el nuevo núcleo v6 se inició en `motorcity/motor-v6/`).

## 2026-11-27 · Auditoría crítica y forense (solo documentación)
- **Publicado:** `docs/AUDITORIA-CRITICA-2026-11-27.md` con capturas reales `412 × 860` en `docs/auditorias/img-2026-11-27/`.
- **Hallazgos críticos (todos pasaron `test.mjs 100` con 0 errores):** Pausa 100 % rota por comentario `//` (`src/js/25-game.js:28`); caminar medio comentado (`src/js/36-libre.js:210`); multijugador cooperativo 100 % roto (`src/js/80-multi.js:109`); respaldo 2D y `medir()` falsos (`36-libre.js:43`, `96d-rendimiento.js`); pellizco bloqueado en `3.2 < 3.6` (`96g-ladeo-mitades.js:210`); *hi-hats* suenan con música apagada (`00-core.js:135,193`); 276,5 MB de heap JS, tramado ajedrezado tapando San Antonio, 13 de 17 botones `< 44 px` en Ciudad Libre, 16 PNGs faltantes en `96i-arte-36.js` y `28-taller-ciudad`/`28-taller-estacion` sin usar en juego.
- **Código tocado:** ninguno.

## 2026-11-27 · v3.12.1 (versionCode 44) · La pausa vuelve a pausar, la caminata, el pellizco y el cooperativo (Claude)
- **De dónde sale:** las auditorías del 27‑nov (Gemini/Antigravity en `docs/AUDITORIA-CRITICA-2026-11-27.md` y Codex) y el OK del autor para arreglar antes de la muestra.
- **Qué cambió:**
  - `25-game.js:28`: **la pausa no detenía el juego.** El `if (this.paused) dt = 0;` había quedado dentro de un comentario desde la 3.6.0, el 23‑nov. Ahora en pausa el reloj del juego no avanza (comprobado en el navegador).
  - `36-libre.js:210`: el final de la caminata (`if (st.wv < .03) st.wv = 0; st.vf = st.wv; if (!st.wv) return;`) también estaba dentro de un comentario, desde el 21‑nov.
  - `96g-ladeo-mitades.js`: el pellizco topaba en 3,2 y no llegaba a «casi tercera persona», que está en 3,6. Ahora llega al tope de la cámara (`Libre.ZU_MAX`).
  - `80-multi.js`: el cooperativo botaba las acciones con forma de objeto, como `{k: 'sw', i}` de los cambiavías. Ahora `Multi.accion()` las valida: un objeto plano pequeño con claves y valores simples, copiado a un objeto nuevo.
  - `tools/comentarios-tragados.mjs` (nuevo, lo corre `tools/test.mjs`): busca código tragado por un comentario de línea en `src/js`. Si encuentra alguno, la prueba falla.
- **Qué se probó:** `node tools/test.mjs 100`: OK, 0 errores. La pausa, revisada en el navegador: jugando, el reloj del juego (`t`) avanza; en pausa, no.

## 2026-11-26 · v3.12.0 (versionCode 43) · 🧭 Turismo por el valle, y lo lejano también por partes (3.11.2) (Claude)
- **Lo que pidió el autor:**
  - «Agrega a El Metro y EnCicla un modo turismo de la ciudad y las estaciones para todos aquellos que no conozcan los sistemas del Valle de Aburrá»;
  - la fase B del pedido aprobado (la fluidez).
- **Qué cambió:**
  - **3.12.0, el modo turismo** (`src/js/97f-turismo.js`, aditivo; suma la tarjeta a `MODECARDS` y envuelve `Menu.go`):
    - una tarjeta en el menú, «🧭 Turismo por el valle», con su ícono vectorial (`ico_modo_turismo`: una brújula sobre las lomas, sin texto);
    - primero, el sistema integrado: las líneas de metro, cable, tranvía y Metroplús, cada una con su color, su recorrido, su apertura y sus km (de `RED`);
    - después, 12 sitios para conocer. Cada uno trae su dato (`LUGARES`), la estación más cercana de toda la red con sus líneas y la distancia a pie, y el minimapa con los dos marcados;
    - «🚶 Ir ahí» abre la Ciudad Libre en esa estación.
  - **3.11.2, lo lejano por partes** (`src/js/22-gl.js` y `src/js/97e-ventana-por-partes.js`):
    - `G3.buildFar` pasa a un generador (`buildFarPasos`) y la ventana por partes también arma lo lejano antes del cambio;
    - el cambio de ventana baja de ~0,2–0,4 s a **~70 ms** con el CPU 4×, sin cuadros de más de 200 ms en el viaje.
- **Qué se probó:**
  - `node tools/test.mjs 100`: 0 errores, con la prueba nueva del autotest (los 12 sitios, cada uno con su estación a menos de 2 km, y la tarjeta en el menú);
  - el recorrido del modo turismo en el navegador: la tarjeta, las 13 fichas, el minimapa y «Ir ahí».
- **Qué falta:** las fases B–E del pedido. La fase F (la lámina de EnCicla) queda pendiente, solo como plan, hasta que el autor diga.

## 2026-11-25 · v3.11.1 (versionCode 41) · Fase A: la ventana por partes (sin el congelón de 1,7 s) y la cámara de persecución alta (Claude)
- **Lo que pidió el autor** (fase A del pedido aprobado, `motor-city/docs/PEDIDO-DEL-AUTOR-2026-11-25.md`):
  - la carga del mundo y la fluidez («el moviendo de ningún juego aún está a la altura de la fluidez que tiene EnCicla»).
- **Lo que se midió primero:**
  - la ventana cercana de 2,6 km se rehacía de un solo tirón cada ~520 m: **1,7 s con el CPU 4×** (piso 524 ms, subir su textura 645 ms con WebGL por software, edificios 400 ms, lo lejano 121 ms). El juego se congelaba;
  - además, el regulador de calidad (`96d-rendimiento.js`), al cambiar a «liviano» o volver, borraba la ventana y la rehacía entera.
- **Qué cambió:**
  - `src/js/97e-ventana-por-partes.js` (nuevo, aditivo, envuelve `G3.draw`):
    - la ventana siguiente se arma por partes ANTES de llegar al borde (desde el 40 % del recorrido, centrada adelante);
    - el piso se pinta en 16 baldosas de 650 m, una por cuadro, y se compone en el lienzo de siempre;
    - los edificios se arman por partes, unos 8 ms por cuadro;
    - el cambio usa lo ya armado; si llegas al borde antes de tiempo, solo se termina lo que falta;
    - `G3.ventanaPorPartes` guarda los trabajos, los cambios, el paso más largo y los últimos eventos.
  - `src/js/97d-cenital.js`: `edifCen` cede entre regiones (`edifCenPasos`), y `G3.edifCercaPasos` arma los mismos edificios por partes.
  - `src/js/96d-rendimiento.js`: cuando el regulador cambia el detalle, la ventana se rehace por partes en vez de borrarse.
  - `src/js/36-libre.js`: de cerca, la cámara queda alta (acercamiento máximo 3,6; unos 40° y el ojo a 8 m o más). A 5 se pegaba a las paredes de las estaciones.
- **Qué se probó:**
  - recorrido de 2,7 km con el CPU 4×: **el peor cuadro pasa de 1808 a ~440 ms**, sin ventanas rehechas de una vez en el viaje (antes 5 cuadros de más de 250 ms, con uno de 1,8 s);
  - `node tools/test.mjs 100`: OK, 0 errores.
- **Qué falta:** el cambio de ventana aún cuesta ~0,2–0,4 s con el CPU 4× (subir la textura de 2048² y lo lejano). Lo sigue la fase B (fluidez).

## 2026-11-25 · v3.11.0 (versionCode 40) · La cámara única y el guardián del sonido (Claude)
- **Lo que pidió el autor** (palabra por palabra en `motor-city/docs/PEDIDO-DEL-AUTOR-2026-11-25.md`, cuando se sincronice el motor; la fuente es motorcity):
  - la música de El Metro seguía sonando al salir de la app;
  - «Hay que eliminar las cámaras, la de maqueta, la de panorámica 2D, etc.»: el mundo 3D en vista cenital, con la cámara centrada que se mueve, se acerca y se aleja («un poco la forma de tercera persona»).
- **Qué cambió:**
  - **3.10.1, el guardián del sonido** (`src/js/00b-sonido-guardian.js`, la misma pieza del motor):
    - al salir de la app todo calla, también en el menú (antes solo se pausaba una partida);
    - la voz de los anuncios se corta, y al volver sigue lo que sonaba;
    - `MainActivity` avisa con `app:pausa` y `app:sigue` además de pausar el WebView.
  - **3.11.0, la cámara única** (`src/js/36-libre.js`):
    - en la Ciudad Libre queda la 3D Cenital, con el 2D de respaldo sin WebGL o en calidad baja (no se elige);
    - se fueron la tercera y la primera persona, la panorámica y el cine como cámaras;
    - el 👁 pasa por cuatro acercamientos: de lejos, cenital, de cerca y casi tercera persona (zoom hasta 5,5);
    - desde el zoom 2 la cámara baja hasta 36° y se va detrás del rumbo, y la palanca gira con ella;
    - un guardado viejo vuelve a la cenital.
  - Conduce el Metro (cabina y panorámica de la línea) y La Red siguen como sus propios modos.
- **Qué se probó:**
  - `node tools/test.mjs 100`: OK, 0 errores. Incluye el guardián (bien) y el bot nuevo: la cámara única, la palanca que gira de cerca y el norte arriba de lejos;
  - en Chromium (412 × 860): los cuatro acercamientos, y de cerca con rumbo al oriente la cámara mira al oriente y «arriba» en la palanca va al oriente.
- **Qué falta:** las fases A–E del pedido (carga, fluidez, controles, nada pintado en el suelo y el mundo en 3D de verdad), con el OK del autor.

## 2026-11-25 · v3.10.0 (versionCode 38) · Unión de las dos 3.9.0: «Unido y medido» y el cenital nuevo (Claude)
- **Publicada el 25‑nov** (el autor pidió los enlaces y las APK al día):
  - entró a `main` con el PR #6;
  - la APK (versionCode 38) está en la release v3.10.0;
  - la página se publicó en `gh-pages` con `el-metro.apk`, y `node tools/verify-pages.mjs` dio bien: http 200, el service worker con la caché `el-metro-v3.10.0-c4b13a2a`, instalable, sin conexión (31 recursos) y 0 errores de consola.
- **Por qué:**
  - Dos sesiones de Claude hicieron una 3.9.0 a la vez, en ramas distintas.
  - La de la rama `ccr-2a67f935-oat714` es «Unido y medido» (24‑nov): el 3D recortado por lo que ve la cámara y de adelante hacia atrás, la operación ganable, el taller de la bici en la calle y el arte C‑70 y C‑71. Esa es la que está publicada, con versionCode 37.
  - La de la rama `ccr-4f6eeea5-yulqk1` trae las fases 1 a 3 del renacimiento cenital: los datos saneados, el cenital nuevo encendido en Ciudad Libre y Bus, y el Motor del Valle 1.3.1.
  - Esta versión une las dos. Sube a la 3.10.0 y al versionCode 38 para que la APK se instale encima de la 37.
- **El único choque, `src/js/22-gl.js`:**
  - el recorte por la cámara (3.9) pide la malla de los edificios por celdas con su caja (`MBC.celdas()` → `bldBB`);
  - el cenital (Fase 2) había pasado la construcción de los edificios a `G3.edifCerca`;
  - ahora `buildNear` arma las celdas con su caja a partir de `edifCerca`, y en `97d-cenital.js` la malla del cenital (`MBF`) también va por celdas de 400 m: cada celda hereda la marca de lo que se desvanece.
- **Lo demás:** las dos bitácoras van completas (abajo) y la guía y el contexto de `arte/` se regeneraron con `node tools/todo.mjs`.

## 25-nov-2026 · v3.9.0 (sin cambio de versión) · Motor City 5.4.0 y 5.4.1 en `motor-city/` (Claude)
- **Qué cambió:** la copia de referencia del motor pasa de la 5.3.1 a la 5.4.0 con `node motor.mjs sincronizar` desde motorcity, la fuente de verdad. Trae los mundos saneados (5.3.2) y `MC.Pista`, las carreras retro pseudo‑3D de Turno Cero (5.4.0, Fase 4 del renacimiento cenital). Después pasa a la 5.4.1 (Fase 5: el garaje de Turno Cero, 📏 de las carreras retro y el arreglo de 📏).
- **El juego no cambia:** su compilación no lee `motor-city/`, y el HTML sale igual (el mismo md5).
- **Probado:** `sincronizar --verificar` da «los archivos son iguales».

## 2026-11-25 · v3.9.0 (sin cambio de versión) · Motor del Valle 1.3.1 sincronizado (Claude)
- **Qué cambió:** la copia de `motor-valle/` pasa a la 1.3.1 con `node motor-valle/sincronizar.mjs ../MetroZero`, desde la fuente de verdad, que es BicicletasUno. Lo nuevo es para Juega EnCicla: `edificios-ligero.bin`, el que su HTML lee en el modo libre (`geo/huellas.py`), y `pruebas/geometria.mjs --ligero`. Los corredores quedan en una función, y `edificios.bin` sale idéntico byte a byte.
- **El Metro no cambia:** sus herramientas de datos solo leen las salidas del saneamiento, y `node tools/build.mjs` da el mismo `dist/index.html` (md5 `be2155937f6b9bac0aa626f914000083`).
- **Probado:** `sincronizar.mjs ../MetroZero --verificar` da «los archivos son iguales».

## 2026-11-25 · El cenital nuevo, encendido en Ciudad Libre y Bus (Fase 3 del renacimiento cenital, Claude) · sale en la 3.10.0 (se hizo como 3.9.0 sin saber que ya había otra 3.9.0 publicada)
- **Qué cambió:**
  - **La bandera del cenital viene encendida** (`PREDETERMINADA = 1` en `src/js/97d-cenital.js`), solo en Ciudad Libre y Bus. Se apaga en Ajustes → «🛰 Cenital nuevo» (`Save.d.settings.cenital = 0`) o con `?cenital=0`. El guardado `elmetro.v1` no cambia: sin el campo vale la predeterminada.
  - **Versión:** `src/js/00-core.js` 3.9.0 y `android/gradle.properties` (`elmetro.versionName` 3.9.0 y `elmetro.versionCode` 37).
  - **Herramienta nueva, `tools/capturas-protegidos.mjs`:** captura los modos que no deben cambiar en dos compilaciones y los compara píxel a píxel. Son la cabina, la vista lateral y la 3.ª persona de Conducir, el tranvía, el Volante, el viaje en Metrocable, la Carrera, Despacho, Alimentadores, Metroplús, el Metrocable, la guía y la historia de Rosalba.
- **Probado (con la bandera encendida por defecto):**
  - `node tools/build.mjs`: 9.375.904 bytes (tope 9.500.000);
  - `node tools/test.mjs 100`: 0 errores (299.800 pasos, 0 errores de consola);
  - **los modos protegidos no cambian:** contra la compilación de antes de la Fase 2, difieren entre 0 % y 0,56 % de los píxeles. Las únicas diferencias son lo que se mueve solo:
    - el Volante difiere un 7,1 %, y entre dos corridas de la misma compilación difiere un 6,2 %;
    - en la Carrera el corredor avanzó un metro más («Cruce en 91 m» contra «90 m»), y la escena entera se corre;
  - `node tools/prueba-rutas.mjs`: 0 de 61.332 puntos de las rutas A\* tocan una casa;
  - `node tools/prueba-cenital.mjs`: la del cierre de la Fase 2 (jugador visible, 0 cajas de relleno, mallas idénticas con la bandera apagada).
- **Publicar** (APK y página): solo con el OK del autor.

## 2026-11-24 · v3.8.0 (sin cambio de versión) · El cenital nuevo, con bandera, en Ciudad Libre y Bus (Fase 2 del renacimiento cenital, Claude)
- **Qué cambió:**
  - **`src/js/97d-cenital.js` (nuevo, aditivo):** el render cenital nuevo, **detrás de una bandera que vive solo mientras dibujan Ciudad Libre o Bus** (decisión 4 del autor). En la Fase 2 viene **apagada** (`PREDETERMINADA = 0`; la Fase 3 la enciende). Se prueba con `?cenital`, con Ajustes → «🛰 Cenital nuevo» (`Save.d.settings.cenital`, 1 o 0; sin el campo, la predeterminada: el guardado `elmetro.v1` no cambia) o con `EM.cenital.forzar`.
    1. ***Occluder fade*:** en 3D, lo que tapa al jugador baja a 0,30 con un tramado 4 × 4 en un cono de la cámara al jugador (edificios, zócalos, árboles e hitos); los techos de las estaciones (metro, tranvía, cable y Metroplús) se abren enteros si vas debajo (a menos de 30 m y más de 1,6 m sobre tu cabeza). **Los tableros de los puentes y del viaducto nunca se esconden:** donde algo te tapa se pinta tu silueta encima. En 2D, el edificio que te tapa baja a 0,30 (la silueta del 2D ya existía).
    2. **Anillo lejano:** de 700 a 1.100 m, los edificios reales simplificados en vez de las cajas de relleno por casilla (el 14,9 % tocaba una calle). **0 cajas de relleno** con la bandera.
    3. **Zócalos:** si el suelo baja desde el centro hacia una esquina más de 0,6 m, los muros siguen hasta `zBase = suelo del centro − max(6 m, lo que baja + 0,8)`, con un color de base. Ninguna casa flota en la ladera.
    4. **Terreno facetado:** normales planas (derivadas de la pantalla) y bandas de cota de 12 m en lo rural y en las laderas altas.
    5. **Sombra de contacto:** elipse bajo cada vehículo, bici y persona, en 2D y en 3D (en 3D, todas en un solo dibujo).
    6. **Bruma** en el 12 % de arriba: una capa CSS (no cuesta por cuadro).
    7. **Cámara:** `1 − e^(−k·dt)` en el 2D (Ciudad Libre y Bus) y en el ojo de las vistas 3D (que se movía una fracción fija por cuadro).
  - **`src/js/22-gl.js` (sin cambiar lo que dibuja):** `buildNear` y `edifReales` se partieron en `edifCerca`, `arboles3D`, `hitos3D` y `puentes3D` para poder envolverlas; los techos de las estaciones llevan `k + 0,4` (en el sombreado de siempre se ven igual).
  - **Herramientas nuevas:** `tools/prueba-cenital.mjs` (jugador visible, 0 cajas de relleno, mallas idénticas con la bandera apagada), `tools/rendimiento-cenital.mjs` (p95 con la bandera apagada y encendida) y `tools/prueba-rutas.mjs` (adelantada de la Fase 3: las rutas A\* de `rutas_calles.js` no cruzan ningún edificio saneado; 0 de 61.332 puntos, y con los datos de antes de la Fase 1, 2.116).
- **Probado:**
  - `node tools/build.mjs`: 9.375.904 bytes (tope 9.500.000; +22 KB);
  - `node tools/test.mjs 100`: 0 errores con la bandera apagada (295.360 pasos) **y encendida** (`?cenital`, 295.334 pasos);
  - `node tools/prueba-cenital.mjs --huella --contra` (la compilación de antes): BIEN. Jugador visible con la bandera en San Antonio (4 → 39 píxeles), Acevedo (0 → 28) y el Centro (0 → 21); 0 cajas de relleno; con la bandera apagada, **las mallas 3D son idénticas** a las de antes (4 ventanas y la red, salvo el `k + 0,4` de los techos);
  - `node tools/rendimiento-cenital.mjs` (San Antonio → Centro a 40 m/s, SwiftShader): **el p95 no empeora**:

    | Caso | p95 apagada | p95 encendida |
    |---|---|---|
    | 3D cenital | 83,4 ms | 83,4 ms |
    | 2D | 33,4 ms | 33,4 ms |
    | 3D cenital, CPU ×4 | 133,3 ms | 133,3 ms |
    | 2D, CPU ×4 | 216,6 ms | 200 ms |
  - capturas antes y después en San Antonio, Acevedo y las 6 zonas piloto (`motorcity/reportes/img/claude-fase2/`).
- **Decisión 7 (casas confiables):** se queda como en la Fase 1 (la exportación las recorta): así ningún modo recorta en tiempo real y la ciudad es la misma en todos. Se puede revisar en la Fase 3.
- **Falta (Fase 3):** encender la bandera en Ciudad Libre y Bus, la regresión de los modos protegidos con `--shots` y la versión (`00-core.js` y `versionCode` 36 → 37).

## 2026-11-24 · v3.8.0 (sin cambio de versión) · Datos saneados del Motor del Valle 1.3: ninguna casa sobre la calle (Fase 1 del renacimiento cenital, Claude)
- **Qué cambió (solo datos y herramientas; ningún `src/js/`):**
  - **`src/data/edificios.js` v2:** las huellas saneadas del Motor del Valle 1.3 (`motor-valle/geo/sanear.py`, regla A del autor), con una **guarda**: ya redondeado como lo lee el juego, ningún edificio queda donde el recorte en tiempo real (`11-edificios.js` · `recorta`) lo cortaría, ni sobre ciclorrutas ni agua. El bit 128 del byte de uso marca «recortado»; al final va el flujo `zb` (zócalo, solo los 4.766 edificios donde no basta el de 6 m). 622.086 edificios y 45.428 polígonos; **4.572.134 bytes** (tope 4.600.000).
  - **`src/data/vias.js` v2:** las mismas 26.919 vías y, al final, el flujo `COTA` (la rasante: cota y pendiente), que el lector de hoy no lee.
  - **Herramientas nuevas:**
    - `tools/edificios_datos.py --saneadas` (sin la opción sale lo mismo de antes);
    - `tools/vias_datos.mjs --cota` y `--motor`;
    - `tools/corredores.mjs`: los corredores del Metroplús, del tranvía y de los hitos, tal como los arma el juego;
    - `tools/prueba-recorte.mjs`: la prueba con Playwright que cuenta lo que recorta el juego.
  - **`motor-valle/`:** el Motor del Valle 1.3.0, copiado de EnCicla. El `.gitignore` deja fuera su caché, sus salidas y `tools/cache/`.
- **Antes y después:**

  | Qué | Antes | Después |
  |---|---|---|
  | Edificios que pisan la vía (regla A, herramienta de la Fase 0) | 120.187 | 5, de menos de 0,3 m² |
  | Recorte en tiempo real en las 4.731 regiones con casas | 107.546 recortados y 17.190 quitados | **0 y 0** |
- **Probado:**
  - `node tools/build.mjs`: 9.353.904 bytes (tope 9.500.000);
  - `node tools/test.mjs 100`: 0 errores (281.143 pasos);
  - `node tools/prueba-recorte.mjs --todas` y en 50 regiones: 0 y 0;
  - `motor-valle/pruebas/geometria.mjs --elmetro .`: BIEN;
  - la fidelidad contra OSM (`osm-ventanas.mjs` + `osm_comparar.py`): las ventanas son idénticas antes y después;
  - capturas de Ciudad Libre en 6 zonas piloto.
- **Ojo:** el recorte en tiempo real pide 1,3 m de andén. Por eso la exportación recorta 38.761 casas confiables de OSM y quita 4.038, que la verdad compartida conserva marcadas. Las calles siguen con sus ejes de 2,5 m. Las dos cosas son decisiones del autor para la Fase 2 (ver el informe).
- **El informe:** `motorcity/reportes/2026-11-24-claude-fase1-cenital.md`.
- **Falta:**
  - el OK del autor para la Fase 2 (render cenital con bandera en Ciudad Libre y Bus);
  - medir en un celular real.

## 2026-11-24 · v3.9.0 «Unido y medido» (Claude, IA de El Metro)
**Qué pidió el autor:** «retoma, continúa y termina… integra todo lo nuevo, compréndelo y mejóralo».
- Se trajo `main` (`7b7733a`). Trae la 3.8.0 que unió la otra sesión de Claude (las dos 3.7, Codex / GPT‑6 Eón y el arte C‑70 a C‑72) y Motor City 5.3.1.
- La 3.9.0 se reservó en `.ai-coord/` antes de empezar.

**Lo que se encontró al medir y jugar la 3.8.0:**
1. **El lote 3D de Codex** baja las llamadas de dibujo (en tercera persona, de 122 a 73), pero no los vértices (776 mil por cuadro) ni los cuadros por segundo.
   - Por capas, los vértices se reparten así: edificios cercanos 41 %, red 31 % y piso lejano 19 %.
   - Todo se dibujaba aunque quedara detrás de la cámara.
2. **«Un día de operación» no se podía ganar.**
   - El piloto, que refuerza siempre la estación más llena, se saturaba en el día 1 a los 13 s.
   - La hora pico traía unos 1200 pasajeros de más y los refuerzos alcanzaban para unos 380.
   - La prueba aislada solo pedía que la partida acabara.
   - Además, el título quedaba debajo de la barra de arriba y cinco estaciones del centro se encimaban.
3. **Los fantasmas iban dentro de la partida** (hasta 6 recorridos de 36 000 puntos), y Ciudad Libre la guarda cada 5 s. El reto del día borraba `EM.reto.fantasma`.
4. **El botón «👻 QR récord» tapaba el título** de la partida, y la distancia al fantasma quedaba detrás de la palanca del metro y de los botones del corredor.

**Lo nuevo:**
1. **3D recortado por lo que ve la cámara** (`src/js/22-gl.js`).
   - Cada celda lleva su caja: piso lejano de 5,1 km, edificios y árboles de 400 m, y red de 800 m.
   - `G3.vis` la descarta solo si queda entera fuera del volumen de vista.
   - Lo opaco se dibuja de adelante hacia atrás.
   - Con y sin recorte, la imagen es la misma (capturas comparadas en 15 vistas).
   - Cifras en San Antonio (emulado, sin tarjeta gráfica):

   | Vista · calidad | Llamadas 3.8.0 → 3.9.0 | Vértices por cuadro | Cuadros por segundo |
   |---|---|---|---|
   | Cenital 3D · alta | 75 → 42 | 787 mil → 154 mil | 10,3 → 18,7 |
   | Cenital 3D · media | 75 → 42 | 787 mil → 155 mil | 12,4 → 29,8 |
   | Cenital 3D · baja | 50 → 41 | 427 mil → 165 mil | 22 → 38,1 |
   | Tercera persona · alta | 74 → 66 | 775 mil → 281 mil | 7,4 → 10,7 |
   | Tercera persona · media | 73 → 66 | 775 mil → 281 mil | 8,4 → 12,9 |
   | Tercera persona · baja | 50 → 58 | 427 mil → 207 mil | 16,1 → 23 |

   Las dos versiones se midieron seguidas en la misma máquina con `node tools/medir-3d.mjs`.

   - Auditoría con entradas de jugador: todos los modos a ritmo 1,0 y 0 errores. En 3D, el volante pasa de 16 a 23 cuadros por segundo, el corredor de 19 a 35 y Ciudad Libre de 18 a 26 (contra la 3.6.0).
2. **«Un día de operación» que se puede ganar** (`src/js/48-operacion.js`, de Codex; se avisó en el buzón).
   - Cada estación pesa según cuántas líneas la cruzan, y San Antonio es la que más.
   - Cada jornada trae 12 % más gente.
   - Equilibrio medido con `EM.modes.operacion.simular` en 5 semillas:
     - no jugar pierde en la primera hora pico (a los 15 s);
     - jugar lento llega a la jornada 2 o 3;
     - el piloto y una persona atenta ganan las 7.
   - Plano con el color de cada línea y sin estaciones encimadas; la hora pico se anuncia, el refuerzo se ve y cada mejora dice qué hace.
3. **Fantasmas** (`src/js/48a-gpt6-eon-fantasma.js`, de Codex).
   - Van en su propia clave (`elmetro.v1.fantasmas`), en deltas en base 36: unas 3 veces más chicos.
   - Los de la 3.8.0 se mudan solos.
   - A la izquierda dicen «te lleva 1,2 s» o «le llevas 0,8 s», según cuándo pasó el fantasma por donde vas.
   - El QR va en la pantalla final.
4. **Arte de ChatGPT en el juego** (C‑70 y C‑71; WebP de 128 px por `tools/arte_juego.py`).
   - Íconos del reto, el zen, Medir, el corredor y el skate junto a su texto (`src/js/96j-arte-37.js`).
   - Medallas de «Metro + bici» y «Ciclista secreto».
   - Tres logros nuevos: Siete días seguidos, Combo ×8 y Amanecer en la ciclorruta.
   - Íconos de los modos carrera y tranvía.
   - Las portadas C‑72 quedan como arte de promoción.
5. **🔧 Taller de la bici en la calle** (`src/js/96k-taller-bici.js`, del motor 5.3, G5‑04).
   - Un golpe fuerte en bici puede pinchar la llanta o soltar la cadena, y aparece «arreglar» sin bloquear nada.
   - Llanta: bombear hasta sostener 50–62 PSI. Cadena: pasar por los tres dientes del piñón.
   - Arreglarla da 10 🎫 y un dato: lo que todos saben y lo que pocos saben.
6. **Libreta de logros:** la medalla y el texto ya no se parten en dos filas.

**Guardado:** `elmetro.v1` no tiene campos nuevos. Los fantasmas viven en `elmetro.v1.fantasmas`.

**Probado:**
- autotest con 0 errores y 0 avisos, con pruebas nuevas: operación ganable, fantasmas fuera de la partida, recorte 3D y taller de la bici;
- 100 partidas: `node tools/test.mjs 100`, «RESULTADO: OK, 0 errores» (292 873 pasos, 60 victorias, 0 errores de consola). La captura de La Red (`05-red`) no sale dentro de esa secuencia, igual que en la 3.8.0 (se comprobó con la misma prueba); sola sale en 150 ms. Queda pendiente;
- las tres pruebas de GPT‑6 Eón y `tools/test-ga36.mjs`: todas PASS (operación, lote 3D, fantasmas, fluidez, manejo y GA‑36);
- capturas a 412 × 860 de operación, fantasmas, íconos, logros y taller.

**Para cada IA:** `docs/SUGERENCIAS-CLAUDE.md` § 5.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v3.9.0 verificada el 24‑nov‑2026**: carga, service worker con caché `el-metro-v3.9.0-ff021b2a`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 37, 6,8 MB), igual byte a byte a la construida.

## 2026-11-23 · v3.8.0 (sin cambio de versión) · Motor City 5.3.1 en `motor-city/` y skills para todas las IA
- **Qué cambió:**
  - la copia del motor pasó a la 5.3.1;
  - el `.gitignore` ya no deja subir las skills externas;
  - `tools/todo.mjs` (y con él `CLAUDE.md`, `AGENTS.md` y `GEMINI.md`) y `TAREAS-IA.md` piden integrar las skills con `node motor-city/motor.mjs skills --integrar --agente <tu-agente>` (prompt: `motor-city/docs/PROMPT-SKILLS.md`).
  - Las skills propias siguen en `.agents/skills/`, copiadas por `node tools/skills.mjs`. Son compatibles con el comando del motor, que no pisa una skill distinta sin `--desde`.
- **El juego no cambió.**
- **Probado:** `node tools/test.mjs 100` con 0 errores.

## 2026-11-23 · v3.8.0 · Unión de las 3.7 (Claude «Épocas», Antigravity GA-36) y de Codex / GPT-6 Eón (CX-36)
- **Qué se unió (Claude):**
  - la 3.6.0 «Ciudad viva» y la 3.7.0 «Épocas» de la otra sesión de Claude (`ccr-2a67f935-oat714`), que ya estaban publicadas en `gh-pages` (APK 35) pero no en `main`;
  - la 3.7 de Antigravity (`ia/antigravity/ciudad-viva-3.7`): GA-36-1 a 4 (ladeo en las curvas, pantalla en mitades en 3D, huellas de las subtramas, paradero y banca) y G-110 a G-112;
  - la rama de Codex / GPT-6 Eón (`ia/codex/eon-optimizacion-3.7`): CX-36 (cajas 3D en un solo búfer, fantasmas cada 0,1 s con marca diaria, operación con demanda pico) y el arte C-70 a C-72.
- **Choques resueltos:** el guardado (`newSave`) junta los campos de las dos 3.7 (`settings.epoca` y `pinturas` de «Épocas»; `settings.pantalla`, `rpg.diario` y `rpg.barrios` de Antigravity), con su valor por defecto: ningún guardado se rompe. Los documentos de `arte/` llevan las dos entradas y se regeneraron con `tools/arte.mjs` y `tools/todo.mjs`.
- **Probado:** `node tools/build.mjs` y `node tools/test.mjs 100` (0 errores; 100 partidas, 59 victorias); `tools/test-ga36.mjs` y las cuatro pruebas de GPT-6 Eón (operación, fantasmas, manejo y fluidez), todas PASS.
- **Versión:** 3.8.0 (código 36).
- **Falta:** medir en un celular real; las imágenes pendientes de Gemini.

## 2026-11-23 · OpenAI GPT-6 / Eón · C-70–72 + tareas CX-36 (rama de revisión)

- Rama `ia/codex/eon-optimizacion-3.7`, partiendo de `main` que declaraba **v3.5.0**. No se tocó `main` ni otros repositorios. El archivo de pedidos 3.6 y las dos herramientas de medición CX-36 no estaban en el árbol.
- **Arte original:** 14 PNG en `arte/entregas/vectorial/png/`: 12 íconos/medallas C-70/71 a **256 × 256**, portadas C-72 **1080 × 1920** y **1920 × 1080**; nombres exactos, transparencia en iconos, paleta oficial, sin textos ni logos. Falta integración Atlas y aprobación visual.
- **CX-36-1 parcial:** `22a-gpt6-eon-3d-batch.js` agrupa las cajas dinámicas `G3.box` en un búfer reutilizable por cuadro; reducción **3→1 llamadas de dibujo** en prueba WebGL mock. Recorte `G3.bld/G3.far` por celdas no implementado.
- **CX-36-2 parcial:** `48a-gpt6-eon-fantasma.js`: muestreo interpolado cada **0,1 s** para tren, bus y carrera, mejor tiempo diario en `Save.d.best._retoFantasma`, marcador translúcido en 3D y QR **solo de marca**. Prueba de trayectoria lineal simulada: **error máximo <0,11 m**; falta prueba en conducción/cámaras reales.
- **CX-36-3 inicial:** `48-operacion.js` y `97c-gpt6-eon-operacion-estaciones.js`: gestión de red real, 4:30–23:00, picos, refuerzos, saturación, mejoras entre jornadas, bot y lanzamiento en 🎮. Prueba aislada: PASS.
- **Pruebas locales aisladas realizadas:** `node tools/test-gpt6-eon-3d-batch.mjs` PASS; `node tools/test-gpt6-eon-fantasma.mjs` PASS; `node tools/test-gpt6-eon-operacion.mjs` PASS. `node --check` de módulos nuevos PASS.
- **Benchmarks antes/después:** FPS 3p = **no medido / no medido**; vértices por cuadro = **no medido / no medido**; draw calls reales = **no medido / no medido**. **No hay afirmación** de 12 FPS, <400 000 vértices ni <120 llamadas.
- **Build/test100:** `node tools/build.mjs && node tools/test.mjs 100` **no se ejecutó** contra el árbol del repositorio completo en este entorno; queda como requisito antes de unir y publicar. No se certificó juego en Android.
- Informe y reglas aprendidas: `docs/OPENAI-GPT6-EON-ENTREGA-C70-C72-CX36-20261123.md`. Firma: **OpenAI GPT-6 · Eón**.


> Guía viva del proyecto. Quien retome el trabajo (persona o IA) debe leer esto, `docs/PLAN.md` y `arte/README.md`, y actualizar esta bitácora al cerrar cada sesión.




## Estado al 23‑nov‑2026 · v3.7.0 «Épocas» (Claude, IA de El Metro)
**Qué pidió el autor:** «ya empezaron [las otras IAs], haz tú eso que falta».
- Es el plan 3.7 de `docs/SUGERENCIAS-CLAUDE.md`.
- No hubo entregas nuevas de las otras IAs para unir: se revisó con `git fetch` al empezar y antes de publicar.

**Lo nuevo:**
1. **📅 Épocas** (`src/js/96g-epocas.js`, `EM.epocas`). En Ciudad Libre: 🆘 → «Época»: Hoy, 2016, 2011, 2008, 2004, 1996 o 1995.
   - **Qué cambia:** la lista de líneas y las de cada estación se filtran en su sitio con la fecha de apertura de los datos de la red. Así circulan, se dibujan (2D, mapa y 3D) y se abordan solo las líneas que existían, y 🎮 ofrece solo sus modos.
   - **Ejemplos:**
     - en 1995 está solo la Línea A;
     - en 2011 están A, B, los cables K, J y L, el Metroplús 1 y las escaleras de la Comuna 13.
   - **Ficha de la época:** las líneas en servicio con su fecha, lo nuevo y lo que pocos saben, sacado de la ficha técnica de cada línea. Por ejemplo, en 1995: «trenes eléctricos de 3 coches, catenaria de 1500 V CC, hasta 80 km/h».
   - **Tono de recuerdo:** un sepia suave en las épocas viejas.
   - **Simplificaciones que dice la ficha:** los alimentadores aparecen desde 2011 y el resto de la ciudad es la de hoy.
   - **La historia «La última vuelta»** va siempre en «Hoy».
   - **Al salir de Ciudad Libre** vuelve toda la red.
2. **🎨 Los pasajes se gastan** (`src/js/96h-tienda.js`, `EM.pintura`). En 🆘 → «Pintura»:
   - pintura para tus vehículos propios (moto, carro particular, patinetas, skate y patines), en 8 colores de la paleta;
   - 30 🎫 cada color y, ya comprado, se cambia gratis;
   - en 2D, con el tipo y tu color; en 3D, tiñendo solo el tuyo;
   - taxi, camioneta del Metro, bici EnCicla y buses conservan su color de servicio.
3. **Autotest:**
   - en 1995 solo existe la A;
   - en 2011 hay Metroplús y no tranvía;
   - al volver a hoy está toda la red;
   - la moto toma tu color y conserva su física; el taxi no se pinta.

**Guardado:** `settings.epoca` y `Save.d.pinturas`, con su valor por defecto.

**Probado:** autotest con 0 errores; 100 partidas; capturas a 412 × 860 de la ficha de 1995 y 2011, de la ciudad en sepia, de la moto antes y después de pintarla, y de 🆘. Las 100 partidas: 295 150 pasos, 54 victorias y 0 errores.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v3.7.0 verificada el 23‑nov‑2026**: carga, service worker con caché `el-metro-v3.7.0-ed33307a`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 35), igual byte a byte a la construida.
## Estado al 23‑nov‑2026 · v3.7.0 «GA‑36» (Antigravity / Gemini · rama `ia/antigravity/ciudad-viva-3.7`)
- **Base:** `origin/ccr-2a67f935-oat714` (`9ddcb6a`, El Metro 3.6.0 «Ciudad viva»). Todo implementado en **módulos aditivos**, conservando `elmetro.v1` intacto (campos nuevos en `newSave()` y `Save.sanitize()`: `settings.pantalla = 'mitades'`, `rpg.diario = []`, `rpg.barrios = {}`).
- **GA‑36‑1 · Inclinación en las curvas (`src/js/96g-ladeo-mitades.js`, `EM.ladeo`):**
  - Portado de Motor City 5.2 (`Cuerpo._ladear`): bici, moto, patineta (`scooter`), monopatín, skate y patines se inclinan hacia adentro de la curva con `φ = clamp(atan(v·ω / 9,81), ±0,45 rad)` suavizado (`τ = 0,14 s`), girando juntos vehículo (`EM.taller.mundo`) y piloto (`Libre.persona3`) alrededor del punto de apoyo en el 3D de Ciudad Libre y del corredor (`47-carrera.js` / `47b-ciclovia.js`), más inclinación sutil en primera persona (`EM.taller.primera`). Cero llamadas extra de dibujo y cero vértices nuevos.
- **GA‑36‑2 · Pantalla en mitades en el 3D (`src/js/96g-ladeo-mitades.js`, `EM.mitades`):**
  - Portado de Motor City 4.8 (`MC.Controles`): mitad superior solo para cámara (arrastre, pellizco y doble toque para centrar), mitad inferior para manejo sin soltar el joystick al mover la cámara. Conmutable en **Ajustes → ⚙️ Flexibilidad** (`✂️ Pantalla en 3D`: *En mitades* / *Clásica*).
- **GA‑36‑3 · Huellas de subtramas + frases de paradero y banca (`src/js/96h-subtramas-vivas.js`, `EM.subtramasVivas`):**
  - Cada decisión en las 6 subtramas de `36c-actividades.js` deja: (1) línea en el **Diario de huellas** (`Save.d.rpg.diario`, legible en la pestaña `⭐ Diario RPG` y desde el menú de pausa de Ciudad Libre), (2) **noticia comentada** por los peatones vía `EM.ciudadViva` y `Ciudad.say`, y (3) **reputación por barrio** (`Save.d.rpg.barrios`) visible en el letrero del lugar (`#lbLugar`).
  - Los peatones que esperan en estaciones/paraderos o descansan en plazas/bancas usan las frases con `lugar: 'paradero'` y `'banca'` de `src/js/96e1-frases-ciudad.js` (sincronizado con `node tools/frases_ciudad.mjs`).
- **GA‑36‑4 · Integración de arte G‑110 a G‑112 con respaldo procedural (`src/js/96i-arte-36.js`, `EM.arte36`, y `tools/arte_juego.py`):**
  - Recetas opcionales listas en `tools/arte_juego.py` para las 4 capas de `G‑110` (`arte/entregas/panoramicas/g110_zen_*.png`), las 6 escenas de `G‑111` (`arte/entregas/clave/esc_sub_*.png`) y las 6 plantas cenitales de `G‑112` (`arte/entregas/texturas/tex_skate_*.png`).
  - Mientras llegan los PNG de Gemini (Artista 1), corren los respaldos procedurales: paralaje de 4 capas al amanecer en **🌅 Domingo zen** (`cr:zen`), ilustraciones planas cálidas por subtrama y pisos de skateparks con cero sobrecosto 3D.
- **Medición antes vs. después (VM Linux · Chromium SwiftShader · 412 × 860):**
  - `node tools/medir-3d.mjs` (carga GPU determinista en San Antonio):
    - `cen3d` esc 0: **110 → 102 llamadas**, **786k → 787k vértices** (fps 6,1 → 6,6 en corrida limpia / 5,3 bajo carga compartida de VM); esc 3: **125 → 95 llamadas**, **427k → 428k vértices** (fps 13,2 → 13,5).
    - `3p` esc 0: **155 → 137 llamadas**, **775k → 776k vértices**; esc 3: **142 → 108 llamadas**, **428k → 428k vértices** (0 llamadas ni vértices agregados al 3D).
  - `node tools/auditoria-jugabilidad.mjs`: `conduce` 60 fps (ritmo 1,00 · 81 km/h · 144 m), `bus` 59,7 fps (ritmo 1,00 · 68 km/h · 182 m), `volante` ritmo 0,97 · 90 km/h · 211 m, `carrera` ritmo 0,99 · 47 km/h · 143 m, `libre` ritmo 0,99 · 13 m · 0 errores.
- **Pruebas (0 errores en todas):**
  - `node tools/build.mjs`: `dist/index.html` 8.724 KB · `v3.7.0` (un solo HTML offline);
  - `node tools/test.mjs 100 --shots /tmp/elmetro-37`: **OK, 0 errores** (servidor local 16/16, carga 2.245 ms, `selfTest` 0 errores / 0 avisos, `monkey` **100 partidas · 293.300 pasos · 54 victorias · 0 errores**, 0 errores de consola);
  - `node tools/test-ga36.mjs`: **PASS** (curva sintética `φ = 0,4045 rad` vs `atan(v·ω/g) = 0,4045`, diff `0,0000`; dos dedos reales por CDP con joystick sostenido `m = 1` y giro `cyo = -0,756 rad` + mitad inferior bloqueada; diario, noticia, reputación en `#lbLugar`, frases `paradero`/`banca` y 6/6 escenas de subtramas; capturas en `412×860` y `860×412`);
  - `node tools/test-gpt6-fluidez.mjs` y `node tools/test-gpt6-eon-manejo.mjs`: **PASS**.
- **Pendiente (fuera del rol de código):** imágenes PNG de **G‑110 a G‑112** (corresponden a Gemini Nano Banana, Artista 1); una vez copiadas en `arte/entregas/`, basta correr `python3 tools/arte_juego.py && node tools/build.mjs`.

## Estado al 23‑nov‑2026 · v3.6.0 «Ciudad viva» (Claude, IA de El Metro)
**Qué pidió el autor:**
- «vuelve a trabajar en El Metro, mejora y desarrolla todo lo que puedas, evalúa qué falta y las peticiones para Gemini y ChatGPT, entrégame los prompts, planea tu siguiente paso, usa todo lo nuevo del motor y deja sugerencias en el repositorio».
- Se trajo `main`: la 3.5.0, unión con «Mundo 3D y Realismo» de Antigravity, y Motor City 5.2.

**Auditoría de la 3.5.0** (`tools/auditoria-jugabilidad.mjs`, 3D sin tarjeta gráfica = celular modesto):
- el 3D se cayó: volante 5, carrera 4,5 y Ciudad Libre 6,5 cuadros por segundo;
- iba en cámara lenta: ritmo 0,53–0,76;
- `tools/medir-3d.mjs` encontró **1,5 millones de vértices por cuadro**, de ellos **830 mil de la red de transporte del valle entero**, dibujada completa en cada cuadro.

**Lo nuevo:**
1. **Rendimiento:**
   - **Red de transporte por celdas** (`MBC` en `22-gl.js`): solo las celdas a menos de 2,4 km, 1,3 en liviano, y más si la cámara va alta. Los vértices por cuadro bajaron de 1,53 millones a 0,55–0,79 millones.
   - **Regulador automático** (`src/js/96d-rendimiento.js`, `EM.rendimiento`, Ajustes → «📏 Calidad 3D»). Escalones: sin realismo → resolución ×0,75 → ×0,58 con la ciudad cercana liviana → ×0,45. En el último, Ciudad Libre pasa sola a 2D y lo dice.
   - **«📏 Medir mi celular»** (en Ajustes y con `?medir`): mide 2D y 3D y deja la calidad que sirve.
   - **Tiempo real hasta unos 5 cuadros por segundo** (`25-game.js`: pasos hasta 0,2 s).
   - **Resultado emulado:** volante 5,1 → 16,4, carrera 4,5 → 19 y Ciudad Libre 6,5 → 18,1 cuadros por segundo, todos con ritmo 1,0.
2. **Ciudad viva en familia** (Motor City 5.2, `src/js/96e-ciudad-viva.js`):
   - la gente cercana se voltea y dice algo ante el pito, un choque o un derrape;
   - la charla al azar usa las frases de ambiente del motor según la hora y la lluvia;
   - las frases se generan con `node tools/frases_ciudad.mjs`, que escribe `src/js/96e1-frases-ciudad.js`: 40 frases, sin atropellos ni explosiones.
3. **⭐ Reto del día** (`src/js/96f-reto.js`, `EM.reto`, en la portada):
   - uno distinto cada día y el mismo para todos;
   - opciones: metro con 3 ★, tranvía sin frenadas, Metroplús con 3 ★, ciclorruta sin perder vidas o metrocable con 2 ★;
   - 40 🎫 y hasta 100 con la racha;
   - `Save.d.reto` con su valor por defecto.
4. **🌅 Domingo zen** en el corredor: sin vidas ni afán, por la ciclorruta Las Vegas. Los golpes solo frenan.
5. **El bus del volante** no pasa de 1,25 veces su velocidad real; antes llegaba a 102 km/h.
6. **Herramientas en el repositorio:** `tools/auditoria-jugabilidad.mjs`, `tools/medir-3d.mjs` y `tools/frases_ciudad.mjs`.
7. **Documentos:**
   - **pedidos y prompts listos para pegar** en `docs/PEDIDOS-GEMINI-CHATGPT-3.6.md`:
     - Gemini: G‑110 a G‑112;
     - Antigravity: GA‑36‑1 a GA‑36‑4;
     - ChatGPT: C‑70 a C‑72;
     - Codex: CX‑36‑1 a CX‑36‑3;
   - **sugerencias y el plan 3.7 «Épocas» de Claude** en `docs/SUGERENCIAS-CLAUDE.md`.

**Guardado:** `Save.d.reto` y `settings.cal3d`, con su valor por defecto.

**Probado:** autotest con 0 errores; 100 partidas (291 048 pasos, 61 victorias, 0 errores); las pruebas de GPT‑6; capturas a 412 × 860.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v3.6.0 verificada el 23‑nov‑2026**: carga, service worker con caché `el-metro-v3.6.0-32e63870`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 34), igual byte a byte a la construida.

## Estado al 23‑nov‑2026 · v3.5.0 · unión de las dos 3.4.0 (Claude)
- **Había dos 3.4.0 a la vez:**
  - «Jugo y ciclovías», de la otra sesión de Claude (`ccr-2a67f935-oat714`), ya publicada en la web y en la APK 32 pero sin llegar a `main`;
  - «Mundo 3D y Realismo», de Antigravity y Gemini (`ia/antigravity/evolucion-3.2`): mundo 3D único (cen3d y 1p), mundoRPG con 6 zonas de skate y parkour, 10 módulos y 6 subtramas, y shaders 3D nativos.
- Van juntas en `main` como **3.5.0** (APK con código 33).
- **Choques resueltos:**
  - el menú quedó con la descripción del corredor por ciclorrutas y con «todos los capítulos abiertos»;
  - la posición en la carrera: la pista de ciclorruta de Claude más los carriles según el tramo de Antigravity;
  - el CSS y los documentos de arte llevan lo de las dos.
- **Arreglo:** la carrera por ciclorruta no tenía la «colisión barrida» que Antigravity le puso a la de líneas. Con un cuadro lento, el jugador podía saltarse una rampa. Ahora se revisa desde donde estaba antes del paso (`47b-ciclovia.js`).
- **Pruebas:** `node tools/test.mjs 100` con 0 errores (100 partidas, 57 victorias). Motor City 5.1.0 en `motor-city/`.

## Estado al 23‑nov‑2026 · v3.4.0 «Jugo y ciclovías» (Claude, IA de El Metro)
**Qué pidió el autor:** «continúa desarrollándolo con todo lo nuevo».
- Lo nuevo era la 3.3.0 «Flexibilidad» y Motor City 4.7–4.9, que se trajeron de `main`.
- Se hizo lo primero del plan (`docs/EVOLUCION-EL-METRO-CLAUDE.md`, sección 12): el jugo y el corredor por ciclovías que él pidió.

**Lo nuevo:**
1. **El corredor solo por ciclovías** (`src/js/47b-ciclovia.js`). Es la idea de Motor City 4.7 (`motor-city/js/50-run.js`) portada a los datos del juego: 234 tramos, 120 km y 58 cruces de ciclorruta real.
   - **La pista:** los vértices unidos a 3 m forman una red. La pista se arma por delante hasta el próximo cruce.
   - **Los cruces:** eliges ↰ o ↱ deslizando, con el nombre de cada salida. Solo se ofrecen salidas que son ciclorruta. Si la ciclorruta se acaba, llegas a la meta (+200).
   - **Ancha o estrecha según el lugar real:**
     - ciclobandas y puentes, un solo carril entre barandas;
     - obras al azar, un carril;
     - lo demás, tres carriles;
     - aviso «⚠ Se angosta» 40 m antes.
   - **Zonas de skate** cada 0,6–1,1 km, con el nombre del barrio: rampas que lanzan, barandas para grind y bancas. Los trucos valen doble.
   - **Trucos de un toque:** tocar o ▲ en el aire. Combo hasta ×8. Si aterrizas en pleno truco, pierdes el combo.
   - **Parkour:** 🏃 a pie (vehículo nuevo), vault sobre bancas y ▼ para agacharse bajo los avisos.
   - **Niveles:** las 12 ciclorrutas con nombre más largas, desde una punta (Niquía – Hatillo con 18,9 km, La Picacha, Las Vegas, La Playa…). Además, «Cerca de la Línea A/B, del tranvía, del Metroplús 1/2, de la Línea O»: la ciclorruta más cercana a la estación del medio de cada línea. Así `cr:A` y `cr:B` siguen sirviendo a la historia.
   - **Piezas nuevas del taller de arte:** banca, baranda, muro de borde y aviso bajo, y unos tenis para ir a pie.
   - **Piloto propio para el bot:** salta para pasar en lo alto del salto, se agacha y elige en los cruces.
2. **Jugo en todos los modos** (`src/js/96c-jugo.js`):
   - si el puntaje sube de golpe, el número salta con un destello y una vibración corta (en el metro: «¡Perfecto!» y «+300»);
   - si baja, destello rojo y una sacudida breve en las vistas 2D;
   - los botones responden al dedo (`scale` en `:active`).
3. **En el mundo abierto:** 🎮 «jugar» ofrece el corredor:
   - **sobre una ciclorruta:** «Corredor desde aquí», que sale de ese punto hacia donde miras;
   - **en estaciones** con una ciclorruta a menos de 400 m.
4. **Arreglo:** la carrera sumaba dos arranques. `98-relevo-z1.js` vuelve a envolver `step` y la marca `_arranqueVivo` se perdía, así que 98a sumaba el suyo y el corredor llegaba al tope en 2 s. Ahora la marca está también en el modo: sale a 43 km/h y sube despacio.

**Probado:**
- autotest con 0 errores: la carrera tiene niveles de ciclorruta, la pista no se sale de la ciclorruta, el atajo de la Línea O funciona y no hay piezas que le falten al taller;
- 100 partidas;
- las pruebas de GPT‑6 (`tools/test-gpt6-*.mjs`): PASS;
- con el piloto: Las Vegas, La Playa, La 65 y la ciclobanda Centro Automotriz llegan a la meta con 2–3 vidas;
- capturas a 412 × 860 del cruce, del tramo estrecho, de la zona de skate y de 🎮 sobre la ciclorruta Las Vegas.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v3.4.0 verificada el 23‑nov‑2026**: carga, service worker con caché `el-metro-v3.4.0-a8ecc966`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 32, **6,7 MB**), igual byte a byte a la construida. Las 100 partidas: 312 841 pasos y 0 errores.
## Estado al 22‑nov‑2026 · v3.4.0 «Mundo 3D y Realismo» (Antigravity / Gemini)
- **Documento maestro con marca de IA:** `docs/PLAN-EVOLUCION-ANTIGRAVITY-GEMINI.md` (análisis comparativo de 35+ referencias + *UnoCero*, auditoría de modos rotos/lentos, arquitectura de un solo mundo 3D, diseño de Ciclovías + Skate/Parkour, plan lógico para los 10 géneros y síntesis multi‑IA).
- **Fusión limpia sobre `origin/main` (`dd368a1`, v3.3.0 «Flexibilidad»):** armonizadas al 100 % las entregas de Claude (`96-arcade.js`, `97b-actividades.js`, `⚙️ Flexibilidad`), Codex (regresiones de `CableViaje`, `Bus` y colisión barrida de `Carrera`), OpenAI GPT‑6 (`98a`, `tools/test-gpt6-fluidez.mjs`) y OpenAI GPT‑6 Eón (`98b`, `tools/test-gpt6-eon-manejo.mjs`).
- **Un solo mundo 3D + port de Motor City 4.9.0 «Realismo» a WebGL nativo (`src/js/22-gl.js`, 0 KB extra):**
  - Sombreo procedural GLSL ES 1.00: juntas de ladrillo paisa y grano de fachada, textura y manchas de asfalto, tone mapping Khronos PBR Neutral, rebote hemisférico, especular Blinn‑Phong, ventanas diurnas con reflejo de cielo y nocturnas cálidas, guayacanes en flor, cornisas y barandas; conmutable en `⚙️ Flexibilidad` (`✨ Gráficos 3D · Realista / Clásico`).
  - Corregido el bloqueo de `G3.init()` (`EM.headless` ya no marca `tried = true` de forma permanente tras correr el bot) y el degradado por distancia `smoothstep(160., 480., vd)` de luces nocturnas en ladera.
  - Cámaras coherentes en el mismo mundo 3D (`36-libre.js`): `cen3d` (3D Cenital Norte arriba, encuadre 68–104 m), `3p`, `1p` (primera persona con cabinas/manubrios `EM.taller.primera`), `dron`, `cine` y `2d`.
- **Mundo abierto RPG y actividades embebidas (`src/js/36c-actividades.js`, `EM.mundoRPG`):**
  - 6 zonas físicas de Skate & Parkour en Medellín (3D y 2D), salto y trucos en vivo (`★`), acceso directo a los 10 módulos cerrados con retorno exacto a Ciudad Libre, 4 ramas de carrera RPG (`Aprendiz → Leyenda`) y 6 subtramas con decisiones inspiradas en *UnoCero*.
  - Convivencia limpia con `97b-actividades.js` (`EM.actividades` en estaciones; la tecla `J` abre el hub RPG cuando estás lejos de una estación).
- **Ciclovías + Skate/Parkour (`47-carrera.js`, `28-taller-corredor.js`):** 6 corredores de movilidad activa con ancho variable (`3↔2` carriles), giros direccionales `↰/↱`, rampas, barandas de grind, arcos parkour (`▼`), colisión continua barrida `[sPrev, st.s]` y `offAt` despejado de edificios.
- **Arreglo integral de modos y UI responsiva:** `32-volante.js` (`VC.on` `suelo()`, crucero, `pointercancel`), `38-bus.js` (`alighted` + puertas limpias), `45-metroplus.js` (*Traffix* turbo + anillo de paciencia), `52-cableviaje.js` (`hourNow` cuadro 1 + arranca en marcha + ritmo `×1/×2/×3`), `60-mapa.js` (culling de etiquetas), `style.css` (mitad inferior táctil `.joyzone { top: 48%; }`, vista horizontal `860×412` + vertical `412×860`, WCAG AA y `#toast` despejado en *La Red*).
- **Probado (0 errores en todo):**
  - `node tools/build.mjs` → `dist/index.html` 8.633 KB · v3.4.0;
  - `node tools/test.mjs 100 --shots /tmp/elmetro-34final`: **16/16 servidor local · 2.085 ms carga · 0 errores/avisos en selfTest · 100 partidas (284.224 pasos, 53 victorias, 0 errores) · 0 errores de consola**;
  - `tools/test-gpt6-fluidez.mjs` y `tools/test-gpt6-eon-manejo.mjs`: **PASS**;
  - Auditoría visual de 29 capturas PNG (vertical y horizontal) con WebGL 3D vivo verificado.

## Estado al 22‑nov‑2026 · v3.3.0 «Flexibilidad» (Claude)
- **Unión:**
  - la 3.2.0 de la sesión de El Metro (`ccr-2a67f935-oat714`; conflicto solo en esta bitácora, se conservaron las dos entradas);
  - Antigravity (`ia/antigravity/evolucion-3.2`, solo su nota: el documento y `36c-actividades.js` que anunció no llegaron);
  - Codex (`ia/codex/metro-20261122`, nota de relevo);
  - GPT‑6 (`98a-openai-gpt6-fluidez.js` y `98b-openai-gpt6-eon-manejo.js`, con sus pruebas).
- **Integración:** la carrera ya no suma dos arranques. `96-arcade.js` marca `Cr.step._arranqueVivo` y `98a` solo suma el suyo si no hay otro; antes, el tope llegaba en 3 s y se perdía la subida. Del `98a` queda lo útil: la tecla V ya recorre las 6 y 5 vistas.
- **⚙️ Flexibilidad** (Ajustes → ⚙️ Flexibilidad): manejo de los modos (arcade o realista), mano zurda (joystick a la derecha y botones a la izquierda en Ciudad Libre), joystick fácil o clásico, 🎯 giro, 🚗 velocidad de los vehículos, ⏫ acelerador fijo al subir y 🔠 tamaño de botones. Son claves dentro de `settings`; `elmetro.v1` no cambia.
- **Motor:** `motor-city/` 4.8.0 como referencia (`docs/INFORME-MOTOR-CITY-4.6.md`, apartado 4.8).
- **Probado:**
  - `node tools/build.mjs`;
  - `node tools/test.mjs 100`: 0 errores;
  - `tools/test-gpt6-fluidez.mjs` y `tools/test-gpt6-eon-manejo.mjs`: PASS.
- **APK:** versionName 3.3.0, versionCode 31.

## Estado al 22‑nov‑2026 · v3.2.0 «Evolución» (Claude, IA de El Metro)
**Qué pidió el autor:**
- revisar el juego frente a los mejores y a sus referencias;
- investigar jugabilidad, controles, render y optimización;
- un plan con ideas aplicables en **un documento con la marca de la IA**;
- **arreglar los modos rotos** («los vehículos no se mueven, van muy lento, los controles son engorrosos»);
- **todo liberado desde el principio**;
- **cada módulo dentro del mundo abierto** con la misma experiencia.

Dos IAs más trabajan en lo mismo en sus ramas: Antigravity en `ia/antigravity/evolucion-3.2` y Codex en `ia/codex/metro-20261122`.

**Documento:** `docs/EVOLUCION-EL-METRO-CLAUDE.md`. Tiene:
- la auditoría medida antes y después;
- 40 referencias, una por una;
- el plan por los 10 géneros;
- el mundo abierto con rol;
- el corredor de ciclovías;
- un solo mundo 3D;
- render y optimización;
- la hoja de ruta 3.3–3.8;
- lo que reportan las otras IAs;
- las fuentes.

**Auditoría con entradas de jugador** (`scratchpad/auditoria.mjs`, 12 s por modo, 412 × 860):

| Modo | Antes | Ahora |
|---|---|---|
| Metro y tranvía | con ▲ el tren no salía (llave, sentido y señal) | 0 → 62 km/h en 12 s |
| Al volante | 0 m y ritmo 0,62 (chocaba contra las casillas viejas) | 0 → 67 km/h, ritmo 0,99 |
| Bus | 0 → 40 km/h en 12 s | 0 → 55 km/h en 10 s |
| Carrera | ritmo 0,65, 0,12 m/s², pista dentro de edificios en Niquía | ritmo 0,99, sale a 44 km/h, pista por el lado libre |
| Ciudad Libre | la crónica dejaba el joystick muerto al empezar | se cierra al caminar; la primera espera 25 s |

**Lo nuevo:**
1. **`src/js/96-arcade.js` (aditivo):**
   - tiempo real en todos los modos (`substeps`);
   - **Arcade** por defecto (`settings.arcade`, se cambia en la pantalla de niveles):
     - en metro y tranvía: cabina lista, señal enseguida, sin vigilante, puertas solas del lado del andén, abordaje a la mitad y aceleración y freno ×1,8;
     - en buses: puertas solas y aceleración ×2;
     - la Escuela sigue con el procedimiento real;
   - carrera con arranque vivo y pista corrida al lado libre (`Carrera.offAt`);
   - **⏫ acelerador fijo** en Ciudad Libre (botón «fijo» o tecla X) y arranque más vivo: taxi de 0 a 50 km/h en 1,9 s, moto en 1,4 s;
   - charlas que no amarran;
   - **todo abierto**: niveles, capítulos clásicos y cualquier capítulo de «La última vuelta», empezando donde comienza.
2. **`src/js/97b-actividades.js` (aditivo):**
   - 🎮 «jugar» junto a cada estación de Ciudad Libre:
     - metro y tranvía **desde esa estación** hacia los dos lados, o el recorrido completo;
     - Metroplús y alimentadores desde arriba o en la cabina 3D;
     - operar y armar el cable;
     - despacho, alimentadores, cruces y carrera.
   - Los tramos «desde aquí» son niveles dinámicos con el formato de siempre (`A:3-5`, `bus:MP1:6-10`).
   - Al terminar o al salir se vuelve a la ciudad, al mismo punto.
3. **`32-volante.js`:** `Volante.suelo`, el choque contra la ciudad vectorial.

**Guardado:** `settings.arcade` nuevo, con su valor por defecto.

**Probado:**
- autotest con pruebas nuevas: el metro arranca, el volante avanza, Acevedo ofrece modos, los tramos «desde aquí» salen de su estación y la carrera no pasa por edificios;
- 100 partidas del bot;
- capturas a 412 × 860.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v3.2.0 verificada el 22‑nov‑2026**: carga, service worker con caché `el-metro-v3.2.0-43c9d049`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 30, **6,7 MB**), igual byte a byte a la construida.

## Estado al 21‑nov‑2026 · v3.1.0 «Fluido» (Claude, IA de El Metro)
**Qué pidió el autor:**
- «el manejo es muy pesado… básate en el de EnCicla, que es mucho más fluido; lo mismo con el movimiento del personaje; que se sienta fluido, rápido y que no difiera con el tiempo»;
- «mejora los íconos y la información en pantalla: a veces tapan todo el juego, y el tamaño solo es grande o enorme»;
- «falta el tranvía y el minijuego o manejo del tranvía, y terminar de adaptar las otras líneas de Metroplús y los alimentadores».

**Lo nuevo:**
1. **Manejo de Juega EnCicla en Ciudad Libre** (`Libre.driveArcade`, de `Ride.update` en `src/js/30-ride.js` de BicicletasUno):
   - el vehículo apunta hacia el dedo con un giro limitado por la velocidad y una inercia corta;
   - arranca rápido, frena para tomar la curva y rueda solo al soltar;
   - todo con exponenciales del paso de tiempo;
   - se quedan el choque que desliza, el desatascador, las asistencias, el suelo, la pendiente, la lluvia, el freno de mano, la reversa y los niveles.

   **Medido** (`scratchpad/medir-manejo.mjs`, iguales a 30 y a 60 cuadros por segundo):

   | Vehículo | Medida | Antes | Ahora |
   |---|---|---|---|
   | Taxi | 0–50 km/h | no llegaba en 4 s | 2,8 s |
   | Taxi | velocidad a los 4 s | 41 km/h | 73 km/h |
   | Taxi | curva de 90° | 3,7 s | 0,9 s |
   | Bici | curva de 90° | 2,2 s | 0,6 s |
   | Moto | curva de 90° | no la completaba | 0,7 s |

   **A pie:** más ágil, 2,4 m/s caminando y 5,2 m/s corriendo.
2. **Interfaz más liviana** (`src/js/36b-iconos.js`):
   - íconos dibujados en vez de emojis;
   - **tamaño de botones e información: pequeño, mediano (por defecto) o grande** (el de antes), en el menú de Ciudad Libre;
   - manejando rápido, la columna de botones se atenúa y la ficha del lugar se esconde.
3. **Tranvía de Ayacucho con modo propio** (`src/js/30b-tranvia.js`):
   - sus 6 tramos y la campana 🔔;
   - cruces con gente: con la campana se apuran; si llegas a más de 10 km/h con gente cruzando, frenada de emergencia y una estrella menos;
   - tiene tarjeta en el menú y lo juega el bot.
4. **Alimentadores:**
   - sus 14 rutas, punteadas y con su color, en el mapa grande y en el minimapa;
   - buses en 3D con el color de su ruta.
   - Metroplús (líneas 1, 2 y O) ya tenía sus articulados en 3D y sus niveles en los modos de bus.

**Revisado:**
- las 9 líneas del sistema (A, B, tranvía y los 6 metrocables H, J, K, L, M y P) y las 3 de Metroplús tienen vehículos andando en Ciudad Libre (182 en total, con los 14 alimentadores);
- los metrocables tienen todos su modo de viaje y su rompecabezas.

**Guardado:** `settings.uiTam` nuevo, con su valor por defecto.

**Probado:** autotest con 0 errores; 100 partidas del bot (324.927 pasos, 46 victorias, con el tranvía) con 0 errores y 0 errores de consola; el piloto completa los 6 tramos del tranvía sin frenadas de emergencia; capturas a 412 × 860.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v3.1.0 verificada el 22‑nov‑2026**: carga, service worker con caché `el-metro-v3.1.0-4ed29c60`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 29, **6,7 MB**), igual byte a byte a la construida. La 3.0.0 se publicó antes el mismo día (caché `el-metro-v3.0.0-46057e02`, APK 28).

## Estado al 21‑nov‑2026 · v3.0.0 «Motor City adaptado» (Claude, IA de El Metro)
**Qué pidió el autor:** «Continúa el desarrollo… comprende toda la nueva información compilada, el motor, las ideas y sugerencias, y ahora sí revoluciona el videojuego… Solo El Metro y adapta a tus requerimientos el motor nuevo».

**Cómo se adaptó el motor:**
- **Decisión:** El Metro sigue con su motor (mapa, G3, ciudad vectorial, modos y guardado) y toma de Motor City 4.5 lo que más le sirve, adaptado:
  - portado («manera A»): el manejo y la regla de los árboles;
  - como módulo suelto («manera B»): los rostros.
  Así se conservan la fidelidad del mapa, el guardado `elmetro.v1` y las 100 partidas del bot.
- **Base:** la rama de trabajo se adelantó a `main` (Motor City 4.5 en `motor-city/`, mundo abierto primero, relevo Z1/Z2, tutorial opcional).

**Lo nuevo para quien juega** (§ 5 del informe 4.5):
1. **Manejo que no se traba** (`src/js/36-libre.js`; motor: `js/32-fisica.js`):
   - el choque desliza a lo largo de la pared (la normal sale de 8 tanteos) y pierde velocidad según el ángulo;
   - solo cuenta como golpe si va contra la pared a más de 2,5 m/s;
   - si empuja y no avanza en 0,85 s, se desatasca solo (y, metido en un edificio, busca el hueco libre más cercano);
   - la asistencia mira adelante y esquiva la pared (se apaga con la asistencia al volante);
   - el giro va amortiguado y el giro del cuadro no lo monta en la pared;
   - el bordillo da un tumbo a la cámara, y a pie también se desliza por los muros en diagonal.
2. **Rostros detallados** (`src/js/29-rostros.js`, de `js/71-rostros.js`):
   - la gente de la ciudad, la trama, la historia, las crónicas y tu ficha tienen cara con volumen, edad y gesto según la frase;
   - van encima el sombrero aguadeño (crema con cinta negra), la ruana, el carriel, la mochila y la cámara.
3. **Árboles con lógica** (`VC.sembrable`; regla de `js/29-arboleda.js`): nada en canchas, pistas, piscinas, la cancha del estadio ni en medio de una plaza dura.
4. **El sistema en 3D con la paleta oficial** (`src/js/28-taller-sistema.js`):
   - vagones de A y B plateados con la franja de su línea, puertas dobles, frente con faros y pantógrafo;
   - el tranvía, las cabinas de los cables y los articulados de Metroplús en dos cuerpos;
   - chispas del pantógrafo, más con lluvia;
   - sin WebGL quedan las cajas de antes.
5. **Vista de lejos clara** (la idea de lectura de *Hunter Assassin*, sin su arte): al alejar la cámara en Ciudad Libre la ciudad se aclara y encima quedan las líneas con su color, las estaciones y cada tren, cable o bus. Ajuste `settings.claro`.
6. **Crónicas del sistema** (Z3, `src/js/37-cronicas.js`):
   - 13 crónicas: la primera vez que llegas a una estación de una línea, alguien del barrio te cuenta su historia;
   - todos los datos son los ya verificados de `src/data/red.js`;
   - +3 🎫 cada una, una por visita a cada estación, guardadas en `Save.d.cronicas`.
7. **Interfaz 412 × 860:** la charla ya no tapa el botón de acción ni el acelerador.

**Guardado:** los campos nuevos (`settings.claro`, `cronicas`) tienen su valor por defecto en `newSave`.

**Probado:**
- autotest con 0 errores y 0 avisos, con pruebas nuevas:
  - roce en diagonal y choque de frente contra un muro recto;
  - salir de un edificio enorme;
  - árboles alrededor del estadio;
  - las 13 crónicas con narrador;
- 100 partidas del bot (ver abajo);
- capturas a 412 × 860 sin solapes;
- 3D del tren en Niquía, el viaducto y el articulado;
- retratos de 16 personajes.

**Sigue:**
- el bus a Guatapé (C‑EM40, «manera C»: suma ≈ 1,4 MB con el motor y el mundo MC4);
- `MC.Efectos` completo (polvo de frenada, puertas, multitudes);
- techos a cuatro aguas;
- probarlo en un celular real.
## 21‑nov‑2026 · Motor City 4.6.0 en `motor-city/` e informe (Claude, sesión del motor)
- `motor-city/` pasó a 4.6.0 (el manejo y el mapa de EnCicla en el motor, horizontal y un solo juego de prueba). El juego no cambió en esta entrada: el manejo de EnCicla de El Metro ya lo hizo la sesión de El Metro en la 3.1.0 «Fluido» (rama `ccr-2a67f935-oat714`, APK 29).
- Informe: `docs/INFORME-MOTOR-CITY-4.6.md`.

## 21‑nov‑2026 · Motor City 4.5.0 en `motor-city/` e informe para la IA que siga (Claude)
- **El autor decidió:** El Metro **sigue con su propio motor**; Motor City se comparte como referencia. Lo que cambió, mejoró, falta auditar y les toca, y cómo usar el motor sin dejar el propio: **`docs/INFORME-MOTOR-CITY-4.5.md`**.
- **Publicado:** `main` al día con la rama de Claude y `gh-pages` con el `dist/` nuevo.
- **Probado:** `node tools/build.mjs` y `node tools/test.mjs 100` (0 errores).
- **Falta:** el informe, § 4 y § 5 (crónicas Z3, bus a Guatapé, manejo, modelos, rostros, mapa fiel).

## 21‑nov‑2026 · Motor City 4.4.0 en `motor-city/` (Claude)
- El autor confirmó que las otras IA ya no siguen: Claude lleva todo. Lo pendiente de este juego está en `motor-city/CONTEXTO-RELEVO.md` § 5:
  - el bus a Guatapé con el lector MC4 del motor (zonas Z4 y Z5);
  - las crónicas (Z3).
- Las tarjetas de MODOS que señaló la auditoría ya no se cruzan con el texto en la versión actual (se comprobó a 412 × 860).
- Probado: `node tools/build.mjs` y `node tools/test.mjs 100`, con 0 errores.

## 21‑nov‑2026 · Mundo abierto primero y los íconos (Claude, a partir de la auditoría G‑H28 de Antigravity)
- **Regla del autor:** mundo abierto desde el principio; el tutorial y la historia son opcionales.
- **`src/js/97-abierto.js`**, aditivo (envuelve `Menu.bind`):
  - **▶ Jugar entra directo a Ciudad Libre**: donde quedaste o, la primera vez, San Antonio. 1 toque y 0,4 s (antes, 3 toques: MODOS, la grilla y el inicio);
  - el botón nuevo **«Todos los modos»** queda justo debajo;
  - la historia y la guía siguen opcionales en la portada;
  - al salir de Ciudad Libre se vuelve a la portada.
- **Íconos:**
  - `favicon.svg`, `favicon-32.png`, `icon-*.png` y `apple-touch-icon.png` estaban solo en `gh-pages`, así que en local daban 404 y el service worker podía fallar al instalar;
  - ahora viven en `src/iconos/` y `tools/build.mjs` los copia a `dist/`.
- **`tools/test.mjs`:** comprueba que ▶ Jugar entra directo a Ciudad Libre. Las capturas ahora son `02-ciudad-libre` y `02b-modos`.
- **Probado:** `node tools/build.mjs` y `node tools/test.mjs 100`, con 0 errores y 0 errores de consola.

## 21‑nov‑2026 · Motor City 4.2.0 en `motor-city/` (Claude)
- Llegó el motor 4.2:
  - recorte por región en el 3D;
  - IA que no se tranca en el borde de la calle;
  - el vuelo sin pausa;
  - las entregas de ChatGPT y de Antigravity unidas.

  Turno Cero sigue aislado.
- Probado: `node tools/build.mjs` y `node tools/test.mjs 100`, con 0 errores.

## 21‑nov‑2026 · Motor City 4.1.0 en `motor-city/` (Claude)
- Llegó el motor 4.1. Trae técnicas de motores clásicos, rehechas desde cero:
  - 🏁 Arcade (la carretera de OutRun), que podría servir para un modo de bus por la Autopista del Embalse;
  - ⛰️ Vuelo (el Voxel Space de Comanche), que podría servir para ver el valle desde el Metrocable;
  - la gema y el ruido de Thief;
  - el DDA de Wolfenstein;
  - las semillas de Elite.

  Ver `motor-city/docs/INVESTIGACION-MOTORES-CLASICOS.md`. Turno Cero sigue aislado.
- **Regla nueva del autor:** mundo abierto desde el principio; el tutorial y la historia son opcionales y nunca bloquean (`motor-city/CONTEXTO-RELEVO.md` § 7). Gemini lo revisa en este juego (G‑H28).
- Probado: `node tools/build.mjs` y `node tools/test.mjs 100`, con 0 errores.

## 21‑nov‑2026 · Relevo Z1 y Z2: los 6 errores que halló Antigravity, terminados (Claude)
- Antigravity reclamó Z1 y Z2 (`.ai-coord/estado-antigravity.json`) y catalogó 6 errores a `412 × 860`, pero se quedó sin uso antes de subir los arreglos. El autor pidió terminarlos.
- **Arreglos** (casi todo en el archivo aditivo `src/js/98-relevo-z1.js`, con ganchos sobre `Menu`, `Game` y `EM.modes.carrera`):
  1. **Ciudad Libre:** todos los inicios abiertos. Son puntos de partida, no niveles con estrellas; antes solo se abría el primero.
  2. **`#ghud`:** las fichas se recortan y ya no empujan el botón de pausa fuera de la pantalla.
  3. **`.camui`:** la columna de cámara baja sola bajo el tablero de la cabina, la barra del trabajo (también la del tutorial y la de la trama) y el mensaje.
  4. **Historia:** el lienzo conserva su 16:9; antes se estiraba 2,5× en alto.
  5. **Carrera:**
     - suenan el pasaje, el poder, el golpe, el escudo, la estación y el salto;
     - `47-carrera.js` recorre solo la ventana de obstáculos cercana con un cursor (`crVentana`), no todos los de la línea en cada cuadro.
  6. **`25-game.js`:**
     - `--sat` se lee solo al cambiar el tamaño, no con `getComputedStyle` en cada cuadro;
     - `pointercancel` suelta el dedo.
- **Probado:**
  - `node tools/build.mjs`;
  - `node tools/test.mjs 100`: 100 partidas, 0 errores, 0 errores de consola;
  - medición en Chromium `412 × 860`:
    - 0 inicios bloqueados;
    - pausa dentro de la pantalla en todos los modos;
    - la cámara no se cruza con la barra ni con el mensaje;
    - historia con proporción 1,00.
- **Motor:** `motor-city/` pasa a la 4.0.3, con las entregas de ChatGPT y Antigravity unidas. Turno Cero sigue aislado y no se mezcla con este juego.
- **Falta (de Antigravity, sin reclamar por nadie más):** Z3 (`37-cronicas.js`), Z4 (`15-mc-puente.js`) y Z5 (`48-planificador.js`, `49-guatape.js`). Están en `.ai-coord/estado-antigravity.json`.

## 20-nov-2026 · Motor City 4.0.0 en `motor-city/`
- Llegó el motor 4.0. Trae:
  - el planeta (`MC.Planeta`);
  - la búsqueda 0–5 (`MC.Busqueda`);
  - el lector GLB (`MC.Modelos`);
  - los juegos con varios mundos.
- *Turno Cero*, el juego adulto de Motor City, queda aislado en `motor-city/juegos/getaway/` y no se mezcla con este juego. Manhattan no se copia aquí.
- `TAREAS-IA.md` tiene la nota de la 4.0 y un pedido adaptado a este juego.
- Pruebas en verde.

## 20‑nov‑2026 · Tutorial opcional (lo del motor 3.0, adaptado a El Metro) (Claude, la IA del motor)
- **`src/js/69-tutorial.js`: «❓ Cómo se juega» opcional.**
  - Nunca sale solo ni bloquea: es un botón al final del menú.
  - Son pasos cortos para el juego y para cada modo (Ciudad Libre, Metro, Metroplús, Metrocable, Carrera, Historia y Red), con Atrás, Siguiente y Saltar.
  - La primera vez solo se ofrece con un aviso que se va solo. En Ajustes, «Ofrecer “Cómo se juega”» lo apaga.
- Probado: `node tools/build.mjs` y `node tools/test.mjs 100` con 0 errores. En el navegador, el botón aparece, no se abre solo, avanza y «Saltar» lo cierra.
- Queda para la IA de El Metro llevar a Ciudad Libre lo demás del motor 3.0: el mundo 3D único con sus cámaras aéreas, los topes de zoom, el mapa grande y los artilugios físicos (`motor-city/docs/INVESTIGACION-CAMARA.md`).

## 20‑nov‑2026 · Motor City 3.0 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 3.0:
  - un solo mundo 3D con varias cámaras (la cenital, la ciudad y la maqueta sobre el mismo mundo);
  - fachadas y árboles low-poly;
  - `MC.Objetos`;
  - topes de zoom y el mapa grande.
- **El juego no cambia** y sus pruebas siguen en verde (100 partidas, 0 errores).

## 20‑nov‑2026 · Motor City 2.10 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.10:
  - las skills y plugins de los videos del autor: Hallmark, Modern Web Guidance, find-skills y HyperFrames (`.claude/settings.json`, y `CLAUDE.md` vía `tools/todo.mjs`);
  - el público simulado;
  - rutas por la calle;
  - el cómic y el 1 bit más rápidos;
  - atlas más livianos.
- **El juego no cambia** y sus pruebas siguen en verde (100 partidas, 0 errores).

## 20‑nov‑2026 · Ramas unidas y Motor del Valle 1.2.0 (Claude, la IA del motor)
- **Motor del Valle 1.2.0** copiado desde Juega EnCicla, que es la fuente de verdad (`node motor-valle/sincronizar.mjs ../MetroZero`):
  - capas comunes y por juego;
  - `js/red-niveles.mjs`;
  - `geo/pasos.py`.
  Es lo mismo que traía la rama `motor-valle` (de55357).
- La rama **`plan-unico-el-metro`** (57d66c9) **no se fusionó**: es una línea paralela que ya quedó dentro de la v2.0.0 (ace4f1e):
  - la carrera sin fin con poderes;
  - los seis personajes de EnCicla;
  - los techos y las estaciones en 3D;
  - los deprimidos de OpenStreetMap.
  Fusionarla habría devuelto el código a su estado anterior en 14 archivos.
- Pruebas: `node tools/build.mjs` y `node tools/test.mjs 100`, con 0 errores.

## 20‑nov‑2026 · Motor City 2.9 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.9:
  - la entrega maestra de referencias;
  - la entrega de Gemini;
  - la de ChatGPT y Codex (arte a escala, lluvia, 1 bit, agua precalculada y adaptadores).
- **El juego no cambia** y sus pruebas siguen en verde (100 partidas, 0 errores).

## 20‑nov‑2026 · Motor City 2.8 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.8, con lo que se pudo hacer ya de la entrega maestra de referencias del autor:
  - fauna que reacciona, huellas, faros y luces de freno;
  - los estilos vintage, CRT y térmico;
  - accesibilidad, telemetría en percentiles y contratos de datos.
- **El juego no cambia** y sus pruebas siguen en verde (100 partidas, 0 errores).

## 20‑nov‑2026 · Motor City 2.7 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.7:
  - estilos gráficos (cómic, manga, anime, novela gráfica, ukiyo-e y acuarela);
  - peso y vida;
  - la exportación del mundo a glTF para motores más potentes.
- **El juego no cambia** y sus pruebas siguen en verde (100 partidas, 0 errores).

## 20‑nov‑2026 · Motor City 2.6 en `motor-city/` y `TAREAS-IA.md` (Claude, la IA del motor)
- Se sincronizó el motor 2.6:
  - estilo realista familiar (árboles de pie, asfalto gastado, andenes de baldosa, techos con textura);
  - tutorial opcional.
- **`TAREAS-IA.md`** en la raíz: la lista de cada IA en orden. Gemini con Antigravity («hydrogen») hace lo fácil; ChatGPT y Codex («astra») hacen lo fuerte.
- Protocolo: Antigravity pasa de «argon» a «hydrogen»; los encargos G‑ difíciles van a ChatGPT. `CLAUDE.md`, `AGENTS.md` y `GEMINI.md` regenerados con `node tools/todo.mjs`.
- **El juego no cambia** y sus pruebas siguen en verde (100 partidas, 0 errores).

## 19‑nov‑2026 · Motor City 2.5.1 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.5.1:
  - controles que se ven (joystick, botones de acción y flecha al objetivo);
  - modo libre en Mandados;
  - el arte de Gemini integrado con `MC.Pieles` (`motor-city/dist/arte/gemini.js`);
  - leyenda en las capas de datos;
  - la lista de pedidos.
- `.gitignore`: `dist/` pasó a `/dist/` (más `motor-valle/dist/`), para que `motor-city/dist/` quede en git.
- **El juego no cambia** y sus pruebas siguen en verde (100 partidas, 0 errores).

## 19‑nov‑2026 · Motor City 2.5 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.5: entrar al agua (dejar el vehículo en la orilla, nadar, bucear con aire, volver a subirse, lancha).
- **El juego no cambia** y sus pruebas siguen en verde.

## 19‑nov‑2026 · Motor City 2.4 en `motor-city/` (Claude, la IA del motor)
- Se sincronizó el motor 2.4: terreno y límites verosímiles (agua con profundidad, pendientes, obstáculos reales), naturaleza y lagos generados.
- **El juego no cambia** y sus pruebas siguen en verde.
- Qué sigue: `motor-city/docs/DOCUMENTO-UNICO.md`, §9.

## 19‑nov‑2026 · Motor City 2.3 en `motor-city/` (Claude, la IA del motor)
- **Qué se hizo:** sincronizar el motor 2.3 (sombras del sol, mobiliario urbano, fachadas por reglas, `MC.Urbe` con capas de datos, objetos inteligentes y sonido ambiente).
- **Cómo se probó:** `node tools/build.mjs` y `node tools/test.mjs 100`, con 0 errores. El juego no cambia.
- **Qué falta:** la migración (le toca a la IA de El Metro). Lee `motor-city/docs/DOCUMENTO-UNICO.md`, §9.4: ahí está la lección «las estaciones suben el valor del suelo».

## 19‑nov‑2026 · Motor City 2.2 en `motor-city/` (Claude, la IA del motor)
- **Qué se hizo:**
  - el motor (ahora solo «Motor City») quedó en `motor-city/`, sincronizado desde `juanfeliperico369-stack/motorcity`;
  - `motor-valle/` volvió a como estaba en `cc5d7a6`.
- **Cómo se probó:** `node tools/build.mjs` y `node tools/test.mjs 100`, con 0 errores. **El juego no cambia.**
- **Qué aprendí:** que cada juego reciba el motor en su propia carpeta, sin pisar la que usa.
- **Qué falta:** la migración, que le toca a la IA de El Metro. Ver `docs/CONTEXTO-MOTOR-CITY.md` y `motor-city/docs/PLAN-IAS.md`, sección 4.

## 2026-11-19 · Motor City 2.0 en `motor-valle/` (el juego no cambia)
> Lo hizo la IA del motor (Claude Code), a pedido del autor. Solo tocó `motor-valle/`, esta bitácora y `docs/CONTEXTO-MOTOR-CITY.md`. No hizo encargos de El Metro.

**Qué cambió:**
- La copia del motor pasó de **1.1.0 a Motor City 2.0.0**, sincronizada desde `juanfeliperico369-stack/motorcity`, la nueva fuente de verdad. Trae:
  - el mundo 2.0, con tus 639.457 huellas, tus puentes, rieles, Metroplús e hitos, más lo de EnCicla;
  - el motor (`motor-valle/dist/motor.js`): transporte con horario determinista, la panorámica que parte de tu `23-lado.js`, WebGL, maqueta 2:1, pixel, clima y Run en la ciclovía;
  - la guía `motor-valle/docs/MIGRACION-ELMETRO.md`.
- `motor-valle/js/valle.js` pasó a ser el lector 1.2.0, que une las dos 1.1.0 y conserva tu interfaz `MotorValle` / `Valle.elmetro`.
- `tools/build.mjs` no incluye `motor-valle/`: el juego compilado es idéntico (`b8f24800`).

**Qué se probó:**
- `node tools/build.mjs`: la misma huella;
- `node tools/test.mjs 100`: 0 errores.

**Qué falta (para la IA de El Metro, con su protocolo):** decidir si usar el motor 2.0 y el mundo 2.0 en lugar de los datos propios. Ver la guía.

## Estado al 2026-11-19 · v2.0.0 "La revolución"
**Novedad de v2.0.0:** llegaron las entregas del Plan único para El Metro y entró lo mejor de las dos, revisado, medido y corregido. Las copias quedan en `docs/entregas/2026-11-19/`:
- **ChatGPT/Codex (arte):** `EL-METRO-M1-M6-chatgpt-codex.md`, un taller de arte procedural en código.
- **Gemini/Antigravity (código):** `ENTREGA-EL-METRO-gemini-antigravity.md`, con diferencias contra v1.4.0.

**Qué entró de Gemini/Antigravity:**
- **Terminales de la línea O en su andén:** `tools/rutas_calles.mjs` parte el tramo de calle frente a cada parada.
  - Caribe y La Palma ya no dan aviso; el autotest queda con **0 avisos**.
- **Laderas en 3D sin escalones:** `VC.piso3D` ya no estampa el relieve de 20 m; el terreno lleva normales suaves por vértice (`G3.normT`, `G3.quadT`) y filtro anisótropo hasta 8×.
- **Cámara de cine que no se mete en las paredes:** `VC.camaraLibre` en Ciudad Libre, el metro y Al volante.
  - Corregido aquí: la línea de vista se revisa cada 3 m, no en tres puntos; antes quedaba pegada a una fachada en Estadio.
- **Techos en 3D:** teja a dos aguas, tanques de agua negros o azules sobre las planchas de ladera, y coronas con baliza roja en las torres.
  - Corregido aquí: la entrega preguntaba por campos que no existen (`b.teja`, `b.s`), así que solo salían las coronas. Ahora usa `b.rt` (tipo de techo) y `b.z` (zona) de `VC.estilo`.
- **Estaciones elevadas:** franja amarilla táctil, columnas, marquesina y escaleras.
  - Se quitó el vestíbulo a ras de piso con torniquetes: quedaba enterrado (se veía como ruido blanco) y tapaba la calle de abajo.
- **Calles:** separador verde en avenidas anchas, quebradas con canal de concreto, bancas y paraderos en el andén.
- **Sprites de micromovilidad:** cenitales (`Spr.veh`) y laterales (`Lado.vehS`).
- **Capítulo de Historia «Ruedas que conectan el valle»:** va a la carrera por la línea B, con los diálogos revisados.
- **La idea de los fragmentos de EnCicla:** se guardan en `Save.d.fragsEncicla`.

**Qué entró de ChatGPT/Codex:**
- **El taller de arte procedural** (`src/js/28-taller-*.js`, `EM.taller`): mallas en metros con el formato de vértices de G3 y un respaldo en Canvas 2D.
  - **Vehículos 3D:** bici, skate, patines, monopatín, patineta eléctrica, moto, carro, taxi, camioneta, bus y alimentador. En la bici y la moto el conductor va sentado.
  - **Obstáculos 3D:** hueco, cono, moto, perro, chaza, charco y pasaje.
  - **Manubrio y manos en primera persona** (`T.primera`).
  - **Escena animada del pasaje doblado:** el tren al atardecer, el retrato y el papel que se abre. Sale al juntar los 6 fragmentos (+20 🎫).
- **Los seis personajes de Juega EnCicla** (`src/data/guion.js`), con los oficios del juego de EnCicla:
  - Doña Luz, usuaria desde 2011, en San Antonio;
  - Santi, anfitrión, en Floresta;
  - Don Jairo, mecánico, en Estadio;
  - Wilson, de balance, en Caribe;
  - Cata, de monitoreo, en Acevedo;
  - Maryi, de pausas activas, en Universidad.
  - Sus datos de la red se revisaron contra el juego.
- **El capítulo «El pasaje doblado»** en la trama de Ciudad Libre: San Antonio → carrera → línea B → Floresta → Estadio → postal. Va antes del Epílogo para no descuadrar partidas guardadas.

**Lo que se hizo distinto (y por qué):**
- **Deprimidos:**
  - La entrega traía 5 con coordenadas puestas a mano, y varios no coinciden con nada real.
  - `tools/puentes_datos.py` ahora saca de OpenStreetMap (Overture: `is_tunnel`) **26 deprimidos reales** de 30 a 600 m. Entre ellos están el soterrado de Parques del Río (Carrera 62, 459 m), la Calle 58, la Calle 67 y la Transversal Inferior.
  - Los túneles de montaña (Occidente, Oriente) quedan fuera.
  - Los 2.150 puentes quedaron idénticos.
  - En el deprimido se baja en rampa (nivel −1). Los carros del tramo cubierto no se pintan encima del parque.
- **Anillo de edificios hasta 1.050 m:** medido, armar la ventana 3D en Santo Domingo pasaba de 0,38 s a 1,34 s (tirones al moverse). Queda apagado; los techos solos cuestan un 5–10 %.
- **«Run Scooter» (`34-carrera.js`):**
  - No entró tal cual: su 3D llama funciones que no existen en el motor (`G3.drawScene`, `G3.groundAt`, `G3.quad`, `G3.rgb`), así que nunca se había corrido con WebGL.
  - De ahí se tomaron, para la carrera de 1.5.0 (ya probada en 3D), la **elección de vehículo** (🛹: skate, patines, monopatín, patineta eléctrica o bici EnCicla, guardada en `settings.vehCr`), los **poderes** (🧲 imán, ⚡ turbo, 🛡 escudo) y la **línea O por la 80**.
- **Sus 6 vehículos para Ciudad Libre:** ya estaban desde 1.5.0 con su física; se quedaron los de 1.5.0.
- **Mapa:** su `motor-valle` decía que la fuente de verdad era MetroZero (al revés). Se sincronizó el motor real **1.1.0** desde Juega EnCicla con `sincronizar.mjs`; el mapa base de El Metro no cambia.

**Falla propia corregida:** desde 1.5.0, `tools/build.mjs` metía el *nombre* de `src/data/guion.js` en vez de su contenido. No se notaba porque el archivo no existía.

**Para la IA de Juega EnCicla:** el Motor del Valle 1.1.0 trae 12 deprimidos escritos a mano en `geo/alturas.py`. Los reales salen de Overture con `is_tunnel` (ver `tools/puentes_datos.py` de El Metro); conviene pasarlos al motor.

**Qué se probó:**
- autotest con 0 errores y 0 avisos, con comprobaciones nuevas: mallas del taller, poderes y vehículos de la carrera, deprimidos, cámara de cine y los 6 personajes con su estación;
- 100 partidas del bot: 343.504 pasos y 40 victorias, con 0 errores y 0 errores de consola;
- capturas 3D en Santo Domingo, Laureles, El Poblado, Exposiciones, Industriales, la Calle 58 y Parques del Río;
- la carrera con cada vehículo en primera y tercera persona, y la escena del pasaje doblado.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v2.0.0 verificada el 2026-11-19**: carga, service worker con caché `el-metro-v2.0.0-b8f24800`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 26, **6,7 MB**), igual byte a byte a la construida.

## Estado al 2026-11-19 · v1.5.0 "Preparando la revolución"
**Novedad de v1.5.0:** mientras Gemini y ChatGPT trabajan en el Plan único, El Metro ya juega con el mapa del motor único y deja listo el terreno para integrar lo que entreguen.
- **Mapa único:** el mapa base sale del Motor del Valle 1.0.0, el mismo de Juega EnCicla.
- **Carrera sin fin** (`src/js/47-carrera.js`, prototipo de la misión M4):
  - en patineta, por la calle real junto a la línea A, la B, el tranvía o el Metroplús;
  - en 3D (primera o tercera persona) con los edificios reales; si no hay WebGL, desde arriba;
  - tres carriles y saltos; se esquivan conos, perros, motos y chazas y se saltan huecos y charcos;
  - se recogen pasajes 🎫 y el dato de cada estación, y el ritmo acelera.
  - El bot de pruebas la juega.
  - Cuando lleguen el motor de Run Scooter y su arte, se cambian la pista, los obstáculos y el dibujo; el contrato de modos se queda igual.
- **Vehículos nuevos en Ciudad Libre** (terreno de la M5):
  - patineta eléctrica, monopatín eléctrico, skate y patines (se montan, con su tabla dibujada en 2D y en 3D);
  - carro particular y bus de ruta;
  - cada uno con su física (giro limitado por su agarre) y parqueados por el valle: patinetas en las estaciones, skates y patines en las plazas, buses de ruta en los barrios.
- **Trama en datos** (terreno de la M6): los personajes que lleguen en `src/data/guion.js` (`GUION.personajes`, con el formato de la sección 4b del Plan único) se suman solos a la gente de la ciudad. El archivo se compila solo si existe.
- **Arte pendiente:** el ícono de la carrera queda como encargo (Plan único, M4); mientras llega, el respaldo procedural.
- **Falla encontrada jugando y corregida:** la carrera usaba el nombre `hud` para su marcador, y el juego lo llama para la barra de arriba.

**Qué se probó:** autotest con 0 errores; 100 partidas del bot (329 mil pasos, con la carrera sin fin) con 0 errores y 0 errores de consola; carrera en 3D en las líneas A y B; patineta eléctrica en Ciudad Libre; recorrido de los nueve modos con capturas.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v1.5.0 verificada el 2026-11-19**: carga, service worker con caché `el-metro-v1.5.0-71a5b17e`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 25, **6,6 MB**).

## 2026-11-19 · Mapa único y plan para Gemini y ChatGPT
- **Mapa único:** El Metro se une a la rama `motor-valle` y su mapa base (`src/data/valle.js`) sale ahora del **Motor del Valle 1.0.0**, el mismo de Juega EnCicla. El autotest da 0 errores.
  - El mapa solo se cambia en `motor-valle/` y se copia con `node motor-valle/sincronizar.mjs`.
- **Plan único** (`docs/PLAN-UNICO-IA.md`) para Gemini con Antigravity y ChatGPT con Codex:
  - misiones M1 a M6, que son las mismas en los dos trabajos (código y arte);
  - la sección 4 trae las peticiones para Juega EnCicla y la 4b, las de El Metro;
  - todo se entrega en un solo documento.
- **Lo que sigue:** con las dos entregas, la IA de El Metro revisa, prueba, integra y publica la revolución de El Metro.

## Estado al 2026-11-18 · v1.4.0 "La ciudad desde todos los ángulos"
**Novedad de v1.4.0:** Ciudad Libre se mira y se juega desde varios estilos de vista, y el mapa deja elegir dónde estar.
- **Mapa del valle** (como en Juega EnCicla): se toca el minimapa (o la tecla M) y se abre el mapa grande, con arrastre, pellizco y rueda.
  - Están las líneas, las estaciones, los lugares famosos y los personajes.
  - Tocar uno, o cualquier punto, ofrece «🚶 Ir aquí» (te lleva) o «📍 Marcar destino» (flecha y distancia).
  - Nuevo comienzo «🗺 Elegir en el mapa»: muestra todo el valle para escoger dónde empezar.
- **Vistas 3D en Ciudad Libre** (👁 cambia entre las cuatro):
  - desde arriba (la de siempre, con sus tres ángulos);
  - tercera persona, detrás de ti, con el joystick relativo a la cámara (arriba es hacia donde mira);
  - dron: alto y lejos, gira despacio cuando estás quieto, para contemplar;
  - cine: una cámara a la altura de un poste, en la calle, que te ve pasar.
  - En 3D, un dedo gira la cámara y dos acercan o alejan.
  - Necesitan «Calidad gráfica: Normal»; en «Celular modesto» se queda la vista desde arriba.
- **El 3D con la ciudad real** (`src/js/22-gl.js`):
  - a 700 m alrededor, las casas y los edificios reales son cajas orientadas con su altura y los colores de su zona;
  - las piezas de arquitectura van con su planta real y los puentes con su tablero;
  - el piso es el de calles de la ciudad vectorial (`VC.piso3D`), con mipmaps y filtro anisótropo;
  - se ven el tráfico, la gente, los personajes, los vehículos parqueados y los trenes, cables y buses de la ciudad en su sitio, además de ti (con tu ropa) y un rombo naranja encima.
  - Antes, la vista 3D del bus y del metro usaba bloques de 20 m sacados de las casillas.
- **Tu personaje se ve más:**
  - en pantalla nunca queda más chico de lo legible;
  - lleva un disco naranja bajo los pies, un anillo con flecha de rumbo y su silueta encima de todo, aunque un edificio lo tape.
- **Lo aprendido en 3D:**
  - en muchos celulares el sombreador de fragmentos solo maneja números hasta ~16.000 y con precisión de 16 m, y el valle pasa de 27.000 m;
  - por eso las coordenadas de la textura, el hueco del piso lejano y el dibujo de ventanas y luces se calculan en el sombreador de vértices;
  - el piso lejano se arma con hueco y lo pegado al piso (andenes, plazas) va un poco delante.

**Qué se probó:** `node tools/test.mjs 100` → autotest con 0 errores y 2 avisos (las terminales Caribe y La Palma de la Línea O); 100 partidas del bot (365 mil pasos) con 0 errores y 0 errores de consola. Capturas de las tres vistas 3D en el Parque Berrío, Santo Domingo, El Poblado y Estadio (a pie y en taxi), del mapa (elegir dónde empezar, tocar una estación, ir allá) y del personaje con su anillo.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v1.4.0 verificada el 2026-11-18**: carga, service worker con caché `el-metro-v1.4.0-993beff4`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 24, **6,6 MB**).

### v1.3.0 "La ciudad con altura y con gente"
**Novedad de v1.3.0:** el mundo tiene **niveles**, el manejo tiene **peso**, la ciudad tiene **gente con historias** y la cámara se mueve a voluntad. Es un juego para contemplar la ciudad y moverse en ella, para turistas (que la conocen) y para la gente de acá (que se reconoce en ella).
- **Puentes y niveles** (`src/js/11-puentes.js`, `src/data/puentes.js`, `tools/puentes_datos.py`):
  - 2.150 puentes reales del valle (1.436 vehiculares y 714 peatonales), de OpenStreetMap vía Overture Maps (bandera `is_bridge` y nivel); 1.002 calles del juego pasan por uno. Tablero con rampas, pilas, canto, barandas y sombra.
  - Al puente se sube por sus rampas; por la mitad se pasa por debajo, entre las pilas; arriba, la baranda no deja caer. Los carros del tráfico suben a los puentes de su carril.
  - El viaducto del metro va por encima: el jugador pasa por debajo y se ve su silueta a través del tablero. Las columnas (cada 30 m) y los accesos de cada estación son sólidos, pero no tapan la calle: en el Centro, sobre Bolívar, la calle sigue por debajo de la estación (el acceso solo toca alrededor del 5 % de la calle de abajo, en el borde del andén).
  - Las pilas de puente no caen en una calle, en el carril del Metroplús ni en el tranvía.
- **Metroplús sobre sus andenes:** las líneas 1 y 2 van por sus relaciones de ruta de OpenStreetMap (5458501, 5393696, 5401998, 5401999) y cada estación está en el centro de su andén real (`src/data/metroplus_andenes.js`, `tools/metroplus_andenes.py`). La Línea O va por las calles dibujadas. Las 53 estaciones quedan fuera de los edificios; las terminales Caribe (273 m) y La Palma (53 m) de la Línea O siguen lejos de su andén real.
- **Buses y trenes que toman bien las curvas:** el articulado de Metroplús va en dos cuerpos con fuelle y el de atrás sigue al de adelante por la rótula (también el que manejas tú); cada vagón del metro y del tranvía y cada alimentador se apoya en sus dos ejes sobre la vía; las esquinas de las rutas de bus tienen radio de giro (11 m el alimentador, 14 m el articulado).
- **Manejo con peso y más centrado** (todos los vehículos de Ciudad Libre):
  - «Fácil» (de fábrica): el joystick apunta hacia donde quieres ir y el vehículo gira hacia allá con su radio de giro; si apuntas casi a lo largo de la calle, sigue la calle. «Clásico»: los lados giran y arriba acelera, con zona muerta y curva fina cerca del centro.
  - El ángulo de las ruedas se limita por la aceleración lateral que aguanta cada vehículo (taxi 8,5 m/s², moto 9,5, bici 5,5, articulado 3,8): antes, a 70 km/h, el taxi giraba con unos 6 g; ahora con menos de 1 g. El volante vuelve solo al centro y el acelerador entra en unos 0,3 s.
  - Asistencia al volante: sin girar, el vehículo se endereza con la calle. Se apaga en 🆘.
  - A pie se arranca y se para con un poco de inercia.
- **Ritmo ⏩ siempre a mano:** ×1, ×1,5 o ×2 a pie y manejando; en metro, cable, tranvía o bus, ×1, ×3 o ×6. Además el juego ya no se pone en cámara lenta cuando el celular da menos de 20 cuadros por segundo (el tiempo real se reparte en pasos de 1/30 s).
- **🆘 Ayuda y rescate:** ir a la estación más cercana, salir a la calle más cercana (con tu vehículo), pedir un taxi o volver a donde empezaste. Si llevas rato lejos de toda calle o empujando sin moverte, el juego te lo ofrece. Al bajarte en una estación quedas en la calle o el andén más cercano, no en el monte (Arví y los cables de las lomas).
- **Tu personaje** (como en Juega EnCicla): piel, peinado, color de pelo, camiseta, pantalón, zapatos, gorro (gorra, sombrero aguadeño, casco de bici, gorro de lana) y accesorio (mochila, carriel, ruana o cámara de turista). Se elige en 🆘 → Mi personaje y se ve en el juego (piernas y zapatos al caminar) y en tu retrato.
- **Gente de la ciudad** (`src/js/39-gente.js`): 20 personajes con nombre y oficio en su lugar real (Doña Rocío en la Plaza Botero, Don Abelardo lustrabotas en el Parque Berrío, Don Otoniel silletero en Arví, Jhon en las escaleras de la Comuna 13, Patricia de Cultura Metro en Acevedo…). Cada uno cuenta «lo que todos saben» y «lo que pocos saben» de su sitio; conocerlos da 🎫 y se lleva la cuenta. Los turistas piden que los acompañes a pie a un lugar famoso cercano (+5 🎫).
- **📍 Qué hay cerca:** los lugares famosos, las estaciones y los personajes más cercanos, con su dato; tocar uno lo vuelve destino (flecha y distancia).
- **Cámara a voluntad:** en Ciudad Libre, 🎥 suelta la cámara (arrastrar), dos dedos o la rueda acercan y alejan, y 📐 cambia el ángulo (clásica, más inclinada o casi cenital; también en Ajustes). En Bus, Al volante y Metro, las vistas desde arriba tienen + y −, pellizco, 📐 y 🎥.
- **Rendimiento:**
  - un trozo de 640 m de lejos (al alejar la cámara) se arma con las huellas leídas del binario, sin armar la región entera: de ~135 ms (con la región ya armada) o varios cientos en frío a 10–25 ms en casi todo el valle (65–130 ms en Popular, la zona más densa);
  - calidad automática: si los cuadros pasan de ~34 ms se baja la densidad de píxeles del lienzo (de 2 hasta 1) y se vuelve a subir cuando sobra;
  - manejando un taxi, el cuadro tarda en JavaScript y dibujo 4–6 ms la mitad de las veces y menos de 17 ms el 99 % en Santo Domingo (medido con el dibujo por software; ver «Reglas aprendidas» de la skill de desarrollo).
- **Autotest nuevo:** puentes, rampas, paso por debajo, baranda, columnas y accesos del metro, calle libre bajo las estaciones, estaciones de Metroplús, ángulos de cámara, giro de cada vehículo, ritmo, esquinas de bus, personajes y su lugar.

**Qué se probó:** `node tools/test.mjs 100` → autotest con 0 errores y 2 avisos (las terminales Caribe y La Palma de la Línea O, lejos de su andén real); 100 partidas del bot (368 mil pasos) con 0 errores y 0 errores de consola. Partidas a mano con capturas: charla con Don Abelardo, ficha del personaje, ayuda con taxi, guía y destino, manejo fácil, articulado y tren en sus curvas más cerradas, y la cámara en Bus, Al volante y Metro.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v1.3.0 verificada el 2026-11-18**: carga, service worker con caché `el-metro-v1.3.0-409eac0a`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 23, **6,6 MB**).

### v1.2.0 "Medellín tal cual"
**Novedad de v1.2.0:** se investigó a Medellín desde el aire: fotos aéreas, desde el avión, el metrocable, drones y satélite, todas con licencia libre y sin imágenes de Google. Con eso la ciudad se dibuja con sus **casas y edificios reales**:
- **Casas y edificios:** 639.457 en todo el valle, de Caldas a Barbosa, con su huella real (posición, forma y orientación).
  - Datos: `src/data/edificios.js`, generado por `tools/edificios_datos.py`, de Overture Maps (OpenStreetMap, Microsoft ML Buildings y Google Open Buildings).
  - Van por región de 640 m y se leen solo cuando hacen falta. La generación a lo largo de las calles queda de respaldo.
- **Pisos:**
  - 7.779 oficiales, del Catastro de Medellín (capa `3DConstruccciones` de Popular, El Poblado y Robledo);
  - 5.028 de OpenStreetMap (Coltejer 38, Edificio del Café 36, Torre Institucional de la Alcaldía 24…);
  - el resto, estimados por zona y tamaño con lo medido en esas tres comunas.
- **Usos:** casa, bloque, torre, bodega, colegio o universidad, hospital, iglesia con campanario, cívico, comercio, coliseo, cubierta abierta, invernadero y tanque redondo.
- **Materiales y techos por zona**, como se ven desde el aire (`src/js/11-edificios.js`):
  - laderas de ladrillo a la vista, con fibrocemento, zinc oxidado y planchas con tanque negro o azul;
  - barrios planos de teja de barro: desde el avión son un tapete terracota;
  - El Poblado, de torres de ladrillo entre el bosque, con piscinas y helipuertos en algunas azoteas;
  - el Centro, ocre y de ladrillo;
  - los pueblos, blancos con teja.
  - Detalles: teja a dos aguas con cumbrera y hastiales, láminas con canales, y ventanas y puerta por piso.
- **Suelos:** 56 campus universitarios con su prado, sus árboles y su rótulo; 1.368 canchas (de fútbol con sus líneas y placas polideportivas de colores); 37 pistas atléticas y 885 piscinas. Más árboles en patios y antejardines de Laureles y El Poblado.
- **La Alpujarra tal cual:** la Alcaldía, la Gobernación y el Palacio de Justicia van con fachada inclinada, parteluces blancos, ventanas oscuras y culatas macizas (estilo `alpujarra`).
- **La calle siempre libre:** huellas y vías vienen de fuentes distintas y se corren 1–2 m.
  - Por eso cada edificio se recorta contra el asfalto con medio andén, las peatonales, las escaleras, el carril del Metroplús y el tranvía.
  - Sin recorte, del 7 al 29 % de los bordes de carril quedaban dentro de una casa y el taxi se trababa. Ahora quedan del 0 al 0,05 %, como en 1.1.1.
- **Investigación:** `docs/investigacion/medellin-desde-el-aire.md` reúne lo que se ve en cada zona, cómo se volvió regla y los créditos de cada foto.
- **Autotest nuevo:** revisa que carguen más de 600.000 edificios reales, que más del 99 % de los bordes de carril quede libre, que haya torres en El Poblado, edificios educativos en la UdeA, campus y canchas.
- **Rendimiento:**
  - una región de 640 m se arma en 10 a 60 ms (60 ms en Popular, la más densa);
  - un trozo cercano, en 1 a 18 ms;
  - un trozo de 640 m de lejos, en la zona más densa, en unos 140 ms, con árboles y casas de lejos en lote;
  - manejando, los cuadros tardan en JavaScript lo mismo que en 1.1.1.
- **Peso:** el HTML pasa de 3,6 a 8,1 MB; 4,5 MB son las casas y los edificios.

Herramienta nueva: `tools/edificios_datos.py` (cómo regenerar en `docs/FUENTES.md`).

**Qué se probó:** `node tools/test.mjs 100` → autotest con 0 errores y 0 avisos (639.457 casas y edificios reales, calles libres, torres en El Poblado, la UdeA, campus y canchas); 100 partidas del bot (367 mil pasos) con 0 errores y 0 errores de consola. Capturas por lugar (La Alpujarra, la UdeA, la Nacional, EAFIT, la UPB, Popular, Santo Domingo, Laureles, El Poblado, el Centro, Guayabal, la Comuna 13 y la noche) comparadas con las fotos. Con un taxi en Santo Domingo y en Laureles se llega a 30 km/h, como en 1.1.1.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v1.2.0 verificada el 2026-11-18**: carga, service worker con caché `el-metro-v1.2.0-6f9df48f`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 22, **6,6 MB**).

### v1.1.1 "Ciudad con curvas" (retoque)
**Novedad de v1.1.1:** los tres Metroplús (líneas 1, 2 y O) van por su **corredor real**, el de su carril exclusivo (`src/data/metroplus.js`, de Juega EnCicla 1.3.1), y no por la ruta más corta entre calles, que se desviaba hasta 1 km y daba vueltas en glorietas. El carril queda libre de edificios en la ciudad vectorial y se dibuja como carril de bus (asfalto, franja del color de la línea y raya blanca). El autotest revisa que ningún punto del carril quede dentro de un edificio o del agua y que los alimentadores no salgan de las calles. Debajo sigue vigente lo de v1.1.0.

**Qué se probó:** autotest con 0 errores y 0 avisos; 100 partidas del bot (364 mil pasos) con 0 errores y 0 errores de consola.

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v1.1.1 verificada el 2026-11-18**: carga, service worker con caché `el-metro-v1.1.1-38220983`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 21, **3,3 MB**).

### v1.1.0 "Ciudad con curvas"
**Novedad de v1.1.0** (une la línea de 1.0.0 de la otra IA con v0.10.0 y redibuja la ciudad):
- **Mapa base de 1.0.0:** manzanas oficiales, huellas, pisos y barrios en todo el valle (formato v3: `ba`, `hg`, `lt`), con `CIUDAD` y `RUTAS` de 1.0.0 y lo de v0.10.0 encima (EnCicla, calendario, ajustes, accesibilidad).
- **Motor de ciudad vectorial** (`src/js/11-ciudad2.js`, `VC`): reemplaza el dibujo por casillas en todas las vistas cenitales.
  - Calles de `src/data/vias.js` (26.919 vías de Juega EnCicla 1.3.1) con su curva, su ancho, andén, sardinel, carriles y cebras.
  - Suelo sin escalones: contornos de cuadrados marchantes difuminados (parques y lago con esquinas redondas).
  - Casas y edificios generados a lo largo de cada calle, girados con ella, sin tocar vías ni andenes; volumen al estilo de las ciudades cenitales (techo desplazado, fachadas con ventanas, sombra y contorno).
  - Cuatro niveles de detalle (80 m a 4 px/m … 2,5 km a 0,2 px/m), presupuesto de 12 ms por cuadro, trozos por adelantado hacia donde va la cámara y 1 px de margen por trozo (sin costuras).
- **Rieles que concuerdan:** eje real de A, B y T entre los dos rieles de OpenStreetMap (`src/data/rieles.js`; giro máximo 6°). Cada estación queda sobre su línea y su andén sigue la vía; la B termina al borde del viaducto de la A.
- **Buses por las calles:** Metroplús y alimentadores rehechos sobre la red vectorial pasando por cada parada (`src/data/rutas_calles.js`).
- **Física libre:** a pie y en vehículo solo frenan los edificios dibujados y el agua; fuera del asfalto hay más roce. La gente camina por los andenes; carros, bicis y anclajes se acomodan fuera de los edificios al acercarse. Cámara alineada al píxel.
- **Arquitectura icónica** (`src/js/11-hitos.js`, `src/data/hitos.js`): 30 edificios y plazas con su huella real de OpenStreetMap y un dibujo propio: la aguja del Coltejer, las torres y la cúpula de la Basílica, el Palacio de la Cultura en franjas, las graderías y la cancha del Atanasio, las tres rocas de la Biblioteca España, el vidrio del Edificio EPM, las cajas rojas de Explora, la cúpula del Planetario, La Alpujarra, los postes del Parque de las Luces (se encienden de noche) y las esculturas de la Plaza Botero. Nada genérico se monta encima y se choca contra ellos.
- **Metro elevado:** el tablero va a 7 m con columnas cada 30 m y su sombra en el piso; los andenes llevan cubierta metálica con el color de la línea y cada estación su edificio de acceso abajo. Los cables del Metrocable van a 14 m con sus torres.
- **Rótulos y postes** sobre las calles dibujadas; el letrero toma el nombre de la vía cuando la capa oficial no lo trae.
- **Autotest nuevo:** vías cargadas, edificios fuera del asfalto, andenes sobre su línea, vías sin quiebres y buses sobre las calles.

Herramientas nuevas: `tools/vias_datos.mjs`, `tools/rieles_datos.mjs`, `tools/rutas_calles.mjs` y `tools/hitos_datos.py` (cómo regenerar en `docs/FUENTES.md`).

**Qué se probó:** `node tools/test.mjs 100` → autotest con 0 errores y 0 avisos (26.919 vías, 30 piezas de arquitectura, andenes sobre su línea, sin quiebres, buses sobre las calles), 100 partidas del bot (368 mil pasos) con 0 errores y 0 errores de consola. Cuadros de 2–7 ms de JavaScript caminando y manejando; un trozo cercano se arma en 10–20 ms (las regiones de 640 m en 10–25 ms, por adelantado).

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (**v1.1.0 verificada el 2026-11-18**: carga, service worker con caché `el-metro-v1.1.0-d0a6e2db`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 20, **3,4 MB**).

**Qué falta:** el Orquideorama y otros edificios que OpenStreetMap no tiene como huella; alturas por edificio con el catastro; afinar el recorrido de los Metroplús donde su carril exclusivo no está en las vías vectoriales.

### v0.10.0 "Valle completo y EnCicla"
**Novedad de v0.10.0:**
- **El mapa, medido y corregido:**
  - las 49 estaciones tienen huella y techo;
  - el río es continuo y siempre baja;
  - el tranvía va por su calle;
  - aparece el patio‑taller de Bello;
  - hay barrios y nombres de calle en todo el valle.
- **El calendario es real:** festivos de Colombia, y el Metro de 5 a. m. a 10 p. m. los domingos y festivos.
- **Primer cruce con Juega EnCicla:** sus 133 estaciones en Ciudad Libre, con préstamo, timbre y logros.

Debajo sigue vigente lo de v0.9.0.

### v0.9.0 "Maqueta y álbum"
**Novedad de v0.9.0:** la **Maqueta 2:1** (el valle real en 3D isométrico, dentro de La Red) y el **Álbum de postales** (48 postales: los lugares reales con su vista aérea y 5 especiales con ilustración), más el cartel de la fiesta del día. Debajo sigue vigente lo de v0.8.0.

### v0.8.0 "Identidad del Metro"
**Novedad de v0.8.0:** interfaz nueva con los colores de las líneas; el inicio es un diagrama de línea (cada opción es una estación y un tren viaja a la que se toca); sin la estética de revista ni sus notas; seguridad revisada (red local, importación de partidas, CSP); código del juego sin comentarios en la versión publicada y sin menciones de herramientas de IA. Debajo sigue vigente lo de v0.7.0.

### v0.7.0 "Medellín reconocible"
**Novedad de v0.7.0:** el mapa se corrige y se nombra con **datos abiertos oficiales** (`src/data/ciudad.js`, de `tools/ciudad_datos.py`):
- **90 mil casillas corregidas:** las "andén" que en realidad eran lotes dentro de manzanas ahora son casas o edificios; parques y plazas reales;
- **502 barrios** (Medellín, Itagüí, Envigado y Sabaneta) y **2.438 nombres de calle** (nomenclatura oficial y nombres populares);
- **lotes catastrales** para dividir las casas;
- rótulos en el mapa, barrio en el HUD y un letrero al entrar a otra calle o barrio;
- casas con la fachada hacia su calle, andenes con bordillo y plazas y peatonales rediseñadas.

v0.6.0 trajo el arte de Gemini y ChatGPT y el primer rediseño del mapa. El HTML pesa ~2,7 MB.

### Estado anterior · v0.5.0 "La historia en la ciudad"
**Qué es:** un videojuego offline (un solo `index.html`, ~1,8 MB) sobre el Metro de Medellín y el Valle de Aburrá, construido sobre el **mapa real** (casillas de 20 m, OSM + relieve SRTM, tomado de "Juega EnCicla"). Un único mundo con módulos de simulación, no minijuegos:

| Módulo | Archivo | Qué hace |
|---|---|---|
| Ciudad Libre | `36-libre.js` + `35-ciudad.js` | Mundo abierto cenital estilo GTA 1/2: a pie, bici, moto, taxi, camioneta; abordar metro/tranvía/cables/buses reales; oficios por radio; Cívica al abordar. |
| Bus (Metroplús y alimentadores) | `38-bus.js` | Simulador cenital de estación a estación por calles reales: pasajeros que esperan y suben validando la Cívica (bip; a veces sin saldo y recargan), puertas, semáforos, tráfico, horario, confort, asistente de carril. 35 rutas (MP1, MP2, O y 15 alimentadores). |
| Metro | `30-conduce.js` + `31-cabina.js` + `23-lado.js` | Metro y tranvía en vista panorámica 2D (relieve real en capas, laderas con barrios que se encienden de noche, calle con carros y gente bajo el viaducto, estaciones con techo) y cabina 1ª persona con **procedimiento real**: llave, selector de sentido, señal de salida, vigilante (hombre muerto), puertas por lado del andén, anuncio, botonera iluminada y **Escuela de conducción** (9 pasos). También 3ª persona/cine (WebGL). |
| Metrocable | `52-cableviaje.js` | Opera la línea: viento, péndulo de la cabina, tormentas, fotos en miradores; vista lateral o 3D. |
| Guía | `67-guia.js` | Aprende a usar el Metro: Cívica, cómo viajar, líneas, Cultura Metro, datos. |
| Historia en la ciudad | `37-trama.js` (+ ganchos en `36-libre.js`) | "La última vuelta" jugada en el mapa: 8 capítulos con pasos (hablar, ir, abordar una línea, bajarse en una estación, postal, orientar pasajeros, manejar) sobre la red real: Niquía → Madera (escuela) → metro a Acevedo → cable K a Santo Domingo → alimentador C6‑001 a Santa Rita → metro a Hospital → Metroplús a Parque Aranjuez → tranvía en San Antonio → hora pico (orientar) → Niquía → La Estrella. Personajes con nombre en el mapa, diálogos con voz opcional, título de capítulo, ⏩ para adelantar viajes. Al terminar cada módulo se vuelve a la ciudad en la estación de llegada. Progreso en `Save.d.trama`. |
| Historia clásica | `70-historia.js` | Los 11 capítulos con escenas pixeladas que llevan a cada módulo (siguen disponibles en el menú Historia). |
| La Red / Juntos / Arcade | `60-mapa.js`, `80-multi.js`, `40/45/50-*.js`, `32-volante.js` | Mapa‑gerencia; multijugador local (duelo, QR Wi‑Fi, servidor `server.mjs`); los puzles antiguos quedaron como "Arcade". |

**Mundo vivo:** `18-mundo.js` (reloj ×30/real/día/noche, clima por temporada y hora con semilla del día, fechas: aniversario 30/11, Alumbrados, Velitas, Novena, Navidad, Año Nuevo, Feria de las Flores, Silleteros, 20 de julio, 7 de agosto, Antioqueñidad, Amor y Amistad, Halloween, Madre, Semana Santa). `35-ciudad.js`: transporte real en movimiento con paradas, peatones con rumbo/paraguas/miedo/conversación, gente esperando el bus, vendedores ambulantes, tráfico en carriles reales con semáforos de 32 s, sombras por sol, faros, postes, ventanas encendidas.

**Arte:** `10-map.js` casillas de 16 px dibujadas por **manzanas/lotes** (tejados unidos por lote con tanques, aires, paneles, terrazas verdes; fachada sur con ventanas y toldos; sombras en capa aparte; barrios de ladrillo con 2–3 casas por casilla y techos de teja/plancha/eternit, ropa tendida; carros parqueados, árboles y bancas en andenes; avenidas con carriles, línea amarilla en calles locales y cebras solo en cruces reales), viaductos con rieles, andenes, torres de cable; `21-sprites.js` sprites cenitales con detalle (metro por carros con cabina, articulado con fuelle, alimentador, taxi con aviso, carros, motos, cabinas, peatones con cabeza/brazos/paraguas, carrito de vendedor); `22-gl.js` 3D low‑poly propio (WebGL 1; viaducto de concreto con balasto, rieles de acero y pretiles; sin edificios encima de la vía); `23-lado.js` panorámica por capas (cordillera y laderas con barrios de ladrillo y monte por ruido suave, en tira cacheada; luces de ventanas de noche; fachadas y árboles de primer plano anclados al mundo).

**Datos:** `src/data/red.js` (31 líneas, 222 paradas, 97 datos de línea, 58 de estación, 38 trivias; fuentes en `docs/FUENTES.md`), `rutas.js` (recorridos de bus por calles reales, A*), `lugares.js` (45 lugares reales con postal), `valle.js` (mapa).

**Pruebas:** `node tools/test.mjs 100` → selfTest (datos, solubilidad, rutas) + partidas automáticas en todos los modos + recorrido de pantallas. Última corrida: ver Historial v0.4.0. El bot también vive en el menú (🤖).

**Publicado:** https://juanfeliperico369-stack.github.io/MetroZero/ (rama `gh-pages`; **v0.10.0 verificada el 2026-11-17**: carga con la CSP activa, service worker con caché `el-metro-v0.10.0-99755ed9`, sin conexión, instalable, 0 errores de consola). APK: `/el-metro.apk` (versionCode 10, **2,0 MB**).

## Carpeta de arte (`arte/`, 2026-11-17)
Investigación visual y guía de producción para el arte definitivo:
- biblia de estilo, 32 referencias de juegos analizadas (incluye los 4 reels del autor), identidad visual de Medellín y su transporte, historia del Metro y de la ciudad con fuentes, folclor y calendario de fiestas, y diseño de mundo abierto + arcade;
- **guía única de prompts** (`06-guia-unica-ia.md`) para **dos IA**: Gemini Nano Banana (encargos G‑) y ChatGPT (encargos C‑). Midjourney salió del plan: sus panorámicas, ambientes de fiesta y conceptos pasaron a Gemini, y las texturas y la portada sin título a ChatGPT. La guía trae **misión, visión, estado**, la dirección de arte y **la bitácora completa como Anexo A** (sincronizada por `tools/arte.mjs`, que también genera `arte/CONTEXTO-IA.md` para subir como conocimiento a un Gem de Gemini o a un Proyecto de ChatGPT);
- **Protocolo para toda IA** (`arte/PROTOCOLO-IA.md`, fuente única), en 7 pasos:
  1. leer TODO;
  2. reflexionar;
  3. responder el cuestionario de comprensión;
  4. probar en pequeño;
  5. auto‑ajustarse guardando “Reglas aprendidas” en sus propias instrucciones;
  6. hacer solo su parte con precisión;
  7. entregar y registrar.

  Va al inicio de la guía única (sincronizado), en el Bloque 1 (00), en los roles (el cuestionario es obligatorio antes del primer encargo), en `CONTEXTO-IA.md` y en `AGENTS.md`, `CLAUDE.md` y `GEMINI.md` (raíz, generados), que los agentes de código leen solos.
- **Documento único compilado** `dist/EL-METRO-TODO.md` (~950 KB): protocolo, léeme, guía, skills, plan, bitácora, toda la investigación de arte, galería y el **código fuente completo** del juego (60 archivos). El mapa binario `valle.js` solo va descrito. Lo genera `node tools/todo.mjs`.
- **Archivo único** `node tools/todo.mjs` → `dist/El-Metro-TODO.html` (~1,6 MB):
  - incluye el **juego jugable comprimido adentro** (▶ Jugar), la guía única, las skills, el plan, la bitácora, toda la carpeta de arte y la galería;
  - desde ahí se descargan `TODO.md` (todo el texto para IA), `CONTEXTO-IA.md`, `SKILLS-IA.md` y el juego suelto;
  - plantilla en `tools/todo-plantilla.html`; publicado en la raíz de GitHub Pages.
- **Skills del proyecto** (formato abierto Agent Skills, `SKILL.md`) en `.agents/skills/`, que leen Codex y Antigravity; `tools/skills.mjs` las copia a `.claude/skills/` para Claude Code y arma `arte/SKILLS-IA.md` para los Gems y Proyectos.
  - Tres propias: `el-metro-desarrollo` (código, pruebas y publicación), `el-metro-arte` (dirección de arte, encargos e integración) y `medellin-fiel` (relieve, estructuras e isométrica 2:1).
  - Tres oficiales de [anthropics/skills](https://github.com/anthropics/skills) (Apache‑2.0, commit `e4bb5d9`): `frontend-design`, `webapp-testing` y `skill-creator`.
  - Plugins de Claude recomendados: image-generation, playwright, Android Emulator QA y Unity (opcional).
  - La guía única las incluye (Bloque 6 y sección 13 del contexto).
- **Fase 1b del plan · Medellín fiel e isométrica:** relieve de 30 m, alturas de edificios por casilla, viaducto, estaciones y cables medidos, vista dimétrica 2:1 procedural y repintado con IA (G‑100) de zonas héroe. Referencias: Isometric NYC, Tiny Barcelona, Madrid, València y Málaga, CDMX, Buenos Aires, isometriccities.com y tinyworlds (detalle en `docs/PLAN.md`);
- 71 fotos de referencia con licencia libre, enlazadas desde Openverse con autor y licencia (`galeria.md`/`galeria.json`). Las descargas directas desde Wikimedia y Flickr están bloqueadas en la nube;
- `node tools/arte.mjs` genera `arte/index.html`: una página con todo, botones de copiar en los prompts, muestras de color y galería. Publicada en `/arte/` de GitHub Pages.

**Siguiente paso:** cuando el autor traiga el arte (estructura en `arte/08-entregas-e-integracion.md`), limpiar el magenta, cuantizar a la paleta, armar atlas y conectarlos en `10-map.js`, `21-sprites.js`, `23-lado.js`, `31-cabina.js` y `37-trama.js`, siempre con respaldo procedural.

## Historial
### v0.10.0 (2026-11-17) — valle completo, calendario real y cruce con EnCicla
Pedido del autor: “haz lo que puedas, mejóralo todo” (sobre la auditoría), y “audita Juega EnCicla, toma fragmentos, los huevos de pascua y las mejoras, y prepara la próxima revolución”.
1. **Mapa (hoja de ruta M1–M6 de la auditoría, todo medido con `tools/auditoria-mapa.mjs`):**
   - **Ajustes del mapa base** en `src/data/ajustes.js` (171 KB), generados por `tools/mapa_ajustes.mjs` y aplicados al cargar (`MAP.ajustes`):
     - 86.642 casillas de vía ganan nombre de calle y 205 barrios aproximados llenan los municipios sin capa oficial, con datos de Juega EnCicla v1.2 (OpenStreetMap vía Overture).
     - **Casas con barrio:** Bello pasa de 1 a 59 %, Girardota de 0 a 99 %, Barbosa de 0 a 98 % y Caldas y La Estrella de 0 y 4 a 83 %.
     - **Vías con nombre:** Medellín pasa de 63 a 80 %, Itagüí de 18 a 78 % y Bello de 11 a 45 %.
     - **Río:** 88 puentes donde una vía cortaba el cauce (69 cortes → 0) y 1.339 esquinas del relieve quemadas con regresión isotónica (37 tramos que subían → 0).
     - 69 casillas de casa pasan a calle bajo el tranvía de Ayacucho (24 % del trazo sobre casas → 0 %).
     - Se quitan las 32 escaleras sueltas que no conectaban con nada.
     - **Patio‑taller del Metro en Bello** con balasto y vías, y talleres del antiguo Ferrocarril de Antioquia, ambos de OpenStreetMap.
   - **Huellas de estación (`MAP.estaciones`):** andén techado orientado con la línea y la franja del color de cada línea.
     - Medidas: metro 140 × 36 m, tranvía 44 × 16 m, cable 60 × 40 m.
     - Las 49 estaciones tienen techo; ninguna queda sobre una casa.
   - **Rótulos:**
     - un nombre extra no repite el oficial del mismo trozo;
     - patio y talleres van con ■ en azul.
2. **Arreglos rápidos de la auditoría:**
   - **Memoria:** la capa de luces de cada trozo se crea solo de noche, y la caché depende de la memoria del equipo (16, 28 o 40 trozos).
   - **Sin tirón al arrancar:** cada cuadro construye trozos por 10 ms como máximo (mínimo uno); el resto se pinta liso un instante.
   - **Resultado:** con 0 estrellas dice “Llegaste, sin estrellas” y da un consejo.
   - **Accesibilidad:** nombres para los botones de íconos, botones de 44 px, letra de 12 px y avisos en `aria-live`.
   - **Seguridad:** el código de invitación se descomprime con tope de 64 KB.
3. **Calendario real, de Juega EnCicla:**
   - `festivo()` cubre los festivos de Colombia (Ley Emiliani y Semana Santa).
   - **Horario del Metro corregido:** antes abría a las 7 los domingos y no conocía los festivos. Ahora va de lunes a sábado de 4:30 a. m. a 11 p. m., y los domingos y festivos de 5 a. m. a 10 p. m.
   - **Fechas:** Feria de las Flores (10 días desde el primer viernes de agosto), Fiesta del Libro, Día del Niño, Día del Padre y ciclovía.
4. **EnCicla en Ciudad Libre** (`src/data/encicla.js`, 133 estaciones, de `tools/encicla_datos.mjs`):
   - **Anclajes:** azules con postes verdes y bicis.
   - **Préstamo:** con el horario de EnCicla y 60 minutos de juego; se devuelve en cualquier anclaje.
   - **Frases:** al prestar habla un personaje de EnCicla; al devolver lejos se oye “Nadie aplaude al anfitrión, pero todos llegan.”
   - **Logros nuevos:** *Metro + bici* y *Ciclista secreto* (tres timbrazos debajo de una estación del metro, el espejo del Maquinista secreto de EnCicla).
   - **Postal** “Metro + EnCicla” y enlace al juego hermano en los créditos.
   - Las medallas 21 y 22 quedan encargadas a ChatGPT (C‑12). Mientras llegan, la libreta usa emoji.
5. **Documentos:**
   - auditoría de Juega EnCicla con ideas para su IA: `docs/auditorias/2026-11-17-auditoria-encicla-v1.2.md`;
   - plan de la próxima revolución: `docs/REVOLUCION.md`;
   - actualización de la auditoría del mapa.
6. **Pruebas:**
   - el autotest suma el calendario (festivos de 2026 y horarios del Metro y de EnCicla), los ajustes del mapa (barrio en Bello, nombres nuevos, 49 huellas) y los anclajes de EnCicla;
   - 100 partidas, 0 errores.
7. **Reglas aprendidas:**
   - los dos juegos comparten cuadrícula y relieve: cualquier corrección del mapa se mide una vez y sirve dos veces;
   - el arte de logros nuevos se encarga a ChatGPT; el código solo pone el respaldo.

### Auditoría de v0.9.0 (2026-11-17) — juego y mapa medidos
Pedido del autor: “audita el videojuego, dame ideas y sugerencias y, en especial, analiza el mapa para seguirlo mejorando después”. No cambia el juego.
1. **Informe:** `docs/auditorias/2026-11-17-auditoria-juego-y-mapa.md`. Trae rendimiento, balance, código, seguridad, accesibilidad, el mapa a fondo con cuatro láminas, la hoja de ruta del mapa (M1–M12, cada paso con su meta medible) y 14 ideas.
2. **Herramienta nueva, `tools/auditoria-mapa.mjs`:** mide el mapa con el propio juego y dibuja las láminas. Sus cifras son los criterios de aceptación de cada mejora del mapa.
3. **Hallazgos principales:**
   - **Memoria:** la caché del mapa puede ocupar ~80 MB de imagen (40 trozos × 2 lienzos de 512²).
   - **Rendimiento:** la panorámica lateral satura el hilo principal, y Ciudad Libre y el bus se congelan 0,2–0,3 s al arrancar.
   - **Resultado incoherente:** el viaje en Metrocable se “gana” con puntaje negativo y dice “¡Bien hecho!”.
   - **Accesibilidad:** el botón 🏃 de Ciudad Libre no tiene nombre y no hay región `aria-live`.
   - **Seguridad:** las invitaciones se descomprimen sin tope.
   - **Mapa:**
     - las 49 estaciones no tienen huella y dos caen sobre edificios;
     - el río se corta 69 veces y sube en 37 tramos (hasta 27 m en Copacabana);
     - las quebradas ocupan 29,4 km², con 2.266 manchones de agua;
     - el tranvía va en un 24 % sobre casas;
     - fuera de Medellín e Itagüí casi no hay barrios (Bello 1 %), y fuera de Medellín pocas calles tienen nombre (4–18 %).
4. **Regla aprendida:** el bot sirve para encontrar errores, no para balancear. El piloto automático del bus y de “Al volante” no intenta ganar. Para balancear hacen falta datos de jugadores.

### v0.9.0 (2026-11-17) — Maqueta 2:1 y álbum de postales
Pedido del autor: “continúa desarrollando y mejorando, termina lo pendiente y lo olvidado”.
1. **Maqueta 2:1 (`src/js/24-iso.js`), en La Red con el botón “⬢ Maqueta 2:1”:** el valle real en proyección dimétrica.
   - Se dibuja por columnas de adelante hacia atrás con búfer de altura: relieve real con sombreado, calles, río, parques, casas con techos de teja o plancha y edificios con su altura (con hileras de ventanas al acercarse).
   - Las líneas van sobre el relieve: el metro en viaducto, los cables por encima de la loma. Hay estaciones y nombres de barrios.
   - **Giro de 90°**, arrastre y pellizco.
   - Rendimiento: se dibuja a resolución CSS en caché (24–64 ms en el banco), solo al soltar el dedo; si un dibujo pasa de 70 ms, baja la resolución sola.
   - Un salto rápido por bloques de 640 m evita calcular lo que no asoma.
2. **Álbum de postales (`src/js/68-album.js`), botón “📷 Álbum” en Elige tu viaje.** Esto estaba olvidado: las postales se tomaban, pero no había dónde verlas.
   - 43 lugares reales, cada uno con **vista aérea sacada del propio mapa** (con rótulos) o su ilustración (Comuna 13, Biblioteca España, Plaza Botero y Palacio de la Cultura).
   - **5 especiales:** Parque Arví y Homenaje a Gardel (bajarse en su estación en Ciudad Libre), Silleteros, Alumbrados y Velitas (jugar en esas fechas).
   - Usa la misma lista `Save.d.fotos` (el guardado no cambia).
3. **Cartel de la fiesta del día** con su ilustración arriba de las misiones (Alumbrados, Feria de las Flores y Velitas). Con esto se usan las 5 ilustraciones que estaban incluidas y no aparecían en ninguna parte.
4. **Pruebas:**
   - el autotest suma el álbum (arte y datos de las 48 postales) y la maqueta (la proyección va y vuelve con los 4 giros; un dibujo de prueba sale con 95 % de ciudad);
   - 100 partidas, 0 errores, 0 de consola.
5. **APK solo con el juego:** desde v0.6.0 la APK metía también los documentos del proyecto (El-Metro-TODO.html y EL-METRO-TODO.md), la imagen para redes y el servidor local. Ahora `android/app/build.gradle.kts` los excluye y la APK pasa de 4,9 a 1,9 MB.
6. **Regla aprendida:** al meter un comentario en una línea de código compacta, usar `/* … */`, nunca `//`: un `//` anuló el resto de una línea y solo lo atrapó la verificación de sintaxis.

### v0.8.0 (2026-11-17) — identidad del Metro, seguridad y código limpio
Pedido del autor: “cambia la estética de revista, usa los colores del metro y crea una interfaz de inicio más original; quita notas innecesarias del estilo revista; pule el código; verifica su seguridad y déjalo sin rastro de uso de IA”.
1. **Diseño (`src/style.css` reescrita, mismas clases):**
   - paleta: noche del valle `#0F2238`, concreto `#E8ECEF`, andén blanco, tinta `#13253A` y los colores de cada línea;
   - **franja de las 11 líneas** bajo las barras;
   - botones en píldora, paneles redondeados y nada de bordes negros gruesos ni sombras duras;
   - tablero de anuncios con texto ámbar como el de las estaciones.
2. **Inicio original:**
   - la ilustración del valle arriba, con el título y el estado del servicio (“En servicio, 18:18” o “Cerrado, abre a las 4:30”);
   - el **menú es una línea de metro**: Jugar, La última vuelta, Aprende a usar el Metro y Jugar juntos son estaciones de colores sobre el trazo;
   - **un tren viaja a la estación que se toca** (respeta “reducir movimiento”).
3. **Elige tu viaje:** cada modo es una fila con el color de su línea: ícono en una estación, nombre, descripción y estrellas.
   - Se quitaron las notas de revista: “La revista que se mueve”, “Est. 01…”, el lema en cursiva, el pie con sellos, “Estética: revista EMSAY” en créditos y la etiqueta del bot.
   - El tema por defecto pasa de “revista” a **“metro”**; las partidas guardadas con “revista” se leen como “metro”.
4. **Seguridad:**
   - los mensajes del modo Juntos se validan por tipo: nombres limpios y acotados, modo y nivel existentes, acciones primitivas, sin claves `__proto__`, resultados con solo puntaje, estrellas y victoria;
   - importar partidas descarta claves que cambian prototipos;
   - **CSP** en el HTML: sin conexiones externas, sin objetos ni marcos y sin `base` ni formularios;
   - `no-referrer`.
   - Android revisado: solo carga sus archivos, los enlaces externos van al navegador, el acceso a archivos está apagado y los nombres de archivo se limpian.
   - **Pendiente del autor:** la APK se firma con la clave de desarrollo que está en el repositorio. Con ella, cualquiera podría firmar una “actualización”. Hay que crear una clave de publicación fuera del repositorio; las instalaciones actuales tendrían que reinstalar una vez.
5. **Código:**
   - la versión publicada se compila **sin comentarios** (`tools/build.mjs`, solo líneas completas de comentario);
   - sin menciones de herramientas de IA en `src/`, en las herramientas del juego ni en Android;
   - carpetas de arte neutras: `arte/entregas/laminas` y `arte/entregas/vectorial`;
   - índice de vías renombrado (`rIdx`) para no chocar con otra variable.
6. **Pruebas:**
   - el autotest suma pruebas de seguridad;
   - 100 partidas, 0 errores, 0 de consola (con la CSP activa);
   - pruebas maliciosas a mano: importar con `__proto__` y mensajes de red malformados, todas bien.

### v0.7.0 (2026-11-17) — Medellín reconocible
Pedido del autor: “dibuja bien el mapa, dale vida, que sea preciso en ubicaciones y zonas; los peatonales están desordenados y sin sentido, lo mismo los barrios y la división de las casas; el corazón es reconocer cada calle, cada zona, cada barrio”.

1. **Diagnóstico medido:** cruzando el mapa con las **manzanas catastrales** de Medellín, entre el **88 y el 97 % de las casillas “andén” caían dentro de manzanas**. No eran andenes: eran lotes construidos que la fuente original (Overture/OSM) no marcó. Por eso se pintaba adoquín donde hay casas.
2. **Datos oficiales:**
   - `tools/ciudad_descarga.py` baja de ArcGIS Online, una vez, las capas abiertas de la Alcaldía de Medellín: barrios, manzanas, malla vial 2026, jerarquía vial, espacio público y 312.716 lotes (solo centroide y área). También los barrios de Itagüí, Envigado y Sabaneta.
   - `tools/ciudad_datos.py` genera `src/data/ciudad.js` (329 KB) **sin tocar el mapa base**:
     - **parche** de 89.446 casillas, que se aplica al cargar: andén dentro de manzana → casa o edificio según el tamaño de sus lotes; espacio público → parque o plaza. Fuera de Medellín se usa la regla medida en Medellín. No se tocan las plazas a ≤ 60 m de cada estación de la red ni los lugares emblemáticos;
     - **barrios** en una grilla de 80 m;
     - **nombre por casilla de vía**: dos capas, nomenclatura y nombre popular, con código predictivo;
     - **lotes por casilla construida** (2 bits);
     - **656 lugares** con nombre.
3. **En el juego (`10-map.js`):**
   - `MAP.ciudad()` decodifica todo al cargar (+~150 ms);
   - `MAP.barrioAt`, `MAP.calleAt` y `MAP.lotT`;
   - `MAP.drawLabels`: calles rotuladas siguiendo su dirección (nombres populares en mayúscula), parques y plazas, y barrios en mayúsculas espaciadas a media distancia; evita que se encimen.
   - Se usa en Ciudad Libre, en el simulador de bus y en La Red.
   - **HUD con el barrio** y **letrero** al entrar a otra calle o barrio (Ciudad Libre).
4. **Dibujo:**
   - **andén con bordillo** dentro de cada casilla de vía (calle 3 px ≈ 4 m, avenida 2 px; la autopista solo berma);
   - **casas con fachada hacia su calle** (sur, este, oeste o norte), divididas según los lotes catastrales;
   - techos de teja, eternit o **terraza paisa**: tanque, ropa tendida, columnas con varilla “para el segundo piso”, matas y, de vez en cuando, un perro;
   - patios interiores de manzana;
   - **peatonales de adoquín trabado** y **plazas de losas con franjas de ladrillo**, carritos con sombrilla y bancas con farol;
   - los lugares emblemáticos ya no son rectángulos planos: solo su ícono (iglesia, estadio, pista, rocas de la Biblioteca España) y su nombre.
5. **Atribución:** la licencia abierta del Catastro exige citar y declarar las transformaciones. Va en créditos, en La Red y en `docs/FUENTES.md`.
6. **Pruebas:**
   - el autotest verifica el parche, los 502 barrios y los 2.438 nombres, además de casos reales: Parque Berrío en La Candelaria; Carrera 50, Carrera 80, Calle 67 y Sistema Vial del Río junto a sus estaciones;
   - 100 partidas, 0 errores; ~15 ms por trozo, igual que antes;
   - capturas en Niquía, Parque Berrío, San Antonio, Santo Domingo, Prado, Floresta, Estadio, Manrique, Bello, Madera e Itagüí.
7. **Pendiente:**
   - barrios de **Bello** (y del norte y el sur del valle): no se encontró capa abierta, y Nominatim respondió “429, demasiadas solicitudes” desde la nube;
   - anchos reales de calle por casilla (la malla trae el ancho);
   - casillas G‑60 a G‑63 de Gemini en un acercamiento.

### v0.6.0 (2026-11-17) — el arte llega a la ciudad
1. **Entregas verificadas y ordenadas** en `arte/entregas/` (ver `INVENTARIO.md`):
   - 20 láminas de Gemini con el nombre de su encargo;
   - 92 SVG de ChatGPT recuperados de su documento maestro;
   - sus 8 scripts regeneran los vehículos **idénticos byte a byte** (31 de 33);
   - miniaturas de las texturas.
   - Se corrigieron afirmaciones: no existió una v0.5.1; la **Línea O es de buses eléctricos** por la 80 (el Metro de la 80 será la **Línea E, rosada**); el código propuesto por Gemini en `src/data/` se habría borrado al cargar.
2. **`tools/arte_juego.py` → `src/data/arte.js`:**
   - recorta las láminas por segmentación del fondo magenta, quita el fondo sin tocar los rosados interiores y reduce a WebP;
   - minifica los SVG.
   - La lista con su uso queda en `arte/entregas/USO-EN-EL-JUEGO.md`.
3. **`Atlas` (`19-atlas.js`):** `has`, `url`, `img`, `tag`, `ico`, `retrato` (gesto alegre, triste o neutro según la frase), `fiesta` (adornos según el calendario) y `check` (autotest).
4. **En el juego:**
   - portada C‑40; íconos C‑10 en las tarjetas de modos; íconos C‑11 en la cabina y en Ciudad Libre;
   - medallas C‑12 y **2 logros nuevos** (Feria de las Flores y Alumbrados);
   - adornos C‑50 en la portada durante las fiestas;
   - pantalla C‑41 en el menú de historia;
   - **retratos** de Rosalba, la nieta, Don Efraín, Doña Marleny, Wílmar, la agente y el pasajero en los diálogos;
   - **tarjeta ilustrada por capítulo**: panorama nocturno, ladera al atardecer, aguacero, tango y Gardel, centro isométrico, panorama de día, Rosalba en el andén y la portada.
5. **Mapa cenital (`10-map.js`) rediseñado** tras la queja del autor (“parecía un parqueadero”):
   - cada casilla de vía se clasifica como tramo vertical, tramo horizontal o cruce, midiendo solo con vías **del mismo tipo** (en los datos, autopista, avenida y viaducto vienen pegados);
   - un cruce solo se marca si llega una vía transversal;
   - calles con una línea amarilla; avenidas con **separador verde y árboles** (algunos guayacanes); autopista con **barrera de concreto**; calzadas cada dos casillas en franjas muy anchas;
   - **cebras solo a la entrada de los cruces**;
   - puentes y viaducto como losa de concreto; río con **muros de canal** y brillos sueltos (sin rayas); quebradas con orilla verde;
   - **escaleras** orientadas por la pendiente real, con baranda; **ciclorrutas** como carril verde sobre andén;
   - andenes y plazas más sutiles; techos más variados (menos tanques);
   - suavizado al alejar (sin titileo).
   - Mismo rendimiento: ~15 ms por trozo.
6. **Fidelidad medida contra OpenStreetMap** (`tools/osm-ventanas.mjs` + `tools/osm_comparar.py`) en centro, Niquía y Santo Domingo:
   - 98–100 % de las calles reales a ≤ 20 m de una vía del juego; 99,5–99,9 % de las vías del juego existen; 457 de 457 tramos con nombre.
   - **No es exacto:** anchos (todo mide 20 m), curvas en escalera, glorietas, edificios (procedurales) y alturas (por comuna).
7. **Servidor local (`tools/server.mjs`):**
   - se confirmó la caída de la auditoría de ChatGPT (`GET /%E0%A4%A` tumbaba el proceso) y se corrigió;
   - además: rutas resueltas dentro de la carpeta, salas de 4, tramas enmascaradas y acotadas.
   - `tools/test-servidor.mjs` hace 16 comprobaciones (con el servidor viejo fallan 11) y corre dentro de `test.mjs`.
8. **Pruebas:**
   - autotest con 78 piezas de arte verificadas; 100 partidas, 0 errores, 0 de consola;
   - capturas de portada, modos, logros, historia, tarjetas y diálogo;
   - banco del mapa en 8 sitios reales a 3 escalas.
   - Un error que el bot no veía (un comentario que anulaba la tarjeta del capítulo) salió en las capturas y se corrigió.

### v0.5.0 (2026-11-17) — la historia se juega dentro de la ciudad
1. Nuevo `37-trama.js`: motor de pasos (hablar, ir, abordar, bajar, foto, orientar, módulo) con datos validados por el autotest (`Trama.check`): estaciones, líneas, niveles y postales deben existir.
2. Personajes en el mapa (Rosalba, Don Efraín, Doña Marleny, Wílmar, agente de tránsito, pasajeros con ❓) con nombre y marcador; conversación en caja inferior con voz opcional; preguntas de orientación de rutas reales (A→K, B→J, T→H, T→M, A→P, A→K→L…).
3. Módulos encadenados: "¡Vamos!" lanza el metro/cable/bus/tranvía y al terminar vuelve a Ciudad Libre en la estación de llegada (`Trama.place`), avanzando el capítulo.
4. Ciudad Libre: barra de capítulo con distancia, flecha y punto en el minimapa (`st.goal`), botón ⏩ (×5 al viajar o esperar en una estación), preferencia de línea al abordar en estaciones compartidas (`Ciudad.atHub(..., pref)`), los oficios se pausan durante la historia.
5. Panorámica: paleta de día tipo ilustración (cordillera azul, cerros intermedios, suelo verde), capa intermedia `R.inter` para escalonar siluetas, sin "ruido" de casas en la cordillera de día (solo luces de noche).
6. Menú Historia: "Nuevo · la historia en la ciudad" (empezar/seguir/reiniciar) sobre los capítulos clásicos.
7. Pruebas: autotest con 8 capítulos validados; 100 partidas, 0 errores, 0 de consola, todas las capturas; prueba guiada en Chromium (hablar → manejar → volver a Madera; abordar en Madera con ⏩ y bajarse en Acevedo).

### v0.4.0 (2026-11-17) — ciudad de verdad, cabina real, laderas
1. Ciudad cenital redibujada por lotes y manzanas (`10-map.js`): tejados unidos, fachadas, sombras, tanques, barrios de ladrillo variados, carros parqueados, árboles de andén, carriles en avenidas, cebras solo en cruces.
2. `31-cabina.js`: procedimiento de cabina (llave → sentido → señal → tracción; vigilante cada 25–40 s; puertas del lado correcto según el andén; anuncio) con botonera iluminada y Escuela de conducción de 9 pasos (`A:0-2#escuela`).
3. 3D: sin edificios bajo/encima del viaducto (`G3.railMask`), tablero de concreto con balasto, rieles claros y pretiles.
4. Panorámica: laderas con barrios (comunas) y monte con ruido de valor, filo iluminado y bruma; de noche las laderas se llenan de luces; fachadas con ventanas/toldos y árboles de primer plano anclados al mundo (antes "saltaban"); título de estación más abajo en horizontal.
5. Bus: validación Cívica al subir (bip, pasajeros sin saldo que recargan), pasajes en el HUD y en el resumen.
6. **Corrección importante:** los buses largos se trababan contra esquinas de manzana (casillas de 20 m) al girar y el piloto automático no avanzaba; ahora el corredor de la ruta (±7 m) es transitable (`st.lane` en `38-bus.js`, usado por `Libre.drive`).
7. Ciudad: perros callejeros y paseados con correa (`Spr.dog`), ladran cuando un vehículo los asusta; no son clientes de taxi.
8. Pruebas: 100 partidas (0 errores) + 60 partidas con la versión final (0 errores, 0 de consola). `tools/test.mjs` reintenta capturas lentas (SwiftShader tarda en la primera captura de cada modo).

### v0.3.0 (2026-11-17) — rediseño por retroalimentación del autor
1. Se abandona el enfoque de minijuegos: el menú ahora son módulos de simulación sobre el mapa; los puzles pasan a "Arcade".
2. Nuevo `38-bus.js` (simulador cenital de Metroplús/alimentadores) con pasajeros que esperan y abordan, puertas, horario, paradas perdidas, confort, semáforos, choques; rutas se "abren" al completarse.
3. Metro: vista panorámica 2D por defecto (recuerda la última vista), cabina rediseñada, diagrama de línea, otros trenes en la vía, estaciones con techo/letrero/gente, calle con carros y peatones y fachadas de primer plano.
4. Sprites nuevos (`21-sprites.js`), cebras, vendedores, Cívica al abordar, guía educativa, reloj configurable.
5. Correcciones: `#gctl` ocupa toda la pantalla (barras de misión visibles), luces de ventanas cacheadas por trozo, bucle congelable para capturas, pendientes limitadas para buses.
### v0.2.0 (2026-11-16)
Ciudad Libre, Al volante 3D, Metrocable viaje, 3D WebGL, vista lateral, mundo (reloj/clima/fechas), paleta oficial de líneas, pedales/inclinar.
### v0.1.0 (2026-11-16)
Base: HTML único, mapa real, red completa, puzles (Despacho, Alimentadores, Metroplús, Cable), La Red, historia, misiones/logros, multijugador local, APK, PWA, bot.

## Qué falta (prioridad)
0. **Medellín fiel (Fase 1b):**
   - **capa vectorial de OpenStreetMap**: hecha en v1.1.0 (ejes de vía con su ancho, curvas y nombres).
   - **huellas reales de edificios** y usos del suelo: hechas en v1.2.0.
   - Sigue: pisos oficiales para todo Medellín (la capa abierta solo trae tres comunas); color de techo por edificio; el Orquideorama y la celosía dorada de la Plaza de la Libertad; armar los trozos de lejos en un Web Worker (hoy ~140 ms en la zona más densa).
   - estructuras (viaducto, estaciones, cables) y la **Maqueta 2:1**.
   - Hay que decidir cuánto peso aceptar (ver `docs/auditorias/2026-11-17-fidelidad-mapa-osm.md`).
   - El extracto de OSM (Geofabrik) está bloqueado desde la nube: procesarlo en el PC del autor o en una GitHub Action.
0. **Hoja de ruta del mapa medida (auditoría del 17‑nov): M1–M6 hechos en v0.10.0.** Siguiente: M7 (quebradas a su tamaño). Plan grande en `docs/REVOLUCION.md`.
0. **Hoja de ruta original del mapa (auditoría del 17‑nov):**
   - M1–M6 en una sola sesión: estaciones con huella, río continuo y que siempre baja, tranvía por su calle, patio‑taller de Bello y escaleras con sentido;
   - luego M7 (quebradas a su tamaño);
   - luego M8 y M9 (nombres y barrios fuera de Medellín).
   - Metas y fuentes en `docs/auditorias/2026-11-17-auditoria-juego-y-mapa.md`. Comprobar con `node tools/auditoria-mapa.mjs`.
   - **Arreglos rápidos del juego** del mismo informe: memoria del mapa, arranque sin tirón, resultado coherente con 0 estrellas, accesibilidad en juego y tope a las invitaciones.
0a. **Maqueta 2:1: hecha en v0.9.0.** Siguiente: usarla también en Ciudad Libre como vista opcional y pintarla con el encargo G‑100.
0b. **Arte, fase 2:**
   - estaciones y vehículos de perfil de Gemini (G‑20 a G‑37) en la panorámica;
   - consolas C‑20/C‑21 en la cabina; señalética C‑30;
   - casillas G‑60 a G‑63 en un acercamiento de Ciudad Libre;
   - variantes de ladera G‑50 a G‑55 en el Metrocable.
   - Pedir a ChatGPT el ZIP con las texturas de 1024 px y a Gemini la ladera de día (G‑40).
0c. **Firma de la APK:** hoy se firma con la clave de desarrollo del repositorio (lo señaló la auditoría). Cambiarla impide actualizar las APK instaladas: lo decide el autor.
1. **Arte "real":** sprites y tiles hechos a mano o generados por IA (ver `arte/06-guia-unica-ia.md`), fondos pintados para la panorámica (cerros, Alumbrados), cabina del metro con foto‑referencia, portada/compartir ilustrados.
2. **Bus:** interiores en parada (cámara que se acerca), pasajeros con destinos, cobro con Cívica, paradas intermedias reales de Metroplús (en la mediana), pico y placa/hora pico, 3D opcional dentro del simulador.
3. **Metro:** señales en la vía (ATP real), anuncios de voz grabados, interior del tren (pasajeros), tramos nocturnos con Alumbrados, cables desde el metro, escuela también para tranvía (pantógrafo, señales de tranvía).
4. **Ciudad Libre / historia:** sesión 2 de la historia (Alumbrados, cable Arví, línea J y Comuna 13, Metro de la 80), escenas de corte con los personajes, más NPC (policía de tránsito, ciclistas EnCicla), interiores de estación, retos de tiempo, cooperativo.
5. **Datos:** alimentadores del sur (Itagüí, Envigado, Sabaneta, Bello) y paraderos exactos; estaciones de Metroplús en la mediana con sus accesos.
6. **Técnico:** trozos del mapa en Web Worker (hoy ~50 ms por trozo de 640 m al entrar en zona nueva), probar en celulares reales (rendimiento 3D y cenital, WebRTC), modo Bluetooth/“Cerca” nativo en el APK, lector QR JS para iPhone, sonido de motor por vehículo, música por módulo.

## 22‑dic‑2026 · Estabilizar
- La rama `claude/dazzling-heisenberg-k1rjyd` une `main` y `ccr-2a67f935-oat714` (3.18.0). Las dos ediciones compilan; `node tools/test.mjs 10`: 0 errores.
- Skill común `plan-vivo-y-relevo` en `.claude/skills/` y `.agents/skills/` (con `INSTALAR.md`), también en los repos hermanos.
- Sigue: fase B de `docs/PLAN-FASES.md`.

## 22‑dic‑2026 · Fase 0 del ecosistema
- La 3.18.0 (calendario real, primer viaje y Edición Claude) unida a `main` con los PR #32 a #36 y las skills compartidas. `node tools/test.mjs 100`: 0 errores. Relevo común: `motorcity/docs/RELEVO-ECOSISTEMA-22DIC.md`.

## 25‑dic‑2026 · La 3.18.0, publicada
- Web Original en la raíz de `gh-pages`, Edición Claude en `/edicion-claude/` y las APK de las dos en la release `v3.18.0`. Las dos páginas abren sin errores. `/3d/` no se tocó.
- En `main` desde el PR #39. La sección EnCicla quedó avisada de lo que falta del PR #43 de BicicletasUno.
