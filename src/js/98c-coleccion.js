/* =====================================================================
   LA COLECCIÓN (4.0) · cien piezas que se ganan jugando la campaña (una por nivel) o se cambian por pasajes 🎫.
   Datos: src/data/coleccion.js. Guardado: Save.d.cos = { own: {id: 1}, eq: {lib, boc, col, mar, tem, tit}, vet }.
   - Prendas y colores de pelo: entran a los arreglos de PERFIL (26-perfil.js) y se ponen en la ficha del personaje.
   - Pinturas: las mismas de EM.pintura (96h). Libreas: EM.libreaCol() pinta tus trenes y buses, y su dibujo va sobre la franja.
   - Quien ya jugaba antes de la 4.0 (vet) conserva todo lo que tenía abierto.
   La piel, el peinado y los temas de accesibilidad (noche, alto contraste) son siempre libres.
   ===================================================================== */
(function () {
  if (typeof COLECCION === 'undefined' || typeof Perfil === 'undefined') return;
  const PELO0 = PERFIL.colPelo.length, CAMPO = { cam: 'camisa', pan: 'pantalon', zap: 'zapatos', gor: 'gorro', acc: 'accesorio' }, FAM = { camisa: 'cam', pantalon: 'pan', zapatos: 'zap', gorro: 'gor', accesorio: 'acc', colPelo: 'pel' };
  const EQ0 = { lib: -1, boc: 0, col: -1, mar: 0, tem: 0, tit: 0 };
  const partes = id => [id.slice(0, 3), +id.slice(3)], dato = id => { const [f, i] = partes(id); return COLECCION[f] && COLECCION[f].it[i]; };
  /* ampliar los arreglos del personaje */
  const PAT = {}; for (const i in COLECCION.cam.it) { const d = COLECCION.cam.it[i]; if (d[2]) { PERFIL.camisas[+i] = d[2]; PAT[i] = [d[3], d[4]]; } }
  for (const i in COLECCION.pel.it) PERFIL.colPelo[PELO0 + +i] = COLECCION.pel.it[i][2];
  for (const i in COLECCION.gor.it) PERFIL.gorros[+i] = COLECCION.gor.it[i][0]; for (const i in COLECCION.acc.it) PERFIL.accesorios[+i] = COLECCION.acc.it[i][0];
  const ped0 = Perfil.ped; Perfil.ped = function (P) { P = P || this.get(); const r = ped0.call(this, P), k = PAT[P.camisa | 0]; if (k) r.pat = k; return r; };
  /* la gente al azar usa el vestuario de siempre: las piezas nuevas son de quien juega */
  const azar0 = Perfil.azar; Perfil.azar = function (r) { const P = azar0.call(this, r); if (P.camisa > 9) P.camisa %= 10; if (P.colPelo >= PELO0) P.colPelo %= PELO0; if (P.gorro > 4) P.gorro %= 5; if (P.accesorio > 4) P.accesorio %= 5; return P; };

  const Col = EM.coleccion = {
    ids() { const o = []; for (const f in COLECCION) for (const i in COLECCION[f].it) o.push(f + i); return o; },
    dato, partes, PELO0,
    s() { const d = Save.d; if (!d.cos || typeof d.cos !== 'object') d.cos = { own: {}, eq: {}, vet: 0 }; const c = d.cos; if (!c.own || typeof c.own !== 'object') c.own = {}; if (!c.eq || typeof c.eq !== 'object') c.eq = {}; for (const k in EQ0) if (typeof c.eq[k] !== 'number' || !isFinite(c.eq[k])) c.eq[k] = EQ0[k]; return c; },
    todo() { return !!(EM.negocio && EM.negocio.todoAbierto()); },
    tiene(id) {
      const [f, i] = partes(id), c = this.s(); if (!dato(id)) return true;   // lo que no está en la colección es de todos
      if (this.todo() || c.own[id]) return true;
      if (f === 'pin' && EM.pintura) return EM.pintura.datos().compradas.includes(EM.pintura.COLORES[i][1]);
      return !!c.vet && (f === 'pan' || f === 'zap' || ((f === 'gor' || f === 'acc') && i <= 4) || (f === 'cam' && i <= 9));
    },
    dar(id) { if (!dato(id)) return false; const nuevo = !this.tiene(id), [f, i] = partes(id); this.s().own[id] = 1; if (f === 'pin' && EM.pintura) { const h = EM.pintura.COLORES[i][1], C = EM.pintura.datos().compradas; if (!C.includes(h)) C.push(h); } Save.write(); return nuevo; },
    cuantas() { return this.ids().filter(id => this.tiene(id)).length; },
    precio(id) { const [f, i] = partes(id); return COLECCION[f].p + (dato(id)[2] && f !== 'pel' && f !== 'pin' ? 90 : 0) + (f === 'pin' ? 0 : i * 10); },
    comprar(id) { const p = this.precio(id); if (this.tiene(id)) return 'ya'; if ((Save.d.wallet | 0) < p) return 'falta'; Save.d.wallet -= p; this.dar(id); return 'ok'; },
    puesto(id) {
      const [f, i] = partes(id); if (CAMPO[f]) return (Perfil.get()[CAMPO[f]] | 0) === i; if (f === 'pel') return (Perfil.get().colPelo | 0) === PELO0 + i;
      if (f === 'pin') return !!EM.pintura && EM.pintura.datos().actual === EM.pintura.COLORES[i][1]; return this.s().eq[f] === i;
    },
    usar(id, on = true) {
      const [f, i] = partes(id); if (on && !this.tiene(id)) return false; const P = Perfil.get();
      if (CAMPO[f]) P[CAMPO[f]] = on ? i : 0; else if (f === 'pel') P.colPelo = on ? PELO0 + i : 0; else if (f === 'pin') { if (EM.pintura) EM.pintura.datos().actual = on ? EM.pintura.COLORES[i][1] : ''; } else this.s().eq[f] = on ? i : EQ0[f];
      Save.write(); if (f === 'tem' || f === 'mar') this.aplicar(); return true;
    },
    eq(f) { const i = this.s().eq[f]; return dato(f + i) && this.tiene(f + i) ? i : EQ0[f]; },
    nivelDe(id) { if (typeof CAMPANA === 'undefined') return -1; let n = 0; for (const t of CAMPANA) for (const v of t.niv) { if (v[4] === id) return n; n++; } return -1; },
    titulo() { const i = this.eq('tit'); return i ? dato('tit' + i)[0] : 'Aprendiz'; },
    /* tema y marco: variables CSS en la raíz */
    aplicar() {
      if (EM.headless || typeof document === 'undefined') return; const R = document.documentElement, t = this.eq('tem'), T = t && Vida.tema() === 'metro' ? dato('tem' + t)[2] : null;
      for (const k of ['noche', 'noche2', 'concreto', 'led', 'pri']) if (T) R.style.setProperty('--' + k, T[k]); else R.style.removeProperty('--' + k);
      for (let i = 0; i <= 6; i++) document.body.classList.toggle('mr-' + i, this.eq('mar') === i);
      const m = $('meta[name=theme-color]'); if (m && T) m.content = T.noche;
    }
  };
  const ap0 = Vida.apply; Vida.apply = function () { const r = ap0.apply(this, arguments); Col.aplicar(); return r; };
  /* partidas de antes de la 4.0: conservan lo que ya estaba abierto */
  const san0 = Save.sanitize; Save.sanitize = function (d) { const antes = d && typeof d === 'object' && d.v === 1 && !d.cos && ((d.stats && d.stats.games > 0) || (d.libre && d.libre.x)); const r = san0.apply(this, arguments); if (antes) r.cos = { own: {}, eq: {}, vet: 1 }; return r; };

  /* ---------- lo que se ve en el juego ---------- */
  EM.librea = () => { if (!Save.d || EM.headless) return null; const i = Col.eq('lib'); return i >= 0 ? dato('lib' + i) : null; };
  EM.libreaCol = c => { const L = EM.librea(); return L ? L[2] : c; };
  /* el dibujo de la librea en una banda de L × h (origen arriba a la izquierda) */
  const dibLib = Col.dibujoLibrea = (g, L, w, h) => {
    const p = L[4], n = Math.max(3, Math.round(w / h / 1.4)); g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); g.fillStyle = L[2]; g.fillRect(0, 0, w, h); g.fillStyle = g.strokeStyle = L[3];
    if (p === 'puntos') for (let i = 0; i < n * 2; i++) { g.beginPath(); g.arc((i + .5) * w / n / 2, h * (i % 2 ? .3 : .7), h * .15, 0, TAU); g.fill(); }
    else if (p === 'rayas') for (let i = 0; i < n; i++) g.fillRect((i + .25) * w / n, 0, w / n * .4, h);
    else if (p === 'diagonal') for (let i = -1; i < n; i++) { const x = i * w / n; g.beginPath(); g.moveTo(x, h); g.lineTo(x + h, 0); g.lineTo(x + h * 1.45, 0); g.lineTo(x + h * .45, h); g.fill(); }
    else if (p === 'olas') { g.lineWidth = h * .16; g.beginPath(); for (let x = 0; x <= w; x += Math.max(2, h * .2)) g.lineTo(x, h * .5 + Math.sin(x / h * 2.4) * h * .26); g.stroke(); }
    else if (p === 'manchas') for (let i = 0; i < n; i++) { g.beginPath(); g.ellipse((i + .5) * w / n, h * (.3 + .4 * h2(i, 3, 5)), h * (.26 + .2 * h2(i, 1, 5)), h * .24, h2(i, 2, 5) * 3, 0, TAU); g.fill(); }
    else if (p === 'retazos') for (let i = 0; i < n * 2; i++) { g.fillStyle = ['#F6C538', '#EB318E', '#59AB42', '#1C5C9C', '#E38835'][i % 5]; if (i % 3 !== 2) g.fillRect(i * w / n / 2, h * (i % 2 ? .5 : .08), w / n / 2.3, h * .42); }
    else if (p === 'cuerda') { g.lineWidth = Math.max(1, h * .08); g.beginPath(); g.moveTo(0, h * .5); g.lineTo(w, h * .5); for (let i = 1; i < n; i += 2) { g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); } g.stroke(); }
    else if (p === 'sol') { g.beginPath(); g.arc(w / 2, h, h * .75, Math.PI, TAU); g.fill(); for (let i = 0; i < n; i++) g.fillRect(h2(i, 4, 5) * w, h2(i, 5, 5) * h * .5, h * .08, h * .08); }
    else if (p === 'ventana') g.fillRect(w * .6, h * .18, h * .8, h * .64);
    else if (p === 'cien') { g.font = '800 ' + h * .95 + 'px Titulos, Senales, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < Math.max(1, n / 2 | 0); i++) g.fillText('100', (i + .5) * w / Math.max(1, n / 2 | 0), h * .55); }
    g.restore();
  };
  const C = EM.modes.conduce;
  if (C && C.sideTrain) {   // vista lateral: sobre la franja y el faldón de tu tren
    const s0 = C.sideTrain; C.sideTrain = function (g, st, line, K, X, Y, k, s, dir, carL, n, col, sky, alpha, me) {
      const L = me && EM.librea(); s0.call(this, g, st, line, K, X, Y, k, s, dir, carL, n, L ? L[2] : col, sky, alpha, me); if (!L) return;
      for (let i = 0; i < n; i++) { const a = s - dir * i * (carL + 1), b = a - dir * carL, xa = X(a), xb = X(b), ya = Y(this.zLine(line, a)), yb = Y(this.zLine(line, b)), W = Math.hypot(xa - xb, ya - yb), hh = (st.kind === 'metro' ? 3.7 : 3.3) * k; g.save(); g.translate(xb, yb); g.rotate(Math.atan2(ya - yb, xa - xb)); g.translate(0, -hh * .62); dibLib(g, L, W, hh * .33); g.restore(); }
    };
  }
  for (const m of ['bus']) { const M = EM.modes[m], d0 = M && M.draw; if (d0) M.draw = function () { const L = EM.librea(); if (!L) return d0.apply(this, arguments); const a = VEH.alimentador, b = VEH.metroplus, ca = a.col, cb = b.col; a.col = b.col = L[2]; try { return d0.apply(this, arguments); } finally { a.col = ca; b.col = cb; } }; }
  /* bocinas */
  const play0 = Snd.play; Snd.play = function (k) { if (k === 'horn' && this.ac && Save.d && Game.mode && Game.mode.id !== 'metroplus') { const i = Col.eq('boc'); if (i) { const B = dato('boc' + i); this.resume(); for (const [f, t, d] of B[3]) this.tone(f, d, B[2], B[2] === 'sine' ? .2 : .1, 0, t); return; } } return play0.apply(this, arguments); };
  /* colgantes: se mecen con el freno en la cabina */
  const CG = Col.colgante = (g, i, s) => {
    const f = (c, F) => { g.fillStyle = c; g.beginPath(); F(); g.fill(); g.lineWidth = s * .05; g.strokeStyle = '#141414'; g.stroke(); }, r = (c, x, y, w, h) => f(c, () => g.rect(x * s, y * s, w * s, h * s)), o = (c, x, y, q) => f(c, () => g.arc(x * s, y * s, q * s, 0, TAU));
    if (i === 0) { r('#EC343A', -.6, .1, 1.2, .5); r('#F6C538', -.6, .3, 1.2, .12); r('#1C5C9C', -.5, -.08, 1, .18); o('#23272f', -.35, .66, .14); o('#23272f', .35, .66, .14); }
    else if (i === 1) { f('#EC343A', () => { g.moveTo(-.1 * s, 0); g.quadraticCurveTo(.5 * s, .1 * s, .2 * s, .6 * s); g.lineTo(.05 * s, 1.2 * s); g.lineTo(-.15 * s, .6 * s); g.quadraticCurveTo(-.5 * s, .2 * s, -.1 * s, 0); }); f('#1C5C9C', () => { g.moveTo(.1 * s, .3 * s); g.lineTo(.75 * s, .75 * s); g.lineTo(.1 * s, .7 * s); }); f('#F6C538', () => { g.moveTo(-.25 * s, .15 * s); g.lineTo(-.5 * s, .3 * s); g.lineTo(-.2 * s, .35 * s); }); }
    else if (i === 2) { o('#F6C538', 0, .45, .45); g.fillStyle = '#141414'; g.font = '800 ' + s * .42 + 'px Titulos, Senales, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('100', 0, .48 * s); }
    else if (i === 3) { f('#EB318E', () => { g.arc(0, .5 * s, .55 * s, Math.PI, TAU); g.closePath(); }); g.beginPath(); g.moveTo(0, .5 * s); g.lineTo(0, .95 * s); g.quadraticCurveTo(0, 1.1 * s, .14 * s, .98 * s); g.stroke(); }
    else if (i === 4) { f('#b5622f', () => { g.moveTo(-.18 * s, 0); g.lineTo(.18 * s, 0); g.quadraticCurveTo(.2 * s, .5 * s, .48 * s, .75 * s); g.lineTo(-.48 * s, .75 * s); g.quadraticCurveTo(-.2 * s, .5 * s, -.18 * s, 0); }); o('#7a3b1c', 0, .84, .11); }
    else if (i === 5) { for (let a = 0; a < 5; a++) f('#d14b9a', () => g.ellipse(Math.cos(a * TAU / 5 - 1.57) * .3 * s, (.45 + Math.sin(a * TAU / 5 - 1.57) * .3) * s, .24 * s, .15 * s, a * TAU / 5 - 1.57, 0, TAU)); o('#F6C538', 0, .45, .13); }
    else if (i === 6) { r('#59AB42', -.2, .1, .4, .55); f('#9aa1a8', () => { g.moveTo(-.2 * s, .65 * s); g.lineTo(.2 * s, .65 * s); g.lineTo(.36 * s, .9 * s); g.lineTo(-.36 * s, .9 * s); }); g.fillStyle = 'rgba(255,226,130,.35)'; g.beginPath(); g.moveTo(-.36 * s, .9 * s); g.lineTo(.36 * s, .9 * s); g.lineTo(.9 * s, 1.9 * s); g.lineTo(-.9 * s, 1.9 * s); g.fill(); }
    else { o('#c9a227', 0, .48, .5); o('#f8f1dc', 0, .48, .38); g.beginPath(); g.moveTo(0, .48 * s); g.lineTo(-.15 * s, .24 * s); g.moveTo(0, .48 * s); g.lineTo(0, .16 * s); g.stroke(); }
  };
  for (const m of ['conduce', 'tranvia', 'volante']) {
    const M = EM.modes[m]; if (!M || !Object.prototype.hasOwnProperty.call(M, 'draw')) continue; const d0 = M.draw;
    M.draw = function (g, st, vp) {
      const r = d0.apply(this, arguments); if (st.view !== 'cab' || Game.duel) return r; const i = Col.eq('col'); if (i < 0) return r;
      const u = vp.w / Math.max(1, ($('#gcv') || {}).clientWidth || vp.w), v = st.v != null ? st.v : st.vf || 0, a = v - (st._cgv == null ? v : st._cgv); st._cgv = v; st._cgw = ((st._cgw || 0) + a * .16 - (st._cga || 0) * .05) * .97; st._cga = clamp((st._cga || 0) + st._cgw, -1, 1);
      g.save(); g.translate(vp.w * .3, 112 * u); g.rotate(st._cga + Math.sin(now() * 2) * .03 * Math.min(1, Math.abs(v) / 6)); g.strokeStyle = '#141414'; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 44 * u); g.stroke(); g.translate(0, 44 * u); CG(g, i, 26 * u); g.restore(); return r;
    };
  }

  /* ---------- muestra de cada pieza ---------- */
  Col.muestra = (cv, id) => {
    const [f, i] = partes(id), d = dato(id), g = cv.getContext('2d'), W = cv.width, H = cv.height; g.clearRect(0, 0, W, H);
    if (CAMPO[f] || f === 'pel') { const P = Object.assign({}, Perfil.get()); if (f === 'pel') { P.colPelo = PELO0 + i; P.gorro = 0; } else P[CAMPO[f]] = i;
      if (f === 'pan' || f === 'zap') { const p = Perfil.ped(P); g.fillStyle = '#141414'; for (const s of [-1, 1]) { g.fillStyle = '#141414'; g.fillRect(W / 2 + (s < 0 ? -W * .24 : W * .02), H * .1, W * .22, H * .76); g.fillStyle = p.pants; g.fillRect(W / 2 + (s < 0 ? -W * .22 : W * .04), H * .12, W * .18, H * .58); g.fillStyle = p.shoes; g.fillRect(W / 2 + (s < 0 ? -W * .3 : W * .04), H * .7, W * .26, H * .14); } return; }
      const im = new Image(); im.onload = () => g.drawImage(im, W / 2 - H * .48, H * .02, H * .96, H * .96); im.src = Perfil.retrato(Perfil.ped(P), 128); return; }
    if (f === 'pin') { const c = EM.pintura.COLORES[i][1]; g.save(); g.translate(W / 2, H / 2); g.rotate(-.35); Spr.veh(g, 'car', W * .62, H * .36, c, { lights: true }); g.restore(); return; }
    if (f === 'lib') { g.fillStyle = '#141414'; g.fillRect(W * .04, H * .22, W * .92, H * .5); g.fillStyle = '#eef1f3'; g.fillRect(W * .06, H * .25, W * .88, H * .2); g.fillStyle = '#8fc4dc'; for (let k = 0; k < 4; k++) g.fillRect(W * (.1 + k * .21), H * .28, W * .15, H * .14); g.save(); g.translate(W * .06, H * .45); dibLib(g, d, W * .88, H * .24); g.restore(); g.fillStyle = '#23272f'; for (const x of [.2, .8]) { g.beginPath(); g.arc(W * x, H * .74, H * .08, 0, TAU); g.fill(); } return; }
    if (f === 'col') { g.strokeStyle = '#141414'; g.lineWidth = 2; g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H * .2); g.stroke(); g.save(); g.translate(W / 2, H * .2); CG(g, i, H * .52); g.restore(); return; }
    if (f === 'boc') { g.strokeStyle = g.fillStyle = 'var(--x)'; g.fillStyle = '#E38835'; g.strokeStyle = '#141414'; g.lineWidth = 3; g.beginPath(); g.moveTo(W * .2, H * .4); g.lineTo(W * .45, H * .4); g.lineTo(W * .7, H * .18); g.lineTo(W * .7, H * .82); g.lineTo(W * .45, H * .6); g.lineTo(W * .2, H * .6); g.closePath(); g.fill(); g.stroke(); d[3].slice(0, 3).forEach((n, k) => { g.beginPath(); g.arc(W * .72, H * .5, H * (.12 + k * .12), -.7, .7); g.stroke(); }); return; }
    if (f === 'tem') { const T = d[2]; g.fillStyle = T.concreto; g.fillRect(W * .2, H * .06, W * .6, H * .88); g.fillStyle = T.noche; g.fillRect(W * .2, H * .06, W * .6, H * .28); g.fillStyle = T.led; g.fillRect(W * .26, H * .16, W * .3, H * .08); g.fillStyle = T.pri; g.fillRect(W * .26, H * .7, W * .48, H * .14); g.strokeStyle = '#141414'; g.lineWidth = 2; g.strokeRect(W * .2, H * .06, W * .6, H * .88); return; }
    if (f === 'mar') { cv.className = 'mm-' + i; return; }
    g.fillStyle = '#c9a227'; g.strokeStyle = '#141414'; g.lineWidth = 3; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 - 1.57, q = H * (k % 2 ? .2 : .42); g.lineTo(W / 2 + Math.cos(a) * q, H / 2 + Math.sin(a) * q); } g.closePath(); g.fill(); g.stroke();
  };

  /* ---------- pantalla ---------- */
  Col.abrir = function (fam) {
    this.fam = fam || this.fam || 'lib'; UI.show('colec'); this.pinta();
  };
  Col.pinta = function () {
    const f = this.fam, F = COLECCION[f], N = this.ids().length, n = this.cuantas(); $('#coN').textContent = fmt(Save.d.wallet) + ' 🎫';
    $('#coBody').innerHTML = `<div class="cabeza"><h1>Colección</h1><p class="m">${n} de ${N} piezas. Cada nivel de la campaña entrega una; también se cambian por pasajes.</p><div class="bar" style="width:100%"><i style="width:${n / N * 100}%"></i></div></div>
      <div class="cofam">${Object.keys(COLECCION).map(k => { const I = Object.keys(COLECCION[k].it); return `<button data-f="${k}" class="${k === f ? 'on' : ''}"><span>${esc(COLECCION[k].n)}</span><small>${I.filter(i => this.tiene(k + i)).length}/${I.length}</small></button>`; }).join('')}</div>
      <div class="cogrid">${Object.keys(F.it).map(i => { const id = f + i, t = this.tiene(id); return `<button class="copz ${t ? '' : 'cand'} ${this.puesto(id) ? 'puesta' : ''}" data-id="${id}"><canvas width="120" height="90"></canvas><b>${esc(F.it[i][0])}</b><small>${this.puesto(id) ? 'En uso' : t ? 'Tuya' : fmt(this.precio(id)) + ' 🎫'}</small></button>`; }).join('')}</div>
      <div class="row" style="margin-top:16px"><button class="btn sm" id="coPers">Mi personaje</button>${EM.negocio ? '<button class="btn sm gh" id="coTienda">Tienda</button>' : ''}</div>`;
    $$('#coBody .copz').forEach(b => { this.muestra(b.querySelector('canvas'), b.dataset.id); b.onclick = () => { Snd.play('tap'); this.ficha(b.dataset.id); }; });
    $$('#coBody [data-f]').forEach(b => b.onclick = () => { this.fam = b.dataset.f; Snd.play('tap'); this.pinta(); }); const on = $('#coBody .cofam .on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' });
    $('#coPers').onclick = () => Perfil.abrir(() => this.pinta()); const t = $('#coTienda'); if (t) t.onclick = () => EM.negocio.tienda();
  };
  Col.ficha = function (id, alCerrar) {
    const d = dato(id), [f] = partes(id), t = this.tiene(id), p = this.precio(id), nv = this.nivelDe(id), us = this.puesto(id), Ng = EM.negocio, usd = !t && Ng && Ng.vende(id);
    UI.modal(`<div class="pag">${esc(COLECCION[f].n)}</div><h2>${esc(d[0])}</h2><canvas id="cfC" class="cfc" width="320" height="200"></canvas><p class="m"><i>${esc(d[1])}</i></p>
      ${t ? '' : `<p class="m">${nv >= 0 ? '<b>Jugando:</b> campaña, temporada ' + (nv / 10 + 1 | 0) + ', nivel ' + (nv % 10 + 1) + '.' : ''}</p>`}
      <div class="col">${t ? `<button class="btn pri" id="cfU">${us ? 'Quitar' : 'Usar'}</button>` : `<button class="btn pri" id="cfP" ${Save.d.wallet < p ? 'disabled' : ''}>Cambiar por ${fmt(p)} 🎫</button>${Save.d.wallet < p ? `<small class="pag">Te faltan ${fmt(p - Save.d.wallet)} 🎫. Se ganan en cualquier modo.</small>` : ''}`}${usd ? `<button class="btn sm" id="cfD">Comprar · ${Ng.precioTxt(id)}</button>` : ''}${f === 'boc' ? '<button class="btn sm" id="cfS">Oír</button>' : ''}<button class="btn sm gh" id="cfX">Cerrar</button></div>`, alCerrar);
    this.muestra($('#cfC'), id); $('#cfX').onclick = () => UI.close(); const re = () => { if (UI.cur === 'colec') this.pinta(); };
    if (t) $('#cfU').onclick = () => { this.usar(id, !us); Snd.play('ok'); UI.close(); re(); };
    else $('#cfP').onclick = () => { if (this.comprar(id) === 'ok') { Snd.play('star'); this.usar(id); UI.close(); re(); UI.toast('Nueva pieza: ' + d[0]); } };
    const s = $('#cfS'); if (s) s.onclick = () => { Snd.init(); for (const [n, a, q] of d[3]) Snd.tone(n, q, d[2], .12, 0, a); }; const c = $('#cfD'); if (c) c.onclick = () => Ng.comprar(id, () => { UI.close(); re(); });
  };
  /* la ficha del personaje: lo que falta se ve con candado y al tocarlo dice cómo se gana */
  const ab0 = Perfil.abrir;
  Perfil.abrir = function (cb) {
    const r = ab0.apply(this, arguments); if (EM.headless) return r;
    for (const b of $$('#mBody [data-pk]')) { const k = b.dataset.pk, i = +b.dataset.i, f = FAM[k]; if (!f) continue; const id = f + (f === 'pel' ? i - PELO0 : i); if (f === 'pel' && i < PELO0) continue; if (Col.tiene(id)) continue; b.classList.add('candado'); b.onclick = () => { Snd.play('tap'); Col.ficha(id, () => Perfil.abrir(cb)); }; }
    const z = $('#pfAzar'); if (z) z.onclick = () => { const P = this.get(), q = azar0.call(this), n = $('#pfNom'); if (n) Save.d.name = (n.value || 'Aprendiz').trim().slice(0, 16) || 'Aprendiz'; for (const k in FAM) { const f = FAM[k], id = f + (f === 'pel' ? q[k] - PELO0 : q[k]); if (!(f === 'pel' && q[k] < PELO0) && !Col.tiene(id)) q[k] = 0; } Object.assign(P, q); Save.write(); this.abrir(cb); };
    return r;
  };
  UI.onshow.colec = () => { if ($('#coBody') && UI.cur === 'colec' && Col.fam) Col.pinta(); };
  const b0 = Menu.bind;
  Menu.bind = function () {
    const r = b0.apply(this, arguments), P = EM.pintura; if (P && P.COLORES.length < 12) for (const i in COLECCION.pin.it) if (!P.COLORES[+i]) P.COLORES[+i] = [COLECCION.pin.it[i][0], COLECCION.pin.it[i][2]];
    const x = $('#coBack'); if (x) x.onclick = () => UI.back(); return r;
  };
})();
