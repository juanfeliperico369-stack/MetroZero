/* =====================================================================
   LA LÍNEA CIEN (4.0) · la campaña: une todos los modos en una historia de cien niveles. Datos: src/data/campana.js.
   - Empieza por decidir quién eres (turista o de acá) y armar tu personaje. De ahí en adelante la historia te habla distinto.
   - Cada nivel: una página de historieta, el modo de verdad, el cierre (a veces con decisión) y la pieza que entrega.
   - Cada intento es otro: la semilla cambia el nivel, la viñeta y lo que pasa alrededor, que propone una meta extra.
   - Lo que decides suma corazón, cabeza o calle: la radio lo comenta y define el final.
   - Se sale cuando uno quiera y nada bloquea: a los dos intentos la historia puede seguir y la pieza espera.
   Guardado: Save.d.camp = { q: 't'|'c', ok: {nivel: estrellas}, sig, dec, val, xp, sem, int, vueltas }.
   ===================================================================== */
(function () {
  if (typeof CAMPANA === 'undefined' || typeof Libre === 'undefined') return;
  const NIV = []; CAMPANA.forEach((t, a) => t.niv.forEach((v, b) => NIV.push({ i: a * 10 + b, a, b, t: v[0], m: v[1], lv: v[2], esc: v[3], pz: v[4], v })));
  /* textos traducidos: EM.campTx(i) → [título, frases, cierre, decisión]; los pone 98g-idiomas.js */
  const tx = N => { const q = EM.campTx && EM.campTx(N.i); return { t: q && q.t || N.t, f: q && q.f || N.v[5].map(x => x[1]), c: q && q.c || N.v[6], d: q && q.d || N.v[7] }; };

  /* ---------- «mision»: Ciudad Libre con una meta. Hereda todo lo de Libre ---------- */
  const Mi = EM.modes.mision = Object.create(Libre); Object.assign(Mi, {
    id: 'mision', name: 'La Línea Cien', sub: 'En la ciudad', endless: false, tip: 'Sigue la marca. A pie, en bici, en metro o como quieras: el camino es tuyo.',
    levels() { return []; }, persist() { }, ai() { return null; },
    create(lv, op) {
      const m = /^(ir|probar|rodar):(.+)$/.exec(String(lv || '')) || [0, 'ir', 'San Antonio>Parque Berrío'], k = m[1], [a, b] = m[2].split(k === 'ir' ? '>' : '@'), desde = k === 'ir' ? a : b;
      const st = Libre.create.call(this, 'lb:' + desde, op || {}); if (!EM.headless) { const H = Mundo.hour(); if (lv === NIV[0].lv) Mundo.pon(4.55); else if (H < 5 || H > 22.5) Mundo.pon(6.4); } st.mis = { k, n: k === 'ir' ? 0 : +a, hecho: 0, t: 0, h: k === 'ir' ? b : b, x0: st.x, y0: st.y }; const h = this.hub(st.mis.h);
      if (k === 'ir') { st.mis.d = dist(st.x, st.y, h.x, h.y); if (st.mis.d > 650) this.acerca(st, h, 600); st.goal = { x: h.x, y: h.y, title: 'Llega a ' + b, hint: 'A pie, en lo que ruede o en metro' }; } else if (k === 'rodar') st.mis.d = st.mis.n; else st.mis.d = 260; return st;
    },
    /* 5.1 · una meta lejana empieza a 600 metros de ella, sobre la calle: el resto del camino ya lo contó la historia */
    acerca(st, h, R) { const d = st.mis.d, q = VC.despeja(h.x + (st.x - h.x) * R / d, h.y + (st.y - h.y) * R / d, .8, true, 120); st.x = q.x; st.y = q.y; st.h = Math.atan2(h.y - q.y, h.x - q.x); st.mis.x0 = q.x; st.mis.y0 = q.y; st.mis.d = dist(q.x, q.y, h.x, h.y); if (st.cam) { st.cam.x = q.x; st.cam.y = q.y; } },
    step(st, dt) {
      const x = st.x, y = st.y, r = Libre.step.call(this, st, dt), M = st.mis; if (!M || M.fin) return r; M.t += dt; const d = dist(x, y, st.x, st.y);
      if (M.k === 'ir') { if (st.mode !== 'ride' && dist(st.x, st.y, st.goal.x, st.goal.y) < 42) M.fin = 1; } else if (M.k === 'rodar') { if (st.mode === 'veh' && d < 30) M.hecho += d; st.job = null; if (M.hecho >= M.n) M.fin = 1; } else { M.hecho = Object.keys(M.sab || {}).length; const P = st._pc; if (P) st.goal = { x: P.x, y: P.y, title: 'Prueba ' + M.n + (M.n > 1 ? ' sabores distintos' : ' sabor'), hint: M.hecho + ' de ' + M.n + ' · busca el puesto de la estación' }; if (M.hecho >= M.n) M.fin = 1; }
      if (M.fin && !st.auto) Snd.play('star'); return r;
    },
    updCtl(st) { const r = Libre.updCtl.call(this, st), M = st.mis, jb = EM.headless ? null : $('#lbJob'); if (jb && M && M.k === 'rodar' && Game.st === st) { jb.className = 'jobbar guia'; jb.innerHTML = `<b>Rueda ${fmt(M.n)} metros</b><span>${st.mode === 'veh' ? 'Eso es. En lo que sea que ruede' : 'Sube a una bici, un skate o lo que encuentres parqueado'}</span><em>${fmt(Math.round(M.hecho))} / ${fmt(M.n)} m</em>`; } return r; },
    result(st) { const M = st.mis || {}, par = M.k === 'rodar' ? M.n / 3.4 + 40 : M.k === 'probar' ? 80 : (M.d || 500) / 2.6 + 25, f = M.t / par; return { done: !!M.fin, win: !!M.fin, stars: M.fin ? (f < 1 ? 3 : f < 2 ? 2 : 1) : 0, score: M.fin ? Math.round(clamp(800 / Math.max(.7, f), 200, 1100)) : 0, lines: [['Tiempo', pad2(M.t / 60 | 0) + ':' + pad2(M.t % 60 | 0)]], fact: '' }; }
  });

  const K = EM.campana = {
    NIV, tx,
    s() { const d = Save.d; if (!d.camp || typeof d.camp !== 'object') d.camp = {}; const c = d.camp; for (const k of ['ok', 'dec', 'val', 'int']) if (!c[k] || typeof c[k] !== 'object') c[k] = {}; if (!(c.sig >= 0)) c.sig = 0; if (!c.sem) c.sem = 1 + (Date.now() % 1e6 | 0); c.xp = c.xp || 0; return c; },
    empezada() { return !!this.s().q; },
    abierto(i) { return i <= this.s().sig || EM.negocio.todoAbierto(); },
    nivelJug(xp = this.s().xp) { return 1 + Math.floor(Math.sqrt(xp / 160)); },
    primero(m) { const n = NIV.find(q => q.m === m); return n ? n.i : -1; },
    modoAbierto(m) { if (m === 'metroplus' || m === 'operacion' || this.primero(m) >= 0) { const p = this.primero(m); return p < 0 || p <= this.s().sig; } return true; },
    texto(t) { const [a, b] = String(t).split('||'); return b != null && this.s().q === 'c' ? b : a; },
    valor() { const v = this.s().val, L = ['cor', 'cab', 'cal']; return L.reduce((a, k) => (v[k] | 0) > (v[a] | 0) ? k : a, 'cor'); },
    /* ---------- quién eres ---------- */
    empezar() {
      const c = this.s(); UI.modal(`<div class="pag">La Línea Cien</div><h2>¿Quién llega a las cuatro y media de la mañana?</h2><div class="quien"><button data-q="t"><canvas width="320" height="200"></canvas><b>Alguien que viene de lejos</b><small>Una maleta, una postal de la abuela y ningún contacto.</small></button><button data-q="c"><canvas width="320" height="200"></canvas><b>Alguien de aquí</b><small>Toda la vida en la ciudad y solo conoce tres esquinas.</small></button></div><button class="btn sm gh" id="qX">Después</button>`);
      $$('#mBody [data-q]').forEach((b, i) => { EM.comic.escena(b.querySelector('canvas'), i ? 'barrio' : 'anden', i ? 7 : 0, 3 + i); b.onclick = () => { c.q = b.dataset.q; Save.write(); Snd.play('ok'); UI.close(); this.abrir(); Perfil.abrir(() => { Save.write(); this.jugar(c.sig); }); }; }); $('#qX').onclick = () => UI.close();
    },
    /* ---------- un nivel ---------- */
    jugar(i) {
      const N = NIV[i], c = this.s(); if (!N) return; if (!this.abierto(i)) { UI.toast('Primero termina el nivel ' + (c.sig + 1)); return; }
      const X = EM.cine && EM.cine.cual('a', i + 1); if (X && !EM.cine.vistas()[X.id]) { EM.cine.ver(X.id, () => this.jugar(i)); return; }
      const n = c.int[i] = (c.int[i] | 0) + 1, sem = hashStr(c.sem + ':' + i + ':' + n), T = tx(N), az = (EM.campAzar ? EM.campAzar() : CAMPANA_AZAR)[sem % CAMPANA_AZAR.length], tiras = N.v[5].map((q, j) => [q[0], this.texto(T.f[j] || q[1])]);
      if (N.b === 0 && N.a >= 1) { const E = (EM.campEco ? EM.campEco() : CAMPANA_ECO)[this.valor()]; if (Object.keys(c.val).length) tiras.unshift(['B', E[(N.a - 1) % E.length]]); } if (n > 1 || i > 2) tiras.push(['B', az[0]]);
      Music.play('menu'); EM.comic.pagina({ ante: this.tt(N.a) + ' · ' + (i + 1) + ' / 100', titulo: T.t, esc: N.esc, tem: CAMPANA[N.a].pal, sem, tiras, boton: 'Empezar' }, () => { this.ses = { i, az, extra: n > 1 || i > 2 }; Game.start(N.m, N.lv, { seed: sem & 0xffffff, back: 'camp', onEnd: r => this.fin(i, r), onExit: () => this.volver() }); });
    },
    tt(a) { return EM.campTemp ? EM.campTemp(a).t : CAMPANA[a].t; },
    volver() { Game.stop(); Music.play('menu'); UI.stack = UI.stack.filter(s => s !== 'game'); UI.cur = UI.cur === 'game' ? null : UI.cur; this.abrir(false); },
    gano(N, r) { return !!r.win || (r.stars | 0) > 0 || (N.m === 'carrera' && r.done && r.score > 250); },
    fin(i, r) {
      const N = NIV[i], c = this.s(), T = tx(N), Z = this.ses || {}; if (!this.gano(N, r)) {
        Snd.play('lose'); const lib = (c.int[i] | 0) >= 2 && i === c.sig; UI.modal(`<div class="pag">${esc(T.t)}</div><h2>Todavía no</h2><div class="kv" style="margin:10px 0">${(r.lines || []).map(([k, v]) => `<b>${esc(k)}</b><span>${esc(v)}</span>`).join('')}</div>${r.fact ? `<p class="m">${esc(r.fact)}</p>` : ''}<div class="col"><button class="btn pri" id="cfR">Otra vez</button>${lib ? '<button class="btn sm" id="cfS">Seguir la historia</button><small class="pag">La pieza te espera aquí para cuando vuelvas.</small>' : ''}<button class="btn sm gh" id="cfX">Volver a la campaña</button></div>`);
        $('#cfR').onclick = () => { UI.close(); Game.stop(); this.volver(); this.otra(i); }; const s = $('#cfS'); if (s) s.onclick = () => { UI.close(); this.volver(); this.cierre(i, null); }; $('#cfX').onclick = () => { UI.close(); this.volver(); }; return; }
      const e = Math.max(1, r.stars | 0), earn = Save.record(N.m, N.lv, r); Snd.play('win'); this.volver(); this.cierre(i, { e, earn, extra: Z.extra && e >= Z.az[1] ? 10 + Z.az[1] * 5 : 0, az: Z.az });
    },
    /* otra vez, sin repetir la página */
    otra(i) { const N = NIV[i], c = this.s(), n = c.int[i] = (c.int[i] | 0) + 1, sem = hashStr(c.sem + ':' + i + ':' + n), az = CAMPANA_AZAR[sem % CAMPANA_AZAR.length]; this.ses = { i, az, extra: true }; Game.start(N.m, N.lv, { seed: sem & 0xffffff, back: 'camp', onEnd: r => this.fin(i, r), onExit: () => this.volver() }); },
    cierre(i, W) {
      const N = NIV[i], c = this.s(), T = tx(N), nuevo = !c.ok[i], dec = nuevo && c.dec[i] == null ? T.d : null;
      EM.comic.pagina({ ante: this.tt(N.a) + ' · ' + (i + 1) + ' / 100', titulo: W ? T.t : 'La historia sigue', esc: N.esc, tem: CAMPANA[N.a].pal, sem: hashStr('fin' + c.sem + i), tiras: [], cierre: W ? T.c : 'No salió. La ciudad siguió andando, y tú con ella.', decision: dec, boton: 'Seguir', memoria: W && nuevo && EM.guia ? EM.guia.deNivel(i) : null }, v => {
        if (v) { c.val[v] = (c.val[v] | 0) + 1; c.dec[i] = v; } let pieza = null, subio = 0; const n0 = this.nivelJug();
        if (W) { if (nuevo) { pieza = EM.coleccion.dar(N.pz) ? N.pz : null; } const x = nuevo ? 80 + 30 * W.e : 20; c.xp += x; W.xp = x; c.ok[i] = Math.max(c.ok[i] | 0, W.e); if (W.extra) Save.d.wallet += W.extra; subio = this.nivelJug() - n0; if (subio > 0) Save.d.wallet += 20 * subio; }
        const paso = i === c.sig; let mod = null; if (paso) { c.sig = Math.min(100, i + 1); const S = NIV[c.sig]; if (S && !EM.negocio.modosAbiertos() && this.primero(S.m) === S.i && S.m !== 'mision') mod = EM.modes[S.m].name; } Save.write(); this.pinta();
        const sigue = () => { const ad = W && nuevo ? cb => EM.negocio.anuncio(i, cb) : cb => cb(); ad(() => { this.pinta(); if (i === 99 && paso) { if (EM.cine) EM.cine.ver('final', () => this.final()); else this.final(); } else if (N.b === 9 && paso) this.hoja(N.a); }); };
        const X = EM.cine && i < 99 && EM.cine.cual('d', i + 1), va = () => { if (!W) sigue(); else this.premio(N, W, pieza, subio, mod, sigue); }; if (X && !EM.cine.vistas()[X.id]) EM.cine.ver(X.id, va); else va();
      });
    },
    premio(N, W, pz, subio, mod, cb) {
      const d = pz && EM.coleccion.dato(pz); let va = 0; const sale = f => { if (va) return; va = 1; UI._onClose = null; UI.close(); cb(); if (f) f(); };
      UI.modal(`<div class="pag">Nivel ${N.i + 1} terminado</div><h2>${'★'.repeat(W.e)}${'☆'.repeat(3 - W.e)}</h2>${d ? `<div class="pieza"><canvas id="prC" width="320" height="200"></canvas><small>${esc(COLECCION[pz.slice(0, 3)].n)}</small><b>${esc(d[0])}</b><p>${esc(d[1])}</p></div>` : ''}<div class="kv"><b>Experiencia</b><span>+${W.xp}</span><b>Pasajes</b><span>+${W.earn + W.extra} 🎫</span>${W.extra ? `<b>Meta extra</b><span>${W.az[1]} estrellas</span>` : ''}${subio > 0 ? `<b>Nivel de jugador</b><span>${this.nivelJug()} · +${20 * subio} 🎫</span>` : ''}${mod ? `<b>Se abrió el modo</b><span>${esc(mod)}</span>` : ''}</div><div class="row" style="margin-top:14px"><button class="btn pri" id="prS">Seguir</button>${d ? '<button class="btn sm" id="prU">Usar ya</button>' : ''}</div>`, () => sale());
      if (d) { EM.coleccion.muestra($('#prC'), pz); $('#prU').onclick = () => { EM.coleccion.usar(pz); Snd.play('ok'); sale(); }; } $('#prS').onclick = () => sale();
    },
    hoja(a) { const T = EM.campTemp ? EM.campTemp(a) : CAMPANA[a]; UI.modal(`<div class="hojac"><small>Temporada ${a + 1} de 10</small><p>${esc(T.h || T.hoja)}</p></div><button class="btn pri" id="hoS">${a < 9 ? 'Pasar la hoja' : 'Seguir'}</button>`); $('#hoS').onclick = () => UI.close(); },
    final() {
      const v = this.valor(), F = EM.campFin ? EM.campFin() : CAMPANA_FIN, c = this.s(); c.fin = v; Save.write(); if (Vida.logro) try { Vida.logro('linea100'); } catch (e) { /* sin ese logro */ }
      EM.comic.pagina({ ante: 'Final · ' + F[v][0], titulo: this.tt(9), esc: 'valle', tem: 9, sem: c.sem, tiras: [['B', F[v][1]], ['B', F[c.q === 'c' ? 'c' : 't']]], boton: 'Fin' }, () => this.pinta());
    },
    otraVuelta() { const c = this.s(); UI.modal('<h2>¿Otra historia?</h2><p class="m">Vuelves a la primera hoja y puedes decidir distinto. Todo lo que ganaste sigue siendo tuyo.</p><div class="row"><button class="btn pri" id="ovS">Empezar otra</button><button class="btn sm gh" id="ovN">Quedarme</button></div>'); $('#ovN').onclick = () => UI.close(); $('#ovS').onclick = () => { UI.close(); Save.d.camp = { xp: c.xp, cine: {}, vueltas: (c.vueltas | 0) + 1 }; Save.write(); this.pinta(); this.empezar(); }; },
    /* ---------- la pantalla: una línea con diez temporadas ---------- */
    /* las cinemáticas de la temporada que ya se vieron (o todas, con todo abierto) */
    cines(a) { if (!EM.cine) return ''; const V = EM.cine.vistas(), L = CINE.filter(x => ((x.a || x.d) - 1) / 10 >> 0 === a && (V[x.id] || EM.negocio.todoAbierto())); return L.length ? `<h3 class="cah">Cinemáticas</h3><div class="caci">${L.map(x => { const t = EM.cineTx && EM.cineTx(x.id); return `<button data-ci="${x.id}"><canvas width="320" height="180"></canvas><b>${esc(t && t.t || x.t)}</b></button>`; }).join('')}</div>` : ''; },
    abrir(push = true) { this.tem = Math.min(9, Math.floor(Math.min(99, this.s().sig) / 10)); if (UI.cur === 'camp') this.pinta(); else UI.show('camp', push); if (!this.empezada() && !EM.headless) this.empezar(); },
    pinta() {
      if (EM.headless || !$('#caBody')) return; const c = this.s(), a = this.tem | 0, T = CAMPANA[a], P = EM.comic.PAL10[T.pal], ni = this.nivelJug(), x0 = 160 * (ni - 1) ** 2, x1 = 160 * ni ** 2, hechos = Object.keys(c.ok).length, S = NIV[Math.min(99, c.sig)], lista = hechos >= 100, TT_ = EM.campTemp ? EM.campTemp(a) : T;
      $('#caTag').textContent = Math.min(100, hechos) + ' / 100'; $('#camp').style.setProperty('--vc', P[0]); $('#camp').style.setProperty('--vo', P[3]); $('#camp').style.setProperty('--vm', P[1]);
      $('#caBody').innerHTML = `<div class="catop"><canvas id="caCv" width="960" height="420"></canvas><div class="catit"><small>Temporada ${a + 1}</small><h1>${esc(TT_.t)}</h1></div></div>
        <div class="cafila"><img src="${Perfil.retrato(Perfil.ped(), 128)}" alt=""><div><b>${esc(Save.d.name)}</b><small>${esc(EM.coleccion.titulo())} · nivel ${ni}</small><div class="bar"><i style="width:${clamp((c.xp - x0) / (x1 - x0) * 100, 2, 100)}%"></i></div></div><button class="btn sm" id="caPer">Cambiar</button></div>
        ${c.sig < 100 ? `<button class="btn pri cagr" id="caGo"><small>${c.q ? 'Seguir · nivel ' + (c.sig + 1) : 'Empezar la historia'}</small>${esc(tx(S).t)}</button>` : `<button class="btn pri cagr" id="caOt"><small>Terminaste la historia</small>Empezar otra</button>`}
        <div class="cats">${CAMPANA.map((t, i) => `<button data-t="${i}" class="${i === a ? 'on' : ''} ${this.abierto(i * 10) ? '' : 'cerr'}" style="--c:${EM.comic.PAL10[t.pal][1]}" aria-label="Temporada ${i + 1}">${i + 1}</button>`).join('')}</div>
        <ol class="calin">${NIV.slice(a * 10, a * 10 + 10).map(N => { const ab = this.abierto(N.i), ok = c.ok[N.i] | 0, act = N.i === c.sig, M = EM.modes[N.m], d = EM.coleccion.dato(N.pz); return `<li class="${ok ? 'ok' : ''} ${act ? 'act' : ''} ${ab ? '' : 'cerr'}"><button data-n="${N.i}" ${ab ? '' : 'disabled'}><i></i><span><b>${ab ? esc(tx(N).t) : 'Nivel ' + (N.i + 1)}</b><small>${esc(N.m === 'mision' ? 'En la ciudad' : M.name)} · ${esc(d[0])}</small></span><em>${ok ? '★'.repeat(ok) + '☆'.repeat(3 - ok) : ''}</em></button></li>`; }).join('')}</ol>
        ${this.cines(a)}
        ${c.sig >= (a + 1) * 10 ? `<div class="hojac"><p>${esc(TT_.h || T.hoja)}</p></div>` : ''}`;
      EM.comic.escena($('#caCv'), ['anden', 'tren', 'loma', 'calle', 'control', 'mesa', 'lluvia', 'valle', 'apagon', 'valle'][a], T.pal, c.sem + a); const q = (i, f) => { const e = $(i); if (e) e.onclick = f; };
      q('#caGo', () => { Snd.init(); Snd.play('tap'); if (!c.q) this.empezar(); else this.jugar(c.sig); }); q('#caOt', () => this.otraVuelta()); $$('#caBody [data-ci]').forEach(b => { const X = EM.cine.de(b.dataset.ci), j = X.p.findIndex(p => p[0] !== 'cara'); EM.cine.pinta(b.querySelector('canvas'), X, j, 2, .7, null, true); b.onclick = () => { Snd.init(); EM.cine.ver(X.id, () => this.pinta()); }; }); q('#caPer', () => Perfil.abrir(() => this.pinta())); $$('#caBody [data-t]').forEach(b => b.onclick = () => { this.tem = +b.dataset.t; Snd.play('tap'); this.pinta(); }); $$('#caBody [data-n]').forEach(b => b.onclick = () => { Snd.init(); Snd.play('tap'); if (!c.q) { this.empezar(); return; } this.jugar(+b.dataset.n); });
    }
  };
  UI.onshow.camp = () => K.pinta();

  /* ---------- los modos sueltos se abren a medida que la historia los presenta (solo en la versión de celular, partida nueva) ---------- */
  const go0 = Menu.go, lv0 = Menu.levels, mo0 = Menu.modes; const cerrado = id => EM.modes[id] && !EM.negocio.modoAbierto(id), avisa = id => { const p = K.primero(id); Snd.play('bad'); UI.toast(EM.modes[id].name + ' se abre en el nivel ' + (p + 1) + ' de la campaña'); };
  Menu.go = function (id) { if (cerrado(id)) { avisa(id); return; } if (id === 'gestor') { Game.start('gestor', 'gs:0', { back: UI.cur === 'cover' ? 'cover' : 'menu' }); return; } if (id === 'camp') { K.abrir(); return; } return go0.apply(this, arguments); };
  Menu.levels = function (id) { if (cerrado(id)) { avisa(id); return; } return lv0.apply(this, arguments); };
  MODECARDS.unshift({ id: 'camp', cls: 'c-camp', t: 'La Línea Cien', d: 'La campaña: cien niveles, diez temporadas y una pregunta que nadie sabe contestar.' }); MODECARDS.splice(2, 0, { id: 'gestor', cls: 'c-gestor', t: 'Tu red', d: 'Traza rutas nuevas de metro, cable, Metroplús y bus, remodela las de hoy y haz que la ciudad se mueva.' });
  Menu.modes = function () { const r = mo0.apply(this, arguments); $$('#mList .modo').forEach(b => { if (cerrado(b.dataset.m)) { b.classList.add('cerr'); const s = b.querySelector('.st'); if (s) s.textContent = 'Nivel ' + (K.primero(b.dataset.m) + 1); } }); return r; };
  const mini0 = Menu.miniArt; Menu.miniArt = function (g, id) { if (id === 'camp' || id === 'gestor') { const c = mkCanvas(140, 110); EM.comic.escena(c, id === 'camp' ? 'anden' : 'mesa', id === 'camp' ? 0 : 7, 5); g.drawImage(c, 0, 0, 70, 55); return; } return mini0.apply(this, arguments); };
  if (EM.actividades && EM.actividades.aqui) { const a0 = EM.actividades.aqui; EM.actividades.aqui = function (st) { const r = a0.apply(this, arguments); if (!r || EM.headless || EM.negocio.modosAbiertos()) return r; const G = Array.isArray(r) ? r : r.G; if (Array.isArray(G)) for (const g of G) if (g.it) g.it = g.it.filter(q => EM.negocio.modoAbierto(q.m)); return r; }; }

  /* ---------- portada ---------- */
  const b0 = Menu.bind; Menu.bind = function () {
    const r = b0.apply(this, arguments), x = $('#caBack'); if (x) x.onclick = () => UI.back(); const play = $('#bPlay'); if (!play || $('#bCamp')) return r;
    const pon = (id, c, t, s, ref, donde, f) => { const b = document.createElement('button'); b.className = 'parada'; b.id = id; b.style.setProperty('--c', c); b.innerHTML = `<i></i><span><b>${t}</b><small>${s}</small></span>`; ref.insertAdjacentElement(donde, b); b.onclick = e => { Snd.init(); Snd.play('tap'); const ms = this.tren(e.currentTarget); setTimeout(f, ms); }; return b; };
    const ca = pon('bCamp', 'var(--lH)', 'La Línea Cien', 'La campaña: cien niveles', play, 'beforebegin', () => K.abrir()); ca.classList.add('principal'); play.classList.remove('principal'); play.querySelector('b').textContent = 'Ciudad Libre';
    const mo = $('#bModos') || play; pon('bRed', 'var(--lK)', 'Tu red', 'Traza rutas y maneja el transporte del valle', mo, 'afterend', () => Menu.go('gestor')); pon('bColec', 'var(--lJ)', 'Colección', 'Cien piezas para tu personaje, tus trenes y tu cabina', $('#bRed'), 'afterend', () => EM.coleccion.abrir());
    EM.negocio.revisa(); const web = EM.negocio.canal() === 'web', dona = EM.negocio.donar().length; if (EM.negocio.hay()) pon('bApoyo', 'var(--lL)', web ? (dona ? 'Apóyanos' : 'Descargas y más') : 'Tienda', web ? (dona ? 'Donar, descargar y dónde jugar' : 'Llévalo a tu computador y conoce los otros juegos') : 'Piezas sueltas y versión desbloqueada', $('#bMulti') || play, 'afterend', () => EM.negocio.tienda()); return r;
  };
  const cov0 = Menu.cover; Menu.cover = function () { const r = cov0.apply(this, arguments); if (EM.headless) return r; const c = K.s(), s = $('#bCamp small'); if (s) s.textContent = c.sig >= 100 ? 'Historia completa' : c.q ? 'Nivel ' + (c.sig + 1) + ': ' + tx(NIV[c.sig]).t : 'La campaña: cien niveles'; const cr = $('#bCreditos'); void cr; return r; };
})();
