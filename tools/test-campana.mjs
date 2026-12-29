#!/usr/bin/env node
/* La campaña entera (4.0): cada nivel existe y se puede ganar (el bot lo juega), cada pieza sale una sola vez, las cinemáticas se dibujan
   y los textos en inglés cuadran. Uso: node tools/build.mjs && node tools/test-campana.mjs [desde hasta]  (cuatro pestañas a la vez) */
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), html = fs.readFileSync(path.join(root, 'dist/index.html')); let pw; try { pw = await import('playwright'); } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright'); } const chromium = pw.chromium || pw.default.chromium;
const srv = http.createServer((q, r) => { r.setHeader('content-type', 'text/html; charset=utf-8'); r.end(html); }).listen(0), url = 'http://localhost:' + srv.address().port + '/', A = +(process.argv[2] || 1) - 1, Z = +(process.argv[3] || 100), b = await chromium.launch(), mal = [];
const abre = async () => { const p = await b.newPage({ locale: 'es-CO', viewport: { width: 412, height: 860 } }); p.on('pageerror', e => mal.push('página: ' + e.message)); await p.goto(url); await p.waitForFunction(() => window.EM && EM.campana && NET.lines.length); return p; };
const juega = i => {
  /* 5.1 · las misiones se juegan de verdad: con el joystick, por la calle, esquivando paredes; nada de aparecer en la meta */
  const camina = (st, M) => {
    let t = 0, giro = 0, gt = 0, px = st.x, py = st.y, pt = 0, bici = null; const az = new RNG(st.seed || 7), K = st.mis, dt = .05, camX = st.x, camY = st.y;
    while (t < 1500 && !M.result(st).win) {
      let gx = st.goal ? st.goal.x : camX, gy = st.goal ? st.goal.y : camY; if (K.k === 'rodar') { if (st.mode === 'walk') { if (!bici || !st.parked.includes(bici)) bici = st.parked.filter(p => p.kind === 'bici' || p.kind === 'patineta' || p.kind === 'skate').sort((a, b) => dist(a.x, a.y, st.x, st.y) - dist(b.x, b.y, st.x, st.y))[0] || st.parked[0]; if (!bici) return 'sin qué rodar'; gx = bici.x; gy = bici.y; if (dist(st.x, st.y, gx, gy) < 3.6) M.action(st); } else { gx = st.x + Math.cos(st.h) * 40; gy = st.y + Math.sin(st.h) * 40; } }
      else if (K.k === 'probar' && dist(st.x, st.y, gx, gy) < 5 && (t * 20 | 0) % 14 === 0) { const p = st._pc, q = p && p.m.find(c => !(K.sab || {})[c]); if (q != null) EM.comida.comer(st, q, true); }
      if (st.mode === 'ride') { M.action(st); } const cy = st.vista3 && st.vista3 !== 'cen3d' && st.cy != null ? st.cy + Math.PI / 2 : 0;
      if ((pt += dt) > 1.5) { if (dist(px, py, st.x, st.y) < 1.2 && gt <= 0) { giro = (az.f() < .5 ? -1 : 1) * (1 + az.f() * 1.6); gt = 2 + az.f() * 7; } px = st.x; py = st.y; pt = 0; } gt -= dt;
      const a = Math.atan2(gy - st.y, gx - st.x) + (gt > 0 ? giro : 0) - cy; st.joy = { x: Math.cos(a), y: Math.sin(a), m: 1 }; st.run = true; M.step(st, dt); t += dt;
    }
    return M.result(st).win ? '' : K.k + ' no llega: a ' + (st.goal ? dist(st.x, st.y, st.goal.x, st.goal.y) | 0 : '?') + ' m, hecho ' + (K.hecho | 0) + ' de ' + K.n + ', ' + st.mode;
  };
  /* siempre con el peor clima: así no depende de la hora en que corra */ if (!Mundo._peor) { const w = Mundo.weather(); Mundo._peor = 1; Mundo.weather = () => ({ ...w, k: 'tormenta', rain: true, storm: true, fog: false }); }
  const N = EM.campana.NIV[i], M = EM.modes[N.m]; if (!M) return 'sin modo'; const h0 = EM.headless; EM.headless = true; let mejor = null;
  try {
    for (const s of [5, 77, 1234]) {
      if (N.m === 'gestor') { const g = EM.modes.gestor.simular(N.lv, s); if (g.gana) return ''; mejor = 'gestor ' + JSON.stringify(g.meta); continue; }
      const st = M.create(N.lv, { seed: s, auto: N.m !== 'mision' }), rng = new RNG(s); if (N.m === 'mision') { const q = camina(st, M); if (q) { mejor = q; continue; } if (M.result(st).win) return ''; mejor = 'misión sin cierre'; continue; }
      if (N.m === 'metroplus') {   /* quien juega mirando cinco segundos adelante */
        const v = z => z.lives * 1000 + z.score * .5 + (z.done && z.win ? 5000 : 0); for (let q = 0; q < 6000 && !st.done; q++) { if (q % 10 === 0) { const run = a => { const c = structuredClone(st); if (a) M.act(c, a); for (let k = 0; k < 110 && !c.done; k++) M.step(c, .05); return v(c); }; let b = run(null), ba = null; for (let x = 0; x < st.X.length; x++) { const w = run({ k: 'x', i: x }); if (w > b + 5) { b = w; ba = { k: 'x', i: x }; } } if (ba) M.act(st, ba); } M.step(st, .05); }
        if (EM.campana.gano(N, M.result(st))) return ''; mejor = JSON.stringify(M.result(st).lines); continue;
      }
      const lento = N.m === 'conduce' || N.m === 'tranvia', dt = lento ? .1 : .05; for (let q = 0; q < (N.m === 'volante' ? 30000 : 22000); q++) { M.step(st, dt); if (!['bus', 'volante', 'cableviaje', 'conduce', 'tranvia', 'carrera'].includes(N.m)) { if (q % 5 === 0) { const a = M.ai(st); if (a) M.act(st, a); } } else if (st.ph === 'dwell' && st.trivia) M.answer(st, 0); if (q % 20 === 0) { const r = M.result(st); if (r.done) { if (EM.campana.gano(N, r)) return ''; mejor = r.score + ' ' + JSON.stringify(r.lines); break; } } } if (!mejor) mejor = 'no termina ' + JSON.stringify(M.result(st).lines);
    }
  } catch (e) { return 'error ' + e.message; } finally { EM.headless = h0; } return mejor;
};
const P = await Promise.all([0, 1, 2, 3].map(abre)); let sig = A, ganados = 0; await Promise.all(P.map(async p => { while (sig < Z) { const i = sig++, r = await p.evaluate(juega, i); if (r) { const N = await p.evaluate(i => { const N = EM.campana.NIV[i]; return N.t + ' (' + N.m + ' ' + N.lv + ')'; }, i); mal.push('nivel ' + (i + 1) + ' ' + N + ': ' + r); } else ganados++; } }));
mal.push(...await P[0].evaluate(async () => {
  const m = [], ps = EM.campana.NIV.map(n => n.pz), ids = EM.coleccion.ids(); if (new Set(ps).size !== 100 || ids.length !== 100) m.push('piezas repetidas o faltantes'); for (const p of ps) if (!EM.coleccion.dato(p)) m.push('no existe la pieza ' + p);
  const cv = mkCanvas(320, 200); for (const p of ps) EM.coleccion.muestra(cv, p); for (const X of CINE) for (let i = 0; i < X.p.length; i++) for (const u of [0, .5, 1]) EM.cine.pinta(cv, X, i, u * 5, u, null);
  EM.idioma.l = 'en'; for (const N of EM.campana.NIV) { const T = EM.campana.tx(N); if (!T.t || !T.c || T.f.length !== N.v[5].length || T.f.some(x => !x) || (N.v[7] && !T.d[2][2])) m.push('inglés, nivel ' + (N.i + 1)); } for (const l in EM.idioma.LISTA) if (l !== 'es' && EM.idioma.D[l].size < 100) m.push('idioma corto: ' + l); EM.idioma.l = 'es'; return m;
}));
/* el guía y la memoria del valle: textos completos en los dos idiomas, estaciones que existen, y una línea entera recorrida con el guía */
mal.push(...await P[1].evaluate(async () => {
  const m = [], K = EM.guia, est = new Set(NET.stations.map(s => s.name).concat(...NET.lines.map(l => l.st.map(s => s.name)))); MEMORIA.forEach((x, i) => { if (x.length !== 6 || x.some(v => !v) || !MEMORIA_TEMAS[x[0]]) m.push('memoria ' + i + ' incompleta'); for (const s of x[1].split('|')) if (!est.has(s)) m.push('memoria ' + i + ': no existe la estación ' + s); });
  for (const l of K.lineas()) for (const s of l.st) if (!K.porEst[s.name] && !NET.fact(s.name)) m.push('estación sin nada que contar: ' + s.name);
  Save.d.guia = { q: 'x', v: 3, m: null }; const S = K.s(); if (S.q !== 'N' || typeof S.v !== 'object' || !S.m) m.push('el guardado del guía no se repara');
  Save.d.primerViaje = 1; Save.d.stats.games = 9; Game.start('libre', 'lb:Niquía', { seed: 3 }); const st = Game.st, w0 = Save.d.wallet; K.ruta(st, 'A'); for (let i = 0; i < 40 && !S.l.A; i++) { K.lleva(st); K.cuenta(st, st._gr.n); K.sig(st); } if (!S.l.A) m.push('la línea A no se completa con el guía: ' + Object.keys(S.v).length); if (Save.d.wallet - w0 < 21 * 5 + 60) m.push('el guía no pagó los sellos'); K.menu(st); K.lee(st, 'arte'); UI.close(); Game.stop(); return m;
}));
await b.close(); srv.close(); console.log('niveles ganados por el bot: ' + ganados + ' de ' + (Z - A)); mal.forEach(x => console.log('  ✗ ' + x)); console.log(mal.length ? 'CAMPAÑA: ' + mal.length + ' problemas' : 'CAMPAÑA: OK'); process.exit(mal.length ? 1 : 0);
