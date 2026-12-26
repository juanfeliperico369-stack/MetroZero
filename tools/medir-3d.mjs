// Costo de la ciudad en sus dos vistas (5.0): cuadros por segundo, cuadro del 95 %, memoria, y llamadas de dibujo y triángulos del 3D.
// Uso: node tools/medir-3d.mjs [--cpu 4] [--gpu]   (Ciudad Libre: San Antonio y Santo Domingo; dibujada y en 3D)
//   --cpu N frena el procesador N veces; --gpu usa la tarjeta gráfica. Sin --gpu el 3D se dibuja por programa: es el peor
//   caso, sirve para comparar versiones y no como cifra de un celular.
import { createRequire } from 'node:module'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright'), raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const A = process.argv, cpu = A.includes('--cpu') ? +A[A.indexOf('--cpu') + 1] || 4 : 1;
const b = await chromium.launch({ args: A.includes('--gpu') ? ['--ignore-gpu-blocklist'] : ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const filas = {};
for (const mapa of ['dibujo', '3d']) for (const est of ['San Antonio', 'Santo Domingo Savio']) {
  const c = await b.newContext({ viewport: { width: 412, height: 860 }, isMobile: true, hasTouch: true, locale: 'es-CO' }), p = await c.newPage();
  await p.addInitScript(() => {
    const G = WebGL2RenderingContext.prototype, C = window.__gl = { n: 0, t: 0 };
    const de = G.drawElements, da = G.drawArrays, dei = G.drawElementsInstanced, dai = G.drawArraysInstanced;
    G.drawElements = function (m, k, ...r) { C.n++; C.t += k / 3; return de.call(this, m, k, ...r); };
    G.drawArrays = function (m, f, k) { C.n++; C.t += k / 3; return da.call(this, m, f, k); };
    G.drawElementsInstanced = function (m, k, t, o, i) { C.n++; C.t += k / 3 * i; return dei.call(this, m, k, t, o, i); };
    G.drawArraysInstanced = function (m, f, k, i) { C.n++; C.t += k / 3 * i; return dai.call(this, m, f, k, i); };
  });
  await p.goto(pathToFileURL(path.join(raiz, 'dist/index.html')).href); await p.waitForFunction(() => window.EM && EM.ready && !document.getElementById('bPlay').disabled, null, { timeout: 60000 });
  await p.evaluate(([m, e]) => { const s = Save.d.settings; s.voz = s.snd = s.mus = 0; s.ciclo = 'dia'; EM.mapa.poner(m); Game.start('libre', 'lb:' + e, { back: 'cover' }); }, [mapa, est]);
  if (mapa === '3d') await p.waitForFunction(() => window.METRO3D && METRO3D.cuadros > 20 && !Game.paused, null, { timeout: 120000 });
  await p.waitForTimeout(2000); if (cpu > 1) await (await c.newCDPSession(p)).send('Emulation.setCPUThrottlingRate', { rate: cpu });
  await p.keyboard.down('ArrowUp');
  filas[(mapa === '3d' ? 'En 3D' : 'Dibujada') + ' · ' + est] = await p.evaluate(() => new Promise(r => {
    const C = window.__gl, d = []; let a = performance.now(); const t0 = a; C.n = C.t = 0;
    const f = () => { const h = performance.now(); d.push(h - a); a = h; if (h - t0 < 6000) return requestAnimationFrame(f); d.sort((x, y) => x - y);
      r({ fps: +(d.length * 1000 / (h - t0)).toFixed(1), 'cuadro 95 % (ms)': Math.round(d[Math.floor(d.length * .95)]), 'llamadas 3D': Math.round(C.n / d.length), 'miles de triángulos': Math.round(C.t / d.length / 1000), 'memoria JS (MB)': performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, errores: (EM.errors || []).length }); };
    requestAnimationFrame(f);
  })); await c.close();
}
console.table(filas); await b.close();
