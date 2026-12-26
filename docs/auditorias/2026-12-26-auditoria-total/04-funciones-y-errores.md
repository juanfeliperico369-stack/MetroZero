# Errores (área C) y funciones (área D)

Versión 5.0.0, commit `1666511`. Pruebas en navegador Chromium, 412×860 salvo que se diga otra cosa. «Comprobado» = lo repetí yo.

## Situaciones raras

| Qué hice | Qué pasó | Juicio |
|---|---|---|
| Girar el teléfono (860×412) en Despacho | Funciona; el tablero queda diminuto | S3 |
| Minimizar (pestaña oculta) | Se pausa y sigue en pausa al volver | Bien |
| Botón atrás de Android jugando | Pausa y reanuda; no saca del juego | Bien |
| Atrás durante una cinemática | La salta y cierra una sola vez | Bien |
| Perder internet después de una visita | El juego vuelve a cargar solo | Bien |
| Perder internet sin haber usado la 3D | La 3D no carga; queda la ciudad dibujada. A los 9 s no vi aviso | S3 |
| Guardado cortado a la mitad | **Borra todo el avance sin avisar** | S1 |
| Guardado de otra versión (`v: 2`) | **Borra todo sin avisar** | S1 |
| Guardado con campos raros | La campaña vuelve a 0; Ciudad Libre muestra un error en cada cuadro | S2 |
| Sin espacio para guardar | **No avisa nada**; el avance se pierde al cerrar | S2 |
| Guardado manipulado (billetera enorme, `neg.todo`) | Lo acepta: lo «comprado» es una marca editable | S2 (negocio) |
| Nombre con código HTML | No se ejecuta | Bien |
| Recorrer todos los modos y pantallas en 412×860, 320×600, 860×412 y 1280×800 | 0 errores de programa | Bien |

No probé: dos botones a la vez con dedos reales, cambio de la hora del teléfono, letra grande del sistema.

## Funciones, pantalla por pantalla

| Función | ¿Abre? | ¿Sirve? | ¿Se entiende sin explicación? | Aporta o sobra |
|---|---|---|---|---|
| Portada | Sí | Sí | Casi; «Cerrado, abre a las 4:30» parece que el juego no abre | Aporta |
| Campaña «La Línea Cien» | Sí | Sí | Sí | **Lo mejor** |
| Cinemáticas | Sí | Sí | Sí | Aporta mucho |
| Ciudad Libre | Sí | Sí | No: unos 13 botones sin nombre visible | Aporta; hay que limpiarla |
| Conducir el metro | Sí | Sí | A medias (palanca, ATP) | Aporta |
| Tranvía | Sí | Sí | A medias | Aporta; muy parecido al metro |
| Al volante | Sí | Sí, pero el primer nivel arranca contra una pared | A medias | Aporta si se arregla |
| Bus | Sí | Sí | A medias | Aporta |
| Carrera | Sí | Sí | El botón dice «parkour» y la instrucción «▼ agacha» | Sobra o hay que rehacerla: se aleja del tema |
| Cable en viaje | Sí | Sí | A medias | Aporta, corto |
| Armar cable | Sí | Sí | No: tablero sin instrucciones dentro | Aporta |
| Despacho | Sí | Sí | No | Aporta |
| Alimentadores | Sí | Sí | No | Aporta |
| Metroplús | Sí | Sí | No | Aporta |
| Operación (un día) | Sí | Sí | Trae una pista abajo | Aporta |
| Gestor de la red | Sí | Sí | A medias | Aporta, para otro tipo de jugador |
| La red (información) | Sí | Sí | Sí | Aporta |
| Historias y memoria | Sí | Sí | Sí | Aporta mucho |
| Jugar juntos (red local/Bluetooth) | La pantalla sí | **No probado con dos aparatos** | No | Candidato a sobrar |
| Colección | Sí | Sí | Sí | Aporta poco |
| Tienda | Sí | **No vende nada** (ver `10-derechos-y-negocio.md`) | No | Hoy sobra |
| Guía y ajustes | Sí | Sí | Sí; botones de 36 px de alto | Aporta |

**Calificación de errores: 6/10.** No se cae, pero puede borrar el avance sin decir nada.
Tres cambios: (1) guardar copia del guardado dañado y avisar; (2) avisar si no se pudo guardar; (3) revisar los números del guardado antes de usarlos.

**Calificación de funciones: 6/10.** Hay muchísimo y abre todo. Sobra variedad y falta explicación: un juego como *Mini Metro* hace una sola cosa y se entiende en un minuto; aquí hay catorce modos.
Tres cambios: (1) una pista de una línea la primera vez en cada modo; (2) esconder los botones que no se usan en ese momento; (3) decidir 4 o 5 modos principales y dejar el resto como «extras».

## Segunda pasada
| Qué hice | Qué pasó | Juicio |
|---|---|---|
| Adelantar el reloj 9 h y abrir «Tu red», tres veces | +11.376 pasajes **cada vez** (0 → 34.128) | S3: se fabrica plata sin jugar |
| Acelerar y girar el volante con dos dedos (simulados) | Los dos responden a la vez | Bien |
| Cambiar entre ciudad dibujada y 3D cuatro veces seguidas | 0 errores | Bien |
| «Jugar juntos» con dos pestañas | Anfitrión e invitado entran al mismo Despacho | Bien |
| Enlace directo (WebRTC) entre dos sesiones de este computador | Conecta | Bien; **falta probar dos teléfonos y leer el QR con la cámara** |

Con esto, «Jugar juntos» funciona en lo básico y ya no lo doy por candidato a sobrar solo por falta de prueba.
