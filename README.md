# El Metro

Videojuego sobre el metro, el tranvía, los cables, los buses y la vida de Medellín, construido sobre el mapa real del Valle de Aburrá. Se juega gratis y sin internet, en doce idiomas (la historia, por ahora, en español e inglés).

- **La Línea Cien:** campaña de cien niveles con doce cinemáticas.
- **Ciudad Libre:** el valle a pie, en bici, en taxi, en metro, tranvía, cable o bus, con una guía que cuenta cada estación.
- **La ciudad, dibujada o en 3D:** es la misma partida; se elige en la portada, en Ajustes o en la Pausa.
- **Tu red:** traza rutas y maneja el transporte del valle.
- **Además:** la cabina, despacho, Metroplús, cables, carrera, multijugador local, historia y colección.

| Para jugar | Enlace |
|---|---|
| En la web | https://juanfeliperico369-stack.github.io/MetroZero/ |
| Android | https://juanfeliperico369-stack.github.io/MetroZero/el-metro.apk |
| Windows, Mac y Linux | https://juanfeliperico369-stack.github.io/MetroZero/descargas/El-Metro-Computador.zip |

## Construir
```
node tools/build.mjs          # dist/index.html y dist/valle/ (la ciudad en 3D)
node tools/test.mjs 100       # autotest y 100 partidas: 0 errores
node tools/test-mapa.mjs      # la ciudad dibujada y en 3D, en la misma partida
node tools/test-campana.mjs   # el bot juega los cien niveles
node tools/medir-3d.mjs       # costo de cada vista
node tools/paquetes.mjs       # la descarga de computador
bash tools/apk.sh             # dist/el-metro.apk (ver android/README.md)
```
Al unir a `main`, `.github/workflows/el-metro.yml` prueba el juego y publica la página.

Código en `src/js/*.js` (se concatenan en orden). Datos: `src/data/valle.js` (mapa OSM/SRTM de Juega EnCicla), `src/data/red.js` (líneas, estaciones, datos y trivia; fuentes en `docs/FUENTES.md`).
La historia "La última vuelta" se juega dentro de Ciudad Libre (`src/js/37-trama.js`): caminar, abordar líneas reales, hablar con los personajes y pasar a manejar.
## Mapa del repositorio
| Carpeta | Qué hay |
|---|---|
| `src/` | El juego: `head.html`, `body.html`, `style.css`, `js/*.js` (módulos en orden) y `data/` (`valle.js` mapa OSM/SRTM de Juega EnCicla, `red.js`, `rutas.js`, `lugares.js`, `arte.js` (arte embebido) y `ciudad.js` (barrios, calles, lotes y correcciones con datos oficiales)) |
| `src/3d/` | La ciudad en 3D: la capa de El Metro, los módulos del valle (`valle/`, no se editan aquí) y sus datos (`datos/`) |
| `tools/` | Compilar (`build.mjs`), probar (`test.mjs`, `test-servidor.mjs`), arte (`arte_juego.py`, `assets.mjs`, `arte.mjs`), documentos (`todo.mjs`, `skills.mjs`), APK (`apk.sh`), servidor local (`server.mjs`), verificación contra OpenStreetMap (`osm-ventanas.mjs`, `osm_comparar.py`) |
| `arte/` | Biblia de estilo, referencias, Medellín, historia, folclor, diseño, **guía única para las IA** (`06-guia-unica-ia.md`) y **entregas** de Gemini y ChatGPT (`entregas/`, con su inventario) |
| `docs/` | `BITACORA.md` (estado e historial), `PLAN.md` (fases), `FUENTES.md`, `auditorias/` (servidor local, fidelidad del mapa) y lo histórico |
| `.agents/skills/`, `.claude/skills/` | Skills del proyecto para las IA (`el-metro-desarrollo`, `el-metro-arte`, `medellin-fiel`…) |
| `android/` | Envoltorio WebView para la APK |

Para retomar el trabajo: `docs/PLAN-FASES.md` → `docs/RELEVO-CLAUDE-2026-12.md` → `docs/BIBLIA-EL-METRO.md`. Instrucciones para agentes: `AGENTS.md`, `CLAUDE.md` y `GEMINI.md`, que genera `node tools/todo.mjs`.
