# Juego (área F) y lógica (área G)

Versión 5.0.0.

## Cómo se hizo (léalo antes de la tabla)
**No jugué los cien niveles a mano.** Un robot del proyecto los ganó los 100 (12 de ellos con trampa). Las marcas de la tabla salen de: los datos de cada nivel, mediciones de caminatas y de lo que vi jugando unos pocos. «Sin marca» quiere decir «no encontré motivo», **no** «lo probé y es divertido».

Reparto: a pie 12, metro 14, despacho 10, armar cable 6, alimentadores 8, bus 7, cable en viaje 6, tranvía 5, carrera 8, Metroplús 7, gestor 11, al volante 4, operación 2.
Marcas: sin marca 84, débil 9, sin probar 4, injusto 2, repetido 1.

## Modos: qué decide el jugador, qué aprende, cuándo se aburre (opinión)
| Modo | Decide | Aprende | Se aburre cuando |
|---|---|---|---|
| Metro / tranvía | cuándo acelerar y frenar, puertas | estaciones y orden | entre estaciones, tras 3 recorridos |
| Bus / al volante | carril, paradas, giros | rutas y barrios | la calle se repite |
| Despacho | qué tren va a qué vía | ritmo de una red | sube solo la velocidad |
| Alimentadores / armar cable | orden y conexiones | poco de la ciudad | al entender el truco |
| Metroplús | semáforos | prioridad del bus | tableros parecidos |
| Cable en viaje | velocidad según el viento | operación | pronto: hay poco que hacer |
| Gestor | rutas y plata | planear una red | si no entiende por qué pierde |
| A pie / Ciudad Libre | a dónde ir | la geografía | en caminatas largas |
| Carrera | saltar, agacharse | casi nada del valle | pronto |

**¿Es divertido?** A ratos: la historia empuja más que las mecánicas. **¿Para quién?** Gente del valle, curiosos del transporte, familias, visitantes. **¿Por qué volvería mañana?** Hoy, por la historia y «Tu red» (sigue trabajando sin usted); al acabar los 100 niveles hay pocas razones.

## Economía y abusos
- En la página existe «Abrir todo» gratis: las cien piezas y niveles no cuestan nada.
- El guardado se puede editar (billetera, compras).
- En «Tu red» los ingresos corren sin jugar (hasta 8 horas); no probé si adelantar el reloj los multiplica (sospecha).

## Lógica y verosimilitud
Las líneas A, B, T, los cables, sus colores y el orden de estaciones los lee el juego de `src/data/red.js`; los que revisé coinciden. La prueba del proyecto cuenta 31 líneas y 159 estaciones sin avisos (eso mide coherencia interna, no verdad). El tranvía sobre llantas con riel central es correcto. Las velocidades de arranque vistas (metro 82 km/h, tranvía 41, cable 18) son creíbles. El reloj del juego (~3:00) no cuadra con la historia que empieza a las 4:30.

**Calificación juego: 6/10.** Tres cambios: (1) que cada temporada estrene una regla nueva, no solo más de lo mismo; (2) acortar las caminatas o darles algo que hacer; (3) una razón diaria para volver (un reto del día con su historia).
**Calificación lógica: 7/10** (ver la tabla de la red al final). Tres cambios: reloj coherente con la historia, mostrar la fecha de los datos de la red, revisión por alguien que opere o use a diario cada modo.

## Los cien niveles
| N.º | Nombre | Modo | Mapa o meta | Marca | Nota |
|---|---|---|---|---|---|
| 1 | Una postal sin remitente | a pie | `ir:San Antonio>Parque Berrío` | sin marca | 392 m; camino comprobado |
| 2 | La mujer del termo | metro | `A:0-2#escuela` | sin marca |  |
| 3 | Veinte trenes en una pared | despacho | `despacho0` | débil | el tablero no explica las reglas dentro |
| 4 | Desayuno de pie | a pie | `probar:1@San Antonio` | sin probar | el robot no la juega |
| 5 | Sin red | metro | `A:0-2` | sin marca |  |
| 6 | Seis postes | armar cable | `cb:K:0` | débil | el tablero no explica las reglas dentro |
| 7 | Buses que se cuelan en los sueños | alimentadores | `alim0` | débil | el tablero no explica las reglas dentro |
| 8 | Parque Berrío no es un parque | a pie | `ir:Parque Berrío>San Antonio` | sin marca | 389 m; camino comprobado |
| 9 | El timón ajeno | bus | `bus:AL-C6-001:0-3` | sin marca |  |
| 10 | La que vende arepas | cable en viaje | `cv:K` | sin marca |  |
| 11 | Uniforme prestado | metro | `A:2-4` | sin marca |  |
| 12 | Niquía a oscuras | despacho | `despacho1` | débil | el tablero no explica las reglas dentro |
| 13 | El que sube con llantas | tranvía | `T:0-2` | sin marca |  |
| 14 | Domingo sin carros | carrera | `cr:zen` | sin marca |  |
| 15 | Oeste | metro | `B:0-2` | sin marca |  |
| 16 | Verde para uno, rojo para todos | Metroplús | `mp0` | sin marca |  |
| 17 | Encomienda 41 | a pie | `rodar:900@Estadio` | sin probar | el robot no la juega |
| 18 | El campus que nunca duerme | metro | `A:4-6` | sin marca |  |
| 19 | Curva cerrada | despacho | `despacho2` | sin marca |  |
| 20 | El corazón de la red | metro | `A:8-10` | sin marca |  |
| 21 | Donde acaba el pavimento | armar cable | `cb:J:0` | sin marca |  |
| 22 | Popular | bus | `bus:AL-C6-013:0-4` | sin marca |  |
| 23 | Viento de San Javier | cable en viaje | `cv:J` | sin marca |  |
| 24 | La fila más larga | alimentadores | `alim1` | sin marca |  |
| 25 | A pie hasta la biblioteca | a pie | `ir:Popular>Santo Domingo Savio` | sin marca | 748 m; camino comprobado |
| 26 | Pieza sobrante | armar cable | `cb:H:1` | sin marca |  |
| 27 | Villa Sierra | cable en viaje | `cv:H` | sin marca |  |
| 28 | Una ruta de tu puño | gestor | `gs:1` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 29 | San José La Cima | bus | `bus:AL-C6-020:0-5` | sin marca |  |
| 30 | Picacho | cable en viaje | `cv:P` | sin marca |  |
| 31 | Mensajera en fuga | carrera | `cr:c2937` | sin marca |  |
| 32 | Cabina de cristal | al volante | `vo:MP1:0-4` | injusto | arranca con un edificio tapando la pantalla |
| 33 | Belén a las seis | Metroplús | `mp1` | sin marca |  |
| 34 | Dos sabores | a pie | `probar:2@Estadio` | sin probar | el robot no la juega |
| 35 | La Playa sin mar | carrera | `cr:c2927` | sin marca |  |
| 36 | Articulado | bus | `bus:MP1:4-8` | sin marca |  |
| 37 | Pabellón | tranvía | `T:2-4` | sin marca |  |
| 38 | La Oriental | Metroplús | `mp2` | sin marca |  |
| 39 | Robledo | alimentadores | `alim2` | sin marca |  |
| 40 | Números rojos | gestor | `gs:2` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 41 | Turno de lechuzas | despacho | `despacho3` | sin marca |  |
| 42 | Un día entero | operación | `op:red` | sin marca |  |
| 43 | Exposiciones | metro | `A:10-12` | sin marca |  |
| 44 | La silla marcada | despacho | `despacho4` | sin marca |  |
| 45 | Trece de Noviembre | armar cable | `cb:M:0` | sin marca |  |
| 46 | Manrique suena | Metroplús | `mp3` | sin marca |  |
| 47 | Rumbo sur | metro | `A:12-14` | sin marca |  |
| 48 | Hora pico | despacho | `despacho5` | sin marca |  |
| 49 | El radio escondido | a pie | `ir:Miraflores>San Antonio` | débil | caminata de 2085 m en línea recta (≈7–14 min) |
| 50 | La mesa grande | gestor | `gs:3` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 51 | Treinta rutas | bus | `bus:AL-C6-002A:0-5` | sin marca |  |
| 52 | Cuentas claras | gestor | `gs:4` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 53 | Envigado también espera | alimentadores | `alim4` | sin marca |  |
| 54 | Pintura fresca | carrera | `cr:c2946` | sin marca |  |
| 55 | Aranjuez – Gardel | al volante | `vo:MP2:0-4` | sin marca |  |
| 56 | El niño de la hoja | metro | `A:14-16` | sin marca |  |
| 57 | La Alpujarra | a pie | `ir:San Antonio>Exposiciones` | débil | caminata de 1015 m en línea recta (≈3–7 min) |
| 58 | Semáforo en San Juan | Metroplús | `mp4` | sin marca |  |
| 59 | Itagüí no se toca | alimentadores | `alim5` | sin marca |  |
| 60 | Tijera | gestor | `gs:8` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 61 | Nube negra | cable en viaje | `cv:M` | sin marca |  |
| 62 | Agua en la vía | metro | `A:16-18` | sin marca |  |
| 63 | Desvíos | despacho | `despacho6` | sin marca |  |
| 64 | La quebrada cobró | bus | `bus:AL-C6-008:0-6` | sin marca |  |
| 65 | Pedal contra el agua | carrera | `cr:c2943` | sin marca |  |
| 66 | Línea B, última llamada | metro | `B:4-6` | sin marca |  |
| 67 | Cable en pausa | armar cable | `cb:P:1` | sin marca |  |
| 68 | Todos adentro | alimentadores | `alim3` | sin marca |  |
| 69 | Cano a pie | a pie | `ir:Acevedo>Tricentenario` | débil | caminata de 1297 m en línea recta (≈4–9 min) |
| 70 | La cuenta del agua | gestor | `gs:7` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 71 | Buscar cuarenta | a pie | `ir:San Javier>Floresta` | débil | caminata de 1760 m en línea recta (≈6–12 min) |
| 72 | Barrio dibuja barrio | gestor | `gs:10` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 73 | Loyola | tranvía | `T:4-6` | sin marca |  |
| 74 | Hatillo | carrera | `cr:c2914` | sin marca |  |
| 75 | La 80 | Metroplús | `mp5` | sin marca |  |
| 76 | Santa Gema | bus | `bus:AL-C3-001:0-6` | sin marca |  |
| 77 | Vergel | al volante | `vo:AL-C6-005:0-5` | sin marca |  |
| 78 | Arví | cable en viaje | `cv:L` | sin marca |  |
| 79 | Sabaneta | alimentadores | `alim7` | sin marca |  |
| 80 | De punta a punta | gestor | `gs:5` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 81 | Se fue la luz | a pie | `ir:San Antonio>Prado` | débil | caminata de 1160 m en línea recta (≈4–8 min) |
| 82 | Rueda libre | carrera | `cr:c2931` | sin marca |  |
| 83 | Agujas a mano | despacho | `despacho7` | sin marca |  |
| 84 | Tranvía empujado | tranvía | `T:6-8` | sin marca |  |
| 85 | Alimentadores de linterna | alimentadores | `alim6` | sin marca |  |
| 86 | El cable de Marleny | armar cable | `cb:L:2` | sin marca |  |
| 87 | Industriales | Metroplús | `mp6` | sin marca |  |
| 88 | Una voz en la frecuencia | despacho | `despacho8` | sin marca |  |
| 89 | Último tren | metro | `A:18-20` | sin marca |  |
| 90 | Vuelve la luz | gestor | `gs:6` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 91 | La dirección del ajedrez | a pie | `rodar:1200@Poblado` | sin probar | el robot no la juega |
| 92 | Aurelio | metro | `B:6-4` | sin marca |  |
| 93 | Padre e hijo | tranvía | `T:0-8` | sin marca |  |
| 94 | La cobija grande | gestor | `gs:9` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 95 | Clase de despacho | despacho | `despacho9` | sin marca |  |
| 96 | Reyes de la loma | carrera | `cr:c2940` | sin marca |  |
| 97 | El recorrido de Wílmar | al volante | `vo:MP1:0-19` | injusto | arranca con un edificio tapando la pantalla; además es la ruta completa: muy larga (sospecha) |
| 98 | Un día que sale bien | operación | `op:red` | repetido | mismo mapa que el 42 |
| 99 | Cien estaciones | gestor | `gs:12` | sin marca | pide planear: salto de dificultad para quien viene a manejar (opinión) |
| 100 | La casilla cien | metro | `A:0-20` | sin marca |  |

## La red frente a fuentes (segunda pasada, 26-dic-2026)
Fuente principal: [informe periódico 2023 del Metro de Medellín](https://www.metrodemedellin.gov.co/hubfs/Inversionistas/informe-periodico-fin-de-dejrcicio-2023.pdf) (leído en parte). Es de 2023: lo que cambió después puede diferir. Colores, orden de estaciones, velocidades y distancias entre estaciones **no** los contrasté con una fuente.

| Línea | En el juego (`src/data/red.js`) | Fuente | ¿Coincide? |
|---|---|---|---|
| A | 25,8 km, 21 estaciones, 30-nov-1995 | igual | Sí |
| B | 5,5 km, 7, 29-feb-1996 | igual | Sí |
| T | 4,2 km, 9, 31-mar-2016 | igual | Sí |
| K, J, H, M | longitud, estaciones y fecha | igual | Sí |
| L | 4,5 km | 4,6 km | **No** |
| P | 2,7 km | 2,8 km | **No** |
| Metroplús 1 | 12,5 km, 20, 22-dic-2011 | igual | Sí |
| Metroplús 2 | 13,5 km, **21** estaciones, **26**-abr-2013 | 13,5 km, **15**, **22**-abr-2013 | **No** (el juego puede incluir paradas posteriores: confirmar) |
| Línea O | 9,2 km, **14** paradas, **2-dic**-2019 | 9,2 km, **27**, **30-nov**-2019 | **No** (27 puede contar paradas por sentido: confirmar) |

Por estas diferencias, **la nota de lógica baja de 8 a 7**.
