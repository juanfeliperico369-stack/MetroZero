/* =====================================================================
   GENTE A TINTA (4.1) · una sola mano dibuja a todas las personas de la historieta y de las cinemáticas.
   - EM.tinta.persona(g, x, y, alto, color, o): pies en (x, y). Cada quien sale con su cuerpo, su peinado, su cara de medio perfil y su ropa
     (rayas, banda, delantal, ruana, saco abierto, falda), según la semilla; siempre el mismo si se repiten el color y la semilla.
   - Línea de pincel (dos pasadas corridas) y color un poco fuera de registro, como un afiche de imprenta.
   o: d dirección · f fase del paso · corre · saluda · esp de espaldas · piel, pan, pelo, gorro · bolso (carriel) · paraguas · maleta · luz · sem
   ===================================================================== */
(function () {
  const TI = '#141018', PIEL = ['#c68a5e', '#8a5634', '#e8bd98', '#a96f45', '#6b3f24'], PELO = ['#2a1a10', '#16110d', '#4a3020', '#7a3b1e'], CAN = '#c9c5bf';
  const claro = c => { const n = parseInt(String(c).slice(1), 16) || 0; return ((n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11) > 150; };
  const persona = (g, x, y, s, c, o = {}) => {
    const k = s / 100, h = hashStr(String(o.sem != null ? o.sem : c + '|' + (o.pelo || '') + '|' + (o.piel || '') + '|' + (s | 0))), r = i => h2(i, 7, h & 65535), chico = s * (g.getTransform ? Math.abs(g.getTransform().d) : 1) < 58;
    const piel = o.piel || PIEL[r(1) * 5 | 0], cano = !o.fem && (o.pelo === CAN || o.pelo === '#8a8580'), pelo = o.pelo || PELO[r(2) * 4 | 0], falda = !o.pan && !o.corre && !o.bici && r(3) < .26, pan = o.pan || ['#2a3b5c', '#3a3340', '#5a4632', '#1f4a4a'][r(4) * 4 | 0];
    const an = 15.5 + r(5) * 5, w = o.f ? Math.sin(o.f) : 0, prenda = o.sem === 'yo' ? 0 : r(6), pein = o.pein != null ? [.8, .3, .66, .1, .45, .58][o.pein] : o.fem ? .45 : r(7), L = 3.6;
    g.save(); g.translate(x, y - Math.abs(w) * 2); g.scale((o.d || 1) * k, k * (.95 + r(8) * .1)); g.lineJoin = 'round'; g.lineCap = 'round';
    /* trazo: relleno corrido y dos pasadas de tinta */
    const cam = P => { g.beginPath(); for (const q of P) q.length === 2 ? (q === P[0] ? g.moveTo(q[0], q[1]) : g.lineTo(q[0], q[1])) : g.quadraticCurveTo(q[0], q[1], q[2], q[3]); };
    const tin = (lw = L) => { g.strokeStyle = TI; g.lineWidth = lw; g.stroke(); if (!chico) { g.save(); g.translate(.9, 1.1); g.lineWidth = lw * .62; g.stroke(); g.restore(); } };
    const for_ = (P, col, lw = L) => { g.save(); if (!chico) g.translate(-1.1, .9); cam(P); g.closePath(); g.fillStyle = col; g.fill(); g.restore(); cam(P); g.closePath(); if (lw) tin(lw); };
    const lin = (P, col, lw) => { cam(P); g.strokeStyle = col; g.lineWidth = lw; g.stroke(); }, cir = (a, b, q, col, lw = L) => { g.beginPath(); g.arc(a, b, q, 0, TAU); if (col) { g.fillStyle = col; g.fill(); } if (lw) tin(lw); };
    if (o.luz) { g.globalAlpha = .3; cam([[28, -60], [190, -88], [190, -8]]); g.fillStyle = '#ffe28a'; g.fill(); g.globalAlpha = 1; }
    /* piernas y zapatos (en bici, las dibuja la bici) */
    if (!o.bici) for (const q of [-1, 1]) {
      const a = o.corre ? (q > 0 ? 22 : -20) : q * 5 + q * w * 17, cad = [q * 5.5, -46], rod = [q * 6 + a * .55 + (o.corre && q > 0 ? 9 : 2), o.corre && q > 0 ? -30 : -23], pie = [q * 5 + a, o.corre && q < 0 ? -9 : -3], cp = falda ? piel : pan, g1 = falda ? 6 : 10;
      lin([cad, rod, pie], TI, g1 + L * 1.7); lin([cad, rod, pie], cp, g1); for_([[pie[0] - 5, pie[1] - 3], [pie[0] + 4, pie[1] - 4], [pie[0] + 12, pie[1] - 2, pie[0] + 12, pie[1] + 4], [pie[0] - 6, pie[1] + 4]], r(9) < .4 ? '#f3ead6' : '#33262b', 2.6);
    }
    /* brazo de atrás */
    const manga = r(10) < .55, brazo = (P, z) => { lin(P, TI, z + L * 1.6); lin(P, manga ? piel : c, z); if (manga) { const m = [P[0], [(P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2]]; lin(m, TI, z + L * 1.9); lin(m, c, z + 1.4); } const f = P[P.length - 1]; cir(f[0], f[1], 4, piel, 2.4); };
    if (!o.bici) brazo([[-an + 3, -83], [-an - 7 - w * 5, -64], [-an - 1 - w * 9 + (o.corre ? 8 : 0), -46]], 6.4);
    if (o.maleta) { for_([[-an - 24, -33], [-an + 2, -34], [-an + 3, 1], [-an - 23, 2]], '#8E612A'); lin([[-an - 17, -34], [-an - 11, -44, -an - 4, -34]], TI, 3); lin([[-an - 24, -17], [-an + 2, -18]], TI, 2.4); }
    /* cuerpo */
    const cu = [[-an, -84], [-an + 3, -91, -6, -92], [7, -92], [an - 2, -91, an, -83], [an - 3, -60, an - 2.5, -40], [-an + 2, -39], [-an + 4, -62, -an, -84]]; for_(cu, c);
    g.save(); cam(cu); g.closePath(); g.clip(); const con = claro(c) ? '#1C5C9C' : '#fbf0d8';
    if (!chico) {
      if (prenda > .06 && prenda < .24) for (let i = 0; i < 5; i++) { g.fillStyle = con; g.fillRect(-26, -84 + i * 10, 52, 4); }
      else if (prenda < .36 && prenda > .06) { g.fillStyle = con; cam([[-22, -96], [-9, -96], [24, -46], [14, -36]]); g.fill(); }
      else if (prenda > .36 && prenda < .48) { g.fillStyle = '#fbf0d8'; g.fillRect(-9, -74, 22, 40); g.strokeStyle = TI; g.lineWidth = 2; g.strokeRect(-9, -74, 22, 40); g.strokeRect(-3, -56, 10, 9); }
      else if (prenda > .48 && prenda < .62) { g.fillStyle = con; cam([[-1, -96], [10, -96], [8, -36], [1, -36]]); g.fill(); lin([[0, -92], [1, -36]], TI, 2.2); lin([[10, -92], [8, -36]], TI, 2.2); }
      else if (prenda > .62 && prenda < .72) { g.fillStyle = con; for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(-18 + (i % 4) * 12 + (i >> 2) % 2 * 6, -86 + (i >> 2) * 13, 2.1, 0, TAU); g.fill(); } }
    }
    g.fillStyle = 'rgba(20,16,24,.24)'; cam([[-26, -96], [-an + 6, -96], [-an + 10, -60, -an + 5, -34], [-26, -34]]); g.fill(); g.restore();
    if (falda) { for_([[-an + 2, -48], [an - 3, -48], [an + 5, -20], [-an - 5, -19]], pan); if (!chico) for (const q of [-7, 1, 9]) lin([[q * .8, -44], [q * 1.2, -24]], TI, 1.8); }
    if (prenda > .9 && !o.esp && !o.corre && !o.bici) { for_([[-6, -92], [8, -92], [an + 10, -60], [an + 1, -47], [3, -42], [-an + 1, -47], [-an - 9, -62]], r(11) < .5 ? '#8f3f35' : '#efe4cd'); if (!chico) for (const q of [0, 1]) lin([[-an - 5 + q * 3, -62 + q * 7], [2, -52 + q * 7, an + 6 - q * 3, -61 + q * 7]], q ? '#F6C538' : TI, 2.6); }
    if (o.bolso) { lin([[7, -90], [-an, -56]], TI, 3.4); for_([[-an - 9, -60], [-an + 9, -61], [-an + 10, -40], [-an - 8, -39]], '#7a4a22', 3); for_([[-an - 9, -61], [-an + 9, -62], [-an + 7, -50], [0 - an, -46, -an - 7, -50]], '#a8703c', 2.4); }
    /* cuello y cabeza de medio perfil, mirando a la derecha */
    lin([[1, -89], [2, -97]], TI, 12); lin([[1, -88], [2, -98]], piel, 7.6); const nz = 3.4 + r(12) * 3.2, qj = r(13) * 2.4;
    if (!cano && !o.gorro && pein < .2) cir(-1, -114, 18.5, pelo); if (pein > .2 && pein < .38 && !cano) for_([[-14, -114], [-19, -96, -16, -78], [-3, -80], [2, -112]], pelo);
    const cab = o.esp ? [[-14, -110], [-14, -126, 0, -126], [14, -126, 14, -110], [14, -94, 0, -92], [-14, -94, -14, -110]] : [[-12, -112], [-12, -126, 1, -126], [13, -126, 13.5, -113], [14, -108], [13.6 + nz, -103], [14, -100.5], [13.6, -96], [11, -90 - qj, 4, -90 - qj], [-6, -91, -11, -100], [-12, -105, -12, -112]];
    for_(cab, o.esp ? pelo : piel); if (o.esp && o.fem) cir(0, -121, 8.5, pelo);
    if (!o.esp) {
      if (!chico) { g.save(); cam(cab); g.closePath(); g.clip(); g.fillStyle = 'rgba(20,16,24,.2)'; cam([[-16, -120], [-7, -112], [-6, -98, 2, -86], [-16, -86]]); g.fill(); g.restore(); }
      /* pelo: línea de nacimiento quebrada, como la deja el pincel */
      const fl = pein > .7 && !cano ? 5 : 0; for_(cano && pein < .45 ? [[-12.5, -114], [-7, -118], [-6, -106], [-10, -99], [-13, -104]] : [[-13, -102], [-15, -128, 1, -128.5], [15, -128, 14.5, -114 + fl], [10, -117 + fl], [7, -113.5 + fl], [2, -118 + fl], [-3, -114], [-6, -106], [-9, -100]], pelo, 3);
      if (pein > .38 && pein < .52 && !cano) cir(-13, -125, 6.4, pelo, 3); if (pein > .52 && pein < .64 && !cano) for (let i = 0; i < 4; i++) cir(-14 - i * .8, -100 + i * 8, 4.3 - i * .3, pelo, 2.4);
      cir(-4.6, -104.5, 3.1, piel, 2);
      if (!chico) {
        g.fillStyle = TI; g.beginPath(); g.ellipse(8.2, -107.4, 1.35, 2.3, 0, 0, TAU); g.fill(); lin([[4.4, -112.6], [8.6, -114.4 + r(14) * 1.4, 12, -112.4]], TI, 2.1); lin([[7.2, -96.6], [10.4, -95 + r(15) * 2, 13.2, -97.2 - r(16)]], TI, 1.9);
        if (!o.fem && !falda && r(17) < .2 || (cano && r(17) < .55)) { cam([[6, -99.6], [10, -102.4, 15.4, -99], [11, -97.6, 6, -99.6]]); g.closePath(); g.fillStyle = cano ? '#e8e3da' : pelo; g.fill(); tin(1.6); } if (r(18) < .22) { g.beginPath(); g.arc(8.6, -107.2, 4.4, 0, TAU); tin(1.8); lin([[4.2, -107.6], [-3.4, -108]], TI, 1.8); } if (falda || pein < .3) { g.fillStyle = '#F6C538'; g.beginPath(); g.arc(-4.6, -99.6, 1.7, 0, TAU); g.fill(); }
      }
    } else { cir(-14, -107, 2.8, piel, 2); cir(14, -107, 2.8, piel, 2); }
    if (o.gorro) {
      if (o.bici) { for_([[-15, -112], [-19, -132, 0, -133], [18, -132, 17, -113]], o.gorro, 3); if (!chico) for (const q of [-5, 3]) lin([[q - 4, -129], [q + 3, -122, q + 6, -114]], TI, 2.6); }
      else if (claro(o.gorro) && r(19) < .8 && o.sem !== 'yo') { for_([[-25, -115], [0, -122.5, 28, -116], [1, -110.5, -25, -115]], '#f6ecd2', 3); for_([[-12, -117], [-12, -134, -3, -132], [1, -129.5, 5, -132], [14, -134, 14, -117.5]], '#f6ecd2', 3); lin([[-11.4, -119], [1, -121.4, 13.2, -119.4]], TI, 4); }
      else { for_([[-14, -113], [-15, -131, 0, -131], [15, -131, 14.5, -114]], o.gorro, 3); if (!o.esp) for_([[8, -116], [22, -117, 28, -111.5], [18, -110, 8, -112]], o.gorro, 3); if (!chico) lin([[0, -130], [2, -122, 1, -115]], TI, 1.8); }
    }
    /* brazo de adelante */
    const vai = o.t != null ? Math.sin(o.t * 7 + x) : .3; brazo(o.bici ? [[an - 5, -80], [an + 12, -66], [an + 30, -76]] : o.saluda ? [[an - 4, -83], [an + 15, -99], [an + 11 + vai * 7, -127]] : o.corre ? [[an - 4, -82], [an + 7, -64], [an + 19, -74]] : [[an - 4, -83], [an + 5 + w * 5, -64], [an + 7 + w * 9 + (o.luz ? 8 : 0), o.luz ? -60 : -46]], 7);
    if (o.luz) cir(an + 16, -60, 5, '#fff3c0', 2.5);
    if (o.paraguas) { lin([[an + 7, -46], [an + 7, -152]], TI, 3.6); for_([[an - 44, -138], [an - 30, -166, an + 7, -170], [an + 44, -166, an + 58, -138], [an + 48, -145, an + 40, -139], [an + 30, -146, an + 20, -139], [an + 8, -146, an - 4, -139], [an - 14, -146, an - 24, -139], [an - 34, -146, an - 44, -138]], o.paraguas); if (!chico) { lin([[an + 7, -169], [an - 14, -160, an - 23, -141]], TI, 2); lin([[an + 7, -169], [an + 29, -160, an + 39, -141]], TI, 2); } }
    g.restore();
  };
  EM.tinta = { persona, TI };
  /* la fila de atrás en una multitud: catorce personas en seis pasos, dibujadas una vez y repetidas como estampilla  */
  const EST = {}; EM.tinta.fila = (g, x, y, s, i, c, d, f) => {
    const v = i % 14, q = ((f / TAU * 6 | 0) % 6 + 6) % 6, id = v + ':' + q + c, z = 1.6; let e = EST[id]; if (!e) { e = EST[id] = mkCanvas(110 * z, 146 * z); const h = e.getContext('2d'); h.scale(z, z); persona(h, 55, 138, 100, c, { f: q / 6 * TAU, sem: 'fila' + v }); }
    const k = s / 100; g.save(); g.translate(x, y); g.scale(d * k, k); if (i % 3 === 0) { g.globalAlpha = .4; g.fillStyle = '#ffe28a'; g.beginPath(); g.moveTo(28, -60); g.lineTo(190, -88); g.lineTo(190, -8); g.fill(); g.globalAlpha = 1; } g.drawImage(e, -55, -138, 110, 146); g.restore();
  };
})();
/* RETRATOS A TINTA (4.1): el mismo trazo, de cerca. Reemplaza el dibujo con degradados de 29-rostros.js en todas las charlas, la ficha del
   personaje, el guía y la historieta; los rasgos (piel, pelo, barba, edad, gafas…) son los mismos de siempre. */
(function () {
  if (typeof EM === 'undefined' || !EM.rostro) return;
  const TI = '#141018', FON = ['#f0b83f', '#5fa8b8', '#d9634a', '#7ba864', '#c5689a', '#d8c79c'];
  EM.rostro.dibujar = (g, R, x, y, tam, op = {}) => {
    const h = hashStr([R.piel, R.pelo, R.peinado, R.ropa, R.nariz, R.barba].join()), ex = op.expresion || R.expresion || 'neutral', ac = R.acc || [], pe = R.peinado || 'corto', ed = R.edad || 0, cano = ed > .65 || pe === 'canoso', pelo = cano ? '#d9d4ca' : R.pelo || '#2b1d14', piel = R.piel || '#c68a5e', nz = R.nariz === 'aguilena' ? 9 : R.nariz === 'ancha' ? 5 : 6.5;
    g.save(); g.translate(x, y); g.scale(tam / 100, tam / 100); g.beginPath(); g.rect(0, 0, 100, 100); g.clip(); g.lineJoin = 'round'; g.lineCap = 'round';
    const cam = P => { g.beginPath(); P.forEach((q, i) => q.length === 2 ? (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])) : q.length === 4 ? g.quadraticCurveTo(q[0], q[1], q[2], q[3]) : g.bezierCurveTo(...q)); };
    const tin = (w = 3.6) => { g.strokeStyle = TI; g.lineWidth = w; g.stroke(); g.save(); g.translate(.8, 1); g.lineWidth = w * .55; g.stroke(); g.restore(); };
    const fig = (P, c, w) => { g.save(); g.translate(-1.2, 1); cam(P); g.closePath(); g.fillStyle = c; g.fill(); g.restore(); cam(P); g.closePath(); if (w !== 0) tin(w); }, lin = (P, w, c = TI) => { cam(P); g.strokeStyle = c; g.lineWidth = w; g.stroke(); }, cir = (a, b, r, c, w = 3) => { g.beginPath(); g.arc(a, b, r, 0, TAU); if (c) { g.fillStyle = c; g.fill(); } if (w) tin(w); };
    const punt = (x0, y0, n, m, p, r, c) => { g.fillStyle = c; g.beginPath(); for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = x0 + i * p + (j % 2) * p / 2, b = y0 + j * p * .86; g.moveTo(a + r, b); g.arc(a, b, r, 0, TAU); } g.fill(); };
    g.fillStyle = R.fondoTinta || FON[h % 6]; g.fillRect(0, 0, 100, 100); punt(2, 2, 18, 9, 6, 1.5, 'rgba(255,253,246,.45)'); g.fillStyle = 'rgba(20,16,24,.16)'; cam([[0, 0], [30, 0], [0, 62]]); g.fill();
    /* pelo de atrás */
    if (pe === 'rizado') for (const [a, b, r] of [[24, 44, 14], [28, 24, 15], [46, 14, 15], [66, 16, 13], [26, 60, 11]]) cir(a, b, r, pelo, 3.2);
    if (pe === 'largo') fig([[30, 26], [14, 40, 17, 92], [44, 94], [46, 40]], pelo); if (pe === 'cola') fig([[30, 26], [6, 24, 8, 62], [14, 78, 20, 80], [22, 52, 36, 44]], pelo); if (pe === 'moño') cir(25, 17, 11.5, pelo);
    /* hombros y cuello */
    fig([[4, 104], [6, 86, 30, 82], [66, 81], [92, 84, 97, 104]], R.ropa || '#1C5C9C', 4); lin([[44, 72], [45, 88]], 25); lin([[44, 72], [45, 87]], 18.5, piel); lin([[40, 86], [50, 80, 58, 74]], 4, 'rgba(20,16,24,.28)'); if (h % 3) { fig([[28, 83], [36, 79], [47, 92], [38, 98]], '#fbf0d8', 2.6); fig([[62, 81], [56, 79], [48, 92], [56, 97]], '#fbf0d8', 2.6); } else lin([[31, 84], [45, 97, 62, 82]], 3.4);
    /* cara de medio perfil */
    const c = [[28, 44], [27, 22, 42, 13, 56, 13], [71, 13, 78, 25, 77, 42], [78.5, 49], [78 + nz, 60], [79, 64.5], [77.5, 73], [76, 85, 67, 89 + (R.fem ? 0 : 2), 57, 88], [44, 86, 36, 78, 33, 66], [29, 60, 28, 52, 28, 44]]; fig(c, piel, 4);
    g.save(); cam(c); g.closePath(); g.clip(); g.fillStyle = 'rgba(20,16,24,.2)'; cam([[20, 14], [40, 40], [40, 74, 60, 92], [20, 96]]); g.fill(); punt(58, 63, 4, 3, 4, 1.1, 'rgba(210,60,50,.55)'); if (R.barba === 'sombra') punt(44, 70, 10, 6, 3.8, .8, 'rgba(20,16,24,.55)'); if (R.barba === 'completa') { g.fillStyle = pelo; cam([[34, 60], [46, 66], [54, 72, 66, 66], [86, 66], [86, 96], [34, 96]]); g.fill(); tin(2.6); } g.restore(); if (R.barba === 'candado') fig([[62, 78], [70, 76, 77, 78], [77, 90, 66, 91]], pelo, 2.4);
    /* ojo, ceja, boca */
    const eno = ex === 'enojada' || ex === 'seria', pre = ex === 'preocupada', son = ex === 'sonrisa', cer = op.t != null && (op.t % 4.2) < .12;
    if (cer) lin([[58, 52], [64, 54, 70, 52]], 2.8); else { cam([[57, 52], [63, 44.5, 71, 50.5], [66, 57, 57, 52]]); g.closePath(); g.fillStyle = '#fffdf6'; g.fill(); g.fillStyle = R.ojos || TI; g.beginPath(); g.arc(65.6, 51.2, 3.3, 0, TAU); g.fill(); g.fillStyle = TI; g.beginPath(); g.arc(66, 51.2, 1.9, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(65, 50, .9, 0, TAU); g.fill(); lin([[55.5, 52], [63, 43.6, 71.6, 50.6]], 2.8); if (R.fem) lin([[56, 51.6], [53, 48.6]], 2); }
    lin(eno ? [[55, 39], [64, 40, 72, 44]] : pre ? [[54, 42], [62, 37, 72, 38]] : [[54, 41.5], [62, 35.5, 72, 39.5]], cano ? 3 : 3.8, cano ? '#8d877c' : TI); if (ed > .55) { lin([[52, 53], [49, 56]], 1.6); lin([[52, 50], [48.4, 50.6]], 1.6); lin([[68, 65], [64, 69, 65, 73]], 1.7); lin([[50, 29], [60, 26.6, 70, 29]], 1.6); }
    if (R.barba === 'bigote' || R.barba === 'completa') fig([[60, 70.5], [68, 62.5, 80, 66.5], [79, 72, 60, 70.5]], cano ? '#b9b3a6' : pelo, 2.2);
    const B = son ? [[60, 72], [68, 80, 77, 71]] : pre ? [[62, 77], [68, 72.5, 76, 76]] : eno ? [[62, 75], [77, 74]] : [[61, 74], [69, 77.4, 77.4, 73.4]]; if (son) { cam([...B, [69, 73.6, 60, 72]]); g.closePath(); g.fillStyle = '#fffdf6'; g.fill(); tin(2.2); } else lin(B, 2.6); if (R.labios && !son) lin([[65, 77.6], [70, 79.6, 75, 76.6]], 2.6, R.labios);
    /* pelo de adelante, quebrado a pincel */
    const gor = ac.includes('gorra') || ac.includes('sombrero');
    if (pe === 'rapado') { g.save(); g.globalAlpha = .82; fig([[32, 58], [24, 26, 40, 10.500, 57, 10.5], [73, 10.5, 79, 22, 77.500, 33], [66, 27, 52, 29], [43, 36, 41, 52], [37, 52]], pelo, 2.2); g.restore(); }
    else if (pe === 'calvo') fig([[31, 62], [26, 50, 29, 38], [37, 40, 40, 52], [36, 54]], pelo, 2.6);
    else { const f = h >> 3 & 3; fig([[33, 66], [20, 32, 28, 6, 57, 7], [78, 7, 84, 22, 78.5, 39], [72, 29 + f], [67, 35], [59, 26 + f], [53, 35], [47, 31], [44, 42, 42, 53], [37, 52], [36.5, 61]], pelo, 3.4); lin([[38, 18], [48, 12, 60, 13.500]], 2, cano ? '#fffdf6' : 'rgba(255,255,255,.35)'); lin([[34, 28], [42, 19, 52, 19]], 1.8, cano ? '#a9a396' : 'rgba(255,255,255,.22)'); }
    fig([[35, 50], [26, 47, 28, 62], [32, 68, 38, 62]], piel, 2.8); lin([[35, 54], [31, 54, 32.500, 60]], 1.6);
    if (ac.includes('gafas')) { cir(64.5, 52, 9.6, 'rgba(255,255,255,.28)', 2.8); lin([[55, 51], [37, 53]], 2.8); lin([[74, 51], [79.5, 50.5]], 2.8); } if (ac.includes('arete')) cir(32.5, 69, 2.7, '#F6C538', 1.8);
    if (ac.includes('audifono')) { cam([[33, 48], [26, 4, 57, 3.500], [66, 3.5, 70, 7]]); tin(6); lin([[33, 47], [27, 6, 57, 5]], 2.6, '#EC343A'); fig([[24, 47], [38, 45], [40, 66], [26, 67]], '#EC343A', 3); }
    if (ac.includes('cicatriz')) lin([[56, 62], [61, 70]], 2, '#a8483c'); if (ac.includes('lunar')) cir(70, 68, 1.2, TI, 0);
    if (gor) { const q = ac.includes('sombrero') ? R.colorSombrero || '#f6ecd2' : R.colorGorra || '#2f4a63'; if (ac.includes('sombrero')) { fig([[2, 30], [48, 14, 99, 28], [58, 40, 2, 30]], q); fig([[28, 26], [26, -6, 42, 1], [52, 6, 62, 1], [80, -4, 78, 25], [54, 31, 28, 26]], q); lin([[29, 23], [54, 28.5, 77.5, 22]], 6, R.cintaSombrero || TI); } else { fig([[27, 36], [22, 4, 54, 3], [82, 3, 79.5, 31], [54, 26, 27, 36]], q); fig([[62, 29], [86, 22, 99, 33], [84, 39, 64, 35]], q); lin([[53, 4], [57, 14, 55, 27]], 2); } }
    /* gorros de la colección: boina, casco de taller, corona de flores y quepis de la Línea Cien */
    if (ac.includes('boina')) { fig([[18, 26], [10, 8, 50, 3], [88, 2, 84, 20], [60, 32, 18, 26]], R.colorGorra || '#6b1d2f'); lin([[50, 4], [51, -3]], 4); }
    if (ac.includes('taller')) { fig([[25, 34], [22, 2, 54, 2], [84, 2, 81, 30], [54, 25, 25, 34]], '#F6C538'); lin([[52, 3], [58, 14, 56, 26]], 6); lin([[52, 4], [58, 14, 56, 26]], 2.6, '#fbf0d8'); fig([[22, 35], [54, 24, 92, 30], [58, 32, 24, 41]], '#F6C538', 3); }
    if (ac.includes('flores')) [[28, 34], [31, 21], [42, 12], [56, 8], [69, 12], [78, 24]].forEach((q, i) => { for (let k = 0; k < 5; k++) cir(q[0] + Math.cos(k * 1.257 + i) * 5, q[1] + Math.sin(k * 1.257 + i) * 5, 3.8, ['#EB318E', '#F6C538', '#EC343A', '#fffdf6', '#8a4fd0', '#E38835'][i], 1.6); cir(q[0], q[1], 2.8, '#7a4a22', 1.4); });
    if (ac.includes('quepis')) { fig([[28, 33], [22, 6], [52, -3, 86, 4], [79, 29], [54, 24, 28, 33]], '#17304d'); lin([[28, 29], [54, 20.5, 79.5, 25.5]], 5, '#F6C538'); fig([[60, 27], [84, 22, 95, 32], [80, 36, 62, 32]], TI, 2); cir(58, 11, 5.4, '#F6C538', 2.4); g.fillStyle = TI; g.font = '700 6.5px Titulos, Senales, sans-serif'; g.textAlign = 'center'; g.fillText('100', 58, 13.4); }
    g.restore();
  };
  if (EM.rostro._cache) EM.rostro._cache.clear();
})();
