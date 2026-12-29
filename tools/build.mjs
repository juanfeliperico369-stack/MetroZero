#!/usr/bin/env node
/* Construye dist/: index.html (un solo archivo, sin internet), manifest, service worker y .nojekyll.
   Uso: node tools/build.mjs [--url https://usuario.github.io/Repo/]
   Íconos e imagen para compartir: node tools/assets.mjs (usa el Chromium instalado). */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { execFileSync } from 'node:child_process'; import * as V3 from './valle3d.mjs';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), src = p => path.join(root, 'src', p), dist00 = path.join(root, 'dist');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
/* Canal (4.0): web (sin opción), android, ios o premium (Steam, Epic, Microsoft, Amazon: todo abierto y sin anuncios) → dist/canal-X/ */
const CANAL = ['android', 'ios', 'premium'].includes(arg('--canal', '')) ? arg('--canal', '') : '', dist0 = CANAL ? path.join(dist00, 'canal-' + CANAL) : dist00;
const URL_ = arg('--url', 'https://juanfeliperico369-stack.github.io/MetroZero/');
const read = p => fs.readFileSync(p, 'utf8'), dist = dist0;
const version = /version: '([^']+)'/.exec(read(src('js/00-core.js')))[1];
fs.mkdirSync(dist, { recursive: true });
// La versión publicada va sin comentarios de línea completa (el código fuente los conserva). Solo se quita un bloque
// /* … */ que ocupa sus propias líneas y no contiene otro cierre, y las líneas que empiezan por //: nunca código.
const limpia = t => t.replace(/^[ \t]*\/\*(?:(?!\*\/)[\s\S])*\*\/[ \t]*\r?\n/gm, '').replace(/^[ \t]*\/\/[^\n]*\r?\n/gm, '');
const limpiaCss = t => t.replace(/\/\*(?:(?!\*\/)[\s\S])*\*\//g, '');
const data = ['data/valle.js', 'data/red.js', 'data/rutas.js', 'data/lugares.js', 'data/arte.js', 'data/ciudad.js', 'data/ajustes.js', 'data/encicla.js', 'data/vias.js','data/rieles.js','data/rutas_calles.js','data/metroplus.js','data/hitos.js', 'data/campana.js', 'data/cine.js', 'data/idiomas.js', 'data/historia_en.js', 'data/memoria.js','data/coleccion.js', 'data/enlaces.js', 'data/edificios.js', 'data/puentes.js', 'data/metroplus_andenes.js'].filter(p => fs.existsSync(src(p))).map(p => limpia(read(src(p))));
if (fs.existsSync(src('data/guion.js'))) data.push(limpia(read(src('data/guion.js'))));
if (fs.existsSync(src('data/idiomas_mas.js'))) data.push(limpia(read(src('data/idiomas_mas.js'))));   // el inglés que faltaba (5.1)   // la trama en datos (Plan único, M6), si ya llegó
const mods = fs.readdirSync(src('js')).filter(f => f.endsWith('.js')).sort().map(f => limpia(read(src('js/' + f))));
const js = mods.join('\n');
// verificación de sintaxis (el bot interno revisa la lógica)
const tmp = path.join(dist, '.check.js'); fs.writeFileSync(tmp, data.join('\n') + '\n' + js);
try { execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' }); } catch (e) { console.error(String(e.stderr || e)); process.exit(1); } finally { fs.unlinkSync(tmp); }
const head = read(src('head.html')).replace('%FONTS%', read(src('fonts.css'))).replace('%CSS%', limpiaCss(read(src('style.css')))).replaceAll('%URL%', URL_);
const cod3d = V3.codigo(), html = head + read(src('body.html')) + (CANAL ? `<script>window.EM_CANAL=${JSON.stringify(CANAL)};</script>\n` : '') + data.map(d => '<script>' + d + '</script>\n').join('') + cod3d.html + '<script>\n' + js + '\n</script>\n</body></html>\n';
fs.writeFileSync(path.join(dist, 'index.html'), html);
const hash = crypto.createHash('sha1').update(html).digest('hex').slice(0, 8);
const manifest = { name: 'El Metro · La última vuelta', short_name: 'El Metro', description: 'Juego offline sobre el Metro de Medellín: trenes, tranvía, Metroplús, alimentadores y metrocables.', lang: 'es-CO', start_url: './', scope: './', id: './', display: 'standalone', orientation: 'any', background_color: '#0F2238', theme_color: '#0F2238', categories: ['games', 'education'],
  icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }, { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] };
fs.writeFileSync(path.join(dist, 'manifest.webmanifest'), JSON.stringify(manifest, null, 1));
const files = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'favicon.svg'];
fs.writeFileSync(path.join(dist, 'sw.js'), `/* El Metro · service worker: guarda el juego para abrir sin internet, y cada parte de la ciudad 3D donde ya se jugó */
const CACHE = 'el-metro-v${version}-${hash}', VALLE = 'el-metro-valle-${V3.HUELLA}', FILES = ${JSON.stringify(files)};
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => /^el-metro-(v|valle-|3d-|ec-)/.test(k) && k !== CACHE && k !== VALLE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => { if (res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(/\\/valle\\//.test(r.url) ? VALLE : CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => r.mode === 'navigate' ? caches.match('index.html') : undefined)));
});
`);
fs.writeFileSync(path.join(dist, '.nojekyll'), '');
/* los íconos (favicon, PWA) viven en src/iconos/: se copian a dist para que el servidor local y el service worker no den 404 (auditoría G-H28) */
for (const f of fs.existsSync(src('iconos')) ? fs.readdirSync(src('iconos')) : []) fs.copyFileSync(src('iconos/' + f), path.join(dist, f));
fs.copyFileSync(src('paginas/privacidad.html'), path.join(dist, 'privacidad.html'));
fs.copyFileSync(path.join(root, 'tools', 'server.mjs'), path.join(dist, 'server.mjs'));
const nv = V3.datos(dist);
/* las direcciones de antes (5.0: un solo juego): /3d/ y /edicion-claude/ llevan al juego único con su elección puesta. Su service
   worker viejo se reemplaza por uno que se borra solo; las partidas son las mismas (elmetro.v1, mismo origen) */
if (!CANAL) for (const [d, q] of [['3d', '?mapa=3d'], ['edicion-claude', '?interfaz=limpia']]) {
  const o = path.join(dist, d); fs.rmSync(o, { recursive: true, force: true }); fs.mkdirSync(o, { recursive: true });
  fs.writeFileSync(path.join(o, 'index.html'), `<!DOCTYPE html><html lang="es-CO"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>El Metro</title><link rel="canonical" href="${URL_}"><meta http-equiv="refresh" content="3;url=../${q}"><body style="background:#0f2238;color:#fdfbf5;font:18px sans-serif;display:grid;place-content:center;min-height:90vh;text-align:center"><p>El Metro ahora es un solo juego.<br><a style="color:#f6c538" href="../${q}">Entrar</a></p><script>(async()=>{try{for(const r of await navigator.serviceWorker.getRegistrations())if(r.scope.endsWith('/${d}/'))await r.unregister()}catch(e){}location.replace('../${q}')})()</script></body></html>\n`);
  fs.writeFileSync(path.join(o, 'sw.js'), `/* El Metro es un solo juego desde la 5.0: esta copia vieja se retira sola */\nself.addEventListener('install', () => self.skipWaiting());\nself.addEventListener('activate', e => { e.waitUntil(self.registration.unregister().then(() => self.clients.matchAll({ type: 'window' })).then(L => L.forEach(c => { if (/\\/${d}\\//.test(c.url)) c.navigate(c.url); }))); });\n`);
}
console.log(`${path.relative(root, dist)}/index.html ${(html.length / 1024).toFixed(0)} KB · v${version} · cache ${hash} · ciudad 3D: ${cod3d.n} módulos${nv ? ', ' + nv + ' sectores' : ''}`);
