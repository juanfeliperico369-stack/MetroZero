# Hallazgos (S1 a S4)

S1: pierde partidas, expone datos o riesgo grave · S2: algo no funciona o engaña · S3: molesta o se ve mal · S4: detalle. Versión 5.0.0, commit `1666511`. Antes de entregar volví a comprobar los S1 y S2: ninguno se cayó (H07 sigue como sospecha).

## H01 · S1 · C errores · Un guardado dañado borra todo el avance
- **Qué pasa:** Si el texto guardado está cortado, o es de otra versión, el juego empieza de cero y lo sobrescribe sin avisar.
- **Cómo repetirlo:** Poner en localStorage elmetro.v1 un texto incompleto, o con v:2, y abrir.
- **Prueba:** Prueba repetida: billetera 5000→0 y campaña 40→0. src/js/00-core.js líneas 57–65.
- **Por qué importa:** Una persona pierde semanas de juego y no vuelve.
- **Arreglo propuesto:** Antes de reemplazar, copiar el texto a elmetro.v1.roto, avisar y ofrecer importar.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H02 · S1 · M seguridad · La llave de firma de desarrollo está publicada
- **Qué pasa:** Está en el repositorio junto con su clave por defecto; los APK de la página se firman con ella. No se copia el valor.
- **Cómo repetirlo:** Mirar android/keystore/ y android/app/build.gradle.kts, líneas 49–53.
- **Prueba:** Archivo presente; SECURITY.md lo reconoce.
- **Por qué importa:** Cualquiera puede firmar una «actualización» falsa que se instala sobre la suya.
- **Arreglo propuesto:** Firmar con la llave privada guardada fuera; retirar la de desarrollo de las publicaciones.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H03 · S2 · C errores · Si no hay espacio, el juego no avisa que no guardó
- **Qué pasa:** El error al guardar se calla.
- **Cómo repetirlo:** Hacer que localStorage.setItem falle y jugar.
- **Prueba:** Probado: no sale ningún aviso. src/js/00-core.js línea 86.
- **Por qué importa:** Se pierde el avance sin saber por qué.
- **Arreglo propuesto:** Avisar una vez: «No pude guardar; exporta una copia».
- **Esfuerzo:** horas · **Certeza:** comprobado

## H04 · S2 · C errores · Números raros en el guardado dañan la campaña y la Ciudad Libre
- **Qué pasa:** La campaña vuelve a 0 y Ciudad Libre falla en cada cuadro.
- **Cómo repetirlo:** Guardado con camp.sig="x" y libre.x="a".
- **Prueba:** Error createRadialGradient «non-finite», repetido.
- **Por qué importa:** El juego queda inservible hasta borrar datos.
- **Arreglo propuesto:** Validar cada número y usar el valor inicial si no lo es.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H05 · S2 · A código · Las pruebas pasan aunque no se camine ni se guarde; el robot no juega 12 niveles
- **Qué pasa:** Una falsa sensación de que todo está probado.
- **Cómo repetirlo:** En una copia: hacer que walk() salga siempre, o anular Save.write(); correr test.mjs 20.
- **Prueba:** PASA con 0 errores en los dos casos. tools/test-campana.mjs línea 13 teletransporta o marca la meta. El flujo de publicación no corre test-campana.
- **Por qué importa:** Un error grave puede publicarse.
- **Arreglo propuesto:** Añadir pruebas de caminar y guardar; jugar de verdad las misiones; correr la campaña al publicar.
- **Esfuerzo:** días · **Certeza:** comprobado

## H06 · S2 · O negocio · La página regala lo que el modelo piensa vender
- **Qué pasa:** «Abrir todo» gratis y descarga completa para computador.
- **Cómo repetirlo:** Abrir la tienda en la web.
- **Prueba:** Captura img/peq.jpg; src/js/98d-negocio.js; el modelo suma ventas de computador a 3 USD.
- **Por qué importa:** Nadie paga lo que está gratis al lado.
- **Arreglo propuesto:** Web como demostración (temporadas 1–2) si se va a vender.
- **Esfuerzo:** días · **Certeza:** comprobado

## H07 · S2 · N derechos · El nombre y las marcas pueden traer un reclamo
- **Qué pasa:** «El Metro», Metrocable, Metroplús, Cívica sin permiso.
- **Cómo repetirlo:** —
- **Prueba:** AVISO-LEGAL.md; fallos de la SIC enlazados en 10.
- **Por qué importa:** Puede obligar a cambiar todo después de publicar.
- **Arreglo propuesto:** Nombre propio y concepto de abogado antes de cobrar.
- **Esfuerzo:** semanas · **Certeza:** sospecha

## H08 · S2 · I idiomas · Diez idiomas del menú salen mezclados con inglés y español
- **Qué pasa:** La historia no está traducida a ellos y la interfaz solo en parte.
- **Cómo repetirlo:** Ajustes → idioma → japonés.
- **Prueba:** img/idiomas.jpg; 117 frases en el diccionario frente a ~950 en inglés.
- **Por qué importa:** Promete lo que no hay; reseñas malas.
- **Arreglo propuesto:** Mostrar solo es y en.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H09 · S2 · J arte / D funciones · «Al volante» arranca con un edificio tapando la pantalla
- **Qué pasa:** El primer nivel (y los niveles 32 y 97 de la campaña) no deja ver la calle al inicio.
- **Cómo repetirlo:** Modos → Al volante → primer nivel.
- **Prueba:** img/arte.jpg, sexta captura; repetido.
- **Por qué importa:** Parece roto.
- **Arreglo propuesto:** Ajustar cámara o punto de salida en vo:MP1:0.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H10 · S2 · O tiendas · La tienda no puede vender ni mostrar anuncios
- **Qué pasa:** El puente de Android responde que no hay compras ni anuncios; las tiendas dicen «Muy pronto».
- **Cómo repetirlo:** Abrir Apóyanos.
- **Prueba:** AndroidBridge.java ~línea 112; src/data/enlaces.js vacío.
- **Por qué importa:** No hay forma de ingresar un peso hoy.
- **Arreglo propuesto:** Conectar facturación o quitar la tienda hasta entonces.
- **Esfuerzo:** semanas · **Certeza:** comprobado

## H11 · S2 · O negocio · Lo comprado es una marca editable en el guardado
- **Qué pasa:** Se puede activar «todo» a mano.
- **Cómo repetirlo:** Editar elmetro.v1 (neg.todo, wallet).
- **Prueba:** El juego lo acepta.
- **Por qué importa:** Las compras no tendrían protección.
- **Arreglo propuesto:** Aceptarlo, o verificar la compra con la tienda al abrir.
- **Esfuerzo:** días · **Certeza:** comprobado

## H12 · S3 · I idiomas · Unas 117 frases salen en español aun en inglés
- **Qué pasa:** Datos de estación, avisos, «Jugar juntos».
- **Cómo repetirlo:** Poner inglés y recorrer.
- **Prueba:** EM.idioma.falta; tabla en 08.
- **Por qué importa:** Se ve sin terminar.
- **Arreglo propuesto:** Completar el diccionario en.
- **Esfuerzo:** días · **Certeza:** comprobado

## H13 · S3 · L interfaz · Ciudad Libre muestra demasiados botones sin nombre y tarjetas encima
- **Qué pasa:** Unos 13 botones; avisos que se pisan.
- **Cómo repetirlo:** Ciudad Libre en 412×860.
- **Prueba:** img/arte.jpg, img/peq.jpg.
- **Por qué importa:** Un nuevo no sabe qué hacer.
- **Arreglo propuesto:** Un aviso a la vez y botones según el momento.
- **Esfuerzo:** días · **Certeza:** comprobado

## H14 · S3 · L interfaz · Botones de menos de 44 px
- **Qué pasa:** Laterales 40×38, pausa 48×43, cerrar 12×24.
- **Cómo repetirlo:** Medir en 412×860.
- **Prueba:** Recorrido automático.
- **Por qué importa:** Se toca mal con una mano.
- **Arreglo propuesto:** Agrandar la zona táctil.
- **Esfuerzo:** días · **Certeza:** comprobado

## H15 · S3 · L interfaz · Textos cortados
- **Qué pasa:** «METR…», «CONDUCIR ME…», «NDUCIR» a 320 px; 15–16 por idioma.
- **Cómo repetirlo:** Ciudad Libre y encabezados.
- **Prueba:** img/peq.jpg.
- **Por qué importa:** Se ve descuidado.
- **Arreglo propuesto:** Dos líneas o texto más corto.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H16 · S3 · L interfaz · El zoom del navegador está bloqueado
- **Qué pasa:** user-scalable=no.
- **Cómo repetirlo:** Pellizcar.
- **Prueba:** src/head.html.
- **Por qué importa:** Quien ve poco no puede ampliar.
- **Arreglo propuesto:** Quitarlo en menús.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H17 · S3 · F juego · Tableros sin instrucciones dentro
- **Qué pasa:** Despacho, alimentadores, Metroplús, armar cable.
- **Cómo repetirlo:** Entrar desde Modos.
- **Prueba:** img/arte.jpg.
- **Por qué importa:** Se prueba a ciegas y se abandona.
- **Arreglo propuesto:** Una línea la primera vez.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H18 · S3 · F juego · Caminatas largas en la campaña
- **Qué pasa:** Niveles 49, 57, 69, 71, 81: 1 a 2 km en línea recta.
- **Cómo repetirlo:** Jugar el 49.
- **Prueba:** Distancias medidas.
- **Por qué importa:** Aburre.
- **Arreglo propuesto:** Acortar o poner encuentros.
- **Esfuerzo:** días · **Certeza:** sospecha

## H19 · S3 · E rendimiento · La 3D pide mucha memoria y en máquina modesta va muy lenta
- **Qué pasa:** 228 MB y 3–5 fps sin tarjeta gráfica.
- **Cómo repetirlo:** node tools/medir-3d.mjs --cpu 4
- **Prueba:** 05.
- **Por qué importa:** En teléfonos baratos puede cerrarse.
- **Arreglo propuesto:** Medir en teléfonos; elegir vista sola.
- **Esfuerzo:** días · **Certeza:** sospecha

## H20 · S3 · C errores · La 3D sin internet no carga y no vi aviso
- **Qué pasa:** Queda la dibujada a los 9 s sin explicar.
- **Cómo repetirlo:** Sin red, primera vez en 3D.
- **Prueba:** Prueba propia.
- **Por qué importa:** La página promete «sin internet».
- **Arreglo propuesto:** Decir por qué no abrió.
- **Esfuerzo:** horas · **Certeza:** sospecha

## H21 · S3 · M privacidad · Correo personal en el historial de git
- **Qué pasa:** 68 confirmaciones. No se copia.
- **Cómo repetirlo:** git log.
- **Prueba:** Historial.
- **Por qué importa:** Queda público para siempre.
- **Arreglo propuesto:** Usar el correo anónimo de GitHub en adelante.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H22 · S3 · B archivos · El repositorio no dice qué manda
- **Qué pasa:** Más de 40 documentos, otro motor de 50 MB, unas 30 ramas.
- **Cómo repetirlo:** Mirar la raíz.
- **Prueba:** du y git ls-remote.
- **Por qué importa:** Cuesta relevar y genera errores.
- **Arreglo propuesto:** Archivar y separar.
- **Esfuerzo:** días · **Certeza:** comprobado

## H23 · S3 · A código · Funciones reemplazadas en cadena entre archivos
- **Qué pasa:** Menu.bind 7 veces; 1 001 líneas de más de 300 caracteres.
- **Cómo repetirlo:** grep
- **Prueba:** 03.
- **Por qué importa:** Cambiar algo rompe otra cosa.
- **Arreglo propuesto:** Un registro único de menús.
- **Esfuerzo:** semanas · **Certeza:** comprobado

## H24 · S3 · J arte · Portada, ciudad, 3D y tableros no parecen el mismo juego
- **Qué pasa:** Cuatro estilos.
- **Cómo repetirlo:** Ver capturas.
- **Prueba:** img/arte.jpg.
- **Por qué importa:** Se siente genérico por dentro.
- **Arreglo propuesto:** Guía de estilo aplicada.
- **Esfuerzo:** semanas · **Certeza:** comprobado

## H25 · S4 · H historia · Doña Luz mezcla tú y usted
- **Qué pasa:** «También puedes» y «¿Sí ve?».
- **Cómo repetirlo:** Hablar con ella.
- **Prueba:** src/data/guion.js.
- **Por qué importa:** Rompe la voz.
- **Arreglo propuesto:** Usted en las dos.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H26 · S4 · H historia · «Hace treinta años el último tren llegaba a las once» suena a que ya no
- **Qué pasa:** El juego sigue cerrando a las 23:00.
- **Cómo repetirlo:** Cinemática Once de la noche.
- **Prueba:** src/data/cine.js.
- **Por qué importa:** Detalle que un local nota.
- **Arreglo propuesto:** «Desde hace treinta años…».
- **Esfuerzo:** horas · **Certeza:** comprobado

## H27 · S4 · G lógica · El reloj no cuadra con la historia
- **Qué pasa:** La historia empieza 4:30 y el juego marcaba ~3:00.
- **Cómo repetirlo:** Empezar Ciudad Libre.
- **Prueba:** 01 e img/arte.jpg.
- **Por qué importa:** Resta verosimilitud.
- **Arreglo propuesto:** Fijar la hora en escenas de historia.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H28 · S4 · K/J · El botón de la carrera dice «parkour» y la instrucción «agacha»
- **Qué pasa:** Dos nombres para lo mismo.
- **Cómo repetirlo:** Carrera.
- **Prueba:** img/arte.jpg.
- **Por qué importa:** Confunde.
- **Arreglo propuesto:** Un solo verbo.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H29 · S3 · F juego · Adelantar el reloj fabrica pasajes
- **Qué pasa:** Cada vez que se adelanta la hora, «Tu red» paga otra vez hasta 8 horas.
- **Cómo repetirlo:** Adelantar 9 h y abrir Tu red; repetir.
- **Prueba:** +11.376 tres veces seguidas. src/js/60-mapa.js, collect().
- **Por qué importa:** Rompe la economía.
- **Arreglo propuesto:** Guardar la última hora vista y no pagar si el reloj saltó sin sentido; o aceptarlo.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H30 · S3 · L interfaz · El juego ignora la letra grande del sistema
- **Qué pasa:** Los textos no crecen.
- **Cómo repetirlo:** Poner la letra base al 200 %.
- **Prueba:** Texto igual (15 px).
- **Por qué importa:** Quien ve poco no puede leer.
- **Arreglo propuesto:** Usar unidades relativas o un ajuste de tamaño de texto.
- **Esfuerzo:** días · **Certeza:** comprobado

## H31 · S3 · L interfaz · Con daltonismo, los cables y el tranvía no se distinguen en el mapa
- **Qué pasa:** Quedan en tonos casi iguales.
- **Cómo repetirlo:** Simular deuteranopia en La red.
- **Prueba:** img/daltonismo.jpg.
- **Por qué importa:** No se sabe qué línea es cuál.
- **Arreglo propuesto:** Letra de línea sobre el trazo o patrones.
- **Esfuerzo:** días · **Certeza:** comprobado

## H32 · S3 · G lógica · Algunos datos de la red difieren del informe oficial de 2023
- **Qué pasa:** Longitud de L y P; estaciones y fechas de Metroplús 2 y Línea O.
- **Cómo repetirlo:** Comparar red.js con el informe.
- **Prueba:** Tabla en 06.
- **Por qué importa:** Un local o la empresa lo notan.
- **Arreglo propuesto:** Confirmar con el Metro y corregir, con fecha de los datos.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H33 · S4 · H historia · Dos datos imprecisos o sin respaldo
- **Qué pasa:** Trenes «fabricados en México»; «veintiséis pueblos» del cabildo.
- **Cómo repetirlo:** Ver 07.
- **Prueba:** Fuentes enlazadas en 07.
- **Por qué importa:** Resta credibilidad.
- **Arreglo propuesto:** Reescribir las dos frases.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H34 · S3 · B archivos · Los documentos prometen la interfaz completa en doce idiomas
- **Qué pasa:** No es así.
- **Cómo repetirlo:** BIBLIA línea 121 frente al juego.
- **Prueba:** 03 y 08.
- **Por qué importa:** El plan de negocio puede contar con algo que no existe.
- **Arreglo propuesto:** Corregir el documento.
- **Esfuerzo:** horas · **Certeza:** comprobado

## H35 · S3 · L interfaz · La tarjeta de historia tapa la vista al manejar
- **Qué pasa:** Ocupa cerca de un tercio de la pantalla sobre la vía.
- **Cómo repetirlo:** Al volante, al pasar por una parada.
- **Prueba:** Captura propia, 412×860.
- **Por qué importa:** Puede causar choques.
- **Arreglo propuesto:** Mostrarla solo detenido o en pequeño.
- **Esfuerzo:** horas · **Certeza:** comprobado
