#!/usr/bin/env node
/* Prueba del mapa único (7.0): la misma ciudad en todos los modos (21z-volumen.js, 97g-una-ciudad.js). Entra por los botones, anda
   con el teclado y espera por estado. Cuatro recorridos a la vez:
   1 · libre: una partida que venía con «En 3D» abre igual, sin selector en la portada, Ajustes ni Pausa; lo que está a ras de piso
       cae en el mismo punto con y sin volumen; el tablero de la estación dice la verdad de los trenes
   2 · manejo: Conducir y Al volante usan los mismos edificios, y no dejan errores de WebGL
   3 · sencillo: sin WebGL 2 se ve la misma ciudad con los muros pintados, y también se maneja
   4 · computador: el HTML solo, con doble clic (file://), y las direcciones de antes
   Uso: node tools/test-mapa.mjs [--solo=libre,manejo] [--capturas]   (antes: node tools/build.mjs) */
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath, pathToFileURL } from 'node:url';
const require = createRequire(import.meta.url), { chromium } = require('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), DIR = path.join(ROOT, 'dist'), OUT = path.join(ROOT, 'tools', 'out-mapa'), CAP = process.argv.includes('--capturas'); fs.mkdirSync(OUT, { recursive: true });
let fallas = 0; const t0 = Date.now(), seg = () => ((Date.now() - t0) / 1000).toFixed(0) + ' s';
const di = n => (c, m, extra) => { console.log((c ? '  ✓ ' : '  ✗ ') + n + ' · ' + m + (extra !== undefined ? ' ' + JSON.stringify(extra) : '') + ' (' + seg() + ')'); if (!c) fallas++; return c; };
const srv = http.createServer((q, r) => { let p = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (p.endsWith('/')) p += 'index.html'; const f = path.join(DIR, path.normalize(p)); fs.stat(f, (e, st) => { if (e || !st.isFile() || !f.startsWith(DIR)) { r.writeHead(404); r.end(); return; } r.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html; charset=utf-8' : f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const URL0 = 'http://127.0.0.1:' + srv.address().port + '/';
const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pagina = async (antes) => { const c = await b.newContext({ viewport: { width: 412, height: 860 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }), p = await c.newPage(); p.setDefaultTimeout(120000); p.errores = []; p.on('pageerror', e => p.errores.push(e.message)); if (antes) await p.addInitScript(antes); return p; };
const espera = (p, fn, arg, ms = 120000) => p.waitForFunction(fn, arg, { timeout: ms, polling: 250 }).then(() => true, () => false);
const listo = p => espera(p, () => window.EM && EM.ready && !document.getElementById('bPlay').disabled);
const avisos = async p => { for (let i = 0; i < 4 && await p.evaluate(() => !document.getElementById('modal').hidden); i++) { const t = await p.$('#modal button.pri, #modal button'); if (!t) break; await t.click(); await p.waitForTimeout(150); } };
const anda = async (p, m) => { const a = await p.evaluate(() => ({ x: Game.st.x, y: Game.st.y })); for (const t of ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']) { await p.keyboard.down(t); const r = await espera(p, ([a, m]) => Math.hypot(Game.st.x - a.x, Game.st.y - a.y) > m, [a, m], 25000); await p.keyboard.up(t); if (r) return true; } return false; };
const foto = async (p, n) => { if (CAP) await p.screenshot({ path: path.join(OUT, n + '.png') }); };
const forzar = () => { const t = setInterval(() => { if (window.EM && EM.vcity && EM.vcity.vol) { EM.vcity.vol.forzar = 1; clearInterval(t); } }, 5); };   // aquí no hay tarjeta gráfica: se pide el volumen igual
const sinErrores = async (p, ok) => { const e = await p.evaluate(() => EM.errors.slice(0, 5)); ok(!e.length && !p.errores.length, 'sin errores', e.concat(p.errores.slice(0, 5))); };
const R = {
  async libre() {
    const ok = di('libre'), p = await pagina(forzar); await p.goto(URL0); await listo(p);
    await p.evaluate(() => { Save.d.wallet = 12345; Save.d.settings.mapa = '3d'; Save.write(); }); await p.waitForTimeout(400); await p.reload(); ok(await listo(p), 'el juego arranca');
    const s = await p.evaluate(() => ({ w: Save.d.wallet, mapa: Save.d.settings.mapa, sel: document.querySelectorAll('[data-mapa]').length })); ok(s.w === 12345 && s.mapa === undefined && !s.sel, 'la partida que venía con el 3D abre igual, sin selector', s);
    await p.click('#bPlay'); await avisos(p); ok(await espera(p, () => Game.mode === EM.modes.libre && !Game.paused && EM.vcity.vol.n.muros > 500), 'la ciudad tiene volumen', await p.evaluate(() => EM.vcity.vol.n)); await foto(p, 'libre');
    ok(await anda(p, 4), 'caminas');
    const f = await p.evaluate(() => { const V = VC.vol, o = V.o, S = (x, y) => ({ x: o.W / 2 + (x - o.mx) * o.k, y: o.H / 2 + (y - o.my) * o.k }), a = S(o.mx + 9, o.my - 7), e = VC.sube(S, o.mx + 9, o.my - 7, 0); V.on = true; V.q = V.QM; const t = VC.sube(S, o.mx + 30, o.my, 20), u = S(o.mx + 30, o.my); V.on = false; V.q = 0; return { piso: Math.hypot(a.x - e.x, a.y - e.y), abre: t.x > u.x }; }); ok(f.piso < .01 && f.abre, 'el piso no se mueve y lo alto se abre', f);
    const l = await p.evaluate(() => { const h = NET.stations.find(s => s.name === 'San Antonio' || s.lines.some(l => l.kind === 'metro')), P = Ciudad.proximos(h), nombres = h.lines.flatMap(l => l.st.map(s => s.name)); return { n: P.length, bien: P.every(x => x.s >= 0 && x.s < 3600 && nombres.includes(x.dest)), px: Ciudad.letrero(['NIQUIA  2 MIN']).width }; }); ok(l.n > 0 && l.bien && l.px > 40, 'el tablero sale de los trenes que andan', l);
    await p.click('#gPause'); ok(await espera(p, () => !document.getElementById('modal').hidden) && !(await p.$('#modal [data-mapa]')), 'la Pausa no pregunta por el mapa'); await p.click('#pzX'); if (await p.evaluate(() => UI.cur !== 'cover')) await p.evaluate(() => UI.show ? UI.show('cover') : 0);
    await p.evaluate(() => Menu.settings()); ok(await p.evaluate(() => !document.querySelector('#mBody [data-mapa], #mBody [data-fx="realismo"]') && !!document.querySelector('#sLimpia')), 'Ajustes tampoco'); await sinErrores(p, ok);
  },
  async manejo() {
    const ok = di('manejo'), p = await pagina(forzar); await p.goto(URL0); await listo(p); await p.evaluate(() => { Save.d.settings.cal3d = 0; });
    for (const [m, n] of [['conduce', 'Conducir'], ['volante', 'Al volante']]) {
      await p.evaluate(m => { Game.start(m, EM.modes[m].levels()[0].id, {}); }, m); await p.waitForTimeout(500); await avisos(p); await p.evaluate(() => { Game.paused = false; Game.st.view = 'tps'; });
      ok(await espera(p, () => G3.ciudad && G3.ciudad.on && VC.vol.n3 && VC.vol.n3.muros > 500), n + ': los mismos edificios del mapa', await p.evaluate(() => VC.vol.n3)); ok(await p.evaluate(() => G3.dib[3] === 1 && G3.gl.getError() === 0 && !G3.ciudad.motivo), 'la misma luz y la misma tinta, sin errores de WebGL'); await foto(p, m);
      await p.evaluate(() => { VC.vol.n.muros = VC.vol.k = 0; Game.st.view = 'top'; }); ok(await espera(p, () => VC.vol.k > 0 && (VC.vol.n.muros > 0 || VC.vol.k < 1.15)), 'desde arriba, el mismo mapa'); await p.evaluate(() => Game.stop && Game.stop());
    }
    await sinErrores(p, ok);
  },
  async sencillo() {
    const ok = di('sencillo'), p = await pagina(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return t === 'webgl2' ? null : g.call(this, t, ...a); }; }); await p.goto(URL0); await listo(p); await p.click('#bPlay'); await avisos(p);
    ok(await espera(p, () => Game.mode === EM.modes.libre && !Game.paused) && await anda(p, 4), 'sin WebGL 2 también se camina'); ok(await p.evaluate(() => !VC.vol.puede() && VC.cache.some(c => c.size > 0)), 'los muros van pintados'); await foto(p, 'sencillo');
    await p.evaluate(() => { Game.start('conduce', EM.modes.conduce.levels()[0].id, {}); }); await p.waitForTimeout(500); await avisos(p); await p.evaluate(() => { Game.paused = false; Game.st.view = 'tps'; }); ok(await espera(p, () => G3.dib && !G3.ciudad.on && G3.bld && G3.bld.length > 0), 'y se conduce, con los volúmenes simples y la misma luz'); await sinErrores(p, ok);
  },
  async computador() {
    const ok = di('computador'), p = await pagina(forzar); await p.goto(pathToFileURL(path.join(DIR, 'index.html')).href); await listo(p); await p.click('#bPlay'); await avisos(p); ok(await espera(p, () => Game.mode === EM.modes.libre && EM.vcity.vol.n.muros > 500), 'el HTML solo, con doble clic, trae el mapa entero'); await sinErrores(p, ok);
    const w = await pagina(); await w.goto(URL0 + '3d/'); ok(await listo(w) && await w.evaluate(() => location.pathname === '/' && !location.search), '/3d/ lleva al juego'); await w.goto(URL0 + 'edicion-claude/'); ok(await espera(w, () => window.EM && EM.ready && document.body.classList.contains('limpia')), 'la dirección de la otra edición, con la interfaz limpia');
    ok(!fs.existsSync(path.join(DIR, 'valle')) && !/three\.module|codigo3d/.test(fs.readFileSync(path.join(DIR, 'index.html'), 'utf8')), 'un solo archivo, sin librerías ni carpeta aparte');
  }
};
const SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7);
await Promise.all(Object.entries(R).filter(([n]) => !SOLO || SOLO.split(',').includes(n)).map(([n, f]) => f().catch(e => di(n)(false, 'se detuvo: ' + e.message.split('\n')[0])))); await b.close(); srv.close();
console.log(fallas ? '\n✗ ' + fallas + ' FALLAS (' + seg() + ')' : '\n✓ Un solo mapa en todos los modos: todo en verde (' + seg() + ')'); process.exit(fallas ? 1 : 0);
