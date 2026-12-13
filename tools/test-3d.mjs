#!/usr/bin/env node
/* Prueba de El Metro 3D (dist/3d, de node tools/build-3d.mjs). Es honesta: entra por los botones del juego (Jugar, que abre
   la Ciudad Libre en San Antonio; Todos los modos, Metroplús y alimentadores y el primer tramo), maneja con el teclado, espera por estado (nunca
   por tiempo) y no mueve al jugador a mano.
   Comprueba lo que pidió el autor (12‑dic‑2026, B3; § 2.6 del relevo del sábado 12‑dic):
   - es El Metro entero: el mismo código del juego, byte a byte, más la capa 3D; su portada; su ícono; su guardado (elmetro.v1);
   - el mapa jugable de la Ciudad Libre y del Bus es el valle 3D de Run City, y nada del 2D queda encima de ti;
   - las estaciones de El Metro caen sobre las del valle (aValle, medido con Parque Berrío, Niquía y La Estrella);
   - con ⬆ caminas y manejas el bus por el valle, y el 3D va contigo;
   - sin «Orbe» ni «Run City» a la vista y sin errores.
   Uso: node tools/test-3d.mjs [--capturas]   (antes: node tools/build.mjs && node tools/build-3d.mjs) */
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http';
import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url), { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIR = path.join(ROOT, 'dist', '3d'), DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'tools', 'out-3d'), CAPTURAS = process.argv.includes('--capturas'); if (CAPTURAS) fs.mkdirSync(OUT, { recursive: true });
let fallas = 0; const ok = (c, m, extra) => { console.log((c ? '  ✓ ' : '  ✗ ') + m + (extra !== undefined ? ' ' + JSON.stringify(extra) : '')); if (!c) fallas++; };
const t0 = Date.now(), seg = () => ((Date.now() - t0) / 1000).toFixed(0) + ' s';
if (!fs.existsSync(path.join(DIR, 'index.html'))) { console.error('✗ falta dist/3d: node tools/build.mjs && node tools/build-3d.mjs'); process.exit(1); }
const Z_NORTE = (6.46 - 6.015) * 110574;   // el norte del valle (src/3d/mundo3d.js): la escena va en metros desde ahí

console.log('1) La página: El Metro entero, con su título, su ícono y su capa 3D');
const html3 = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'), html0 = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const scripts = h => [...h.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
const s3 = scripts(html3), s0 = scripts(html0);
ok(s0.length > 0 && s3.length === s0.length && s3.every((s, i) => s === s0[i]), 'el código del juego es el de El Metro, byte a byte (' + s0.length + ' bloques, ' + (s0.join('').length / 1048576).toFixed(1) + ' MB)');
const externos = [...html3.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map(m => m[1]);
ok(externos.length === 1 && externos[0] === 'm3d/metro3d.js', 'lo único que se suma es la capa 3D', externos);
const man = JSON.parse(fs.readFileSync(path.join(DIR, 'manifest.webmanifest'), 'utf8'));
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
ok(man.name === 'El Metro 3D' && /<title>El Metro 3D<\/title>/.test(html3), 'se llama «El Metro 3D»', { manifiesto: man.name });
ok(man.icons.every(i => fs.existsSync(path.join(DIST, i.src)) && sha(path.join(DIR, i.src)) === sha(path.join(DIST, i.src))), 'sus íconos son los de El Metro (los de su APK), no los de Run City', man.icons.map(i => i.src));
const capa = fs.readdirSync(path.join(DIR, 'm3d')).map(f => fs.readFileSync(path.join(DIR, 'm3d', f), 'utf8')).join('\n');
const textos = [...capa.matchAll(/(['"`])((?:(?!\1)[^\\\n]|\\.){3,})\1/g)].map(m => m[2]).filter(t => /\s/.test(t) && !/^[.#\w-]+[{:\s]/.test(t));
ok(!textos.some(t => /Orbe|Run City/i.test(t)), 'la capa 3D no le muestra «Orbe» ni «Run City» al jugador', textos.filter(t => /Orbe|Run City/i.test(t)).slice(0, 3));
const b3d = JSON.parse(fs.readFileSync(path.join(DIR, 'build-3d.json'), 'utf8')), rcj = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', '3d', 'run-city.json'), 'utf8'));
ok(b3d.runCity.commit === rcj.commit && b3d.cache.startsWith('el-metro-3d-'), 'el valle sale del commit fijo de Run City (' + rcj.commit.slice(0, 8) + ') y su caché es propia', { cache: b3d.cache });

/* un servidor de la carpeta, como GitHub Pages */
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.css': 'text/css', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(DIR, path.normalize(p).replace(/^(\.\.[/\\])+/, ''));
  if (!f.startsWith(DIR)) { r.writeHead(403); r.end(); return; }
  fs.stat(f, (e, st) => { if (e || !st.isFile()) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream', 'content-length': st.size }); fs.createReadStream(f).pipe(r); });
});
await new Promise(res => srv.listen(0, '127.0.0.1', res));
const URL0 = 'http://127.0.0.1:' + srv.address().port + '/';

const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(), errores = [];
/* CPU_LENTA=4: la CPU frenada (como un celular modesto o la máquina de la CI), para reproducir en casa lo que solo falla allá */
if (Number(process.env.CPU_LENTA) > 1) await (await ctx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.CPU_LENTA) });
p.on('pageerror', e => errores.push('pageerror: ' + e.message)); p.on('console', m => { if (m.type() === 'error') errores.push('console: ' + m.text().slice(0, 300)); });
const foto = async n => { if (CAPTURAS) await p.screenshot({ path: path.join(OUT, 'metro3d-' + n + '.png') }); };
const espera = (fn, arg, ms = 240000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 250 }).then(() => true, () => false);
const aLaVista = () => p.evaluate(() => /Orbe|Run City/i.test(document.body.innerText));
const visible = id => p.evaluate(i => { const e = document.getElementById(i); return !!(e && e.offsetParent); }, id);
const tam = sel => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), visible: !!e.offsetParent }; }, sel);
/* si el juego abre un aviso de bienvenida (la primera vez), se cierra con su botón, como lo haría una persona */
const avisos = async () => { for (let i = 0; i < 4 && await p.evaluate(() => { const m = document.getElementById('modal'); return !!(m && !m.hidden && m.offsetParent); }); i++) { const bt = await p.$('#modal button.pri, #modal button'); if (!bt) break; await bt.click(); await p.waitForTimeout(150); } };
/* salir por la pausa (❚❚ → Salir): vuelves a los menús de siempre y el valle se esconde */
const salir = async () => {
  await p.click('#gPause'); await p.click('#pzX');
  return espera(() => !METRO3D.activo && !document.getElementById('game').offsetParent, null, 20000);
};
/* ¿hay algo 2D pintado encima de ti? Lee el lienzo del juego (#gcv) en un cuadro de 16 px CSS alrededor de tu cuerpo o del centro
   de tu bus. La lluvia (sus rayas, rgb 210 228 240) cae sobre todo y no cuenta */
/* los destellos de pantalla completa (la foto o la llegada de la historia: Game.st.flash; un acierto o un choque: EM.jugo; el relámpago
   de la tormenta: Mundo.overlay pinta blanco al 45 % cada 9 s de Game.st.t durante 0,12 s) duran unos cuadros y no son un letrero
   encima de ti: antes de mirar se espera a que se apaguen, por estado (en una CPU lenta duran más). El clima sigue el reloj de verdad,
   así que la tormenta sale solo a ciertas horas: por eso esta prueba fallaba en la CI unas veces sí y otras no. Para el relámpago se
   deja un margen de 0,3 s a cada lado, porque el lienzo que se lee es el del último cuadro dibujado */
const sinDestello = () => espera(() => {
  const st = Game.st || {}; let tormenta = false; try { tormenta = !!Mundo.weather().storm; } catch { /* sin clima */ }
  const f = ((st.t || 0) % 9 + 9) % 9, relampago = tormenta && (f < 0.42 || f > 8.7);
  return !Game.paused && !(st.flash > 0) && !relampago && !(EM.jugo && EM.jugo.flashC && performance.now() / 1000 - EM.jugo.flashT < EM.jugo.flashD);
}, null, 30000);
const encima = () => sinDestello().then(() => p.evaluate(Z_NORTE => {
  const st = Game.st, bus = Game.mode === EM.modes.bus, c = Math.cos(st.h || 0), s = Math.sin(st.h || 0);
  const x = bus ? st.x + c * 2.4 : st.x, y = bus ? st.y + s * 2.4 : st.y, q = METRO3D.camara.pantalla(x, METRO3D.yj + (bus ? 1.6 : 0.9), y - Z_NORTE);
  const cv = document.getElementById('gcv'), k = cv.width / cv.clientWidth, r = Math.round(8 * k);
  if (!q) return { px: -1 };
  const d = cv.getContext('2d').getImageData(Math.round(q.x * k) - r, Math.round(q.y * k) - r, 2 * r, 2 * r).data; let n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 8 && !(Math.abs(d[i] - 210) < 10 && Math.abs(d[i + 1] - 228) < 10 && Math.abs(d[i + 2] - 240) < 10)) n++;
  /* para entender un fallo: el color medio del cuadro, la pausa, si el valle de aquí está armado, el destello del jugo y la fase */
  let R = 0, G = 0, B = 0, A = 0; for (let i = 0; i < d.length; i += 4) { R += d[i]; G += d[i + 1]; B += d[i + 2]; A += d[i + 3]; } const m = d.length / 4, J = EM.jugo || {};
  return { px: n, x: Math.round(q.x), y: Math.round(q.y), llamadas: METRO3D.mundo.render.info.render.calls, rgba: [R, G, B, A].map(v => Math.round(v / m)), pausa: !!Game.paused, fase: st.ph || st.mode,
    destello: !!(J.flashC && performance.now() / 1000 - (J.flashT || 0) < (J.flashD || 0)), flash: +(st.flash || 0).toFixed(2), cuadros: METRO3D.cuadros };
}, Z_NORTE));

try {
  console.log('2) La portada de siempre, con «El Metro 3D»');
  await p.goto(URL0); ok(await espera(() => window.EM && EM.ready && window.METRO3D, null, 90000), 'el juego arranca (' + seg() + ')');
  const portada = await p.evaluate(() => ({ titulo: document.title, h1: document.querySelector('#cover h1').textContent, visible: !!document.getElementById('cover').offsetParent, webgl: !METRO3D.error }));
  ok(portada.visible && portada.titulo === 'El Metro 3D' && /El Metro\s*3D/.test(portada.h1), 'la portada dice «El Metro 3D»', portada);
  const play = await tam('#bPlay'), modos = await tam('#bModos');
  ok(play && play.visible && modos && modos.visible && Math.min(play.h, modos.h) >= 44, 'Jugar y Todos los modos en la portada, de 44 px o más', { play, modos });
  ok(!(await aLaVista()), 'sin «Orbe» ni «Run City» en la portada');
  await foto('1-portada');

  console.log('3) Las estaciones de El Metro sobre las del valle (aValle)');
  const med = await p.evaluate(async () => {
    const { aValle } = await import(new URL('m3d/mundo3d.js', location.href).href), I = await (await fetch('rc/mundo/valle/ciudad/indice.json')).json();
    const out = [], tres = {};
    for (const e of I.estaciones || []) { const m = NET.stations.find(h => h.name === e.nombre); if (!m) continue; const [x, z] = aValle(m.x, m.y), d = Math.hypot(e.posicion[0] - x, e.posicion[1] - z); out.push(d); if (/^(Parque Berrío|Niquía|La Estrella)$/.test(e.nombre)) tres[e.nombre] = Math.round(d); }
    out.sort((a, b) => a - b); return { n: out.length, mediana: Math.round(out[out.length >> 1] || 0), media: Math.round(out.reduce((a, b) => a + b, 0) / Math.max(1, out.length)), tres };
  });
  ok(med.n >= 20 && Object.keys(med.tres).length === 3 && Object.values(med.tres).every(d => d <= 70) && med.mediana <= 40, 'Parque Berrío, Niquía y La Estrella caen en su sitio del valle (70 m o menos), y la mitad de las ' + med.n + ' estaciones a 40 m o menos', med);

  console.log('4) Jugar: la Ciudad Libre en San Antonio, en el valle 3D');
  await p.click('#bPlay'); await avisos();
  const enValle = await espera(() => METRO3D.error || (METRO3D.estado.capa === EM.modes.libre && METRO3D.cuadros > 40 && !Game.paused));
  const e3 = await p.evaluate(() => ({ error: METRO3D.error, libre: METRO3D.estado.capa === EM.modes.libre, cuadros: METRO3D.cuadros, vista: Game.st.vista3 }));
  ok(enValle && !e3.error && e3.libre, 'la Ciudad Libre se juega en el valle 3D (' + seg() + ')', e3);
  ok(!(await aLaVista()), 'sin «Orbe» ni «Run City» mientras carga ni al jugar');
  await avisos();
  const sobre = await encima();
  ok(sobre.px === 0 && sobre.x > 0 && sobre.x < 412 && sobre.y > 46 && sobre.y < 860 && sobre.llamadas > 15, 'nada del 2D pintado encima de ti: el lienzo del juego está vacío donde estás', sobre);
  const yo = await p.evaluate(Z_NORTE => { const st = Game.st, J = METRO3D.actores.jug, r = J && J.modelo.raiz; return { visible: !!(r && r.visible && r.parent), m: r ? +Math.hypot(r.position.x - st.x, r.position.z - (st.y - Z_NORTE)).toFixed(2) : null, modo: st.mode }; }, Z_NORTE);
  ok(yo.visible && yo.m <= 2, 'tú eres la persona 3D, donde dice el juego (2 m o menos)', yo);
  await foto('2-libre');
  /* caminar con ⬆, como una persona: el juego te mueve y la persona 3D va contigo */
  const antes = await p.evaluate(() => ({ x: Game.st.x, y: Game.st.y }));
  await p.keyboard.down('ArrowUp');
  const anduvo = await espera(a => Math.hypot(Game.st.x - a.x, Game.st.y - a.y) > 6, antes, 40000);
  await p.keyboard.up('ArrowUp');
  const sigue = await p.evaluate(Z_NORTE => { const st = Game.st, r = METRO3D.actores.jug.modelo.raiz.position; return { m: +Math.hypot(r.x - st.x, r.z - (st.y - Z_NORTE)).toFixed(2), anduvo: +Math.hypot(st.x, st.y).toFixed(0) }; }, Z_NORTE);
  ok(anduvo && sigue.m < 2, 'con ⬆ caminas por el valle y la persona 3D va contigo (menos de 2 m de diferencia)', { m: sigue.m });
  await foto('3-caminando');
  ok(await salir(), 'al salir vuelves a los menús de siempre y el valle se esconde');

  console.log('5) Todos los modos → Metroplús y alimentadores: el bus por el valle 3D');
  if (await visible('levels')) await p.click('#lBack');
  if (await visible('cover')) await p.click('#bModos');
  await p.waitForSelector('#menu', { state: 'visible', timeout: 15000 });
  await p.click('#mList .modo[data-m="bus"]'); await p.waitForSelector('#levels', { state: 'visible', timeout: 15000 });
  await p.click('#lBody [data-l]'); await avisos();
  const enBus = await espera(() => METRO3D.error || (METRO3D.estado.capa === EM.modes.bus && METRO3D.cuadros > 40 && !Game.paused));
  const eb = await p.evaluate(() => ({ error: METRO3D.error, bus: METRO3D.estado.capa === EM.modes.bus, tipo: Game.st.kind, linea: Game.st.line, fase: Game.st.ph }));
  ok(enBus && !eb.error && eb.bus, 'el Bus se maneja en el valle 3D (' + seg() + ')', eb);
  await avisos();
  const sobreBus = await encima();
  ok(sobreBus.px === 0 && sobreBus.x > 0 && sobreBus.x < 412 && sobreBus.y > 46 && sobreBus.y < 860, 'nada del 2D pintado encima de tu bus', sobreBus);
  await foto('4-bus');
  const b0 = await p.evaluate(() => ({ x: Game.st.x, y: Game.st.y }));
  await p.keyboard.down('ArrowUp');
  const rueda = await espera(a => Game.st.ph !== 'ready' && Math.hypot(Game.st.x - a.x, Game.st.y - a.y) > 15, b0, 60000);
  await p.keyboard.up('ArrowUp');
  const vb = await p.evaluate(() => ({ fase: Game.st.ph, v: +Math.abs(Game.st.vf).toFixed(1), cuadros: METRO3D.cuadros }));
  ok(rueda, 'con ⬆ el bus arranca y avanza por su ruta en el valle', vb);
  await foto('5-bus-andando');
  ok(await salir(), 'al salir del Bus, el valle se esconde');

  console.log('6) Sin errores y con el guardado de siempre');
  const fin = await p.evaluate(() => ({ em: (EM.errors || []).slice(0, 6), claves: Object.keys(localStorage), guardado: (() => { try { return !!JSON.parse(localStorage.getItem('elmetro.v1')); } catch { return false; } })(), ms: +METRO3D.ms.toFixed(1) }));
  ok(!errores.length && !fin.em.length, 'sin errores en la consola ni en el juego', errores.slice(0, 6).concat(fin.em));
  ok(fin.guardado && fin.claves.every(k => k.startsWith('elmetro')), 'el guardado es elmetro.v1, el de El Metro (nada nuevo en el almacenamiento)', fin.claves);
  console.log('     cuadro 3D: ' + fin.ms + ' ms en promedio (WebGL por software)');
} catch (e) { ok(false, 'la prueba se detuvo: ' + e.message.split('\n')[0]); await foto('error').catch(() => {}); }
await b.close(); srv.close();
console.log(fallas ? '\n✗ ' + fallas + ' FALLAS (' + seg() + ')' : '\n✓ El Metro 3D: todo en verde (' + seg() + ')');
process.exit(fallas ? 1 : 0);
