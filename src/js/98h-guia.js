/* =====================================================================
   EL GUÍA (4.0) · alguien que camina contigo y te muestra las estaciones.
   Lo pidió el autor: «Agrega una guía que te acompaña mostrándote las estaciones» y «mucha historia sobre Medellín, sobre el arte
   de la ciudad y toda su cultura, sin exclusiones».
   - Cuatro guías de la historia: Nube, Rosalba, Doña Marleny y Don Efraín. En Ciudad Libre caminan detrás de ti; si te subes a algo, van contigo.
   - Se escoge una línea y el guía marca la siguiente estación (aro, flecha y distancia). Al llegar la presenta: qué líneas pasan, su dato
     y lo que ahí se cuenta (src/data/memoria.js). «En tren» te lleva a la siguiente.
   - Cuando conduces un tren, tranvía, cable o bus, presenta la próxima estación en un recuadro pequeño que se va solo.
   - Pasaporte: cada estación visitada queda sellada (5 pasajes la primera vez, 60 al completar una línea).
   - En la campaña, Radio Búho cuenta una memoria al cerrar cada nivel, sin repetir.
   Se apaga con «Ahora no» y se vuelve a llamar con su cara. Guardado: Save.d.guia = { on, q, v: {estación: 1}, l: {línea: 1}, m: {memoria: 1} }.
   ===================================================================== */
(function () {
  if (typeof MEMORIA === 'undefined' || !EM.comic) return; const L = EM.modes.libre, R = EM.mundoRPG, ALTO = 34;
  const GUIAS = {
    N: { n: 'Nube', d: 'Mensajera en bici. Sabe de la calle, la música y los muros.', h: ['Yo voy con usted. Si se cansa, dice.', 'Mire arriba, que la ciudad también queda allá.', 'Por aquí hago entregas. Le muestro.'], look: { skin: '#a96f45', col: '#EB318E' } },
    R: { n: 'Rosalba', d: 'Condujo el primer tren. Se sabe cada curva.', h: ['Venga con calma. El tren espera, la prisa no.', 'Treinta años pasando por aquí y todavía miro.', 'Le presento la red como me la presentaron a mí: a pie.'], look: { skin: '#c68a5e', col: '#1C5C9C' } },
    M: { n: 'Doña Marleny', d: 'Vende arepas y conoce a la gente de cada loma.', h: ['Camine, mijo, que esto se conoce despacio.', 'Aquí cada puerta tiene su cuento.', 'Si le da hambre, avise. Eso también es patrimonio.'], look: { skin: '#8a5634', col: '#E38835' } },
    E: { n: 'Don Efraín', d: 'Del Puesto de Control. Fechas, planos y verdades.', h: ['Primero el dato. Después la opinión.', 'Esta ciudad se explica mejor desde una estación.', 'Apunte, que no repito.'], look: { skin: '#d9a47c', col: '#5a6470' } }
  };
  const KI = ['metro', 'tram', 'cable', 'brt', 'escalator'], EN = () => !!(EM.idioma && EM.idioma.l !== 'es'), porEst = {};
  MEMORIA.forEach((m, i) => m[1].split('|').forEach(s => (porEst[s] = porEst[s] || []).push(i)));
  const lineas = () => NET.lines.filter(l => KI.includes(l.kind)), aqui = st => Game.st === st && !EM.headless && !st.auto;
  const K = EM.guia = {
    GUIAS, porEst, lineas,
    s() { const d = Save.d; if (!d.guia || typeof d.guia !== 'object' || Array.isArray(d.guia)) d.guia = {}; const g = d.guia; if (g.on == null) g.on = 1; if (!GUIAS[g.q]) g.q = 'N'; for (const k of ['v', 'l', 'm']) if (!g[k] || typeof g[k] !== 'object' || Array.isArray(g[k])) g[k] = {}; return g; },
    mem(i) { const m = MEMORIA[i]; return EN() ? { t: m[4], x: m[5], k: m[0] } : { t: m[2], x: m[3], k: m[0] }; },
    tema(k) { const T = MEMORIA_TEMAS[k]; return EN() ? T[1] : T[0]; },
    /* la próxima memoria de una estación: primero las que no se han oído */
    deEst(n) { const o = porEst[n] || [], m = this.s().m; return o.find(i => !m[i]) != null ? o.find(i => !m[i]) : o.length ? o[(this._v = (this._v | 0) + 1) % o.length] : null; },
    pasan(n) { return lineas().filter(l => l.st.some(s => s.name === n)); },
    sello(l) { return `<i class="gls" style="background:${l.color};color:${tinta(l.color)}">${esc(l.id.replace(/^ESC13$/, 'EE'))}</i>`; },
    /* ---------- el recuadro ---------- */
    caja() { let B = $('#guia'); if (!B) { B = document.createElement('div'); B.id = 'guia'; B.hidden = true; const C = document.createElement('button'); C.id = 'guiaB'; C.hidden = true; C.setAttribute('aria-label', 'El guía'); C.innerHTML = '<img alt=""><span></span><svg viewBox="-10 -10 20 20" aria-hidden="true"><path d="M9 0L-6 -7L-3 0L-6 7Z"/></svg>'; $('#game').append(B, C); C.onclick = () => { Snd.play('tap'); const st = Game.st; if (st && Game.mode === L && !this.s().on) { this.s().on = 1; Save.write(); this.saluda(st); } else this.menu(st); }; } return B; },
    cara(im) { const q = this.s().q; if (im._q !== q) { im._q = q; im.src = EM.comic.cara(q, ''); } },
    dice(tit, html, bot, seg, cls) {
      const B = this.caja(); clearTimeout(this._t); B.className = cls || (Game.mode === L ? 'enlibre' : ''); B.innerHTML = `<img alt=""><div><small>${esc(GUIAS[this.s().q].n)}</small>${tit ? `<b>${tit}</b>` : ''}<p>${html}</p>${bot && bot.length ? `<div class="gbot">${bot.map((b, i) => `<button class="btn sm ${i ? 'gh' : 'pri'}" data-g="${i}">${esc(b[0])}</button>`).join('')}</div>` : ''}</div><button class="gx" aria-label="Cerrar">✕</button>`;
      this.cara(B.querySelector('img')); B.hidden = false; $('#guiaB').hidden = true; B.querySelector('.gx').onclick = () => this.calla(); if (bot) B.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { Snd.play('tap'); bot[+b.dataset.g][1](); }); if (seg) this._t = setTimeout(() => this.calla(), seg * 1000);
    },
    calla() { clearTimeout(this._t); const B = $('#guia'); if (B) B.hidden = true; const C = $('#guiaB'); if (C) C.hidden = !Game.st || Game.mode !== L || !!Game.st.mis; },
    fuera() { clearTimeout(this._t); for (const i of ['#guia', '#guiaB']) { const e = $(i); if (e) e.hidden = true; } },
    /* ---------- Ciudad Libre ---------- */
    saluda(st) { const G = GUIAS[this.s().q], c = this.cercaL(st); this.dice('', G.h[(st.seed || 0) % 3] + ' ' + '¿Le muestro las estaciones?', [['Muéstreme', () => this.ruta(st, c)], ['Escoger línea', () => this.menu(st)], ['Ahora no', () => { this.s().on = 0; Save.write(); this.quita(st); this.calla(); }]]); },
    /* la línea de la estación más cercana que todavía tiene algo sin sellar */
    cercaL(st) { let b = null, bd = 1e9; const v = this.s().v; for (const l of lineas()) { if (l.st.every(s => v[s.name])) continue; for (const s of l.st) { const d = dist(s.x, s.y, st.x, st.y) + KI.indexOf(l.kind) * 60; if (d < bd) { bd = d; b = l; } } } return (b || lineas()[0]).id; },
    ruta(st, id) { const l = NET.byId[id]; if (!l) return; let j = 0, bd = 1e9; const v = this.s().v, todo = l.st.every(s => v[s.name]); l.st.forEach((s, i) => { if (!todo && v[s.name]) return; const d = dist(s.x, s.y, st.x, st.y); if (d < bd) { bd = d; j = i; } }); this.s().on = 1; st._gr = { l: id, i: j, dir: j > l.st.length / 2 ? -1 : 1 }; this.meta(st); },
    meta(st) { const g = st._gr, s = NET.byId[g.l].st[g.i], d = dist(s.x, s.y, st.x, st.y); g.x = s.x; g.y = s.y; g.n = s.name; if (d < ALTO) { this.presenta(st); return; } this.dice(this.sello(NET.byId[g.l]) + ' ' + esc(s.name), 'Vamos para allá. Siga la flecha.', [['Voy', () => this.calla()], ['En tren', () => this.lleva(st)]], 7); },
    lleva(st) { const g = st._gr, s = NET.stations.find(h => h.name === g.n) || g, t = L.salida(s); L.llevar(st, t.x, t.y, false); if (st.mode === 'ride') { L.msg(st, 'Bájate primero', 'y'); return; } this.pon(st, 1); this.presenta(st); },
    sig(st) { const g = st._gr, l = NET.byId[g.l], v = this.s().v, n = l.st.length; for (let k = 0; k < n * 2; k++) { g.i += g.dir; if (g.i < 0 || g.i >= n) { g.dir *= -1; g.i += g.dir; } if (!v[l.st[g.i].name]) break; } this.meta(st); },
    presenta(st, n) {
      n = n || st._gr.n; const S = this.s(), P = this.pasan(n), nueva = !S.v[n]; S.v[n] = 1; if (st._gr) st._gr.hecho = n; if (nueva) { Save.d.wallet += 5; L.sfx(st, 'coin'); if (typeof Album !== 'undefined' && Album.estacion) Album.estacion(n); }
      let fin = ''; for (const l of P) if (!S.l[l.id] && l.st.every(s => S.v[s.name])) { S.l[l.id] = 1; Save.d.wallet += 60; fin = l.name; Snd.play('win'); } Save.write();
      const f = NET.fact(n), b = [['Cuénteme', () => this.cuenta(st, n)]]; if (st._gr) b.push(['La que sigue', () => this.sig(st)]); this.dice(P.map(l => this.sello(l)).join('') + ' ' + esc(n), (fin ? '<em>' + 'Línea completa: +60 🎫' + '</em> ' : nueva ? '<em>' + 'Sello nuevo: +5 🎫' + '</em> ' : '') + '<span>' + esc(f || 'Esta también tiene cuento.') + '</span>', b);
    },
    cuenta(st, n) {
      const i = this.deEst(n); if (i == null) { this.calla(); return; } const m = this.mem(i), S = this.s(), c = (porEst[n] || []).length; S.m[i] = 1; Save.write(); const b = []; if (c > 1) b.push(['Otra', () => this.cuenta(st, n)]); if (st && st._gr) b.push(['La que sigue', () => this.sig(st)]); b.push(['Gracias', () => this.calla()]);
      this.dice(`<i class="gls" style="background:${MEMORIA_TEMAS[m.k][2]}">${esc(this.tema(m.k))}</i> ${esc(m.t)}`, esc(m.x), b); if (EM.voz && Save.d.settings.voz) try { EM.voz(m.t + '. ' + m.x); } catch (e) { /* sin voz */ }
    },
    /* quien camina a tu lado: una persona más de la ciudad, con «dueño» (tú) */
    pon(st, salto) { if (!Ciudad.peds) return; let p = st._gp; const G = GUIAS[this.s().q]; if (!p) p = st._gp = { x: st.x - 3, y: st.y - 2, a: st.h, v: 1.6, seed: 4100 + G.n.length, tgt: null, wait: 0, umb: false, col: G.look.col, skin: G.look.skin, stun: 0, ph: 0, scared: 0, waitStop: null, guia: 1, owner: null }; p.col = G.look.col; p.skin = G.look.skin; if (salto || dist(p.x, p.y, st.x, st.y) > 22) { p.x = st.x - Math.cos(st.h) * 3; p.y = st.y - Math.sin(st.h) * 3; } if (!st._gd) st._gd = { a: 0 }; const D = st._gd; D.x = st.x - Math.cos(st.h + .5) * 2.2; D.y = st.y - Math.sin(st.h + .5) * 2.2; D.a = st.h; D.v = Math.hypot(st.vf || 0, st.vs || 0) + Math.abs(st.wv || 0) * 6 + 1; p.owner = D; p.gone = false; if (!Ciudad.peds.includes(p)) Ciudad.peds.push(p); },
    quita(st) { if (st && st._gp) { const i = Ciudad.peds.indexOf(st._gp); if (i >= 0) Ciudad.peds.splice(i, 1); } if (st) st._gr = null; },
    paso(st) {
      const C = $('#guiaB'), S = this.s(); this.caja(); if (st.mode === 'walk' && S.on) this.pon(st); else if (st._gp) { const i = Ciudad.peds.indexOf(st._gp); if (i >= 0) Ciudad.peds.splice(i, 1); }
      if (!st._gsal && st.t > 1.5 && !st._primV && $('#modal').hidden && !$('#cine') && !$('#vin')) { st._gsal = 1; if (S.on) this.saluda(st); else this.calla(); }
      const g = st._gr, im = $('#guiaB').querySelector('img'), tx = $('#guiaB').querySelector('span'), sv = $('#guiaB').querySelector('svg'); this.cara(im); if (g && g.hecho !== g.n) { const d = dist(g.x, g.y, st.x, st.y); if (d < ALTO && st.mode !== 'ride') { this.presenta(st); return; } const tt = d < 1000 ? Math.round(d / 10) * 10 + ' m' : (d / 1000).toFixed(1).replace('.', ',') + ' km'; if (tx.textContent !== tt) tx.textContent = tt; const a = Math.atan2(g.y - st.y, g.x - st.x) - (st.vista3 && st.vista3 !== 'cen3d' ? (st.cy == null ? st.h : st.cy) + Math.PI / 2 : 0); sv.style.transform = 'rotate(' + a.toFixed(2) + 'rad)'; sv.style.display = ''; }
      else { tx.textContent = ''; sv.style.display = 'none';
        /* sin ruta, igual presenta la estación por la que pasas por primera vez */
        if (S.on && st._gsal && !st._primV && $('#guia').hidden && st.mode !== 'ride') { const h = L.nearHub ? L.nearHub(st, ALTO) : null; if (h && !S.v[h.name] && this.pasan(h.name).length && $('#modal').hidden) this.presenta(st, h.name); } }
    },
    /* ---------- pasaporte: guías, líneas y memorias ---------- */
    menu(st, ver) {
      const S = this.s(), libre = st && Game.mode === L, nM = Object.keys(S.m).length; if (ver) return this.lee(st, ver);
      UI.modal(`<div class="pag">Pasaporte · ${Object.keys(S.v).length} ${Object.keys(S.v).length === 1 ? 'estación' : 'estaciones'} · ${nM} de ${MEMORIA.length} memorias</div><h2>¿Quién te acompaña?</h2><div class="gqs">${Object.keys(GUIAS).map(q => `<button data-q="${q}" class="${q === S.q && S.on ? 'on' : ''}"><img alt=""><b>${GUIAS[q].n}</b><small>${GUIAS[q].d}</small></button>`).join('')}</div>
        <h3>Las estaciones</h3><div class="col gls2">${lineas().map(l => { const n = l.st.filter(s => S.v[s.name]).length; return `<button data-l="${l.id}">${this.sello(l)}<b>${esc(l.name)}</b><em>${n === l.st.length ? '★ ' : ''}${n} / ${l.st.length}</em><i style="width:${n / l.st.length * 100}%;background:${l.color}"></i></button>`; }).join('')}</div>
        <h3>La memoria del valle</h3><p class="pag">Historia, arte y cultura de Medellín, sin dejar a nadie por fuera.</p><div class="gte">${Object.keys(MEMORIA_TEMAS).map(k => { const T = MEMORIA.map((m, i) => m[0] === k ? i : -1).filter(i => i >= 0); return `<button data-t="${k}" style="--c:${MEMORIA_TEMAS[k][2]}"><b>${esc(this.tema(k))}</b><small>${T.filter(i => S.m[i]).length} / ${T.length}</small></button>`; }).join('')}</div>
        <div class="row" style="margin-top:12px">${libre && S.on ? '<button class="btn gh" id="gaN">Caminar sin guía</button>' : ''}<button class="btn pri" id="gaX">Seguir</button></div>`);
      const B = $('#mBody'); $('#gaX').onclick = () => UI.close(); const N = $('#gaN'); if (N) N.onclick = () => { S.on = 0; Save.write(); this.quita(st); UI.close(); this.calla(); };
      B.querySelectorAll('[data-q]').forEach(b => { const im = b.querySelector('img'); im.src = EM.comic.cara(b.dataset.q, ''); b.onclick = () => { Snd.play('tap'); S.q = b.dataset.q; S.on = 1; Save.write(); if (libre) { this.menu(st); } else this.menu(st); }; });
      B.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { Snd.play('tap'); UI.close(); if (libre) this.ruta(st, b.dataset.l); else this.sale(b.dataset.l); }); B.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { Snd.play('tap'); this.lee(st, b.dataset.t); });
    },
    sale(id) { this._pend = id; const l = NET.byId[id], v = this.s().v, h = l.st.find(s => !v[s.name]) || l.st[0]; this.s().on = 1; Game.start('libre', 'lb:' + h.name); },
    lee(st, k) { const S = this.s(); UI.modal(`<div class="pag">${esc(this.tema(k))}</div><div class="gle" style="--c:${MEMORIA_TEMAS[k][2]}">${MEMORIA.map((m, i) => { if (m[0] !== k) return ''; const x = this.mem(i); return `<details data-i="${i}" class="${S.m[i] ? 'oi' : ''}"><summary>${esc(x.t)}</summary><p>${esc(x.x)}</p><small>${m[1].split('|').map(esc).join(' · ')}</small></details>`; }).join('')}</div><div class="row" style="margin-top:12px"><button class="btn pri" id="gaV">Volver</button></div>`); $('#gaV').onclick = () => this.menu(st); $$('#mBody details').forEach(d => d.ontoggle = () => { if (d.open && !S.m[d.dataset.i]) { S.m[d.dataset.i] = 1; d.classList.add('oi'); Save.write(); } }); },
    /* ---------- la campaña: una memoria por nivel, sin repetir, de una estación del nivel si se puede ---------- */
    deNivel(i) {
      if (!this._n) { const uso = new Set(), A = this._n = [], NV = EM.campana.NIV, est = N => { const o = [], x = N.lv.replace(/#.*/, ''); if (N.m === 'mision') { x.replace(/^\w+:/, '').split(/[>@]/).forEach(s => o.push(s)); return o; } const t = x.split(':'), l = NET.byId[t.length > 2 ? t[1] : t[0]] || NET.byId[t[1]]; if (l) { const r = /(\d+)-(\d+)$/.exec(x); if (r) { const a = Math.min(+r[1], +r[2]), b = Math.max(+r[1], +r[2]); l.st.slice(a, b + 1).forEach(s => o.push(s.name)); } else l.st.forEach(s => o.push(s.name)); } return o; };
        NV.forEach((N, j) => { let k = null; for (const s of est(N)) { k = (porEst[s] || []).find(q => !uso.has(q)); if (k != null) break; } if (k != null) uso.add(k); A[j] = k == null ? -1 : k; }); let q = 0; A.forEach((k, j) => { if (k >= 0 || j === 99) return; while (uso.has(q) && q < MEMORIA.length) q++; if (q < MEMORIA.length) { A[j] = q; uso.add(q); } }); }
      return this._n[i];
    }
  };
  /* ---------- enganches ---------- */
  const st0 = L.step; L.step = function (st, dt) { const r = st0.apply(this, arguments); if (!st.mis && !st.trama && aqui(st)) { if ((st._gt = (st._gt || 0) - dt) <= 0) { st._gt = .25; if (K._pend) { const id = K._pend; K._pend = null; st._gsal = 1; K.ruta(st, id); } K.paso(st); } else if (st._gd && st.mode === 'walk' && K.s().on) K.pon(st); } return r; };
  const ac0 = L.action; L.action = function (st) { const p = st._gp, i = p ? Ciudad.peds.indexOf(p) : -1; if (i >= 0) Ciudad.peds.splice(i, 1); try { return ac0.apply(this, arguments); } finally { if (i >= 0 && !Ciudad.peds.includes(p)) Ciudad.peds.push(p); } };
  if (R && R.draw2D) { const d0 = R.draw2D; R.draw2D = function (g, st, S, k, x0, y0, x1, y1) { const r = d0.apply(this, arguments), G = st && st._gr; if (!G || G.hecho === G.n || !(G.x > x0 && G.x < x1 && G.y > y0 && G.y < y1)) return r; const q = S(G.x, G.y), c = NET.byId[G.l].color, t = performance.now() / 1000; g.save(); g.strokeStyle = '#141018'; g.lineWidth = 9; g.beginPath(); g.arc(q.x, q.y, 22 + 5 * Math.sin(t * 4), 0, TAU); g.stroke(); g.strokeStyle = c; g.lineWidth = 5; g.stroke(); g.restore(); return r; }; }
  /* conduciendo: presenta la próxima estación, sin botones que estorben */
  for (const id of ['conduce', 'tranvia', 'cableviaje', 'volante', 'bus']) { const M = EM.modes[id]; if (!M || !M.step) continue; const s0 = M.step; M.step = function (st, dt) {
    const r = s0.apply(this, arguments); if (!aqui(st) || Game.st2) return r; if ((st._gt = (st._gt || 0) - dt) > 0) return r; st._gt = .5; const S = K.s(); if (!S.on || st.done || st.trivia || st.tut || !$('#modal').hidden || st.t < 4) return r;
    const l = NET.byId[st.line], ix = st.stops ? st.stops[st.ni] : st.ni, e = l && l.st[ix], quieto = Math.abs(st.v || 0) < .6; if (st._gm && quieto) { const g = st._gm; st._gm = null; if (g.i != null) S.m[g.i] = 1; K.dice(g.t, g.x, null, 14); return r; } if (st._gl && !quieto) { st._gl = 0; const G = $('#guia'); if (G && !G.hidden && G.className !== 'mini') K.calla(); } if (!e || st._gn === e.name) return r; st._gn = e.name; if (!K.pasan(e.name).length) return r; const i = (porEst[e.name] || []).find(q => !S.m[q]), m = i != null ? K.mem(i) : null, f = NET.fact(e.name); if (!m && !f) return r;
    /* 5.1 · en marcha solo se anuncia en una línea; el cuento completo sale al detenerse, que es cuando se puede leer */
    const g = m ? { i, t: esc(e.name), x: '<em>' + esc(m.t) + '.</em> ' + esc(m.x) } : { i: null, t: esc(e.name), x: esc(f) }; st._gl = 1; if (quieto && st.t > 6) { if (m) S.m[i] = 1; K.dice(g.t, g.x, null, 14); } else { st._gm = g; K.dice(g.t, m ? esc(m.t) : 'Al parar te cuento.', null, 5, 'mini'); } return r; }; }
  for (const f of ['stop', 'start']) { const g0 = Game[f]; Game[f] = function () { K.fuera(); return g0.apply(this, arguments); }; }
  const pg0 = EM.comic.pagina; EM.comic.pagina = function (o, cb) { const i = o.memoria; if (i != null && i >= 0 && !EM.headless) { const m = K.mem(i); K.s().m[i] = 1; o.tiras = (o.tiras || []).concat([['B', m.t + '. ' + m.x]]); } return pg0.call(this, o, cb); };
  if (typeof ARTE !== 'undefined') ARTE.ico_modo_pasaporte = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 70 55"><rect width="70" height="55" rx="10" fill="#355070"/><path d="M20 7h28a4 4 0 0 1 4 4v33a4 4 0 0 1-4 4H20z" fill="#EC343A" stroke="#141018" stroke-width="3"/><path d="M20 7v41" stroke="#141018" stroke-width="5"/><circle cx="37" cy="23" r="9" fill="#ffd166" stroke="#141018" stroke-width="3"/><path d="M28 23h18M37 14c-5 6-5 12 0 18c5-6 5-12 0-18" fill="none" stroke="#141018" stroke-width="2"/><path d="M29 39h16" stroke="#fff7e2" stroke-width="4" stroke-linecap="round"/></svg>';
  if (!MODECARDS.some(c => c.id === 'pasaporte')) { const i = MODECARDS.findIndex(c => c.id === 'turismo'); MODECARDS.splice(i < 0 ? 3 : i, 0, { id: 'pasaporte', cls: 'c-guia', t: 'El guía y la memoria', d: 'Alguien camina contigo, te muestra cada estación y te cuenta la historia, el arte y la cultura de Medellín.' }); }
  const go0 = Menu.go; Menu.go = function (id) { if (id === 'pasaporte') { K.menu(null); return; } return go0.apply(this, arguments); };
})();
