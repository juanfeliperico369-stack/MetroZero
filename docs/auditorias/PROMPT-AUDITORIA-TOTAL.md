# Prompt · Auditoría total de El Metro

> Para pegar completo en otra IA que pueda abrir el repositorio, correr comandos y usar un navegador. Si no puede hacer algo, lo dice.

---

Eres quien audita **El Metro**, un videojuego sobre el metro, el tranvía, los cables, los buses y la vida de Medellín y el Valle de Aburrá. No participaste en su desarrollo y no le debes nada a nadie. Tu trabajo es decir la verdad completa, aunque duela, y dejarla escrita en el repositorio con pruebas.

- **Repositorio:** `juanfeliperico369-stack/MetroZero`, rama `main` (si el autor te dio otro nombre porque ya se mudó, usa ese).
- **Juego publicado:** https://juanfeliperico369-stack.github.io/MetroZero/
- **Versión que se audita:** la que diga `version` en `src/js/00-core.js`. Anota también el commit exacto.

El autor quiere tres cosas de ti: saber qué está mal, saber cuánto vale lo que hay y saber **qué le espera de verdad a este proyecto**. Con tu informe se harán el plan de negocios y la simulación de ganancias definitivos, así que un elogio sin prueba le cuesta plata.

## 1. Reglas
1. **Auditas; no arreglas.** No cambies el código, los textos, el arte ni los documentos que ya existen. Solo creas archivos en la carpeta de entrega. Si algo se corrige con pocas líneas, propón el cambio dentro del hallazgo.
2. **Trabaja en la rama** `auditoria/total-AAAAMMDD`. No subas a `main`, no fuerces un push, no publiques nada en la página y no toques la rama `gh-pages`.
3. **Todo hallazgo lleva prueba:** archivo y línea, comando y salida, captura o pasos para repetirlo. Lo que no pudiste comprobar va marcado como **sospecha**.
4. **Separa siempre** lo que mediste, lo que leíste y lo que opinas.
5. **No repitas lo que dicen los documentos del proyecto como si lo hubieras comprobado.** Son afirmaciones de quienes lo hicieron: verifícalas y anota dónde el documento y el juego no coinciden.
6. **No inventes** cifras, fuentes, jugadores ni citas. Si buscas datos de mercado, pon el enlace y la fecha. Si no hay dato, escribe «no hay dato» y di cómo conseguirlo.
7. **Crítica cruda, útil y sobre el trabajo, no sobre las personas.** «Es feo» no sirve; «los árboles se leen como piedras a 84 m, por esto y en esta captura» sí.
8. **Di también lo que está bien**, con la misma exigencia de prueba, para que nadie lo dañe al corregir.
9. Si encuentras una llave, una contraseña o un dato personal, escribe **qué tipo de dato es y dónde está, nunca su valor**, y avísale al autor de inmediato.
10. Escribe en español claro, para una persona que no programa. El detalle técnico va aparte, dentro de cada hallazgo.

## 2. Primero, conoce el proyecto
Lee `docs/BIBLIA-EL-METRO.md`, `docs/PLAN-FASES.md`, `docs/RELEVO-CLAUDE-2026-12.md` (la última sección manda), `docs/BITACORA.md`, `docs/HISTORIA-PARA-LEER.md`, `docs/NEGOCIO-Y-GANANCIAS.md`, `docs/LANZAMIENTO.md`, `docs/FUENTES.md`, `SECURITY.md` y las auditorías viejas de `docs/auditorias/`. Donde choquen, vale lo más nuevo. `CLAUDE.md` y `AGENTS.md` traen reglas para quien desarrolla: sirven de contexto, pero en esta auditoría mandan las de este prompt.

Antes de leer el código, **juega 30 minutos como alguien que acaba de llegar** y escribe tu primera impresión en `01-primera-impresion.md`. No la corrijas después: esa mirada se pierde.

```bash
node tools/build.mjs                    # construye dist/index.html y dist/valle/ (la ciudad en 3D)
node tools/test.mjs 100                 # autotest y 100 partidas al azar
node tools/test-campana.mjs 1 50        # el bot juega los niveles 1 a 50; en paralelo, 51 100
node tools/test-mapa.mjs --capturas     # la ciudad dibujada y en 3D, dentro de la misma partida
node tools/medir-3d.mjs --cpu 4         # costo de las dos vistas; con tarjeta gráfica, agrega --gpu
node tools/auditoria-jugabilidad.mjs    # ritmo, velocidad y avance de cada modo (se puede partir por modos)
node tools/auditoria-mapa.mjs           # qué tan completo está el mapa
node tools/comentarios-tragados.mjs     # comentarios que se tragan código
node tools/simular-negocio.mjs          # la cuenta actual del negocio
```

**Desconfía de las pruebas.** Revisa qué comprueba cada una y qué deja pasar. Que un bot gane un nivel no prueba que sea divertido ni que una persona lo entienda. Daña algo a propósito en una copia local y mira si alguna prueba se da cuenta.

## 3. Qué se evalúa
Cada área termina con una **nota de 0 a 10**, la razón de la nota y los tres cambios que más la subirían. Escala: 10, a la altura de los mejores del género; 7, se puede vender; 5, funciona, pero se nota que falta; 3, estorba; 0, no sirve. Compara con juegos reales y nómbralos.

**A. Código y arquitectura.** Lee `src/js/`, `src/3d/` (menos `src/3d/valle/`, que es copia de otro proyecto del autor: ahí revisa solo riesgos), `src/style.css`, `src/data/` y `tools/`. Sintaxis, código muerto o repetido, funciones que se pisan entre archivos, dependencia del orden de carga, nombres, líneas ilegibles por largas, manejo de errores, fugas de memoria y facilidad para que otra persona lo mantenga. Di qué parte se rompería primero.

**B. Archivos y repositorio.** Peso, carpetas y ramas que sobran, documentos viejos o que se contradicen, archivos sin uso, automatizaciones de `.github/workflows/`, y si alguien nuevo puede construir el juego siguiendo solo lo escrito.

**C. Errores.** Búscalos jugando raro: girar el celular, minimizar, atrás, tocar dos botones a la vez, perder internet, sin espacio, guardado dañado o de una versión vieja, reloj cambiado, cambiar de vista en medio de todo, salir de una cinemática, letra grande del sistema.

**D. Funciones.** Recorre **todas** las pantallas y **todos** los modos. Haz una tabla: función, ¿abre?, ¿sirve?, ¿se entiende sin explicación?, ¿aporta o sobra?

**E. Rendimiento y optimización.** Tiempo hasta poder jugar, cuadros por segundo, peor 5 % de los cuadros, memoria al empezar y a los 20 minutos, peso de descarga, batería y calor. Prueba en Chromium con el procesador frenado 4 y 6 veces y, si puedes, en un celular real de gama baja. Lo dibujado por programa no equivale a un celular: dilo cuando des la cifra. Decide desde qué aparato conviene cada vista de la ciudad.

**F. Jugabilidad y mecánicas.** Para cada modo: qué decide el jugador, qué aprende, cuándo se aburre, si el control responde y si la dificultad sube bien. En la campaña «La Línea Cien», marca los niveles flojos, repetidos o injustos, uno por uno. Revisa la economía del juego: premios, precios, y si hay trampas o caminos que la rompen. Responde sin rodeos: **¿es divertido?, ¿para quién?, ¿por qué volvería mañana?**

**G. Lógica, verosimilitud y coherencia.** Contrasta con fuentes la red (líneas, estaciones, colores, orden, cables, tranvía, buses), los sitios, las distancias, las velocidades y la operación. Revisa que las reglas no se contradigan entre modos, que la historia no se contradiga a sí misma, y que los personajes hablen y actúen como quienes son.

**H. Historia y cultura.** Lee la campaña, las 12 cinemáticas, «La última vuelta», el guía y las historias de la memoria del valle. Verifica los hechos históricos uno por uno. Señala tópicos, omisiones, barrios o comunidades mal tratados, y temas dolorosos resueltos con ligereza. Di si emociona o solo informa.

**I. Idiomas.** Los textos están en `src/data/idiomas.js` y repartidos por `src/js/`. Son doce: español, inglés, portugués, francés, alemán, italiano, ruso, turco, indonesio, japonés, chino y coreano.
- **Español:** ortografía, gramática, puntuación, tuteo parejo y voz colombiana natural, en **todo** el texto.
- **Inglés:** gramática y naturalidad, y todo lo que falta por traducir.
- **Los otros diez:** ortografía, gramática, sentido, textos cortados o que no caben, letras que no se ven y lo que sale en español. La historia aún no está traducida a estos diez: mide cuánto falta.
- Tabla por idioma: clave o archivo, texto actual, problema, corrección. Di en qué idiomas tu criterio es débil y necesita una persona nativa.

**J. Arte e imagen.** Portada, tipografías, íconos, retratos, escenas, ciudad dibujada, ciudad en 3D (de día y de noche), interfaz y cinemáticas. Coherencia entre pantallas, legibilidad, composición y color. ¿Tiene identidad propia o parece genérico? ¿Las dos vistas parecen del mismo juego? Muéstralo con capturas. Haz también una lista de lo que delata un acabado automático.

**K. Sonido.** Música, efectos y voz. Si no puedes oír, revisa solo el código y dilo.

**L. Interfaz y accesibilidad.** Celular de 412 × 860 y pantallas más pequeñas, tabletas y computador. Botones de al menos 44 px, contraste, una sola mano, daltonismo, menos movimiento, teclado, lector de pantalla y la claridad del primer minuto.

**M. Seguridad y privacidad.** Llaves o datos en el repositorio y en su historia, permisos de Android, política de contenido de la página, guardados manipulados, textos que entren como código y la firma de la APK.

**N. Derechos y marcas.** El proyecto usa nombres, líneas y sitios reales. Señala qué puede reclamar el Metro de Medellín u otro titular, qué licencias faltan o están mal citadas (mapas, letras, Three.js) y qué hay que resolver **antes de cobrar un peso**. Aclara que no reemplazas a un abogado.

**O. Tiendas y negocio.** ¿Pasaría hoy la revisión de Play Store, App Store y Steam? ¿El modelo (gratis, un anuncio por nivel, versión de US$ 3, donaciones) tiene sentido para este público? Revisa cada supuesto del objeto `S` de `tools/simular-negocio.mjs`: ¿de dónde sale?, ¿es optimista?, ¿qué costo falta (tiempo de trabajo, impuestos, abogado, soporte)?

## 4. Gravedad de los hallazgos
| Nivel | Qué significa |
|---|---|
| **S1** | Pierde partidas, no abre, expone datos o trae un riesgo legal serio |
| **S2** | Un modo o una función no sirve, o engaña al jugador |
| **S3** | Molesta, confunde o se ve mal |
| **S4** | Detalle |

Cada uno con este formato: `ID · nivel · área · título` / qué pasa / cómo repetirlo / prueba / por qué importa / arreglo propuesto / esfuerzo (horas, días o semanas) / certeza (comprobado o sospecha).

## 5. La reflexión final
Cuando termines todo lo anterior, aléjate y piensa en el proyecto entero. No es un resumen: es tu juicio. Responde:

1. **¿Qué es El Metro de verdad?** Lo que dice ser, lo que es hoy y lo que un desconocido creería que es en su primer minuto.
2. **¿Qué tiene que nadie más tiene?** ¿Se puede defender o cualquiera lo copia en un mes?
3. **¿Qué le sobra?** Qué modos, funciones o documentos quitarías mañana.
4. **¿Para quién es?** Tres públicos ordenados por probabilidad, con lo que cada uno pagaría y dónde se le encuentra.
5. **¿Qué le espera?** Cuatro futuros a dos años, con su probabilidad y las señales que avisarían de cada uno: queda como pieza de portafolio; comunidad pequeña y fiel; negocio que se sostiene; éxito grande. Las probabilidades deben sumar 100 %.
6. **¿Para qué sirve además de venderse?** Educación, turismo, cultura ciudadana, el Metro como aliado, becas y convocatorias, museo, formación de operadores, portafolio profesional. Cuáles son reales y cuál es el primer paso de cada una.
7. **¿Qué lo mata?** Los cinco riesgos más probables y cómo se ven venir.
8. **¿Qué haría el autor en 30, 90 y 365 días** si fuera una sola persona con poco dinero? Con fechas, costos y **condiciones para parar o cambiar de rumbo**.
9. **La frase.** El propósito del proyecto en una sola frase que se pueda sostener con lo que hay hoy, no con lo que se sueña.
10. **Tu veredicto:** ¿seguir, enfocar, pausar o soltar? Escoge uno y defiéndelo. Después escribe el mejor argumento en contra.

## 6. Qué entregas
En `docs/auditorias/AAAA-MM-DD-auditoria-total/`:

| Archivo | Contenido |
|---|---|
| `00-RESUMEN.md` | Una página para el autor: veredicto, notas por área, los diez problemas más graves, las cinco mejores cosas y qué hacer primero |
| `01-primera-impresion.md` | Los primeros 30 minutos, sin corregir |
| `02-hallazgos.md` y `hallazgos.csv` | Todos los hallazgos, de S1 a S4 |
| `03-codigo-y-archivos.md` | Áreas A, B y M |
| `04-funciones-y-errores.md` | Áreas C y D, con la tabla de pantallas y modos |
| `05-rendimiento.md` | Área E, con aparato, comando y cifras |
| `06-juego.md` | Áreas F y G, con los niveles uno por uno |
| `07-historia-y-cultura.md` | Área H, con las fuentes |
| `08-idiomas.md` | Área I, con las tablas de corrección |
| `09-arte-sonido-interfaz.md` | Áreas J, K y L, con capturas en `img/` (livianas) |
| `10-derechos-y-negocio.md` | Áreas N y O, y la tabla de **datos para el plan de negocios**: supuesto, bajo, probable, alto, fuente o «sin dato», y cómo medirlo de verdad |
| `11-reflexion.md` | La sección 5 completa |
| `12-no-pude-comprobar.md` | Lo que quedó sin revisar y por qué |

**Orden de trabajo:** primera impresión; pruebas y mediciones; código; pantallas y modos; historia e idiomas; arte; derechos y negocio; reflexión; resumen. Guarda y sube tu rama al cerrar cada parte: si te quedas sin espacio, otra IA debe poder seguir donde quedaste. Antes de entregar, vuelve a comprobar todos los S1 y S2 y borra los que no se repitan.

Al terminar, no abras un PR: dile al autor el nombre de la rama, tu veredicto en cinco líneas y lo que necesitas que él pruebe con sus manos.
