/* =====================================================================
   COMER EN LA CALLE (4.0) · puestos junto a las estaciones en Ciudad Libre. Nunca dentro de un tren: eso también es Cultura Metro.
   Cada sabor cambia el paso un rato (dulce: rápido y corto; de olla: largo y parejo) y comer de más pesa. Los doce sabores dan premio.
   Guardado: Save.d.sabores = { id: veces }.
   ===================================================================== */
(function () {
  const L = EM.modes.libre, R = EM.mundoRPG; if (!L) return;
  /* [nombre, ícono, pasajes, paso ×, segundos, peso, lo que se siente] */
  const M = [
    ['Arepa con quesito', '🫓', 3, 1.12, 120, 1, 'Sabe a la cocina de otra persona.'], ['Empanada con ají', '🥟', 2, 1.18, 70, 1, 'La primera quema. La segunda se piensa.'], ['Buñuelo', '🍩', 2, 1.15, 60, 1, 'Redondo como un domingo.'],
    ['Mango biche con sal', '🥭', 2, 1.25, 45, .3, 'Los ojos se cierran solos.'], ['Oblea con arequipe', '🍪', 2, 1.28, 40, .5, 'Imposible comerla con elegancia.'], ['Tinto', '☕', 1, 1.3, 50, .1, 'La ciudad se pone en foco.'],
    ['Guandolo frío', '🧉', 2, 1.2, 80, .2, 'Panela y limón: gasolina honrada.'], ['Salpicón', '🍧', 3, 1.2, 70, .5, 'Media plaza de mercado en un vaso.'], ['Chuzo con arepa', '🍢', 4, 1.1, 150, 1.5, 'Huele a esquina de viernes.'],
    ['Sancocho de olla', '🍲', 6, 1.08, 240, 2.4, 'Uno no se levanta igual. Uno se levanta mejor.'], ['Chontaduro con miel', '🌰', 3, 1.22, 90, .6, 'Le dicen vitamina. No dicen cuál.'], ['Solterita con crema', '🥮', 2, 1.26, 40, .4, 'Naranja como la línea B.']
  ];
  const C = EM.comida = {
    M, s() { const d = Save.d; if (!d.sabores || typeof d.sabores !== 'object' || Array.isArray(d.sabores)) d.sabores = {}; return d.sabores; },
    /* un puesto por estación, en suelo libre; se ubica cuando uno se acerca */
    puestos(st) {
      const P = st._pue || (st._pue = {}); let n = null, bd = 1e9;
      for (const h of NET.stations) { const d = dist(h.x, h.y, st.x, st.y); if (d > 420 || !h.lines.some(l => l.kind !== 'future' && l.kind !== 'feeder')) continue; let p = P[h.name]; if (!p) { const a = hashStr(h.name) % 628 / 100, q = L.libre(h.x + Math.cos(a) * 34, h.y + Math.sin(a) * 34, v => v === TT.WALK || v === TT.PLAZA, 8); const s = hashStr(h.name + 'c'); p = P[h.name] = { x: q.x, y: q.y, h: h.name, c: ['#EC343A', '#1C5C9C', '#59AB42', '#EB318E'][s % 4], m: [0, 1, 2, 3].map(i => (s + i * (1 + s % 2 * 4)) % M.length).filter((v, i, a) => a.indexOf(v) === i) }; } const e = dist(p.x, p.y, st.x, st.y); if (e < bd) { bd = e; n = p; } }
      st._pc = n; st._pd = bd; return P;
    },
    abrir(st, p) {
      const gratis = st.mis && st.mis.k === 'probar', S = this.s(), cu = Object.keys(S).length;
      UI.modal(`<div class="pag">Puesto de ${esc(p.h)}</div><h2>¿Qué le sirvo?</h2><div class="col menuc">${p.m.map(i => { const c = M[i], pr = gratis ? 0 : c[2]; return `<button data-c="${i}" ${Save.d.wallet < pr ? 'disabled' : ''}><span>${c[1]}</span><b>${esc(c[0])}${S[i] ? '' : ' <i>nuevo</i>'}</b><small>Paso +${Math.round((c[3] - 1) * 100)} % · ${c[4]} s</small><em>${pr ? pr + ' 🎫' : 'invita la casa'}</em></button>`; }).join('')}</div><p class="pag" style="margin-top:10px">${cu} de ${M.length} sabores probados${(st.llen || 0) > 2.4 ? ' · Estás a punto de no poder caminar' : ''}</p><button class="btn sm gh" id="cmX">Seguir</button>`);
      $('#cmX').onclick = () => UI.close(); $$('#mBody [data-c]').forEach(b => b.onclick = () => { this.comer(st, +b.dataset.c, gratis); UI.close(); });
    },
    comer(st, i, gratis) {
      const c = M[i], S = this.s(), n0 = Object.keys(S).length; if (!c) return false; if (!gratis) { if (Save.d.wallet < c[2]) return false; Save.d.wallet -= c[2]; } S[i] = (S[i] | 0) + 1; st.llen = (st.llen || 0) + c[5];
      const lleno = st.llen > 3.2; st.comE = lleno ? { m: .78, t: 45 } : { m: c[3], t: c[4] }; if (st.mis && st.mis.k === 'probar') (st.mis.sab || (st.mis.sab = {}))[i] = 1; L.sfx(st, lleno ? 'warn' : 'coin');
      L.msg(st, lleno ? 'Quedaste sin espacio. Camina despacio, eso baja.' : c[1] + ' ' + c[6], lleno ? 'y' : 'g'); if (Object.keys(S).length === M.length && n0 < M.length) { Save.d.wallet += 60; L.msg(st, 'Los doce sabores. La señora del puesto te regala 60 🎫', 'g'); } Save.write(); return true;
    }
  };
  const act0 = L.action; L.action = function (st) { if (st.mode === 'walk' && !st.auto && !EM.headless && st._pc && st._pd < 6 && Game.st === st && !(st.parked || []).some(p => dist(p.x, p.y, st.x, st.y) < Math.min(3.2, st._pd))) { C.abrir(st, st._pc); return; } return act0.apply(this, arguments); };
  const st0 = L.step; L.step = function (st, dt) { const r = st0.apply(this, arguments); if (!st.auto && (st._pt = (st._pt || 0) - dt) <= 0) { st._pt = .3; C.puestos(st); if (st._pd < 6 && st.mode === 'walk' && !st._pav) { st._pav = 1; this.msg(st, 'Un puesto de comida: ● para ver qué hay', 'b'); } } if (st.comE && (st.comE.t -= dt) <= 0) st.comE = null; if (st.llen > 0) st.llen = Math.max(0, st.llen - dt * (st.wv > 0 ? .012 : .004)); return r; };
  const up0 = L.updCtl; L.updCtl = function (st) { const r = up0.apply(this, arguments); if (!EM.headless && Game.st === st && st.mode === 'walk' && st._pd < 6) { const a = $('#lbAct'), s = a && a.querySelector('small'); if (s && (s.textContent === 'acción' || /hablar/i.test(s.textContent) === false && !/subir/.test(s.textContent))) { s.textContent = 'comer'; a.classList.add('hot'); } } return r; };
  if (R && R.draw2D) { const d0 = R.draw2D; R.draw2D = function (g, st, S, k, x0, y0, x1, y1) {
    const r = d0.apply(this, arguments), P = st && st._pue; if (!P) return r; for (const n in P) { const p = P[n]; if (p.x < x0 - 8 || p.x > x1 + 8 || p.y < y0 - 8 || p.y > y1 + 8) continue; const q = S(p.x, p.y), z = Math.max(9, 1.7 * k); g.save(); g.translate(q.x, q.y); g.rotate((hashStr(n) % 100 - 50) / 160); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(-z + z * .2, -z * .7 + z * .25, z * 2, z * 1.5); g.fillStyle = '#141018'; g.fillRect(-z - 2, -z * .75 - 2, z * 2 + 4, z * 1.5 + 4); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#fff7e2' : p.c; g.fillRect(-z + i * z / 3, -z * .75, z / 3 + .5, z * 1.5); } g.restore(); g.save(); g.font = Math.round(z * 1.1) + 'px Cuerpo, Senales, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(M[p.m[0]][1], q.x, q.y); g.restore(); }
    return r; }; }
})();
