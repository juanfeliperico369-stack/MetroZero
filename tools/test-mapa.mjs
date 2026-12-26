#!/usr/bin/env node
/* Prueba del juego único (5.0): una sola partida y dos maneras de ver la ciudad, «Dibujada» y «En 3D» (src/js/98y-mapa.js).
   Es honesta: entra por los botones, anda con el teclado, espera por estado y no mueve al jugador a mano. Tres recorridos a la vez:
   1 · la página: portada, Ciudad Libre dibujada, cambio a 3D y de vuelta desde la Pausa, el bus, el guardado y las direcciones viejas
   2 · la carpeta del computador, abierta con doble clic (file://): el 3D también abre
   3 · una copia sin la carpeta valle/: se dice y se sigue en la ciudad dibujada
   Uso: node tools/test-mapa.mjs [--capturas]   (antes: node tools/build.mjs) */
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url), { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIR = path.join(ROOT, 'dist'), OUT = path.join(ROOT, 'tools', 'out-3d'), CAPTURAS = process.argv.includes('--capturas'); fs.mkdirSync(OUT, { recursive: true });
let fallas = 0; const t0 = Date.now(), seg = () => ((Date.now() - t0) / 1000).toFixed(0) + ' s', Z_NORTE = (6.46 - 6.015) * 110574;
const di = n => (c, m, extra) => { console.log((c ? '  ✓ ' : '  ✗ ') + n + ' · ' + m + (extra !== undefined ? ' ' + JSON.stringify(extra) : '') + ' (' + seg() + ')'); if (!c) fallas++; return c; };
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
const pedidos = [], servir = sinValle => new Promise(res => {
  const srv = http.createServer((q, r) => {
    let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; if (!sinValle) pedidos.push(p); const f = path.join(DIR, path.normalize(p));
    fs.stat(f, (e, st) => { if (e || !st.isFile() || !f.startsWith(DIR) || (sinValle && p.startsWith('/valle/'))) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': TIPOS[path.extname(f)] || 'application/octet-stream', 'content-length': st.size }); fs.createReadStream(f).pipe(r); });
  }).listen(0, '127.0.0.1', () => res({ srv, url: 'http://127.0.0.1:' + srv.address().port + '/' }));
});
const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pagina = async () => { const ctx = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await ctx.newPage(); p.setDefaultTimeout(150000); p.errores = []; p.on('pageerror', e => p.errores.push(e.message)); p.on('console', m => { if (m.type() === 'error') p.errores.push(m.text().slice(0, 300)); }); return p; };
const foto = async (p, n) => { if (CAPTURAS || n === 'error') await p.screenshot({ path: path.join(OUT, 'mapa-' + n + '.png') }); };
/* los plazos son largos a propósito: en GitHub no hay tarjeta gráfica y abrir el 3D puede tomar minutos. Si algo no llega, falla igual.
   Espera por reloj y no por cuadros (waitForSelector mira en cada cuadro): sin tarjeta gráfica, el navegador puede pasar muchos segundos sin pintar */
const espera = (p, fn, arg, ms = 240000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 250 }).then(() => true, () => false);
/* si el juego abre un aviso de bienvenida, se cierra con su botón, como lo haría una persona */
/* qué había en la pantalla cuando algo se detuvo */
const parte = p => p.evaluate(() => ({ pantalla: UI.cur, pila: UI.stack, pausa: Game.paused, modo: Game.mode && Game.mode.id, aviso: document.getElementById('modal').hidden ? '' : document.getElementById('mBody').innerText.slice(0, 160), en3d: !!(window.METRO3D && METRO3D.activo), cuadros: window.METRO3D && METRO3D.cuadros, errores: EM.errors.slice(0, 4) })).catch(e => e.message);
const avisos = async p => { for (let i = 0; i < 4 && await p.evaluate(() => !document.getElementById('modal').hidden); i++) { const bt = await p.$('#modal button.pri, #modal button'); if (!bt) break; await bt.click(); await p.waitForTimeout(150); } };
const listo = p => espera(p, () => window.EM && EM.ready && !document.getElementById('bPlay').disabled, null, 90000);
const en3d = (p, modo) => espera(p, m => window.METRO3D && (METRO3D.error || (METRO3D.estado.capa === EM.modes[m] && METRO3D.cuadros > 30 && !Game.paused)), modo);
const elige = async (p, v) => { await p.click('#gPause'); await p.click('#pzMapa [data-mapa="' + v + '"]'); };
const anda = async (p, m) => { const a = await p.evaluate(() => ({ x: Game.st.x, y: Game.st.y })); await p.keyboard.down('ArrowUp'); const r = await espera(p, ([a, m]) => Math.hypot(Game.st.x - a.x, Game.st.y - a.y) > m, [a, m], 150000); await p.keyboard.up('ArrowUp'); return r; };
/* ¿hay algo 2D pintado encima de ti? Lee el lienzo del juego (#gcv) en un cuadro de 16 px CSS alrededor de tu cuerpo o del centro
   de tu bus. La lluvia (sus rayas, rgb 210 228 240) cae sobre todo y no cuenta */
/* los destellos de pantalla completa (la foto o la llegada de la historia: Game.st.flash; un acierto o un choque: EM.jugo; el relámpago
   de la tormenta: Mundo.overlay pinta blanco al 45 % cada 9 s de Game.st.t durante 0,12 s) duran unos cuadros y no son un letrero
   encima de ti: antes de mirar se espera a que se apaguen, por estado (en una CPU lenta duran más). El clima sigue el reloj de verdad,
   así que la tormenta sale solo a ciertas horas: por eso esta prueba fallaba en la CI unas veces sí y otras no. Para el relámpago se
   deja un margen de 0,3 s a cada lado, porque el lienzo que se lee es el del último cuadro dibujado */
const sinDestello = p => espera(p, () => {
  const st = Game.st || {}; let tormenta = false; try { tormenta = !!Mundo.weather().storm; } catch { /* sin clima */ }
  const f = ((st.t || 0) % 9 + 9) % 9, relampago = tormenta && (f < 0.42 || f > 8.7);
  return !Game.paused && !(st.flash > 0) && !relampago && !(EM.jugo && EM.jugo.flashC && performance.now() / 1000 - EM.jugo.flashT < EM.jugo.flashD);
}, null, 120000);
const encima = p => sinDestello(p).then(() => p.evaluate(Z_NORTE => {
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


async function web() {
  const ok = di('página'), { srv, url } = await servir(false), p = await pagina();
  try {
    await p.goto(url); ok(await listo(p), 'el juego arranca');
    const s = await p.evaluate(() => { const B = [...document.querySelectorAll('#cvMapa [data-mapa]')].map(b => { const r = b.getBoundingClientRect(); return { v: b.dataset.mapa, on: b.classList.contains('on'), h: Math.round(r.height), dentro: r.left >= 0 && r.right <= innerWidth }; }); return { B, titulo: document.title, capa: !!window.METRO3D }; });
    ok(s.B.length === 2 && s.B[0].on && !s.B[1].on && s.B.every(b => b.h >= 44 && b.dentro) && !s.capa, 'la portada ofrece las dos y arranca en «Dibujada», sin cargar el 3D', s); await foto(p, '1-portada');
    await p.click('#bPlay'); await avisos(p); ok(await espera(p, () => Game.mode === EM.modes.libre && !Game.paused, null, 150000) && await anda(p, 4), 'Ciudad Libre dibujada: con ⬆ caminas'); await foto(p, '2-dibujada');
    ok(!pedidos.some(q => q.startsWith('/valle/')), 'dibujada, no se pide ni un dato del 3D');
    const antes = await p.evaluate(() => { window._st = Game.st; return { x: Game.st.x, y: Game.st.y, w: Save.d.wallet }; });
    await elige(p, '3d'); ok(await en3d(p, 'libre'), 'desde la Pausa pasa a 3D'); await avisos(p);
    const d = await p.evaluate(a => ({ error: METRO3D.error, misma: window._st === Game.st, m: Math.hypot(Game.st.x - a.x, Game.st.y - a.y), w: Save.d.wallet === a.w, vista: Game.st.vista3 }), antes);
    ok(!d.error && d.misma && d.m < 5 && d.w && d.vista === 'cen3d', 'es la misma partida, en el mismo sitio y con lo mismo en el bolsillo', d);
    const e = await encima(p); ok(e.px === 0 && e.llamadas > 15, 'nada 2D pintado encima de ti', e);
    ok(await anda(p, 5), 'en 3D con ⬆ caminas'); const yo = await p.evaluate(Z => { const st = Game.st, r = METRO3D.actores.jug.modelo.raiz; return r.visible ? +Math.hypot(r.position.x - st.x, r.position.z - (st.y - Z)).toFixed(2) : 99; }, Z_NORTE); ok(yo < 2, 'la persona 3D va contigo', yo); await foto(p, '3-en3d');
    ok(!(await p.evaluate(() => /Orbe|Run City/i.test(document.body.innerText))), 'sin nombres de otros juegos a la vista');
    await elige(p, 'dibujo'); ok(await espera(p, () => !METRO3D.activo && !Game.st.vista3 && !document.body.classList.contains('m3d-on') && document.getElementById('m3d').style.display === 'none' && !Game.paused, null, 120000), 'y de vuelta a la dibujada'); ok(await anda(p, 4), 'sigues caminando'); await foto(p, '4-vuelta');
    await elige(p, '3d'); ok(await espera(p, () => METRO3D.activo && !Game.paused, null, 150000), 'otra vez a 3D, ya sin volver a cargar');
    await p.click('#gPause'); await p.click('#pzX'); await espera(p, () => !METRO3D.activo, null, 120000);
    if (await p.evaluate(() => UI.cur === 'levels')) await p.click('#lBack'); if (await p.evaluate(() => UI.cur === 'cover')) await p.click('#bModos');
    ok(await espera(p, () => UI.cur === 'menu', null, 150000), 'de la partida a todos los modos'); await p.click('#mList .modo[data-m="bus"]'); await espera(p, () => UI.cur === 'levels' && document.querySelector('#lBody [data-l]'), null, 150000); await p.click('#lBody [data-l]'); await avisos(p);
    ok(await en3d(p, 'bus') && !(await p.evaluate(() => METRO3D.error)), 'el bus, en 3D'); await avisos(p); const eb = await encima(p); ok(eb.px === 0, 'nada 2D encima del bus', eb); ok(await anda(p, 12), 'el bus arranca y avanza'); await foto(p, '5-bus');
    await elige(p, 'dibujo'); ok(await espera(p, () => !METRO3D.activo && !Game.paused, null, 120000) && await anda(p, 5), 'el bus sigue en la dibujada'); await elige(p, '3d');
    const fin = await p.evaluate(() => ({ em: EM.errors.slice(0, 5), claves: Object.keys(localStorage), mapa: JSON.parse(localStorage.getItem('elmetro.v1')).settings.mapa, ms: +METRO3D.ms.toFixed(1) }));
    ok(!fin.em.length && !p.errores.length, 'sin errores', fin.em.concat(p.errores.slice(0, 5))); ok(fin.mapa === '3d' && fin.claves.every(k => k.startsWith('elmetro')), 'la elección queda en la partida de siempre', fin);
    /* las direcciones de antes */
    await p.evaluate(() => localStorage.clear()); await p.goto(url + '3d/'); ok(await listo(p) && await p.evaluate(() => Save.d.settings.mapa === '3d' && location.pathname === '/' && !location.search), '/3d/ lleva al juego único con el 3D puesto');
    await p.goto(url + 'edicion-claude/'); ok(await listo(p) && await p.evaluate(() => document.body.classList.contains('limpia') && document.getElementById('cvMapa').nextElementSibling.id === 'bReto'), 'la dirección de la otra edición, con la interfaz limpia');
  } catch (e) { ok(false, 'se detuvo: ' + e.message.split('\n')[0], await parte(p)); await foto(p, 'error').catch(() => {}); } finally { srv.close(); srv.closeAllConnections(); }
}
async function carpeta() {
  const ok = di('computador'), p = await pagina();
  try { await p.goto(pathToFileURL(path.join(DIR, 'index.html')).href); await listo(p); await p.click('#cvMapa [data-mapa="3d"]'); await p.click('#bPlay'); await avisos(p); ok(await en3d(p, 'libre') && !(await p.evaluate(() => METRO3D.error)), 'con doble clic, sin servidor, el 3D abre'); ok(await anda(p, 4), 'con ⬆ caminas'); ok(!p.errores.length, 'sin errores', p.errores.slice(0, 5)); } catch (e) { ok(false, 'se detuvo: ' + e.message.split('\n')[0], await parte(p)); }
}
async function sola() {
  const ok = di('sin valle/'), { srv, url } = await servir(true), p = await pagina();
  try { await p.goto(url); await listo(p); await p.click('#cvMapa [data-mapa="3d"]'); await p.click('#bPlay'); await avisos(p); ok(await espera(p, () => window.METRO3D && METRO3D.error && !EM.mapa.en3d() && !METRO3D.activo && !Game.paused && !document.getElementById('tapa3d'), null, 150000) && await anda(p, 4), 'avisa y sigues jugando en la dibujada', await p.evaluate(() => document.getElementById('toast').textContent)); } catch (e) { ok(false, 'se detuvo: ' + e.message.split('\n')[0], await parte(p)); } finally { srv.close(); srv.closeAllConnections(); }
}
const SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7);   // --solo=web,carpeta,sola: solo esas partes
await Promise.all(Object.entries({ web, carpeta, sola }).filter(([n]) => !SOLO || SOLO.split(',').includes(n)).map(([, f]) => f())); await b.close();
console.log(fallas ? '\n✗ ' + fallas + ' FALLAS (' + seg() + ')' : '\n✓ Un solo juego, dos maneras de verlo: todo en verde (' + seg() + ')'); process.exit(fallas ? 1 : 0);
