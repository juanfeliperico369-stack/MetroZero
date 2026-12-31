/* =====================================================================
   TURNO DE BOLSILLO (6.0) · el tren que sigue andando mientras haces otra cosa.
   Dónde vive, con la misma partida en todas partes:
   - La pantalla del juego (#bols).
   - En el computador: una franja que queda encima de las otras ventanas, junto a la barra de tareas (Document Picture-in-Picture; si el
     navegador no la tiene, una ventana pequeña), y los lanzadores «El Metro en la barra» del paquete (?franja=1).
   - En los controles de música del sistema (web en celular, iPhone, Windows y Mac): el turno suena como un tren y sus botones cierran puertas.
   - En los avisos de Android: el puente nativo sigue el turno con las mismas reglas (BolsilloNucleo.java) cuando se sale del juego.
   Lo ganado: S guarda totales que solo crecen y Save.d.bols.vis lo que ya se pagó, así dos ventanas abiertas no cobran dos veces.
   Guardado: Save.d.bols = { L, niv, ten, dev, est, jus, pax, vis, av } y, aparte, el turno en marcha: localStorage «elmetro.bolsillo».
   ===================================================================== */
(function () {
  const B = Bols, KB = 'elmetro.bolsillo', LIN = ['A', 'B', 'T', 'MP1', 'MP2', 'MPO'], PIDE = [0, 25, 60, 110, 170, 240], COSTO = [80, 180, 350, 600, 950], tr = s => EM.tr ? EM.tr(s) : s, P2 = n => { let c = 0; while (n) { n &= n - 1; c++; } return c; };
  const FR = B.franja = !EM.headless && typeof location !== 'undefined' && /[?&]franja=1/.test(location.search);
  /* lo que pasa a bordo: [qué, salida 1, salida 2], en el orden de Bols.EVE */
  B.EVT = [['Quedó una bolsa en una silla', 'Recogerla', 'Avisar por el altavoz'], ['Un músico pregunta si puede tocar', 'Que toque', 'Hoy no'], ['Va lleno y hace calor', 'Abrir el aire', 'Ir más rápido'], ['Un niño pregunta cómo se maneja un tren', 'Explicarle con calma', 'Saludarlo con el pito'], ['La próxima estación está repleta', 'Pedir que sigan al fondo', 'Llamar otro tren'], ['Empieza un aguacero', 'Bajar la velocidad', 'Seguir igual'], ['Dos amigos se quedaron en estaciones distintas', 'Esperarlos', 'Darles el mensaje'], ['Subió un vendedor de solteritas', 'Recordarle la norma con cariño', 'Decirle que lo buscas afuera']];
  const MEJ = [['Más vagones', 'Caben 30 personas más'], ['Puertas ágiles', 'La gente sube antes y el momento justo dura más'], ['Andén amplio', 'Llega 15 % más gente a cada estación'], ['Auxiliar de andén', 'A veces cierra justo por ti, y el turno dura una hora más']];
  Object.assign(B, {
    S: null, id: 0, V_: {},
    s() { const d = Save.d; if (!d.bols || typeof d.bols !== 'object' || Array.isArray(d.bols)) d.bols = {}; const b = d.bols; if (!LIN.includes(b.L)) b.L = 'A'; if (!Array.isArray(b.niv) || b.niv.length !== 4) b.niv = [0, 0, 0, 0]; b.niv = b.niv.map(v => clamp(v | 0, 0, 5)); if (!Array.isArray(b.vis)) b.vis = [0, 0, 0, 0, 0, 0]; for (const k of ['ten', 'dev', 'est', 'jus', 'pax']) b[k] = Math.max(0, Math.floor(+b[k]) || 0); return b; },
    line() { return NET.byId[this.LN || this.s().L] || NET.byId.A; },
    tramos(l) { const T = []; for (let i = 1; i < l.st.length; i++) T.push(clamp(Math.round((14000 + Math.abs(l.st[i].s - l.st[i - 1].s) * 11) / 100) * 100, 15000, 46000)); return T; },
    est(i) { return this.line().st[clamp(i, 0, this.line().st.length - 1)].name; },
    lee() { let q = null; try { q = JSON.parse(localStorage.getItem(KB)); } catch (e) { /* sin turno */ } if (!q || !NET.byId[q.L] || !Array.isArray(q.S) || q.S.length !== this.N || !q.S.every(Number.isSafeInteger)) return false; const T = this.tramos(NET.byId[q.L]); if (q.S[1] < 0 || q.S[1] > T.length || (q.S[3] === 0 && (q.S[1] + q.S[2] < 0 || q.S[1] + q.S[2] > T.length))) return false; this.LN = q.L; this.id = +q.id || 0; this.S = q.S; this.T = T; return true; },
    guarda() { if (this.afuera) return; try { localStorage.setItem(KB, JSON.stringify({ v: 1, L: this.LN, id: this.id, S: this.S })); } catch (e) { /* sin espacio */ } this.aNativo(); },
    /* pone las mejoras y lo que ya se tiene en el turno */
    ajusta() { const b = this.s(), S = this.S; if (!S || FR) return; for (let i = 0; i < 4; i++) S[17 + i] = b.niv[i]; S[16] = b.ten; S[21] = this.extra(); },
    extra() { const b = this.s(); return P2(b.dev & 0xfff) * 2 + P2(b.dev >> 12 & 0xff) * 3 + P2(b.dev >> 20) * 5; },
    empieza(L) { this.cobra(); if (L) this.s().L = L; this.LN = this.s().L; this.T = this.tramos(this.line()); this.id = Date.now(); this.S = this.nuevo(this.T, (this.id ^ 0x5bd1e995) >>> 0, this.id, -new Date().getTimezoneOffset()); this.s().vis = [this.id, 0, 0, 0, 0, 0]; this.ajusta(); this.V_ = {}; Save.write(); this.guarda(); },
    /* pasa al guardado lo que el turno haya ganado desde la última vez */
    cobra(aviso) {
      const S = this.S, b = this.s(); if (!S || FR || EM.headless) return 0; if (b.vis[0] !== this.id) b.vis = [this.id, 0, 0, 0, 0, 0]; const tot = Math.floor(S[11] / 100) + S[15] * 5, g = Math.max(0, tot - b.vis[1]), nu = S[14] & ~b.ten; if (!g && !nu && S[25] <= b.vis[3]) return 0;
      Save.d.wallet += g; b.pax += Math.max(0, S[12] - b.vis[2]); b.est += Math.max(0, S[25] - b.vis[3]); b.jus += Math.max(0, S[26] - b.vis[4]); b.vis = [this.id, Math.max(tot, b.vis[1]), S[12], S[25], S[26], 0]; b.ten |= nu; S[14] = 0; S[16] = b.ten; Save.write();
      if (nu) for (let i = 0; i < 24; i++) if (nu >> i & 1) UI.toast(tr('Objeto perdido: ' + this.OBJ[i][0])); if (aviso && g > 0) UI.toast('Tu turno de bolsillo dejó ' + fmt(g) + ' pasajes'); return g;
    },
    /* al día; devuelve true si cambió algo que se ve */
    tic(t = Date.now()) { const S = this.S; if (!S || this.afuera) return false; const a = S[3] + ':' + S[1] + ':' + S[4]; this.avanza(S, this.T, t); if (a === S[3] + ':' + S[1] + ':' + S[4]) return false; this.cobra(); this.guarda(); this.sistema(); return true; },
    toca(a) {
      Snd.init(); if (!this.S) { this.empieza(); Snd.play('bell'); this.sistema(); return; } const r = this.accion(this.S, this.T, Date.now(), a); if (!r) return;
      Snd.play({ 1: 'star', 2: 'door', 3: 'warn', 6: 'whoosh', 7: 'coin', 8: 'ok', 9: 'bell' }[r] || 'tap'); vib(r === 1 ? 35 : 14); this.cobra(); this.guarda(); this.sistema();
    },
    /* todo lo que se dice del turno en este instante: título, detalle, botones, y cuándo cambia */
    dice(t = Date.now()) {
      const S = this.S; if (!S) return { t: 'Tu tren está listo', d: 'Hace la línea solo. Tú cierras las puertas en el momento justo.', a: 'Empezar el turno', b: '', c: '', k: 0 };
      const x = t - S[4], fal = Math.max(0, Math.ceil((S[4] + S[5] - t) / 1000)); if (S[3] === 2) return { t: 'El tren está en el patio', d: 'Terminó su jornada en ' + this.est(S[1]) + ' y te espera.', a: 'Salir a la vía', b: '', c: '', k: 0 };
      if (S[3] === 1) { const q = this.sube(S), z = this.ancho(S), cab = Math.min(S[7], this.cupo(S) - S[6]), y = x >= q ? cab : Math.min(cab, Math.floor(S[7] * x / q)); return { t: this.est(S[1]), d: S[27] === 7 && x < 4000 ? 'Quedó en una silla: ' + this.OBJ[S[28]][0] : S[7] > cab && x >= q ? 'Va lleno. Suben ' + y + ' de ' + S[7] : 'Suben ' + y + ' de ' + S[7], a: x < q ? 'Espera…' : x <= q + z ? '¡Cierra ya!' : 'Cierra', b: '', c: x < q ? 'antes' : x <= q + z ? 'ya' : 'tarde', k: clamp(x / S[5], 0, 1), z: [q / S[5], (q + z) / S[5]] }; }
      const sig = this.est(S[1] + S[2]), k = clamp(x / Math.max(1, S[5]), 0, 1); if (S[13]) { const e = this.EVT[S[13] - 1]; return { t: e[0], d: fal + ' s · Próxima estación: ' + sig, a: e[1], b: e[2], c: 'ev', k }; }
      const y = S[28], R = { 1: '¡Justo! Subieron ' + y, 2: 'De afán: alguien se quedó en el andén', 3: 'Un poco tarde', 4: 'Las puertas se cerraron solas', 5: 'El auxiliar cerró justo a tiempo', 6: 'Vía libre hasta la próxima estación', 7: 'Apareció esto: ' + (this.OBJ[y] || [''])[0], 8: 'Listo', 9: 'De vuelta a la vía' }[S[27]] || '';
      return { t: 'Próxima estación: ' + sig, d: fal + ' s' + (R ? ' · ' + tr(R) : ''), a: S[9] ? 'Vía libre' : '', b: '', c: 'va', k };
    },
    /* ---------- el tablero: el mismo en la pantalla, en la franja y en la ventana ---------- */
    tablero(doc, host, chico) {
      host.innerHTML = `<div class="bt-p${chico ? ' chico' : ''}"><canvas class="bt-c"></canvas><div class="bt-m"><div class="bt-tx" role="status"><b></b><small></small></div><div class="bt-f"><span title="Ritmo"><i class="r"></i></span><span class="v" title="Vías libres"></span><span class="g"></span></div></div><div class="bt-b"><button class="btn pri a"><i></i><em></em></button><button class="btn b"></button></div>${FR && doc === document && window.documentPictureInPicture ? '<button class="bt-pin" title="Dejarla encima de las otras ventanas">Fijar encima</button>' : ''}</div>`;
      const q = s => host.querySelector(s), cv = q('.bt-c'), A = q('.a'), C = q('.b'), pon = (e, x) => { x = tr(x); if (e.textContent !== x) e.textContent = x; }, V = {}, w = doc.defaultView; A.onclick = () => this.toca(1); C.onclick = () => this.toca(2); let raf = 0, vivo = true;
      const pinta = () => {
        if (!vivo) return; raf = w.requestAnimationFrame(pinta); const t = Date.now(); this.tic(t); const D = this.dice(t), S = this.S, z = Math.min(2, w.devicePixelRatio || 1), W = Math.round(cv.clientWidth * z), H = Math.round(cv.clientHeight * z); if (W < 8 || H < 8) return; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
        if (V.id !== this.id) { V.id = this.id; V.x = null; } this.dibuja(cv.getContext('2d'), W, H, S, this.line(), t, V); pon(q('.bt-tx b'), D.t); pon(q('.bt-tx small'), D.d); pon(A.lastElementChild, D.a || 'En camino'); A.disabled = !D.a; A.className = 'btn pri a ' + D.c; A.firstElementChild.style.width = (D.c === 'antes' || D.c === 'ya' || D.c === 'tarde' ? D.k * 100 : 0) + '%'; if (D.z) { A.style.setProperty('--z0', D.z[0] * 100 + '%'); A.style.setProperty('--z1', D.z[1] * 100 + '%'); } pon(C, D.b); C.hidden = !D.b;
        const r = S ? S[8] : 0; q('.r').style.width = r / 9 * 100 + '%'; const vl = '●'.repeat(S ? S[9] : 0) + '○'.repeat(3 - (S ? S[9] : 0)); if (q('.v').textContent !== vl) q('.v').textContent = vl; pon(q('.g'), S ? (chico ? '' : 'A bordo ') + S[6] + '/' + this.cupo(S) : '');
      };
      if (q('.bt-pin')) q('.bt-pin').onclick = () => this.ventana(); pinta(); return { fin() { vivo = false; w.cancelAnimationFrame(raf); } };
    },
    /* ---------- la pantalla ---------- */
    abrir() { UI.show('bols'); },
    pantalla() {
      const h = $('#boBody'), b = this.s(); if (this.TB) this.TB.fin(); this.lee(); this.tic(); this.cobra(true); this.ajusta(); const N = window.AndroidBridge && AndroidBridge.bolsillo, cel = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent), pip = 'documentPictureInPicture' in window || !cel, act = b.L;
      h.innerHTML = `<div id="boT"></div><div class="bo-sale">${N ? `<button class="btn mos" id="boAv" aria-pressed="${!!b.av}">${b.av ? 'Sigue en los avisos: sí' : 'Seguir en los avisos del teléfono'}</button>` : ''}${pip && !N ? '<button class="btn mos" id="boPip">Ponerlo junto a la barra de tareas</button>' : ''}${N ? '' : `<button class="btn" id="boRad" aria-pressed="${!!this.au}">${this.au ? 'Quitar los controles del sistema' : cel ? 'Seguir en los avisos del teléfono' : 'Usar los controles de música del sistema'}</button>`}</div><p class="m">${N ? 'Al salir del juego, el tren queda en tus avisos con sus botones. Se quita desde ahí mismo cuando quieras.' : cel ? 'El tren suena bajito, como una canción, y sus botones salen en los avisos y en la pantalla bloqueada: siguiente cierra las puertas o toma la primera decisión, anterior toma la segunda.' : 'La franja queda encima de las otras ventanas. Espacio cierra las puertas.'}</p>
        <h2 class="bo-h">Cómo se juega</h2><p class="m">Cuando el botón se pone verde ya subió todo el mundo: cierra ahí. Cada cierre justo da ritmo, el ritmo paga más y cada tres seguidos regalan una vía libre. Si no tocas nada, el tren sigue igual, más despacio y sin ritmo. En las horas pico de verdad hay más gente.</p>
        <h2 class="bo-h">Mejoras</h2><div class="bo-m">${MEJ.map((m, i) => { const n = b.niv[i], c = COSTO[n]; return `<div class="bo-j"><div><b>${m[0]}</b><small>${m[1]}</small><span class="bo-n">${[0, 1, 2, 3, 4].map(j => `<i class="${j < n ? 'on' : ''}"></i>`).join('')}</span></div><button class="btn sm" data-j="${i}" ${n > 4 || Save.d.wallet < c ? 'disabled' : ''}>${n > 4 ? 'Completa' : c + ' pasajes'}</button></div>`; }).join('')}</div>
        <h2 class="bo-h">Línea</h2><div class="bo-l">${LIN.map((l, i) => { const L = NET.byId[l]; if (!L) return ''; const ok = b.est >= PIDE[i] || EM.negocio.todoAbierto(); return `<button data-li="${l}" class="${l === act ? 'on' : ''}" ${ok ? '' : 'disabled'} style="--c:${L.color};--t:${tinta(L.color)}"><b>${esc(l.replace(/^MP(\d)$/, '$1').replace('MPO', 'O'))}</b><span>${esc(L.name)}<small>${ok ? L.st.length + ' estaciones' : 'Se abre a las ' + PIDE[i] + ' estaciones servidas (llevas ' + b.est + ')'}</small></span></button>`; }).join('')}</div>
        <h2 class="bo-h">Objetos perdidos</h2><p class="m">${P2(b.ten)} de 24 encontrados, ${P2(b.dev)} devueltos. Cada objeto tiene dueño: llévaselo caminando por la ciudad y tu tren gana ${this.extra() ? 'más. Hoy va en ' + this.extra() + ' % extra.' : 'más para siempre.'}</p><div class="bo-o">${this.OBJ.map((o, i) => `<button data-o="${i}" class="c${this.CLASE(i)} ${b.dev >> i & 1 ? 'dev' : ''}" ${b.ten >> i & 1 ? '' : 'disabled'} aria-label="${b.ten >> i & 1 ? esc(o[0]) : 'Sin encontrar'}"><canvas width="120" height="120"></canvas><small>${b.ten >> i & 1 ? esc(o[0]) : '?'}</small></button>`).join('')}</div>`;
      $('#boW').textContent = fmt(Save.d.wallet) + ' pasajes'; this.TB = this.tablero(document, $('#boT')); $$('.bo-o canvas', h).forEach((c, i) => this.pintaObj(c.getContext('2d'), i, 120, !(b.ten >> i & 1)));
      $$('[data-j]', h).forEach(e => e.onclick = () => { const i = +e.dataset.j, c = COSTO[b.niv[i]]; if (!(c <= Save.d.wallet)) return; Save.d.wallet -= c; b.niv[i]++; this.ajusta(); Save.write(); if (this.S) this.guarda(); Snd.play('coin'); this.repinta(); });
      $$('[data-li]', h).forEach(e => e.onclick = () => { if (e.dataset.li === b.L && this.S) return; this.empieza(e.dataset.li); Snd.play('bell'); this.repinta(); });
      $$('[data-o]', h).forEach(e => e.onclick = () => this.ficha(+e.dataset.o));
      if ($('#boPip')) $('#boPip').onclick = () => this.ventana(); if ($('#boRad')) $('#boRad').onclick = () => { this.radio(!this.au); this.repinta(); }; if ($('#boAv')) $('#boAv').onclick = () => this.avisos();
    },
    repinta() { const s = $('#bols .scroll'), y = s.scrollTop; this.pantalla(); s.scrollTop = y; },
    ficha(i) {
      const o = this.OBJ[i], d = this.s().dev >> i & 1; UI.modal(`<div class="pag">${['Objeto perdido', 'Objeto raro', 'Objeto único'][this.CLASE(i)]}</div><h2>${esc(o[0])}</h2><canvas id="boF" width="300" height="300" class="bo-f"></canvas><p>${d ? '«<span>' + esc(o[3]) + '</span>»' : ''}</p><p class="m">${d ? 'Devuelto a ' + esc(o[1]) + ' en ' + esc(o[2]) + '.' : (/^los /.test(o[1]) ? 'Lo buscan ' : 'Lo busca ') + esc(o[1]) + (/^los /.test(o[1]) ? '. Viven' : '. Vive') + ' cerca de la estación ' + esc(o[2]) + '.'}</p><div class="row">${d ? '' : `<button class="btn pri" id="boD">Llevárselo</button>`}<button class="btn gh" id="boX">Cerrar</button></div>`);
      this.pintaObj($('#boF').getContext('2d'), i, 300); $('#boX').onclick = () => UI.close(); if ($('#boD')) $('#boD').onclick = () => { UI.close(); this.llevar(i); };
    },
    /* devolver: se llega a pie, en bici o en lo que haya, desde la estación vecina */
    llevar(i) {
      const o = this.OBJ[i]; let des = null; for (const l of NET.lines) { if (!/^(metro|tram|cable)$/.test(l.kind)) continue; const k = l.st.findIndex(s => s.name === o[2]); if (k >= 0) { des = (l.st[k + 1] || l.st[k - 1]).name; break; } } if (!des) return;
      const vuelve = () => { Game.stop(); Music.play('menu'); UI.stack = UI.stack.filter(s => s !== 'game' && s !== 'bols'); UI.cur = null; UI.show('bols', false); if (!UI.stack.length) UI.stack.push('cover'); };
      Game.start('mision', 'ir:' + des + '>' + o[2], { back: 'bols', onExit: vuelve, onEnd: r => { vuelve(); if (!r.win) return; const b = this.s(), g = this.PAGA[this.CLASE(i)], nu = !(b.dev >> i & 1); if (nu) { b.dev |= 1 << i; Save.d.wallet += g; this.ajusta(); Save.write(); if (this.S) this.guarda(); } Snd.play('win'); this.pantalla(); this.ficha(i); if (nu) UI.toast('Devuelto: +' + g + ' pasajes'); } });
      if (Game.st && Game.st.goal) { Game.st.goal.title = tr('Llévale esto a ' + o[1]) ; Game.st.goal.hint = tr(o[0]) + ' · ' + o[2]; }
    },
    /* ---------- el computador: la franja encima de todo ---------- */
    async ventana() {
      if (this.PW && !this.PW.closed) { this.PW.focus(); return; } const w0 = Math.min(760, screen.availWidth - 40); let w = null; try { if (window.documentPictureInPicture) w = await documentPictureInPicture.requestWindow({ width: w0, height: 176 }); } catch (e) { w = null; }
      if (!w) { try { w = window.open('', 'elmetrofranja', `popup,width=${w0},height=190,left=${Math.max(0, screen.availWidth - w0 - 20)},top=${screen.availHeight - 240}`); } catch (e) { w = null; } } if (!w) { UI.toast('El navegador no dejó abrir la ventana'); return; }
      const d = w.document; d.title = 'El Metro'; d.documentElement.className = document.documentElement.className + ' franja'; d.documentElement.lang = document.documentElement.lang; d.documentElement.style.cssText = document.documentElement.style.cssText; for (const s of $$('style')) d.head.appendChild(s.cloneNode(true)); d.body.className = document.body.className; d.body.innerHTML = '<div id="boT"></div>'; const T = this.tablero(d, d.getElementById('boT'), true); this.PW = w; d.addEventListener('keydown', e => this.tecla(e));
      w.addEventListener('pagehide', () => { T.fin(); this.PW = null; });
    },
    tecla(e) { if (e.repeat) return; if (e.key === ' ' || e.key === 'Enter' || e.key === '1') { e.preventDefault(); this.toca(1); } else if (e.key === '2' || e.key === 'Tab') { e.preventDefault(); this.toca(2); } },
    /* ---------- los controles del sistema: el tren suena y los botones de la música manejan el turno ---------- */
    pista() {
      const f = 11025, n = f * 8, b = new Uint8Array(44 + n), v = new DataView(b.buffer), tx = (o, s) => { for (let i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); }; tx(0, 'RIFF'); v.setUint32(4, 36 + n, true); tx(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, f, true); v.setUint32(28, f, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); tx(36, 'data'); v.setUint32(40, n, true); let a = 0, c = 0; const R = new RNG(1995);
      for (let i = 0; i < n; i++) { const t = i / f, u = t % 1; a += (R.f() * 2 - 1 - a) * .035; c += (a - c) * .2; let y = c * 1.5 * (1 + .25 * Math.sin(t / 8 * TAU)) + Math.sin(t * 70 * TAU) * .035; for (const g of [.1, .24]) if (u > g) y += Math.exp(-(u - g) * 42) * Math.sin((u - g) * 340 * TAU) * .17; b[44 + i] = clamp(128 + y * 110, 0, 255); } return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
    },
    radio(on) {
      if (!on) { if (this.au) { this.au.pause(); URL.revokeObjectURL(this.au.src); this.au = null; } const M = navigator.mediaSession; if (M) { M.metadata = null; M.playbackState = 'none'; for (const k of ['play', 'pause', 'nexttrack', 'previoustrack', 'stop']) try { M.setActionHandler(k, null); } catch (e) { /* no la tiene */ } } return; }
      if (!this.S || this.S[3] === 2) this.toca(1); const a = this.au = new Audio(this.pista()); a.loop = true; a.volume = .5; a.play().catch(() => { UI.toast('El navegador no dejó encender el sonido'); this.radio(false); this.repinta(); }); const M = navigator.mediaSession; if (!M) return;
      const H = { play: () => a.play(), pause: () => a.pause(), stop: () => this.radio(false), nexttrack: () => this.toca(1), previoustrack: () => this.toca(2) }; for (const k in H) try { M.setActionHandler(k, H[k]); } catch (e) { /* no la tiene */ } this.sistema();
    },
    /* el título de la pestaña, el globito del ícono y la carátula */
    sistema() {
      if (EM.headless || typeof document === 'undefined') return; const S = this.S, D = this.dice(), hay = !!S && S[3] !== 2; if (FR || document.hidden || this._tit) { document.title = hay && (FR || document.hidden) ? tr(S[3] === 1 ? 'Puertas abiertas: ' + D.t : D.t) : 'El Metro'; this._tit = hay && document.hidden; }
      if (navigator.setAppBadge) (hay && (S[3] === 1 || S[13]) && document.hidden ? navigator.setAppBadge(1) : navigator.clearAppBadge()).catch(() => { });
      const M = navigator.mediaSession; if (!this.au || !M || typeof MediaMetadata === 'undefined') return; const c = this._cv || (this._cv = mkCanvas(512, 512)); this.dibuja(c.getContext('2d'), 512, 512, S, this.line(), Date.now(), {}); const acc = S && S[3] === 1 ? tr('⏭ cierra las puertas') : S && S[13] ? '⏭ ' + tr(D.a) + ' · ⏮ ' + tr(D.b) : S && S[9] ? tr('⏭ vía libre') : tr(D.d);
      M.metadata = new MediaMetadata({ title: tr(S && S[3] === 1 ? 'Puertas abiertas: ' + D.t : D.t), artist: acc, album: 'El Metro · ' + this.line().name, artwork: [{ src: c.toDataURL('image/jpeg', .8), sizes: '512x512', type: 'image/jpeg' }] }); M.playbackState = this.au.paused ? 'paused' : 'playing'; try { if (S) M.setPositionState({ duration: S[5] / 1000, position: clamp((Date.now() - S[4]) / 1000, 0, S[5] / 1000), playbackRate: 1 }); } catch (e) { /* sin barra */ }
    },
    /* ---------- Android: el turno sigue en los avisos ---------- */
    avisos() { const b = this.s(); if (b.av) { b.av = 0; Save.write(); this.aNativo(); this.repinta(); return; } window.EMbolsillo = ok => { b.av = ok ? 1 : 0; Save.write(); if (ok && !this.S) this.empieza(); this.aNativo(); UI.toast(ok ? 'Listo. Sal del juego y el tren queda en tus avisos.' : 'Android no dio permiso para los avisos. Se cambia en los ajustes del teléfono.'); this.repinta(); }; try { AndroidBridge.bolsilloPermiso(); } catch (e) { window.EMbolsillo(false); } },
    aNativo() {
      if (!window.AndroidBridge || !AndroidBridge.bolsillo || !this.S) return; const l = this.line(), b = this.s(), t = x => tr(x); try { AndroidBridge.bolsillo(JSON.stringify({ on: !!b.av, id: this.id, s: this.S.join(','), t: this.T, l: t(l.name), c: l.color, n: l.st.map(s => s.name), e: this.EVT.map(q => q.map(t)), o: this.OBJ.map(q => t(q[0])),
        x: { abre: t('Puertas abiertas'), sube: t('Esperan'), cierra: t('Cerrar puertas'), ya: t('¡Cierra ya!'), corto: t('¡Ya!'), sig: t('Próxima estación'), libre: t('Vía libre'), patio: t('El tren está en el patio'), salir: t('Salir a la vía'), fin: t('Terminar'), r1: t('¡Justo!'), r2: t('De afán: alguien se quedó en el andén'), r3: t('Un poco tarde'), r4: t('Las puertas se cerraron solas'), r5: t('El auxiliar cerró justo a tiempo'), r6: t('Vía libre hasta la próxima estación'), r7: t('Apareció esto'), bordo: t('A bordo'), ritmo: t('Ritmo') } })); } catch (e) { EM.errors.push('avisos: ' + e.message); }
    },
    deNativo() { if (!window.AndroidBridge || !AndroidBridge.bolsilloEstado) return; try { const q = JSON.parse(AndroidBridge.bolsilloEstado() || 'null'); if (!q || !this.S || +q.id !== this.id) return; const S = q.s.split(',').map(Number); if (S.length === this.N && S.every(Number.isSafeInteger) && S[23] >= this.S[23]) { S[16] = this.S[16]; this.S = S; } if (q.fuera) { this.s().av = 0; Save.write(); } } catch (e) { EM.errors.push('avisos: ' + e.message); } }
  });
  if (EM.headless || typeof document === 'undefined') return;
  UI.onshow.bols = () => B.pantalla(); const sh0 = UI.show; UI.show = function (id) { const r = sh0.apply(this, arguments); if (id !== 'bols' && B.TB) { B.TB.fin(); B.TB = null; } return r; };
  const bo0 = Save.borrar; Save.borrar = function () { try { localStorage.removeItem(KB); } catch (e) { /* sin turno */ } B.S = null; B.id = 0; return bo0.apply(this, arguments); };
  const b0 = Menu.bind; Menu.bind = function () { const r = b0.apply(this, arguments), x = $('#boBack'), ref = $('#bModos') || $('#bPlay'); if (x) x.onclick = () => UI.back(); if (ref && !$('#bBols')) { const b = document.createElement('button'); b.className = 'parada'; b.id = 'bBols'; b.style.setProperty('--c', 'var(--lT)'); b.innerHTML = '<i></i><span><b>Turno de bolsillo</b><small>Un tren que sigue andando mientras haces otra cosa</small></span>'; ref.insertAdjacentElement('beforebegin', b); b.onclick = e => { Snd.init(); Snd.play('tap'); setTimeout(() => B.abrir(), this.tren(e.currentTarget)); }; } return r; };
  addEventListener('keydown', e => { if ((UI.cur === 'bols' && $('#modal').hidden && !/^(BUTTON|INPUT|SELECT|A)$/.test(e.target.tagName)) || FR) B.tecla(e); });
  addEventListener('storage', e => { if (e.key === KB && B.S) { const a = B.id; if (B.lee()) { if (a !== B.id) B.V_ = {}; B.cobra(); } } });
  const alDia = () => { if (!EM.ready || !Save.d) return; if (B.lee() || B.S) { B.deNativo(); B.tic(); B.cobra(document.visibilityState === 'visible'); B.guarda(); B.sistema(); } if (UI.cur === 'bols') B.repinta(); };
  /* mientras el turno vive en los avisos de Android, manda el servicio: aquí no se avanza ni se escribe */
  addEventListener('app:pausa', () => { if (B.S && B.s().av && window.AndroidBridge && AndroidBridge.bolsillo) { B.tic(); B.guarda(); B.afuera = true; } });
  addEventListener('app:sigue', () => { B.afuera = false; alDia(); }); document.addEventListener('visibilitychange', () => { if (B.S) { B.tic(); B.sistema(); } });
  setInterval(() => { if (EM.ready && B.S) B.tic(); if (EM.ready && UI.cur === 'cover' && B.S) { const s = $('#bBols small'), D = B.dice(); if (s) s.textContent = D.c && D.c !== 'ev' && D.c !== 'va' ? 'Puertas abiertas: ' + D.t : D.t; } }, 1000);
  /* la franja sola: los lanzadores del paquete para computador la abren con ?franja=1. No escribe la partida: solo el turno */
  if (FR) { document.documentElement.classList.add('franja'); Save.write = () => { }; }
  const t = setInterval(() => { if (!EM.ready) return; clearInterval(t); if (!FR) { alDia(); return; } if (EM.idioma) EM.idioma.pon(Save.d.lang || ''); if (!B.lee()) { B.LN = B.s().L; B.empieza(B.s().L); } document.documentElement.classList.add('franja'); /* el tema la borra al arrancar */ document.body.innerHTML = '<div id="boT"></div>'; UI.cur = 'franja'; B.tablero(document, $('#boT'), true); const w = Math.min(820, screen.availWidth - 20); try { resizeTo(w, 200 + outerHeight - innerHeight - 24); moveTo((screen.availLeft || 0) + screen.availWidth - w - 6, (screen.availTop || 0) + screen.availHeight - outerHeight); } catch (e) { /* el navegador decide */ } }, 60);
})();
