/* =====================================================================
   LA CIUDAD, MODERNIZADA (4.0) · lo pidió el autor: «modernizar los diseños de la ciudad haciéndolos inclusive más fieles a la realidad».
   Las huellas, los pisos y las calles ya eran reales (datos abiertos). Aquí cambia cómo se ven, según lo que hay en Medellín:
   · torres de ladrillo con balcones corridos, baranda y matas; torres de vidrio con reflejo; locales con toldo en el Centro;
     casas de ladera con ventanas y puertas de color, ropa en la terraza y murales en los barrios que los tienen;
   · azoteas con antepecho, cuarto de máquinas, tanques, equipos, manto plateado, paneles solares y terrazas verdes;
   · árboles por especie: mango y ficus, guayacán amarillo y rosado, gualanday, palma real, y el separador sembrado;
   · el río de color río, en su canal de concreto; antejardines y placas de concreto en las manzanas; fachadas de la vista lateral.
   Todo se dibuja una vez por trozo de mapa y queda guardado como imagen: no le cuesta al celular mientras juegas.
   Aditivo: reemplaza funciones de VC y de Art; si este archivo falta, queda el dibujo anterior.
   ===================================================================== */
(function () {
  if (typeof VC === 'undefined' || !VC.PAL) return; const sh = (c, k) => Art.shade(c, k);
  Object.assign(VC.PAL, {
    ladrillo: ['#c0603f', '#b4553a', '#cc7050', '#a84f35', '#c46b48', '#b25f40', '#c97752'],
    torreLad: ['#c4714d', '#cf8059', '#b4633f', '#d59a6c', '#bf6641', '#e0b48c', '#ece3d6'],
    claro: ['#fbf7ee', '#f3e8d2', '#f7eedd', '#f1ede4', '#fdf9f0', '#ebe4d6'],
    ocre: ['#eedcae', '#e2c78f', '#ecd5a2', '#d6c8ad', '#f0dcb4', '#dfc288'],
    vidrio: ['#4f88ad', '#3f7594', '#5fa0bd', '#4c7f96', '#56909a'],
    teja: ['#c65d3c', '#d16f45', '#b54e33', '#bd5936', '#cb6a48'],
    plancha: ['#cbc4b6', '#bdb5a7', '#aeb0ac', '#d6cfc1', '#c6b49c', '#d9dcdb', '#cfd6d9', '#b7684e'],
    eternit: ['#c9cbc5', '#b6bab6', '#d2d3cc', '#bdbfb8'],
    zinc: ['#a9694a', '#b97b56', '#8f7463', '#c2c7c6', '#b5714c', '#d3d9da'],
    metal: ['#d4dbdf', '#eceff0', '#aebfca', '#c6ced2', '#e0e4e2']
  });
  Object.assign(VC.RGB, { 8: [82, 134, 132] });
  const TOLDO = ['#d8433f', '#1f7a5c', '#e6a52c', '#2f6db0', '#8a3b7d', '#f0ece2'], PUERTA = ['#2f6db0', '#1f7a5c', '#8a3b2a', '#d59a2c', '#5a3a26', '#3c4a5c', '#b23a5e'], MURAL = [['#ffd166', '#ef476f', '#118ab2', '#073b4c'], ['#f78c6b', '#06d6a0', '#ffd166', '#5f0f40'], ['#8ecae6', '#fb8500', '#219ebc', '#d62828'], ['#c8b6ff', '#ff5d8f', '#2a9d8f', '#ffe066']];
  VC.fachada = function (g, b, ax, ay, bx, by, L, up, fino) {
    const ob = this.ob, k = b.k, fl = Math.max(1, b.pis), dz = up / fl, vid = /^#[3-6]/.test(b.cw) && (k === 1 || k === 2), z = b.z, dx = (bx - ax) / L, dy = (by - ay) / L, s = b.s;
    const q = (a, c, z0, z1) => { const x1 = ax + dx * a, y1 = ay + dy * a, x2 = ax + dx * c, y2 = ay + dy * c; g.moveTo(x1, y1 - z0); g.lineTo(x2, y2 - z0); g.lineTo(x2, y2 - z1); g.lineTo(x1, y1 - z1); g.closePath(); };
    const caja = (col, a, c, z0, z1) => { g.fillStyle = col; g.beginPath(); q(a, c, z0, z1); g.fill(); };
    // la base, un punto más oscura: el edificio se asienta en el andén
    caja('rgba(20,18,30,.16)', 0, L, 0, Math.min(up * .3, 1.6 * ob));
    if (k === 3 || k === 9 || k === 11 || k === 14) {   // bodegas: lámina a franjas, portón y tira de luz
      if (k === 14) { g.fillStyle = 'rgba(28,32,42,.6)'; g.beginPath(); for (let f = 0; f < fl; f++) q(L * .04, L * .96, f * dz + dz * .3, f * dz + dz * .78); g.fill(); return; }
      if (fino) { g.strokeStyle = 'rgba(30,40,50,.16)'; g.lineWidth = .14; g.beginPath(); for (let a = 1.2; a < L; a += 1.2) { g.moveTo(ax + dx * a, ay + dy * a); g.lineTo(ax + dx * a, ay + dy * a - up); } g.stroke(); }
      caja('rgba(210,232,240,.55)', L * .05, L * .95, up * .78, up * .9); if (L > 8) { const hp = Math.min(up * .62, 4.4 * ob); g.fillStyle = s < .5 ? '#3f6f8c' : '#4c545d'; g.beginPath(); for (let a = 4; a < L - 5; a += 14) q(a, a + 4.2, 0, hp); g.fill(); } return;
    }
    if (vid) {   // muro cortina: reflejo del cielo por franjas, montantes y losa clara
      const gr = g.createLinearGradient(0, ay - up, 0, ay); gr.addColorStop(0, 'rgba(225,244,250,.62)'); gr.addColorStop(.45, 'rgba(150,200,220,.12)'); gr.addColorStop(1, 'rgba(12,30,48,.4)'); g.fillStyle = gr; g.beginPath(); q(0, L, 0, up); g.fill();
      caja('rgba(255,255,255,.2)', L * (.15 + s * .3), L * (.3 + s * .3), 0, up); g.strokeStyle = 'rgba(235,246,250,.55)'; g.lineWidth = Math.min(.3, dz * .16); g.beginPath(); for (let f = 1; f <= fl; f++) { g.moveTo(ax, ay - f * dz); g.lineTo(bx, by - f * dz); } g.stroke();
      if (fino) { g.strokeStyle = 'rgba(16,36,54,.3)'; g.lineWidth = .16; g.beginPath(); for (let a = 1.6; a < L; a += 1.6) { g.moveTo(ax + dx * a, ay + dy * a); g.lineTo(ax + dx * a, ay + dy * a - up); } g.stroke(); } caja('#20303c', L * .06, L * .94, 0, Math.min(dz * .8, up)); return;
    }
    const local = (k === 8 || ((z === 'centro' || (z !== 'poblado' && s > .72)) && k <= 2)) && L > 4, torre = k === 1 || k === 2, inst = k === 4 || k === 5 || k === 7 || k === 13 || k === 8;
    if (torre || inst) {
      const n = Math.max(1, Math.round(L / (inst ? 2.4 : 3.2))), w = L / n, f0 = local ? 1 : 0, balc = torre && z !== 'centro' && fl > 3 && L > 7, pB = s < .5 ? 0 : 1;
      g.fillStyle = inst ? 'rgba(48,78,100,.8)' : 'rgba(42,62,82,.82)'; g.beginPath();
      for (let f = f0; f < fl; f++) for (let i = 0; i < n; i++) q((i + .16) * w, (i + (inst ? .9 : .84)) * w, f * dz + dz * .24, f * dz + dz * .8); g.fill();
      if (fino) { g.fillStyle = 'rgba(190,224,240,.5)'; g.beginPath(); for (let f = f0; f < fl; f++) for (let i = 0; i < n; i++) if (h2(i, f, s * 999 | 0) < .55) q((i + .18) * w, (i + .46) * w, f * dz + dz * .5, f * dz + dz * .78); g.fill(); }
      if (balc) {   // balcones corridos: losa clara, baranda y matas
        const B = []; for (let i = 0; i < n; i++) if (i % 2 === pB || n < 3) B.push(i); g.fillStyle = 'rgba(18,20,34,.3)'; g.beginPath(); for (let f = 1; f < fl; f++) for (const i of B) q((i + .04) * w, (i + .96) * w, f * dz - dz * .16, f * dz); g.fill();
        g.fillStyle = 'rgba(214,232,238,.72)'; g.beginPath(); for (let f = 1; f < fl; f++) for (const i of B) q((i + .04) * w, (i + .96) * w, f * dz, f * dz + dz * .34); g.fill(); g.fillStyle = '#fbf6ea'; g.beginPath(); for (let f = 1; f < fl; f++) for (const i of B) q((i + .02) * w, (i + .98) * w, f * dz - dz * .02, f * dz + dz * .1); g.fill();
        if (fino) { g.fillStyle = '#4d9148'; g.beginPath(); for (let f = 1; f < fl; f++) for (const i of B) if (h2(i, f, 77 + (s * 99 | 0)) < .42) { const a = (i + .2 + s * .5) * w, x = ax + dx * a, y = ay + dy * a - f * dz - dz * .36; g.moveTo(x + .5, y); g.arc(x, y, .5, 0, TAU); } g.fill(); }
      } else if (fl > 1) { g.strokeStyle = 'rgba(255,250,238,.4)'; g.lineWidth = Math.min(.26, dz * .14); g.beginPath(); for (let f = 1; f < fl; f++) { g.moveTo(ax, ay - f * dz); g.lineTo(bx, by - f * dz); } g.stroke(); }
      if (!local && L > 6) { const a = L * (.3 + s * .3); caja('#2b3440', a, a + 2.4, 0, Math.min(dz * .82, 2.7 * ob)); }
    } else {   // casas
      const nv = Math.max(1, Math.floor(L / 3)), w = L / nv, ip = nv > 1 ? (s * nv | 0) : 0, lad = z === 'ladera' || z === 'mixto', mural = fino && lad && s > .9 && L > 5;
      if (mural) { const M = MURAL[(s * 9999 | 0) % 4]; caja(M[0], 0, L, 0, up); g.fillStyle = M[1]; g.beginPath(); q(L * .05, L * .5, 0, up * .7); g.fill(); g.save(); g.beginPath(); q(0, L, 0, up); g.clip(); const X = f => ax + dx * L * f, Y = (f, u) => ay + dy * L * f - up * u; g.fillStyle = M[2]; g.beginPath(); g.arc(X(.62), Y(.62, .5), up * .42, 0, TAU); g.fill(); g.strokeStyle = M[3]; g.lineWidth = .3; g.beginPath(); g.moveTo(X(.1), Y(.1, .1)); g.quadraticCurveTo(X(.35), Y(.35, 1.1), X(.6), Y(.6, .5)); g.quadraticCurveTo(X(.8), Y(.8, 0), X(1), Y(1, .8)); g.stroke(); g.fillStyle = M[3]; g.beginPath(); g.arc(X(.66), Y(.66, .56), up * .09, 0, TAU); g.fill(); g.restore(); return; }
      if (fino && /^#[abc][4-7]/.test(b.cw)) { g.strokeStyle = 'rgba(255,225,200,.16)'; g.lineWidth = .1; g.beginPath(); for (let u = .5; u < up; u += .5) { g.moveTo(ax, ay - u); g.lineTo(bx, by - u); } g.stroke(); }   // hiladas de ladrillo
      g.fillStyle = 'rgba(255,252,244,.85)'; g.beginPath(); for (let f = 0; f < fl; f++) for (let i = 0; i < nv; i++) { if (!f && (i === ip || (local && nv > 1))) continue; const a = (i + .5) * w; q(a - .72, a + .72, f * dz + dz * .3, f * dz + dz * .82); } g.fill();
      g.fillStyle = '#33485c'; g.beginPath(); for (let f = 0; f < fl; f++) for (let i = 0; i < nv; i++) { if (!f && (i === ip || (local && nv > 1))) continue; const a = (i + .5) * w; q(a - .55, a + .55, f * dz + dz * .36, f * dz + dz * .77); } g.fill();
      if (fl > 1 && L > 4 && s < .62) { const f = 1, a = (ip + .5) * w; caja('rgba(20,18,30,.28)', a - 1.4, a + 1.4, f * dz - dz * .14, f * dz); g.strokeStyle = PUERTA[(s * 77 | 0) % 7]; g.lineWidth = .16; g.beginPath(); const x1 = ax + dx * (a - 1.4), y1 = ay + dy * (a - 1.4), x2 = ax + dx * (a + 1.4), y2 = ay + dy * (a + 1.4); g.moveTo(x1, y1 - f * dz); g.lineTo(x2, y2 - f * dz); g.moveTo(x1, y1 - f * dz - dz * .32); g.lineTo(x2, y2 - f * dz - dz * .32); if (fino) for (let i = 0; i <= 6; i++) { const u = i / 6, x = x1 + (x2 - x1) * u, y = y1 + (y2 - y1) * u; g.moveTo(x, y - f * dz); g.lineTo(x, y - f * dz - dz * .32); } g.stroke(); }
      if (!(local && nv > 1)) { const a = (ip + .5) * w; caja(PUERTA[(s * 53 | 0) % 7], a - .5, a + .5, 0, dz * .74); }
    }
    if (local) {   // locales: vitrina, aviso y toldo a rayas
      const n = Math.max(1, Math.round(L / 4.5)), w = L / n, h1 = Math.min(dz * .72, 2.6 * ob); g.fillStyle = '#22313f'; g.beginPath(); for (let i = 0; i < n; i++) q((i + .06) * w, (i + .94) * w, 0, h1); g.fill(); g.fillStyle = 'rgba(255,226,160,.6)'; g.beginPath(); for (let i = 0; i < n; i++) if (h2(i, s * 999 | 0, 3) < .6) q((i + .12) * w, (i + .6) * w, h1 * .2, h1 * .75); g.fill();
      for (let i = 0; i < n; i++) { const c = TOLDO[(h2(i, s * 999 | 0, 4) * 6) | 0], a0 = (i + .04) * w, a1 = (i + .96) * w, x1 = ax + dx * a0, y1 = ay + dy * a0, x2 = ax + dx * a1, y2 = ay + dy * a1; g.fillStyle = c; g.beginPath(); g.moveTo(x1, y1 - h1 - .3); g.lineTo(x2, y2 - h1 - .3); g.lineTo(x2, y2 - h1 + .75); g.lineTo(x1, y1 - h1 + .75); g.closePath(); g.fill(); if (fino) { g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); const m = 5; for (let j = 0; j < m; j += 2) q(a0 + (a1 - a0) * (j + .5) / m, a0 + (a1 - a0) * (j + 1.1) / m, h1 - .75, h1 + .3); g.fill(); } }
    }
  };
  /* ---------- techos ---------- */
  const t0 = VC.techo2;
  VC.techo2 = function (g, b, P, n, up, det, fino) {
    const t = b.rt; if (t !== 'azotea' && t !== 'plancha') return t0.apply(this, arguments);
    const cx = b.x, cy = b.y - up, s = b.s, W = b.hw, H = b.hd, camino = k2 => { g.beginPath(); for (let i = 0; i < n; i++) { const x = cx + (P[2 * i] - b.x) * k2, y = cy + (P[2 * i + 1] - b.y) * k2; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); };
    g.fillStyle = sh(b.cr, 1.08); camino(1); g.fill(); if (!det) return false; const m = Math.min(W, H), kb = m > 1.5 ? 1 - .42 / m : .8;
    // antepecho: borde claro y sombra hacia adentro
    g.fillStyle = 'rgba(24,22,36,.32)'; camino(kb); g.fill(); g.save(); camino(kb); g.clip(); g.translate(.45, .5); g.fillStyle = b.cr; camino(kb); g.fill(); g.translate(-.45, -.5);
    g.translate(cx, cy); g.rotate(Math.atan2(b.uy, b.ux)); const R = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, r = i => h2(b.x | 0, b.y | 0, 200 + i);
    if (fino) { g.fillStyle = 'rgba(40,34,30,.09)'; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse((r(i) - .5) * W * 1.5, (r(i + 3) - .5) * H * 1.5, 1 + r(i + 6) * m * .5, .8 + r(i + 9) * m * .3, 0, 0, TAU); g.fill(); } }
    const caj = (x, y, w, h, c, a = .8) => { R('rgba(18,18,32,.28)', x + a * .6, y + a * .6, w, h); R(sh(c, .74), x, y, w, h); R(c, x, y - a * .5, w, h); };
    const tanque = (x, y, c, q = .8) => { g.fillStyle = 'rgba(18,18,32,.28)'; g.beginPath(); g.arc(x + .45, y + .45, q, 0, TAU); g.fill(); g.fillStyle = c; g.beginPath(); g.arc(x, y - .3, q, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.28)'; g.beginPath(); g.arc(x - q * .25, y - .3 - q * .25, q * .45, 0, TAU); g.fill(); };
    const solar = (x, y, c, f) => { for (let j = 0; j < f; j++) for (let i = 0; i < c; i++) { R('#1d3557', x + i * 1.75, y + j * 1.3, 1.6, 1.05); R('rgba(130,190,235,.5)', x + i * 1.75 + .1, y + j * 1.3 + .1, .65, .85); } };
    if (t === 'azotea') {
      if (W > 5 && H > 5) {
        const w = Math.min(7, m * .8), h = w * .7, izq = s < .5 ? -1 : 1; caj(izq * W * .4 - w / 2, -H * .4 - h * .1, w, h, sh(b.cw, 1.04), 1.5);
        for (let i = 0; i < Math.min(8, W * H / 40 | 0); i++) caj((r(20 + i) - .5) * W * 1.5, H * (.1 + r(30 + i) * .6), 1.5, 1.1, '#dfe4e6', .5);
        const libre = -izq; if (b.pis >= 5 && (b.z === 'poblado' || b.z === 'laureles') && s > .55) { R('#5b9a4c', libre > 0 ? 0 : -W * .85, -H * .8, W * .8, H * .75); R('#d9b98a', libre > 0 ? W * .1 : -W * .75, -H * .62, W * .5, H * .34); if (s > .78) { R('#eef6f8', libre > 0 ? W * .13 : -W * .72, -H * .58, W * .44, H * .26); R('#3fb8d4', libre > 0 ? W * .16 : -W * .69, -H * .53, W * .38, H * .17); } }
        else if (r(1) < .24 && W > 7) solar(libre > 0 ? W * .02 : -W * .88, -H * .75, Math.min(6, W * .8 / 1.75 | 0), Math.min(4, H * .7 / 1.3 | 0)); else { tanque(libre * W * .55, -H * .4, '#23272b', 1.1); tanque(libre * W * .55 + 2.5, -H * .4, '#23272b', 1.1); }
        if (b.pis >= 22 && s < .2) { g.fillStyle = '#6d7680'; g.beginPath(); g.arc(0, 0, m * .55, 0, TAU); g.fill(); g.strokeStyle = '#ffd23f'; g.lineWidth = .5; g.stroke(); g.fillStyle = '#fff'; const u = m * .26; g.fillRect(-u, -u, u * .4, u * 2); g.fillRect(u * .6, -u, u * .4, u * 2); g.fillRect(-u, -u * .2, u * 2, u * .4); }
      } else { caj(-m * .3, -m * .5, m * .7, m * .5, sh(b.cw, 1.02), .8); tanque(W * .45, H * .3, '#23272b', .7); }
    } else {   // terraza de casa: tanque, ramada de zinc, ropa al sol y matas
      tanque(W * (s - .5) * 1.1, -H * .5, s > .7 ? '#2b62a0' : '#23272b'); if (m > 2.2) {
        if (r(1) < .42) { R('rgba(18,18,32,.28)', -W * .85 + .4, H * .05 + .5, W * .95, H * .75); const c = r(2) < .5 ? '#c9d0d1' : '#b06f4d'; R(c, -W * .85, H * .05, W * .95, H * .75); if (fino) { g.fillStyle = 'rgba(20,20,30,.16)'; for (let x = -W * .85; x < W * .08; x += .8) g.fillRect(x, H * .05, .14, H * .75); } }
        else if (r(3) < .5) { g.strokeStyle = 'rgba(40,40,50,.6)'; g.lineWidth = .1; g.beginPath(); g.moveTo(-W * .7, H * .3); g.lineTo(W * .7, H * .3); g.stroke(); for (let i = 0; i < 5; i++) R(['#fff', '#e35d6a', '#4f8fc7', '#f2c84b', '#7cc6a4'][(r(10 + i) * 5) | 0], -W * .6 + i * W * .26, H * .3, W * .17, .8 + r(15 + i) * .5); }
        else { for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#5fa04e' : '#478a45'; g.beginPath(); g.arc(-W * .75 + i * W * .22, H * .68, .5, 0, TAU); g.fill(); } }
        if (r(4) < .07) solar(W * .1, H * .1, 2, 2);
      }
    }
    g.restore(); return false;
  };
  /* ---------- árboles por especie (dibujados una vez, a 72 px) ---------- */
  const ESP = { mango: ['#24502d', '#3f8242', '#66a850'], ficus: ['#2a5b33', '#4b9049', '#7dba5c'], amarillo: ['#b98612', '#f3c22e', '#ffe57a'], rosado: ['#b25285', '#ec8fbd', '#ffd0e6'], lila: ['#6350a0', '#9a86d8', '#cfc2f5'] }, SP = {};
  const copa = (id, v) => { const q = id + v; if (SP[q]) return SP[q]; const c = mkCanvas(72, 72), g = c.getContext('2d', { willReadFrequently: true }), r = i => h2(i, v * 7 + id.length, 91);
    if (id === 'palma') { g.lineCap = 'round'; for (const [col, lw, k] of [['#234a2a', 7, 1], ['#4f9445', 4, .96], ['#94c866', 1.4, .9]]) { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + v * .3, x = 36 + Math.cos(a) * 31 * k, y = 36 + Math.sin(a) * 31 * k; g.moveTo(36, 36); g.quadraticCurveTo(36 + Math.cos(a + .35) * 20, 36 + Math.sin(a + .35) * 20, x, y); } g.stroke(); } g.fillStyle = '#c9a15a'; g.beginPath(); g.arc(36, 36, 3.5, 0, TAU); g.fill(); }
    else { const E = ESP[id], cap = (col, R0, d, m, ox) => { g.fillStyle = col; g.beginPath(); for (let i = 0; i < m; i++) { const a = i / m * TAU + r(i + ox) * .6, q2 = d * (.75 + r(i + 9 + ox) * .4), x = 36 + Math.cos(a) * q2 - ox * .5, y = 36 + Math.sin(a) * q2 - ox * .6, R1 = R0 * (.8 + r(i + 20 + ox) * .4); g.moveTo(x + R1, y); g.arc(x, y, R1, 0, TAU); } g.moveTo(36 + d, 36); g.arc(36 - ox * .5, 36 - ox * .6, d, 0, TAU); g.fill(); }; cap(E[0], 11, 21, 9, 0); cap(E[1], 9, 16, 8, 5); cap(E[2], 4.6, 13, 6, 12); }
    return SP[q] = c; };
  VC.copa = copa;
  VC.especie = (x, y, z, fl) => { const u = h2(x | 0, y | 0, 5); return fl ? (u < .45 ? 'amarillo' : u < .8 ? 'rosado' : 'lila') : u < (z === 'poblado' || z === 'laureles' ? .14 : .06) ? 'palma' : u < .55 ? 'mango' : 'ficus'; };
  /* las copas se llaman desde estructuras() con la lista de árboles del trozo */
  VC.arboles = function (g, T, lod) { for (let q = 0; q < T.length; q += 2) { const A = T[q], i = T[q + 1], x = A[i], y = A[i + 1], r = A[i + 2] * 1.16; g.drawImage(copa(this.especie(x, y, lod ? '' : this.zona(x, y), A[i + 3]), h2(x | 0, y | 0, 6) * 3 | 0), x - r, y - 1.6 - r, r * 2, r * 2); } };
  /* ---------- suelo de las manzanas: placas de concreto y antejardines ---------- */
  VC.manzana = function (g, X0, Y0, S, lod) {
    if (lod === 0) { g.strokeStyle = 'rgba(120,108,90,.13)'; g.lineWidth = .16; g.beginPath(); for (let x = Math.ceil(X0 / 5) * 5; x < X0 + S; x += 5) { g.moveTo(x, Y0); g.lineTo(x, Y0 + S); } for (let y = Math.ceil(Y0 / 5) * 5; y < Y0 + S; y += 5) { g.moveTo(X0, y); g.lineTo(X0 + S, y); } g.stroke(); }
    const D = { poblado: .72, laureles: .55, pueblo: .4, mixto: .3, ladera: .26, centro: .1 }, V = [new Path2D(), new Path2D()], C = 12;
    for (let y = Math.floor(Y0 / C) * C - C; y < Y0 + S + C; y += C) for (let x = Math.floor(X0 / C) * C - C; x < X0 + S + C; x += C) { const v = MAP.tile(Math.floor(x / TM), Math.floor(y / TM)); if (v !== TT.BRICK && v !== TT.BLDG) continue; if (h2(x, y, 301) > D[this.zona(x, y)]) continue; const a = 4 + h2(x, y, 302) * 6, b = 3.5 + h2(x, y, 303) * 5, px = x + h2(x, y, 304) * 6, py = y + h2(x, y, 305) * 6, w = V[h2(x, y, 306) < .5 ? 0 : 1], R = Math.min(a, b) * .45; if (w.roundRect) w.roundRect(px, py, a, b, R); else w.rect(px, py, a, b); }
    g.fillStyle = '#8fb869'; g.fill(V[0]); g.fillStyle = '#a4c37b'; g.fill(V[1]);
  };
  /* ---------- la vista lateral: mismos materiales ---------- */
  Art.building = function (g, x, y, w, h, seed, night, brick) {
    const u = h2(seed, 2, 9), vid = !brick && u < .24, base = brick ? ['#c0603f', '#cc7050', '#b4553a', '#d08a5f'][(h2(seed, 1, 9) * 4) | 0] : vid ? '#4f88ad' : ['#efe6d6', '#d8c9a8', '#c9cdcf', '#e6d2ac', '#cf8059'][(h2(seed, 3, 9) * 5) | 0], K = night ? .36 : 1, c = this.shade(base, K);
    g.fillStyle = PAL.negro; g.fillRect(x - 1, y - 1, w + 2, h + 1); g.fillStyle = c; g.fillRect(x, y, w, h); if (w < 4 || h < 4) return;
    g.fillStyle = this.shade(base, K * .8); g.fillRect(x + w * .8, y, w * .2, h);   // lado en sombra
    const lit = '#ffd98a', pis = Math.max(1, Math.round(h / (brick && h < w * 1.3 ? Math.max(7, h / 3) : Math.max(6, w / 4.5)))), dz = h / pis, n = Math.max(2, Math.round(w / Math.max(5, dz * .95))), cw = w / n;
    if (vid) { g.fillStyle = night ? 'rgba(160,200,230,.1)' : 'rgba(225,244,250,.35)'; g.fillRect(x + w * .1, y, w * .22, h); for (let f = 0; f < pis; f++) { if (night) { for (let i = 0; i < n; i++) if (h2(i, f, seed) > .55) { g.fillStyle = lit; g.fillRect(x + i * cw + cw * .1, y + f * dz + dz * .25, cw * .8, dz * .5); } } g.fillStyle = night ? 'rgba(200,220,235,.15)' : 'rgba(235,246,250,.6)'; g.fillRect(x, y + f * dz, w, Math.max(.6, dz * .1)); } }
    else { const balc = h > w * 1.2 && dz > 4; for (let f = 0; f < pis; f++) { const y0 = y + f * dz; for (let i = 0; i < n; i++) { const on = night && h2(i, f, seed) > .5; g.fillStyle = on ? lit : night ? '#141c28' : '#38536a'; g.fillRect(x + i * cw + cw * .2, y0 + dz * .26, cw * .6, dz * .5); if (!night && dz > 6 && !on) { g.fillStyle = 'rgba(190,224,240,.55)'; g.fillRect(x + i * cw + cw * .2, y0 + dz * .26, cw * .26, dz * .24); } } if (balc) { g.fillStyle = this.shade('#fbf6ea', K); for (let i = seed & 1; i < n; i += 2) g.fillRect(x + i * cw + cw * .06, y0 + dz * .72, cw * .88, Math.max(.8, dz * .13)); } } }
    g.fillStyle = this.shade(base, K * 1.12); g.fillRect(x - .5, y, w + 1, Math.max(1, Math.min(3, h * .03)));   // antepecho
    if (w > 12) { const q = h2(seed, 5, 9); g.fillStyle = this.shade('#8d9298', K); g.fillRect(x + w * (.2 + q * .4), y - Math.min(6, w * .16), w * .24, Math.min(6, w * .16)); if (q < .5) { g.fillStyle = PAL.negro; g.fillRect(x + w * .75, y - Math.min(5, w * .13), w * .1, Math.min(5, w * .13)); } }
  };
  Art.tree = function (g, x, y, s, night) { this.px(g, x - s * .1, y - s * .55, s * .2, s * .55, night ? '#241a14' : '#5b3c28'); const u = h2(Math.round(s * 13), 3, 7), id = u < .1 ? 'amarillo' : u < .16 ? 'rosado' : u < .55 ? 'mango' : 'ficus', E = ESP[id], K = night ? .4 : 1; for (const [c, r, d] of [[PAL.negro, .54, 0], [this.shade(E[0], K), .48, 0], [this.shade(E[1], K), .37, .08], [this.shade(E[2], K), .16, .2]]) { g.fillStyle = c; g.beginPath(); g.arc(x - s * d, y - s * (.9 + d), s * r, 0, TAU); if (r > .3) { g.moveTo(x + s * (.3 + r * .5), y - s * .75); g.arc(x + s * .3, y - s * .75, s * r * .6, 0, TAU); g.moveTo(x - s * .34 + s * r * .6, y - s * .72); g.arc(x - s * .34, y - s * .72, s * r * .6, 0, TAU); } g.fill(); } };
})();
