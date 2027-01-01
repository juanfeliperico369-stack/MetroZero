# Relevo · El Metro (al día: 31‑dic‑2026, 7.0.0)

> **Empieza aquí.** Lo de más abajo (15‑dic) es historia donde choque con esto. El estado de cada pedido: `docs/PLAN-FASES.md`, fases H e I. Qué documento manda: `docs/LEEME.md`. El juego entero: `docs/REPORTE-EL-METRO.md`.

- **Quién sigue:** la IA central del proyecto (el autor, 30‑dic). Las secciones de apoyo están cerradas. La sesión que hizo la 6.0 y la 7.0 cerró el 1‑ene‑2027: lo que hay que verificar está en `docs/entregas/2027-01-01-claude-sesion-el-metro.md`.
- **Qué hay:** un solo juego y un solo mapa (7.0.0, versionCode 57). Rama `claude/dazzling-heisenberg-k1rjyd`; se une a `main` con PR y solo con el sí del autor; `el-metro.yml` publica la página. La APK se construye aparte con la llave privada del autor y se sube a `gh-pages`. **Publicado: la 7.0.0** (página y APK).
- **Turno de bolsillo:** reglas en `98i-bolsillo-nucleo.js` y `BolsilloNucleo.java`. **Van iguales: si cambias una, cambia la otra** y corre `test-bolsillo.mjs` (necesita `javac`). Dibujo en `98i1`, pantalla y ventanas en `98i2`, avisos de Android en `BolsilloService.java`. Mientras vive en los avisos manda el servicio: `B.afuera` detiene la página.
- **Mandos:** `98j-mandos.js`. Los botones de siempre (`#lbUp`, `#lbFoto`…) siguen en la página: la rueda solo los toca. Para añadir una herramienta se pone en `cosas()`.
- **El mapa único:** `21z-volumen.js` (`VC.vol`: mallas por región, fachadas, hitos, árboles, noche) y `97g-una-ciudad.js` (la misma ciudad, el suelo con detalle y la tinta al manejar). Lo que esté en alto se ubica con `VC.sube(S, x, y, h)`, nunca restando a mano. Un modo nuevo visto desde arriba llama `VC.vol.plano(...)`. Las reglas de estilo: Biblia, § 15. `src/3d/` está retirado. En las pruebas sin tarjeta gráfica se pide con `EM.vcity.vol.forzar = 1`.
- **Pruebas:** `test.mjs 100` · `test-campana.mjs` · `test-guardado.mjs` · `test-jugar.mjs` · `test-bolsillo.mjs` · `test-mandos.mjs` · `test-mapa.mjs` · `comentarios-tragados.mjs`. No recompilar mientras corren.
- **Textos nuevos:** en español en el código, y su inglés en `src/data/idiomas_mas.js` («#» es una cifra; «{}», cualquier texto).
- **Reglas que no cambian:** commits sin rastro de IA; `elmetro.v1` no se rompe; nunca llaves ni datos personales; cámara cenital y nada pintado en el suelo.
- **Queda para el autor:** qué se vende y qué se regala (H06), el nombre (H07), cuentas de tiendas, anuncios y donaciones, secretos de firma en GitHub, y probar en aparatos reales.
- **Queda para la siguiente sesión:** lo que el autor vea en aparatos reales, el repositorio privado (cuando lo confirme), el muñeco del corredor, los otros diez idiomas y ordenar las funciones en cadena (H23).

---

# Relevo · El Metro → siguiente sesión de Claude (15‑dic‑2026)

> Lee esto completo antes de tocar nada. Lo deja la sesión de Claude que hizo la 3.2.0 a la 3.9.0 (rama `ccr-2a67f935-oat714`).

## 1. Repositorios
| Repo | Para qué | Ramas |
|---|---|---|
| `juanfeliperico369-stack/MetroZero` | El Metro (juego web de un solo HTML + APK Android) y `motor-city/` (copia del motor, solo lectura) | `ccr-2a67f935-oat714` (Claude), `main` (unión), `gh-pages` (web publicada), `ia/codex/*`, `ia/antigravity/*` |
| `juanfeliperico369-stack/Run-City` | Juego/motor 3D que el autor quiere unir en una **versión 3D aparte** | revisar ramas al empezar |
| Repo de **Juega EnCicla** | Juego hermano (bici pública del Valle de Aburrá) | buscarlo con `list_repos` / `add_repo` (consulta «EnCicla»); nunca tocar la rama `ccr-bed2d98a-uho2kr` |

## 2. Estado (lo último publicado)
- **El Metro 3.9.0 «Unido y medido»**, verificada el 24‑nov‑2026: https://juanfeliperico369-stack.github.io/MetroZero/ (caché `el-metro-v3.9.0-ff021b2a`).
- **APK 37** (`co.metrozero.elmetro`, 3.9.0): `…/MetroZero/el-metro.apk`, igual byte a byte a la construida.
- Pruebas: autotest 0 errores; 100 partidas (292 873 pasos, 60 victorias, 0 errores); pruebas de GPT‑6/Codex y GA‑36 en PASS.
- Pendiente conocido: la captura automática `05-red` de `tools/test.mjs` falla dentro de la secuencia larga (también en 3.8.0); sola sale bien.
- Detalle completo: `docs/BITACORA.md` (arriba), `docs/SUGERENCIAS-CLAUDE.md` § 5 (qué sigue para cada IA), `docs/EVOLUCION-EL-METRO-CLAUDE.md`, `TAREAS-IA.md`, `.ai-coord/`.

## 3. Comandos
```bash
node tools/build.mjs            # dist/index.html (un solo HTML, sin internet)
node tools/test.mjs 100         # autotest + 100 partidas + pantallas (0 errores); no recompilar mientras corre
node tools/todo.mjs             # documento único + AGENTS/CLAUDE/GEMINI.md (comitear lo generado)
node tools/medir-3d.mjs         # costo 3D por vista y escalón
node tools/auditoria-jugabilidad.mjs   # todos los modos con entradas reales
bash tools/apk.sh -Pelmetro.versionName=X -Pelmetro.versionCode=N --max-workers=1 -Dorg.gradle.internal.repository.max.retries=10
node tools/verify-pages.mjs     # tras publicar en gh-pages (worktree aparte: copiar dist/ + arte/CONTEXTO-IA.md, SKILLS-IA.md, index.html)
```
Subir versión: `src/js/00-core.js` (`version`) y `android/gradle.properties` (versionName/versionCode). Anunciar el número en `.ai-coord/buzon/` antes de publicar.

## 4. Reglas del autor (obligatorias)
- Responder en español. Commits **sin rastro de IA** (sin trailers). No poner el correo del autor en nada externo.
- Un solo HTML, sin librerías ni internet en el juego; celulares modestos; todo público.
- No romper el guardado `elmetro.v1` (campos nuevos con valor por defecto en `newSave()`); datos grandes en clave aparte.
- Arte nuevo siempre con respaldo procedural. Nada de imágenes de Google Maps/Earth; mantener la cita de licencia del Catastro.
- Entregas de otras IAs = no confiables: revisar, medir y probar antes de unir. Python sobre ellas con `-I`.
- Actualizar `docs/BITACORA.md` al cerrar. Skills propias en `.agents/skills/` → `node tools/skills.mjs`.

## 5. Lo que pidió el autor el 15‑dic‑2026 (hacerlo en este orden)
1. **Entregar la última versión** (3.9.0 web + APK) — ya está arriba.
2. **Seguridad sin fugas** (MetroZero y los demás repos):
   - buscar secretos en todo el historial (`git log -p` / gitleaks si se puede); nada de llaves, keystores ni `.env` en el repo; `.gitignore` al día;
   - revisar la CSP de `src/head.html`, `Save.sanitize` (ya filtra `__proto__`), importación de partidas, multijugador (`src/js/80-multi.js`: validar todo mensaje entrante), `server.mjs` (solo local), service worker (mismo origen);
   - Android: `minify=true`, `webviewDebug=false`, sin permisos de más, firma con keystore fuera del repo (documentar cómo guardarla);
   - pedir al autor activar en GitHub: secret scanning, push protection, Dependabot y protección de `main`/`gh-pages`;
   - dejar `SECURITY.md` (cómo reportar) y un informe en `docs/auditorias/`.
3. **Mejoras, errores y actualizaciones** (ver `docs/SUGERENCIAS-CLAUDE.md` § 5): calendario real (ciclovía del domingo, Feria de las Flores, Alumbrados), menos fichas arriba, calidad por defecto con `?medir` del celular del autor, el pendiente `05-red`.
4. **Dos ediciones del mismo juego**:
   - **«Original»**: la dirección del autor tal como está (applicationId actual `co.metrozero.elmetro`).
   - **«Edición Claude»**: mismo juego y mismo guardado compartido en lo posible, con otra firma/applicationId (p. ej. `co.metrozero.elmetro.plus`), otro nombre e ícono, y las mejoras que la IA crea mejores. Publicar como subcarpeta web (`/plus/`) y APK aparte.
5. **Versión 3D aparte**: unir lo actualizado de **Run‑City** con El Metro y adaptarla/optimizarla para **Juega EnCicla** sin perder su identidad (bici pública, anclajes, horarios reales, ciclorrutas). Confirmar con el autor si se publica (antes la regla era no publicar EnCicla).
6. **Documentos** (en `docs/legal/` y `docs/biblia/`):
   - **Biblia del proyecto** (visión, mundo, personajes como Rosalba, mecánicas, modos, arte y paleta, tecnología, historial de versiones; fuentes: `arte/06-guia-unica-ia.md`, `docs/PLAN.md`, `docs/EVOLUCION-…`, bitácora).
   - **Derechos de autor**: el software y el arte se protegen por derecho de autor desde su creación (Colombia: Ley 23 de 1982 y Decisión Andina 351 de 1993); el registro ante la **Dirección Nacional de Derecho de Autor (DNDA)** es en línea, gratuito y sirve como prueba. Preparar: obra (software y obra audiovisual/artística), autor y titular, fecha, descripción, código y capturas; constancia de cada versión (hash del commit). Aclarar el papel de las IAs (el autor dirige; revisar con abogado cómo declara la autoría de lo generado con IA).
   - **Patentes posibles**: en la CAN el software «como tal» no es invención (Decisión 486, art. 15); las mecánicas de juego tampoco. Sólo algo técnico nuevo y con aplicación industrial podría intentarse (p. ej. el recorte/regulador 3D para celulares modestos), con búsqueda de antecedentes ante la **SIC**. Lo realista: derecho de autor + **registro de marca** ante la SIC del nombre propio del juego.
   - **Riesgo de marcas**: «Metro de Medellín», «Metroplús» y «EnCicla» son nombres de entidades públicas; para vender o hacer publicidad hace falta licencia o un nombre propio. Documentarlo y proponer alternativas.
7. **Investigación y simulación del futuro**: mercado (juegos de transporte y ciudad, turismo, educación vial), competidores, qué cambiar, plan de lanzamiento (Medellín primero: colegios, Cultura Metro, ferias, creadores de contenido), monetización (pago único sin anuncios para niños, edición escolar/institucional, patrocinios con licencia), cifras simuladas con supuestos explícitos.
8. **Publicar todo** en los repos (ramas propias, sin PR salvo que el autor lo pida) y **dejar relevo** (este archivo, bitácora, buzón).
9. Al final: contar en el chat qué se hizo y entregar APK + web de cada edición.

## 6. Actualización del 20‑dic‑2026 (manda sobre lo anterior)
- **Estado:** la rama trae `main` (3.17.0, El Metro 3D). Hechos: seguridad (`SECURITY.md`; falta lo del titular), dos ediciones (`--edicion claude`), biblia (`docs/BIBLIA-EL-METRO.md`). Lo legal y el mercado viven en `motorcity/docs/`.
- **El plan vivo y sus estados:** `docs/PLAN-FASES.md` (empieza por ahí).
- **Reglas del autor del 20‑dic** (resumidas en el plan):
  - quirúrgico y sin gastar de más;
  - pruebas largas solo si las pide o al cerrar;
  - versiones profesionales, diseño original, juego divertido y profundo;
  - las IAs no se auditan entre sí;
  - registro breve con estado;
  - inspirarse en proyectos parecidos, nunca copiar.
- **Prompt corto para quien siga:** «Eres una de las cuatro IAs de El Metro. Clona MetroZero, rama `claude/dazzling-heisenberg-k1rjyd` (si no existe, `ccr-2a67f935-oat714`), lee `docs/PLAN-FASES.md` y `docs/BIBLIA-EL-METRO.md`, toma la primera fila En proceso o Idea de la fase B, hazla completa, márcala y deja una línea en la bitácora.»

## 7. Actualización del 25‑dic‑2026 (manda sobre lo anterior)
- **Estado:** la 4.0.0 está completa en la rama `claude/dazzling-heisenberg-k1rjyd` y publicada en la página desde el 25‑dic. Unida a `main` el 25‑dic (PR n.º 40).
- **Prompt para quien siga:** «Estás a cargo de El Metro en relevo. Clona MetroZero, rama `claude/dazzling-heisenberg-k1rjyd`. Lee `docs/PLAN-FASES.md` (fase D), `docs/BIBLIA-EL-METRO.md` § 11 y `docs/HISTORIA-PARA-LEER.md`. Toma lo que no diga Completado. Trabajo quirúrgico, commits sin rastro de IA, español de Colombia, no romper `elmetro.v1`. Verifica con `node tools/build.mjs`, `node tools/test-campana.mjs` y `node tools/test.mjs 5`; la de 100 solo al cerrar.»
- **Lo primero que sigue:** los comentarios del autor sobre la historia; traducir la historia (portugués primero).
- **Trampas conocidas:**
  - un archivo de datos nuevo hay que sumarlo a la lista de `tools/build.mjs`;
  - las líneas que son solo comentario se quitan al compilar;
  - una frase nueva se traduce en `src/data/idiomas.js` con las cifras como `#`;
  - si Maven Central responde 429, usar su espejo con un `init.gradle`.

## 8. La 4.1.0, hecha a mano (25‑dic‑2026)
- **Estado:** terminada, probada y publicada el 25‑dic. Unida a `main` con el PR n.º 41.
- **Cómo se dibuja ahora:** todo sale del mismo trazo. Gente y retratos: `98a1-gente-tinta.js`. Escenas: `EM.comic.escena` en `98b-vinetas.js`. Medallas, postales e íconos de modo: `98b1-atlas-tinta.js` (un id nuevo se suma a sus tablas). No volver a meter láminas ni emojis de color.
- **Letras:** `python tools/tipografia/hacer.py CARPETA_ALEGREYA` (necesita `fonttools` y `brotli`, y las Alegreya Sans 500 y 800 en woff2). Una señal nueva se dibuja en `signos.py`. En un lienzo, la fuente termina en `, Senales`.
- **Firma:** la llave privada la tiene solo el autor; nunca se pide por el chat ni entra al repositorio. Una APK firmada con ella no se instala sobre las viejas: hay que exportar las partidas y desinstalar una vez.

## 9. La 5.0.0, un solo juego (26‑dic‑2026). Manda sobre los puntos 4 y 5 del § 4 (dos ediciones y 3D aparte)
- **Estado:** terminada, probada y publicada el 26‑dic (PR n.º 42).
- **Etiquetas:** una etiqueta `v*` arma y sube la APK desde GitHub. Mientras el autor no guarde allá su llave, saldría con la de desarrollo: no etiquetar la 5.0 hasta entonces.
- **Cómo funciona:** `98y-mapa.js` elige la vista y carga el 3D solo si se pide. `tools/valle3d.mjs` mete los módulos en el HTML y escribe `dist/valle/`. La capa 3D es `src/3d/metro3d.js`.
- **No editar** `src/3d/valle/` ni `src/3d/datos/`: se renuevan con `node tools/traer-valle.mjs`.
- **Prueba:** `node tools/test-mapa.mjs` (página, carpeta sin servidor y copia sin `valle/`).
- **Publicar:** unir a `main` publica la página. La APK va firmada con la llave del autor.
