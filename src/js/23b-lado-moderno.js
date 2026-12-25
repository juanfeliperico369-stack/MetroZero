/* =====================================================================
   LA CIUDAD DE PERFIL (4.0): los edificios de la vista lateral, según la zona real por la que pasa el recorrido.
   Torres de ladrillo con balcones, torres de vidrio, bloques claros, fachadas ocres del Centro con locales y toldos, casas de
   ladera con puertas de color y casas de teja. Cada fachada se dibuja una vez y se guarda; en cada cuadro solo se pega.
   ===================================================================== */
Object.assign(Lado, {
  TIPOS: { centro: ['ocre', 'vidrio', 'ladri', 'claro', 'ocre'], poblado: ['ladri', 'vidrio', 'ladri', 'claro', 'ladri'], laureles: ['ladri', 'claro', 'teja', 'ladri', 'teja'], ladera: ['loma', 'loma', 'loma', 'ladri', 'loma'], pueblo: ['teja', 'teja', 'claro', 'loma', 'ladri'], mixto: ['ladri', 'loma', 'claro', 'ocre', 'vidrio'] },
  ALT: { centro: [16, 62], poblado: [24, 74], laureles: [10, 32], ladera: [5, 13], pueblo: [5, 16], mixto: [9, 38] },
  zonaEn(R, s) { return R.zona ? R.zona[clamp(Math.round(s / R.st), 0, R.n - 1)] : 'mixto'; },
  /* fachada de w × h píxeles, a k píxeles por metro; bruma: color y cuánto se funde con el aire */
  edif(w, h, k, tipo, seed, night, bruma, fb) {
    w = Math.max(3, Math.round(w)); h = Math.max(3, Math.round(h / 4) * 4); const nb = Math.round(night * 3), sd = seed % 7, bk = fb ? bruma.map(v => Math.round(v * 12)).join('.') + ':' + Math.round(fb * 10) : '', key = [w, h, k.toFixed(1), tipo, sd, nb, bk].join('|'), M = this._ed = this._ed || new Map(); let c = M.get(key); if (c) { M.delete(key); M.set(key, c); return c; }
    const top = Math.ceil(5 * k), r = i => h2(i, sd * 31 + 7, 57), sh = Art.shade; c = mkCanvas(w + 2, h + top); const g = c.getContext('2d'), F = (col, x, y, a, b) => { g.fillStyle = col; g.fillRect(x + 1, y + top, a, b); }, luz = [];
    const base = { ladri: ['#c4704c', '#b95f40', '#cf8059', '#a9553a'], vidrio: ['#4f8fb4', '#3f7a98', '#5aa0b8'], claro: ['#f1ece1', '#e4dccb', '#dfe4e6'], ocre: ['#e6cf9c', '#d9b77c', '#efdcb6', '#d8c8ae'], loma: ['#c0603f', '#cc7050', '#7fb6cf', '#f0c766', '#b4553a', '#8cc59b'], teja: ['#fbf4e4', '#f2dfb8', '#f6ece0'] }[tipo], b = base[(r(1) * base.length) | 0], pis = Math.max(1, Math.round(h / (3.1 * k))), dz = h / pis;
    F(b, 0, 0, w, h); F(sh(b, .82), w * .84, 0, w * .16, h);
    if (dz >= 3) {
      const local = tipo === 'ocre' || (tipo !== 'loma' && tipo !== 'teja' && r(2) < .6), n = Math.max(1, Math.round(w / Math.max(4, 3 * k))), cw = w / n;
      if (tipo === 'vidrio') { const gr = g.createLinearGradient(0, top, 0, top + h); gr.addColorStop(0, 'rgba(232,248,252,.75)'); gr.addColorStop(.5, 'rgba(170,215,230,.15)'); gr.addColorStop(1, 'rgba(12,36,58,.35)'); g.fillStyle = gr; g.fillRect(1, top, w, h); F('rgba(255,255,255,.22)', w * .14, 0, w * .2, h); for (let f = 0; f < pis; f++) { F('rgba(238,248,252,.75)', 0, f * dz, w, Math.max(.7, dz * .09)); for (let i = 0; i < n; i++) if (r(f * 13 + i) > .5) luz.push([i * cw + cw * .1, f * dz + dz * .22, cw * .8, dz * .5]); } g.fillStyle = 'rgba(16,40,60,.25)'; for (let i = 1; i < n; i++) g.fillRect(1 + i * cw, top, Math.max(.5, k * .1), h); }
      else for (let f = 0; f < pis; f++) {
        const y = f * dz, pb = f === pis - 1; if (pb && local) continue; const puerta = pb ? (r(3) * n) | 0 : -1;
        if ((tipo === 'loma') && f && dz > 5) F(sh(b, .72), 0, y, w, Math.max(1, dz * .08));
        for (let i = 0; i < n; i++) {
          const x = i * cw; if (i === puerta) { F(['#2f6db0', '#1f7a5c', '#8a3b2a', '#d59a2c', '#b23a5e'][(r(4) * 5) | 0], x + cw * .28, y + dz * .28, cw * .44, dz * .72); continue; }
          const bal = (tipo === 'ladri' && i % 2 === (sd & 1) && !pb && pis > 3) || (tipo === 'loma' && f === pis - 2 && i === 0), a = bal ? .1 : .2, q = bal ? .8 : .6;
          if (tipo === 'claro' || tipo === 'teja' || tipo === 'loma') F('rgba(255,252,244,.9)', x + cw * (a - .05), y + dz * .2, cw * (q + .1), dz * .58); F(bal ? '#2b3f50' : '#3a566e', x + cw * a, y + dz * .24, cw * q, dz * (bal ? .62 : .5)); if (dz > 7) F('rgba(196,228,242,.6)', x + cw * a, y + dz * .24, cw * q * .42, dz * .26);
          if (r(f * 13 + i + 5) > .52) luz.push([x + cw * a, y + dz * .24, cw * q, dz * .5]);
          if (bal) { F('rgba(222,238,243,.8)', x + cw * .03, y + dz * .56, cw * .94, dz * .32); F('#fbf6ea', x, y + dz * .86, cw, Math.max(1, dz * .13)); if (dz > 7 && r(f * 7 + i) < .4) { g.fillStyle = '#4d9148'; g.beginPath(); g.arc(1 + x + cw * .24, top + y + dz * .52, dz * .13, 0, TAU); g.arc(1 + x + cw * .42, top + y + dz * .54, dz * .1, 0, TAU); g.fill(); } }
        }
        if (tipo === 'claro' && dz > 5) F('#c4704c', 0, y + dz * .9, w, dz * .1);
      }
      if (local) { const y = h - dz; F('#22313f', 0, y, w, dz); luz.push([w * .05, y + dz * .45, w * .9, dz * .4]); const m = Math.max(1, Math.round(w / (5 * k))), tw = w / m; for (let i = 0; i < m; i++) { const col = ['#d8433f', '#1f7a5c', '#e6a52c', '#2f6db0', '#8a3b7d'][(r(40 + i) * 5) | 0]; F('rgba(255,228,170,.5)', i * tw + tw * .1, y + dz * .45, tw * .8, dz * .4); F(col, i * tw + tw * .04, y + dz * .1, tw * .92, dz * .3); if (dz > 7) for (let j = 0; j < 3; j++) F('rgba(255,255,255,.75)', i * tw + tw * (.14 + j * .28), y + dz * .24, tw * .13, dz * .16); } }
    }
    // remate: antepecho, cuarto de máquinas, tanque, antena; teja o zinc en las casas
    if (tipo === 'teja') { g.fillStyle = '#c65d3c'; g.beginPath(); g.moveTo(0, top + 1); g.lineTo(w * .14, top - Math.min(top, 2.2 * k)); g.lineTo(w * .86, top - Math.min(top, 2.2 * k)); g.lineTo(w + 2, top + 1); g.fill(); g.fillStyle = '#a84a30'; g.fillRect(0, top - 1, w + 2, Math.max(1, .3 * k)); }
    else if (tipo === 'loma') { F('#b9bdbb', -1, -Math.max(1, .35 * k), w + 2, Math.max(1, .35 * k)); if (r(6) < .6) F('#23272b', w * .62, -1.6 * k, 1.3 * k, 1.3 * k); if (r(7) < .4 && k > 2) { ['#fff', '#e35d6a', '#4f8fc7', '#f2c84b'].forEach((col, i) => F(col, w * .08 + i * k * .9, -1.5 * k, k * .7, k * .9)); } }
    else { F(sh(b, 1.12), -1, 0, w + 2, Math.max(1, .5 * k)); F('#8f959b', w * (.15 + r(8) * .3), -2.8 * k, w * .28, 2.8 * k); if (r(9) < .6) F('#23272b', w * .68, -1.7 * k, 1.5 * k, 1.7 * k); if (pis > 11) F('#5b6167', w * .3, -4.8 * k, Math.max(1, .2 * k), 2.4 * k); }
    if (nb) { g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 1; g.fillStyle = 'rgba(12,20,44,' + (nb * .24) + ')'; g.fillRect(0, 0, w + 2, h + top); g.globalCompositeOperation = 'source-over'; for (const [x, y, a, q] of luz) F('rgba(255,217,138,' + (nb * .3) + ')', x, y, a, q); }
    if (fb) { g.globalCompositeOperation = 'source-atop'; g.fillStyle = this.css(bruma, fb); g.fillRect(0, 0, w + 2, h + top); g.globalCompositeOperation = 'source-over'; }
    c.top = top; M.set(key, c); while (M.size > 170) M.delete(M.keys().next().value); return c;
  },
  pegar(g, x, y, w, h, k, tipo, seed, night, bruma, fb) { const c = this.edif(w, h, k, tipo, seed, night, bruma, fb); g.drawImage(c, Math.round(x) - 1, Math.round(y) - c.height); },
  /* el horizonte de la ciudad: dos filas de edificios detrás del recorrido, con bruma de distancia */
  horizonte(g, W, H, o, R, sky, cx, Y, X) {
    const k = o.k, dir = o.dir || 1; for (const [par, esc, fb, fila] of [[.55, .46, .5, 1], [.76, .64, .26, 2]]) {
      const cw = Math.max(10, Math.round(17 * k * esc)), U = o.s * k * par, um = dir > 0 ? U - cx : U + cx - W; for (let cc = Math.floor(um / cw) - 1; cc * cw < um + W + cw; cc++) {
        const xa = cx + (cc * cw - U) * dir, x = dir > 0 ? xa : xa - cw, s = o.s + (x + cw / 2 - cx) / k * dir, i = Math.round(s / R.st); if (i < 0 || i >= R.n || !R.urb[i]) continue; const u = h2(cc, fila, 81), sR = cc * cw / (k * par), z = this.zonaEn(R, sR); if (u < .1) continue;
        const A = this.ALT[z], hh = (A[0] + (A[1] - A[0]) * Math.pow(h2(cc, fila, 82), 1.7)) * k * esc, T = this.TIPOS[z], tipo = T[(h2(cc, fila, 83) * 5) | 0], ww = cw * (tipo === 'loma' || tipo === 'teja' ? 1 : .72 + u * .24); this.pegar(g, x, Y(this.sample(R.near, R, s)) + 3, ww, Math.max(hh, 4 * k * esc), k * esc, tipo, cc * 5 + fila & 1023, sky.night, sky.fog, fb); } }
  },
  /* la primera fila, a la altura de la vía (casilla real a 30 m) */
  fila(g, o, R, sky, X, Y, s0, s1) {
    const k = o.k, P = 17; for (let c = Math.floor(s0 / P) - 1; c * P < s1 + P; c++) { const s = c * P, i = Math.round(s / R.st); if (i < 0 || i >= R.n) continue; const tv = R.tile[i], u = h2(c, 7, 3), y = Y(this.sample(R.near, R, s)) + 2, x = X(s);
      if (tv === TT.BLDG || tv === TT.BRICK) { const z = this.zonaEn(R, s), T = this.TIPOS[z], bajo = tv === TT.BRICK, tipo = bajo ? (z === 'laureles' || z === 'pueblo' ? 'teja' : z === 'centro' ? 'ocre' : 'loma') : T[(h2(c, 8, 3) * 5) | 0], n = bajo ? 2 : 1, ww = P * k / n; for (let q = 0; q < n; q++) this.pegar(g, x - P * k / 2 + q * ww, y, ww * (bajo ? .97 : .84), (bajo ? 5 + h2(c, q, 9) * 6 : 14 + u * 28) * k, k, tipo, c * 3 + q & 1023, sky.night, sky.fog, .08); }
      else if ((tv === TT.GRASS || tv === TT.MOUNT || tv === TT.PLAZA) && u < .7) Art.tree(g, x, y, (5 + u * 5) * k, sky.night > .5);
      else if (tv === TT.WATER && u < .6) { g.fillStyle = this.css([.6, .8, .78], .35 * sky.day + .1); g.fillRect(x - 7 * k, y - 2, 14 * k, 2); } }
  }
});
