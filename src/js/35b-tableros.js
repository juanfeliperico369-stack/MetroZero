/* =====================================================================
   LOS TABLEROS DE LAS ESTACIONES (7.0.0) · letras de bombillitos con el próximo tren de cada sentido.
   El píxel aquí tiene oficio: es el letrero electrónico del andén. Y lo que dice es verdad: sale de los mismos trenes que andan por la
   ciudad (Ciudad.transit), así que sirve para decidir si alcanzas a llegar o si esperas.
   ===================================================================== */
Object.assign(Ciudad, {
  /* cinco filas por letra; cada fila es un dígito hexadecimal (el bit alto es la columna izquierda) y al final va el ancho */
  LED: { A: '69F994', B: 'E9E9E4', C: '788874', D: 'E999E4', E: 'F8E8F4', F: 'F8E884', G: '78B974', H: '99F994', I: '888881', J: '111964', K: '9ACA94', L: '8888F4', M: '9FF994', N: '9DB994', O: '699964', P: 'E9E884', Q: '699B74', R: 'E9EA94', S: '7861E4', T: 'E44443', U: '999964', V: 'AAAA43', W: '99FF94', X: '996994', Y: 'AA4443', Z: 'F168F4', 0: '699964', 1: '4C4443', 2: 'E168F4', 3: 'E161E4', 4: '99F114', 5: 'F8E1E4', 6: '68E964', 7: 'F12444', 8: '696964', 9: '697164', ' ': '000002', '.': '000081', '-': '00E003' },
  _led: new Map(),
  /* los dos próximos trenes de una estación: [{ dest, min, col }] */
  proximos(h) {
    const R = []; for (const l of h.lines) { if (l.kind !== 'metro' && l.kind !== 'tram') continue; const st = l.st.find(s => s.hub === h || dist(s.x, s.y, h.x, h.y) < 60); if (!st) continue; const K = KIND[l.kind];
      for (const dir of [1, -1]) { const fin = dir > 0 ? l.st[l.st.length - 1] : l.st[0]; if (fin === st) continue; let m = 1e9; for (const v of this.transit) { if (v.line !== l) continue; let d = (st.s - v.s) * v.dir, s = 0; if (v.dir === dir) { if (d < -8) continue; for (const q of l.st) { const e = (q.s - v.s) * dir; if (e > 0 && e < d - 5) s++; } } else { const f = dir > 0 ? 0 : l.P.len; d = Math.abs(v.s - f) + Math.abs(st.s - f); s = l.st.length / 2; } m = Math.min(m, Math.max(0, d) / (K.vmax * .7) + s * 14); } if (m < 1e9) R.push({ dest: fin.name, s: m, col: l.color }); } }
    return R.sort((a, b) => a.s - b.s).slice(0, 2);
  },
  /* el letrero, una vez por texto: fondo negro, bombillas apagadas y prendidas */
  letrero(L) {
    const k = L.join('|'); let c = this._led.get(k); if (c) return c; const an = t => { let w = 0; for (const ch of t) w += +(this.LED[ch] || this.LED[' '])[5] + 1; return w - 1; }, W = Math.max(...L.map(an)) + 4, H = L.length * 7 + 2; c = mkCanvas(W, H); const g = c.getContext('2d'); g.fillStyle = '#0d0d12'; g.fillRect(0, 0, W, H); g.fillStyle = '#241c10'; for (let y = 2; y < H - 1; y++) if ((y - 2) % 7 < 5) for (let x = 2; x < W - 2; x++) g.fillRect(x, y, 1, 1);
    g.fillStyle = '#ffb52e'; L.forEach((t, i) => { let x = 2; for (const ch of t) { const G = this.LED[ch] || this.LED[' '], w = +G[5]; for (let y = 0; y < 5; y++) { const b = parseInt(G[y], 16); for (let q = 0; q < w; q++) if (b >> (3 - q) & 1) g.fillRect(x + q, 2 + i * 7 + y, 1, 1); } x += w + 1; } });
    if (this._led.size > 40) this._led.clear(); this._led.set(k, c); return c;
  },
  tableros(g, S, k, x, y, dpr) {
    if (EM.headless || k < 1.7 * dpr) return; let h = null, bd = 170; for (const s of NET.stations) { const d = dist(s.x, s.y, x, y); if (d < bd && s.lines.some(l => l.kind === 'metro' || l.kind === 'tram')) { bd = d; h = s; } } if (!h) return;
    const P = this.proximos(h); if (!P.length) return; const N = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9 .-]/g, ' '), ya = N(EM.tr ? EM.tr('Ya') : 'Ya'), T = P.map(p => N(p.dest).slice(0, 14).trim() + '  ' + (p.s < 25 ? ya : Math.max(1, Math.round(p.s / 60)) + ' MIN'));
    const c = this.letrero(T), e = Math.max(1, Math.round(1.7 * dpr)), w = c.width * e, a = c.height * e, q = S(h.x, h.y), X = Math.round(clamp(q.x - w / 2, 6 * dpr, g.canvas.width - w - 6 * dpr)), arriba = Math.round(q.y - 26 * dpr - a), Y = arriba < 62 * dpr ? Math.round(q.y + 14 * dpr) : arriba; if (Y < 62 * dpr || Y > g.canvas.height) return; g.save(); g.imageSmoothingEnabled = false; g.fillStyle = 'rgba(12,10,20,.35)'; g.fillRect(X + 2 * dpr, Y + 3 * dpr, w + 2 * dpr, a + 2 * dpr); g.fillStyle = PAL.negro; g.fillRect(X - 2 * dpr, Y - 2 * dpr, w + 4 * dpr, a + 4 * dpr); g.drawImage(c, X, Y, w, a); g.fillStyle = P[0].col; g.fillRect(X - 2 * dpr, Y + a + 2 * dpr, w + 4 * dpr, 2 * dpr); g.restore();
  }
});
