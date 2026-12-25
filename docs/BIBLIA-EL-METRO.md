# Biblia de El Metro y El Metro 3D

> Documento madre del proyecto (20‑dic‑2026). Resume visión, mundo, juego, arte, técnica y negocio. El detalle vive en los
> documentos que cita. Las cuatro IAs que se relevan lo mantienen al día de forma breve.

## 1. Visión
- **Qué es:** un videojuego familiar, sin internet y liviano, para conocer y cuidar Medellín y su sistema de transporte: metro, tranvía, metrocables, Metroplús, alimentadores y bici pública.
- **Para quién:** familias, estudiantes y visitantes de cualquier edad. Corre en celulares modestos y en la web.
- **Promesa:** manejar, recorrer y operar la red real del Valle de Aburrá, y aprender en el camino lo que todos saben y lo que pocos saben de cada lugar.
- **Tres propósitos de cada versión:** profesional y completa; diseño original; divertida, atractiva, intuitiva y profunda.

## 2. El mundo
- **Mapa:** el Valle de Aburrá con relieve, río, calles con nombre (3411), barrios (502), edificios con su huella (más de 600 mil), puentes y 30 piezas de arquitectura icónica (Coltejer, Basílica de la Candelaria, Biblioteca España, Atanasio Girardot…).
- **La red:** 31 líneas y 159 estaciones, con su fecha de apertura y sus colores:

| Línea | Color | Línea | Color |
|---|---|---|---|
| A | `#1C5C9C` | B | `#E38835` |
| Tranvía T‑A | `#59AB42` | H | `#EB318E` |
| J | `#F6C538` | K | `#B8CF40` |
| L (Arví) | `#8E612A` | M | `#743D90` |
| P (Picacho) | `#EC343A` | Metroplús 1 | `#0E6F76` |

- **Épocas:** la red como era en 1995, 1996, 2004, 2008, 2011, 2016 y hoy.
- **Ciudad viva:** la gente reacciona, conversa según la hora y el clima, espera en paraderos y se sienta en bancas. Hay ciclorrutas y zonas de skate.

## 3. Personajes
- **Rosalba:** conductora mayor, pelo canoso recogido, uniforme azul, pañoleta y termo. Protagoniza «La última vuelta», su último viaje antes de jubilarse.
- **La nieta (tú), Don Efraín, Doña Marleny, Wílmar y el agente de tránsito**, con retratos y estados de ánimo.
- **Seis personajes de EnCicla con sus fragmentos**, y seis subtramas con huellas en un diario y reputación por barrio.

## 4. El juego
- **Ciudad Libre (mundo abierto)** es la puerta: caminar, montar bici EnCicla, moto, patinetas, skate o patines; oficios, fotos, crónicas e historia. Desde 🎮 se juega cada modo en su estación y luego se vuelve al mismo punto.
- **Modos:**
  - Metro;
  - Tranvía de Ayacucho;
  - Al volante (3D);
  - Bus;
  - Metroplús;
  - Alimentadores;
  - Metrocable y su viaje;
  - Despacho (puesto de control);
  - Un día de operación (estrategia con hora pico);
  - Ciclovías · Carrera sin fin (con trucos y domingo zen);
  - multijugador en el mismo celular o en red.
- **Progreso y retos:**
  - pasajes 🎫 que se gastan en pintura;
  - reto del día con racha;
  - fantasmas con marca diaria;
  - logros con medallas;
  - taller de la bici (llanta y cadena).
- **Arcade por defecto y realista como opción.** Nunca se amarra el control con un diálogo.
- **El Metro 3D:** una sola cámara cenital que se acerca casi a tercera persona, con las ciclorrutas de Run City (commit fijo en `src/3d/run-city.json`) y la firma de El Metro: tinta azul de dibujo técnico y bruma de cordillera.

## 5. Ediciones
| Edición | Qué es | Web | APK |
|---|---|---|---|
| **Original** | La dirección del autor | raíz de `gh-pages` | `co.metrozero.elmetro` «El Metro» |
| **Edición Claude** | El mismo juego con otra firma (sello, acento verde, barra limpia, reto primero) y las mejoras de la fase B | `/edicion-claude/` (mismo guardado) | `co.metrozero.elmetro.claude` «El Metro EC» |
| **El Metro 3D** | El mundo 3D | `/3d/` | `co.metrozero.elmetro3d` «El Metro 3D» |

## 6. Arte
- **Paleta:** papel `#f1ece0`, tinta `#154a80` y los colores de línea.
- **Luz y fondo:** luz arriba a la izquierda, sin sombra proyectada, fondo transparente o magenta `#FF00FF`, sin texto ni logos en las imágenes.
- **Encargos:** Gemini hace los **G‑** y ChatGPT los **C‑**. Todo arte entra con respaldo procedural (`tools/arte_juego.py`, `Atlas`).
- **Inspiración, nunca copia:** referencias del autor y proyectos parecidos sirven para aprender; ningún material ajeno entra al juego.
- **Detalle:** `arte/06-guia-unica-ia.md`, `arte/entregas/INVENTARIO.md`.

## 7. Técnica
- **Un solo HTML** sin librerías ni internet (`node tools/build.mjs`). WebGL propio con recorte por cámara y regulador automático.
- **Guardado:** `elmetro.v1`. Los campos nuevos llevan valor por defecto; lo pesado va en otra clave, como `elmetro.v1.fantasmas`.
- **Pruebas:** autotest interno y `node tools/test.mjs 100`, con 0 errores.
- **Android:** WebView con lector QR (`tools/apk.sh`).
- **Coordinación:** `.ai-coord/`; plan en `docs/PLAN-FASES.md`; relevo en `docs/RELEVO-CLAUDE-2026-12.md`.

## 8. Historial corto
| Versión | Qué trajo |
|---|---|
| 0.x | Prototipo |
| 1.x | Ciudad con curvas, arquitectura icónica, vistas 3D |
| 2.0 | Taller de arte y carrera |
| 3.0–3.1 | Motor City adaptado, fluidez y tranvía |
| 3.2 | Todo abierto y modos en el mundo abierto |
| 3.4–3.7 | Jugo, ciclovías, ciudad viva, reto del día, épocas, pintura |
| 3.8–3.9 | Unión de las IAs, 3D recortado, operación, taller de la bici |
| 3.10–3.17 | El Metro 3D con Run City y su firma |

Detalle en `docs/BITACORA.md`.

## 9. Propiedad intelectual y marcas
- **Derechos de autor:**
  - el software y el arte se protegen desde su creación (Ley 23 de 1982 y Decisión Andina 351);
  - el registro en la Dirección Nacional de Derecho de Autor (DNDA) es en línea, gratuito y sirve de prueba;
  - la guía paso a paso está en `motorcity/docs/propiedad-intelectual/08`.
- **Patentes:** en la Comunidad Andina el software «como tal» y las mecánicas de juego no son patentables (Decisión 486, art. 15). Lo realista es el derecho de autor y la marca propia ante la SIC (`…/07`).
- **Riesgo de marcas:** «Metro de Medellín», «Metroplús» y «EnCicla» pertenecen a entidades públicas. Para vender o anunciar el juego hace falta licencia o un nombre comercial propio, y debe consultarse a un abogado.

## 10. Mercado y lanzamiento (resumen)
- **Lanzamiento en Medellín primero:** colegios, Cultura Metro, ferias de ciencia y creadores de contenido locales.
- **Modelo de ganancias:** pago único sin anuncios (es para niños), edición escolar o institucional, y patrocinios o licencias con las entidades.
- **Detalle y simulación:** `motorcity/docs/MERCADO-FUTURO-Y-LANZAMIENTO.md`.
