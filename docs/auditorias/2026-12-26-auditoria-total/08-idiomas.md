# Idiomas (área I)

**Mi juicio es fuerte en español, bueno en inglés y débil en los otros diez**: para esos hace falta una persona nativa. Solo revisé una muestra de la tabla de lo esencial.

## Medido
Recorrí portada, modos, ajustes, red, jugar juntos, colección y tienda en cada idioma (360×740).

| Idioma | Cómo se ve la interfaz | Textos sin traducir que salieron | Textos cortados | Historia (campaña, cinemáticas, memoria) |
|---|---|---|---|---|
| Español | completo | — | los del HUD | completa |
| Inglés | casi completo | ~117 | 15–16 | traducida |
| pt, fr, de, it, ru, tr, id, ja, zh, ko | **mezcla** del idioma, inglés y español | ~117–118 en español, y además casi todo lo demás en inglés | 15–16 | **0 % traducida**: se ve en inglés |

- El diccionario de los diez idiomas tiene **117 frases**; el inglés, unas 950.
- La historia son unos **50 000 caracteres** en español (30 000 de campaña, cine y guion; 21 000 de memoria). Traducirla a 10 idiomas son unos 500 000 caracteres.
- Los textos dibujados dentro del lienzo no pasan por el traductor.
- En esta máquina los caracteres japoneses, chinos, coreanos y rusos **sí se ven** (`img/idiomas.jpg`); en un teléfono depende de sus letras instaladas.

## Correcciones: lo que se ve en español aun en inglés
| Clave (frase en español) | Qué se ve | Problema | Arreglo |
|---|---|---|---|
| `El Metro está cerrado (abre a las # a. m.)…` | en español | falta en `en` | añadir: “The Metro is closed (opens at # a.m.). You can keep driving here.” |
| `Despacha # trenes` | en español | falta | “Dispatch # trains” |
| `Gana # estrellas` | en español | falta | “Earn # stars” |
| `El parque honra a Pedro Justo Berrío…` (y demás datos de estación) | en español | falta todo el bloque | traducir los datos de estación |
| Textos de «Jugar juntos» (red local, Bluetooth) | en español | falta | traducir |

La lista completa por idioma sale de `EM.idioma.falta` al recorrer las pantallas.

## Muestra de los otros idiomas
| Idioma | Frase | Texto actual | Problema | Arreglo |
|---|---|---|---|---|
| pt | Importar partidas | «Importar jogos» | dice «importar juegos» | «Importar progresso salvo» |
| fr | Deshacer | «Annuler l'arrêt» | suena a «anular la parada»; revisar el contexto | «Annuler», si no es sobre paradas |
| resto de la muestra | — | — | no vi errores graves | revisión por nativos |

## Español
La escritura es natural y colombiana; no encontré faltas de ortografía en la campaña, las cinemáticas ni la memoria (lectura mía, sin corrector automático; **no leí cada botón del juego**). Los personajes hablan de usted y el narrador de tú: funciona, salvo el caso de Doña Luz (ver `07`).

**Calificación: 4/10.** Doce idiomas en el menú prometen más de lo que hay.
Tres cambios: (1) ofrecer solo español e inglés hasta completar los demás; (2) cerrar las ~117 frases del inglés; (3) títulos que se ajusten en vez de cortarse.
