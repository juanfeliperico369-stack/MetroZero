#!/usr/bin/env node
/* Construye El Metro 3D (pedido del autor del 12‑dic‑2026, B3): el mismo El Metro, entero (la portada, los modos, la trama,
   los trenes, los textos, los sonidos y el guardado elmetro.v1), con el mapa jugable de la Ciudad Libre y del Bus en el
   mundo 3D del valle de Run City. Lo que se mueve en el mapa (tú, los carros, la gente, los trenes, el tranvía, los buses,
   los cables, los semáforos y las estaciones) es 3D; nada del 2D queda encima de ti ni pintado en el suelo. Los demás
   modos siguen como siempre.
     dist/3d/index.html     el juego (la página de siempre, con «El Metro 3D» de título) y su capa 3D (m3d/)
     dist/3d/m3d/           la capa 3D de El Metro (src/3d/*.js)
     dist/3d/rc/            lo que se toma de Run City, del commit fijo de src/3d/run-city.json: el motor three.js, el
                            mundo del valle, el acabado, los modelos y los datos del valle (mundo/valle/ciudad)
     dist/3d/sw.js, manifest.webmanifest y los íconos de El Metro: la página instalable
   Uso: node tools/build-3d.mjs [--app] [--construir]   (antes: node tools/build.mjs; si falta dist/index.html, lo construye;
   --app, para la APK: su service worker no guarda nada aparte). Run City se busca
   en $RUN_CITY, ../run-city, ../Run-City o .run-city, y tiene que estar en el commit anotado (sin cambios en lo que se
   copia): así cada El Metro 3D sale de un mundo conocido. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), SRC3 = path.join(ROOT, 'src', '3d');
const DIST = path.join(ROOT, 'dist'), OUT = path.join(DIST, '3d');
const URL_3D = 'https://juanfeliperico369-stack.github.io/MetroZero/3d/';
const CFG = JSON.parse(fs.readFileSync(path.join(SRC3, 'run-city.json'), 'utf8'));
const falla = m => { console.error('✗ ' + m); process.exit(1); };

/* 1 · el juego original, construido */
if (!fs.existsSync(path.join(DIST, 'index.html')) || process.argv.includes('--construir')) execFileSync(process.execPath, [path.join(ROOT, 'tools', 'build.mjs')], { stdio: 'inherit' });
const original = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const version = (original.match(/window\.EM = \{ version: '([^']+)'/) || [])[1] || '0.0.0';

/* 2 · Run City en su commit fijo */
const RC = [process.env.RUN_CITY, path.join(ROOT, '..', 'run-city'), path.join(ROOT, '..', 'Run-City'), path.join(ROOT, '.run-city')].filter(Boolean).find(d => fs.existsSync(path.join(d, 'juego', 'src', 'mundo.js')));
if (!RC) falla('no encuentro Run City: clónalo junto a MetroZero (../run-city) o pon su carpeta en RUN_CITY');
const git = (...a) => execFileSync('git', ['-C', RC, ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
let arbol;
try { arbol = git('rev-parse', CFG.commit + '^{tree}'); } catch { falla('Run City no tiene el commit ' + CFG.commit + ' (git -C ' + RC + ' fetch origin ' + CFG.commit + ')'); }
if (git('rev-parse', 'HEAD^{tree}') !== arbol) falla('Run City (' + RC + ') no está en el commit ' + CFG.commit.slice(0, 8) + ' de src/3d/run-city.json');
const sucio = git('status', '--porcelain', '--', 'juego', 'comun', 'motor', ...CFG.datos);
if (sucio) falla('Run City tiene cambios sin subir en lo que se copia:\n' + sucio.split('\n').slice(0, 8).join('\n'));

/* 3 · la clausura de los módulos: los de la capa 3D importan de ./ (src/3d) o de ../rc/ (Run City); de ahí, todo lo que esos importen */
const reImp = /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g;
const propios = fs.readdirSync(SRC3).filter(f => f.endsWith('.js')).sort();
const rcVistos = new Set(), cola = [...CFG.modulos];
for (const f of propios) { const s = fs.readFileSync(path.join(SRC3, f), 'utf8'); let m; reImp.lastIndex = 0; while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('../rc/')) cola.push(u.slice(6)); else if (u.startsWith('./')) { if (!propios.includes(u.slice(2))) falla(f + ' importa ' + u + ', que no está en src/3d'); } else falla(f + ' importa «' + u + '»: solo ./ (src/3d) o ../rc/ (Run City)'); } }
while (cola.length) {
  const r = path.normalize(cola.pop()); if (rcVistos.has(r)) continue;
  if (r.startsWith('..')) falla('un módulo de Run City importa ' + r + ', que queda fuera de Run City');
  const abs = path.join(RC, r); if (!fs.existsSync(abs)) falla('Run City no tiene ' + r); rcVistos.add(r);
  const s = fs.readFileSync(abs, 'utf8'); let m; reImp.lastIndex = 0;
  while ((m = reImp.exec(s))) { const u = m[1] || m[2] || m[3]; if (u.startsWith('.')) cola.push(path.relative(RC, path.resolve(path.dirname(abs), u))); }
}

/* 4 · la salida, de cero */
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(path.join(OUT, 'm3d'), { recursive: true });
let bytes = 0, archivos = 0;
const poner = (de, a) => { fs.mkdirSync(path.dirname(a), { recursive: true }); try { fs.linkSync(de, a); } catch { fs.copyFileSync(de, a); } bytes += fs.statSync(a).size; archivos++; };
for (const f of propios) poner(path.join(SRC3, f), path.join(OUT, 'm3d', f));
for (const r of [...rcVistos].sort()) poner(path.join(RC, r), path.join(OUT, 'rc', r));
const modBytes = bytes;
const copiarDir = (de, a) => { for (const e of fs.readdirSync(de, { withFileTypes: true })) { if (e.isDirectory()) copiarDir(path.join(de, e.name), path.join(a, e.name)); else poner(path.join(de, e.name), path.join(a, e.name)); } };
for (const d of CFG.datos) { const de = path.join(RC, d); if (!fs.existsSync(de)) falla('Run City no tiene ' + d); if (fs.statSync(de).isDirectory()) copiarDir(de, path.join(OUT, 'rc', d)); else poner(de, path.join(OUT, 'rc', d)); }

/* 5 · la página: la misma de El Metro, con su título y su capa 3D. Nada más cambia: los <script> del juego quedan byte a byte */
let html = original;
const cambiar = (de, a, que) => { if (!html.includes(de)) falla('la página de El Metro ya no tiene ' + que + ': revisa tools/build-3d.mjs'); html = html.split(de).join(a); };
cambiar('<title>El Metro · La última vuelta</title>', '<title>El Metro 3D</title>', 'su <title>');
cambiar('<meta name="application-name" content="El Metro">', '<meta name="application-name" content="El Metro 3D">', 'application-name');
cambiar('<meta name="apple-mobile-web-app-title" content="El Metro">', '<meta name="apple-mobile-web-app-title" content="El Metro 3D">', 'apple-mobile-web-app-title');
cambiar('<h1 class="titulo">El Metro</h1>', '<h1 class="titulo">El Metro <span class="m3d-marca">3D</span></h1>', 'el título de la portada');
/* el «3D» de la portada: una placa mostaza, como las de las estaciones (va en la cabecera para que salga desde el primer cuadro) */
const cab = html.indexOf('</head>'); if (cab < 0) falla('la página no tiene </head>');
html = html.slice(0, cab) + '<style>#cover .titulo .m3d-marca{display:inline-block;margin-left:.14em;padding:.07em .26em .03em;border-radius:.16em;background:#F6C538;color:#0F2238;font-size:.42em;line-height:1;letter-spacing:0;vertical-align:.95em;text-shadow:none}</style>\n' + html.slice(cab);
html = html.replace(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="El Metro 3D">')
  .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${URL_3D}">`)
  .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${URL_3D}">`);
/* la capa 3D: un módulo después de los scripts del juego (sus objetos ya existen cuando corre); el lienzo 3D va debajo del
   lienzo del juego, que queda para la interfaz. Mientras el valle no está listo, la portada y los menús siguen como siempre */
const fin = html.lastIndexOf('</body>'); if (fin < 0) falla('la página no tiene </body>');
html = html.slice(0, fin) + `<script type="module" src="m3d/metro3d.js" onerror="document.documentElement.setAttribute('data-m3d','no')"></script>\n` + html.slice(fin);
/* (14‑dic; el autor: «inicialmente aparece el 2D, y luego carga el 3D») la puerta. La capa 3D es un módulo con decenas de importaciones
   que el navegador pedía solo al terminar de leer la página: en un celular ▶ Jugar ya abría la ciudad 2D y el 3D llegaba después.
   Ahora (1) los módulos se piden desde el <head>, en paralelo con la página (modulepreload), y (2) mientras la capa no se instala, una
   capa transparente no deja tocar nada y un aviso dice que se prepara el valle. La capa marca <html data-m3d> al instalarse (o al no
   poder: sin WebGL, o si el módulo no llega); si nunca la marca, la puerta se abre sola a los 30 s. Sin scripts nuevos: es solo CSS */
const cab2 = html.indexOf('</head>');
const precarga = [...propios.map(f => 'm3d/' + f), ...[...rcVistos].sort().map(r => 'rc/' + r)].map(u => `<link rel="modulepreload" href="${u}">`).join('\n');
const puerta = '<style id="m3dPuerta">'
  + 'html:not([data-m3d]) body::after{content:"";position:fixed;inset:0;z-index:2147483000;background:transparent;animation:m3dAbre 0s linear 30s forwards}'
  + 'html:not([data-m3d]) body::before{content:"Preparando el valle 3D…";position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483001;padding:10px 18px;border-radius:999px;background:#163a5c;border:2px solid #F6C538;color:#fff;font:600 14px/1.2 system-ui,sans-serif;white-space:nowrap;pointer-events:none;box-shadow:0 4px 14px #0006;animation:m3dLate 1.1s ease-in-out infinite alternate,m3dAbre 0s linear 30s forwards}'
  + '@keyframes m3dAbre{to{visibility:hidden}}@keyframes m3dLate{from{opacity:1}to{opacity:.62}}'
  + '@media (prefers-reduced-motion:reduce){html:not([data-m3d]) body::before{animation:m3dAbre 0s linear 30s forwards}}'
  + '</style>';
html = html.slice(0, cab2) + precarga + '\n' + puerta + '\n' + html.slice(cab2);
const guiones = h => [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const g0 = guiones(original), g1 = guiones(html);
if (!g0.length || g0.length !== g1.length || g0.some((s, i) => s !== g1[i])) falla('los <script> del juego cambiaron al armar El Metro 3D: solo se cambian el título y la capa 3D');
fs.writeFileSync(path.join(OUT, 'index.html'), html); bytes += Buffer.byteLength(html); archivos++;

/* 6 · instalable: los íconos de El Metro (los de su APK), su manifiesto y un service worker propio de /3d/ */
const ICONOS = ['icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png', 'favicon.svg'];
for (const f of ICONOS) { if (!fs.existsSync(path.join(DIST, f))) falla('falta dist/' + f + ' (node tools/build.mjs)'); poner(path.join(DIST, f), path.join(OUT, f)); }
const man = JSON.parse(fs.readFileSync(path.join(DIST, 'manifest.webmanifest'), 'utf8'));
fs.writeFileSync(path.join(OUT, 'manifest.webmanifest'), JSON.stringify({ ...man, name: 'El Metro 3D', short_name: 'El Metro 3D',
  description: 'El Metro con el mapa jugable en el mundo 3D del Valle de Aburrá: la Ciudad Libre y el Bus, con sus trenes, tranvía, Metroplús, alimentadores y cables.' }, null, 1));
const huella = crypto.createHash('sha1').update(html).update(propios.map(f => fs.readFileSync(path.join(SRC3, f))).join('\n')).update(CFG.commit).digest('hex').slice(0, 8);
const CACHE = `el-metro-3d-v${version}-${huella}`;
const casco = ['./', './index.html', './manifest.webmanifest', ...ICONOS.map(f => './' + f), ...propios.map(f => './m3d/' + f), ...[...rcVistos].sort().map(r => './rc/' + r), ...CFG.datos.filter(d => d.endsWith('.json')).map(d => './rc/' + d), './rc/mundo/valle/ciudad/indice.json'];
for (const f of casco.slice(2)) if (!fs.existsSync(path.join(OUT, f))) falla('el service worker pediría ' + f + ', que no está en dist/3d');
fs.writeFileSync(path.join(OUT, 'sw.js'), `/* Service worker de El Metro 3D (/3d/): guarda el juego y su capa 3D al instalar, y cada sector del valle la primera vez
   que se pide (así se vuelve a jugar sin internet donde ya se jugó). Los guardados son los de siempre (elmetro.v1). */
const CACHE = '${CACHE}';
const FILES = ${JSON.stringify(casco)};
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('el-metro-3d-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('./index.html').then(c => c || fetch(r)).catch(() => caches.match('./index.html'))); return; }
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(c => c || fetch(r).then(res => { if (res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(CACHE).then(ca => ca.put(r, cp)); } return res; })));
});
`);
/* --app (la APK, .github/workflows/apk-3d.yml): el juego y el valle ya van dentro de la app, así que su service worker no guarda
   nada (guardar los sectores otra vez llenaría el celular con una segunda copia del valle) y borra las cajas que hubiera */
const APP = process.argv.includes('--app');
if (APP) fs.writeFileSync(path.join(OUT, 'sw.js'), `/* Service worker de El Metro 3D en la app: el juego y el valle ya van dentro del APK; aquí no se guarda nada aparte. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('el-metro-3d-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'build-3d.json'), JSON.stringify({ version, edicion: 'El Metro 3D', app: APP, cache: APP ? null : CACHE, runCity: { repo: CFG.repo, commit: CFG.commit }, capa3d: propios, modulosRunCity: rcVistos.size, archivos, bytes }, null, 1));
console.log(`OK El Metro 3D v${version} · Run City ${CFG.commit.slice(0, 8)} · capa 3D ${propios.length} módulos · Run City ${rcVistos.size} módulos (${(modBytes / 1024).toFixed(0)} KB) · ${archivos} archivos, ${(bytes / 1048576).toFixed(1)} MB → dist/3d/`);
