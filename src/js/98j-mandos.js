/* =====================================================================
   LOS MANDOS (6.0) · el puesto de mando de Ciudad Libre, en tres piezas que se entienden con el pulgar:
   - EL TIMÓN (izquierda): siempre se ve dónde está. Se arrastra desde cualquier punto de esa mitad; pasar el aro es correr, y una aguja en el
     aro señala la meta, así no hay que mirar el mapa.
   - LA PALANCA y EL BOTÓN (derecha): acelerar y frenar son una sola palanca, y el dedo pasa de una punta a la otra sin levantarse. El botón
     grande cambia de dibujo según lo que haya al lado: subir, hablar, abordar, bajarse.
   - LA RUEDA: lo demás, en una línea circular con una estación por herramienta. Se toca, o se mantiene, se arrastra y se suelta.
   Más: mandos de consola en todos los modos y menús, y todo se puede mover, agrandar o aclarar (Acomodar mandos).
   Guardado: settings.mando = { j, b, v: corrimientos en fracción de pantalla, t: tamaño, o: opacidad }.
   ===================================================================== */
(function () {
  if (EM.headless || typeof document === 'undefined' || typeof Libre === 'undefined') return;
  const s = (d, f) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="${f ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`, tr = x => EM.tr ? EM.tr(x) : x;
  const DIB = {
    accion: s('<path d="M8 12V5.5a1.6 1.6 0 013.2 0V11m0-6.500V4a1.600 1.600 0 013.200 0v7m0-4.500a1.600 1.600 0 013.200 0V15c0 4-2.600 6.500-6.200 6.500-3 0-4.500-1.400-6-4L3.700 14a1.600 1.600 0 012.700-1.700L8 14"/>'),
    hablar: s('<path d="M4 4.500h16v11H11l-5 4.500v-4.500H4z"/><path d="M8 8.500h8M8 11.700h5"/>'), abordar: s('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M12 3v8M8.500 14h.1M15.500 14h.1M8 17l-2 4M16 17l2 4"/>'),
    subir: s('<path d="M12 21V6M6 11.500L12 5l6 6.500"/><path d="M5 21h14"/>'), bajarse: s('<path d="M12 4v13M6 11.500L12 18l6-6.500"/><path d="M5 21h14"/>'), viajando: s('<path d="M7 4v9h8l2 7M7 13l-1.500 7M7 17h9"/>'), probar: s('<path d="M4 11h16a8 8 0 01-16 0zM8 7c0-2 2-1.500 2-3.500M13 7c0-2 2-1.500 2-3.500M8 21h8"/>'),
    mapa: s('<path d="M3 6l6-2.500 6 2.500 6-2.500V18l-6 2.500L9 18l-6 2.500zM9 3.500V18M15 6v14.500"/>'), mandos: s('<rect x="2.500" y="7" width="19" height="11" rx="5.500"/><path d="M7.500 10.200v4.600M5.200 12.500h4.600"/><circle cx="16" cy="11" r=".9" fill="currentColor"/><circle cx="18" cy="13.800" r=".9" fill="currentColor"/>'), bolsillo: s('<rect x="3" y="12" width="18" height="8" rx="2"/><path d="M8 12v8M13 12v8M3 7h18M3 3.500h8"/>')
  };
  const cual = t => /subir/i.test(t) ? 'subir' : /bajar/i.test(t) ? 'bajarse' : /abordar|recoger/i.test(t) ? 'abordar' : /hablar/i.test(t) ? 'hablar' : /viajando/i.test(t) ? 'viajando' : /probar|comer|comprar/i.test(t) ? 'probar' : 'accion';
  const M = EM.mandos = {
    DIB, R: 46,
    s() { const S = Save.d.settings; let m = S.mando; if (!m || typeof m !== 'object' || Array.isArray(m)) m = S.mando = {}; for (const k of ['j', 'b', 'v']) if (!Array.isArray(m[k]) || m[k].length !== 2 || !m[k].every(v => Math.abs(v) <= 1)) m[k] = [0, 0]; m.t = clamp(+m.t || 1, .8, 1.35); m.o = clamp(+m.o || 1, .35, 1); return m; },
    libre() { return UI.cur === 'game' && Game.st && (Game.mode === Libre || Game.mode === EM.modes.mision); },
    /* corre cada pieza lo que la persona pidió, sin dejar que se salga */
    pon() {
      const m = this.s(), g = $('#game'), jz = $('#lbJz'), joy = $('#lbJoy'), box = g && g.querySelector('.lbbtns'), col = $('#lbView'); if (!jz || !joy || !box) return; g.style.setProperty('--mt', m.t); g.style.setProperty('--mo', m.o); const W = g.clientWidth, H = g.clientHeight, r = jz.getBoundingClientRect(), G = g.getBoundingClientRect(), z = 62 * m.t, zur = document.body.classList.contains('zurdo');
      const bx = zur ? W - 82 * m.t : 82 * m.t, x = clamp(bx + m.j[0] * W, z, W - z), y = clamp(H - 92 * m.t + m.j[1] * H, z + 60, H - z); this.rep = [x - (r.left - G.left), y - (r.top - G.top)]; if (!this.toca) this.reposa();
      for (const [e, k] of [[box, 'b'], [col, 'v']]) { if (!e) continue; e.style.translate = `${m[k][0] * W}px ${m[k][1] * H}px`; const q = e.getBoundingClientRect(), dx = q.left < G.left + 4 ? G.left + 4 - q.left : q.right > G.right - 4 ? G.right - 4 - q.right : 0, dy = q.top < G.top + 50 ? G.top + 50 - q.top : q.bottom > G.bottom - 4 ? G.bottom - 4 - q.bottom : 0; if (dx || dy) e.style.translate = `${m[k][0] * W + dx}px ${m[k][1] * H + dy}px`; }
    },
    reposa() { const j = $('#lbJoy'); if (j && this.rep) { j.style.left = this.rep[0] + 'px'; j.style.top = this.rep[1] + 'px'; } },
    timon(st) {
      const jz = $('#lbJz'), joy = $('#lbJoy'); joy.classList.add('timon'); let m = ''; for (let i = 0; i < 24; i++) m += `<path d="M60 ${i % 6 ? 7 : 5}V${i % 6 ? 11 : 15}" transform="rotate(${i * 15} 60 60)"/>`;
      joy.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" class="f"/><circle cx="60" cy="60" r="56" class="a"/><g class="m">${m}</g><path class="n" d="M60 -7l11 16H49z" id="lbAg" style="display:none"/></svg>`); this.run = false; this.toca = false;
      if (!Save.d.pistas) Save.d.pistas = {}; if (!Save.d.pistas.timon) joy.insertAdjacentHTML('beforeend', '<small class="arr">arrastra</small>');
      let x0 = 0, y0 = 0; jz.addEventListener('pointerdown', e => { this.toca = true; x0 = e.clientX; y0 = e.clientY; const a = joy.querySelector('.arr'); if (a) { a.remove(); Save.d.pistas.timon = 1; } });
      jz.addEventListener('pointermove', e => { if (!this.toca || e.pointerId !== st._joyPid) return; const c = Math.hypot(e.clientX - x0, e.clientY - y0) > this.R * 1.5 && st.mode !== 'veh'; if (c === this.run) return; this.run = c; st.run = c; joy.classList.toggle('corre', c); if (c) vib(14); });
      const fin = () => { this.toca = false; if (this.run) { this.run = false; st.run = false; } joy.classList.remove('corre'); this.reposa(); }; jz.addEventListener('pointerup', fin); jz.addEventListener('pointercancel', fin); jz.addEventListener('lostpointercapture', fin);
    },
    /* la aguja: hacia la meta, girada como la cámara */
    aguja(st) {
      const e = $('#lbAg'); if (!e) return; const J = st.goal || st.job || st.guia, on = !!J && J.x != null && st.mode !== 'ride'; if (on !== this._ag) { this._ag = on; e.style.display = on ? '' : 'none'; } if (!on) return; const dx = J.x - st.x, dy = J.y - st.y; let a = Math.atan2(dy, dx);
      if (st.vista3 && st.vista3 !== 'cen3d') { const w = (st.cy || 0) + (st.cyo || 0); a = Math.atan2(-(dx * Math.cos(w) + dy * Math.sin(w)), -dx * Math.sin(w) + dy * Math.cos(w)); } const g = Math.round(a * 180 / Math.PI + 90); if (Math.abs(g - (this._gr || 0)) > 1 || !e.getAttribute('transform')) { this._gr = g; e.setAttribute('transform', `rotate(${g} 60 60)`); }
    },
    /* dos botones que son una palanca: el dedo pasa del uno al otro sin levantarse */
    palanca(st, up, dn) {
      if (!up || !dn) return; up.classList.add('pal', 'pu'); dn.classList.add('pal', 'pd'); const K = [[up, 'up'], [dn, 'down']]; let pid = null, k = '';
      for (const [b, q] of K) {
        b.addEventListener('pointerdown', e => { pid = e.pointerId; k = q; }); b.addEventListener('pointermove', e => { if (e.pointerId !== pid || dn.style.visibility === 'hidden') return; const a = up.getBoundingClientRect(), c = dn.getBoundingClientRect(), n = e.clientY < (a.bottom + c.top) / 2 ? 'up' : 'down'; if (n === k) return; k = n; vib(10); st.keys.up = n === 'up'; st.keys.down = n === 'down'; st.run = n === 'up'; if (n === 'down') st.acelFijo = false; up.classList.toggle('on', n === 'up'); dn.classList.toggle('on', n === 'down'); });
        const fin = e => { if (e.pointerId !== pid) return; pid = null; st.keys.up = st.keys.down = false; st.run = false; up.classList.remove('on'); dn.classList.remove('on'); }; b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin);
      }
    },
    boton(st) { const a = $('#lbAct'), sm = a && a.querySelector('small'); if (!sm) return; const c = cual(sm.textContent); if (a.dataset.d !== c || !a.querySelector('.ic')) { for (const n of [...a.childNodes]) if (n !== sm) n.remove(); const i = document.createElement('span'); i.className = 'ic'; i.innerHTML = DIB[c]; a.prepend(i); if (a.dataset.d && c !== 'accion' && c !== 'bajarse' && c !== 'viajando') vib(9); a.dataset.d = c; } const box = a.parentNode; box.classList.toggle('rueda', st.mode === 'veh'); },
    /* ---------- la rueda ---------- */
    cosas(st) {
      const col = $('#lbView'), L = []; for (const id of ['lbActHub', 'lbGuia', 'lbFoto', 'lbCam', 'lbFF', 'lbAyuda']) { const b = document.getElementById(id); if (!b || !col.contains(b) || b.style.display === 'none') continue; const sm = b.querySelector('small:not([hidden])'), i = b.querySelector('svg,img'); L.push({ t: id === 'lbFF' ? 'ritmo ' + (sm ? sm.textContent : '') : sm ? sm.textContent : b.title, d: b.title, i: i ? i.outerHTML : esc(b.textContent.slice(0, 2)), f: () => b.click() }); }
      L.splice(1, 0, { t: 'mapa', d: 'El mapa del valle', i: DIB.mapa, f: () => $('#lbMini').click() }); L.push({ t: 'mandos', d: 'Cómo se maneja y dónde va cada cosa', i: DIB.mandos, f: () => this.hoja() }); if (EM.bols) L.push({ t: 'bolsillo', d: 'Tu turno de bolsillo', i: DIB.bolsillo, f: () => { Libre.persist && Libre.persist(st); Game.exit(); EM.bols.abrir(); } }); return L;
    },
    rueda(st, ev) {
      this.cierra(); const L = this.cosas(st), g = $('#game'), W = g.clientWidth, H = g.clientHeight, R = Math.min(146, W / 2 - 44, H / 2 - 40), D = document.createElement('div'); D.id = 'rueda'; D.setAttribute('role', 'menu'); D.style.setProperty('--r', R + 'px');
      D.innerHTML = `<div class="ru-l"></div><div class="ru-c"><b>${esc(tr('Elige'))}</b><small></small></div>` + L.map((q, i) => { const a = i / L.length * TAU - Math.PI / 2; return `<button role="menuitem" data-i="${i}" style="left:calc(50% + ${(Math.cos(a) * R).toFixed(1)}px);top:calc(50% + ${(Math.sin(a) * R).toFixed(1)}px)" aria-label="${esc(tr(q.d || q.t))}">${q.i}<small>${esc(q.t)}</small></button>`; }).join(''); g.appendChild(D); this.RU = { D, L, i: -1, st }; Snd.play('whoosh'); vib(12);
      const B = $$('button', D), mira = i => { if (i === this.RU.i) return; this.RU.i = i; B.forEach((b, j) => b.classList.toggle('on', j === i)); D.querySelector('.ru-c b').textContent = i < 0 ? tr('Elige') : L[i].t; D.querySelector('.ru-c small').textContent = i < 0 || (L[i].d || '').toLowerCase() === L[i].t.toLowerCase() ? '' : L[i].d || ''; if (i >= 0) vib(6); }, elige = i => { this.cierra(); if (i >= 0) { Snd.play('tap'); L[i].f(); } }; this.RU.mira = mira; this.RU.elige = elige;
      B.forEach((b, i) => { b.onclick = e => { e.stopPropagation(); elige(i); }; b.onpointerenter = () => mira(i); }); D.addEventListener('click', () => this.cierra());
      if (ev) { const id = ev.pointerId, cerca = e => { let k = -1, m = 46; B.forEach((b, i) => { const r = b.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); if (d < m) { m = d; k = i; } }); return k; }, x0 = ev.clientX, y0 = ev.clientY; let fue = false; const mv = e => { if (e.pointerId !== id) return; if (Math.hypot(e.clientX - x0, e.clientY - y0) > 16) fue = true; if (fue) mira(cerca(e)); }, up = e => { if (e.pointerId !== id) return; removeEventListener('pointermove', mv, true); removeEventListener('pointerup', up, true); removeEventListener('pointercancel', up, true); if (fue && this.RU) elige(e.type === 'pointerup' ? cerca(e) : -1); }; addEventListener('pointermove', mv, true); addEventListener('pointerup', up, true); addEventListener('pointercancel', up, true); }
    },
    cierra() { if (this.RU) { this.RU.D.remove(); this.RU = null; return true; } return false; },
    /* ---------- cómo se maneja ---------- */
    hoja() {
      const F = { toque: ['Con los dedos', [['Timón', 'Arrastra desde cualquier punto de su mitad. Pasa el aro para correr'], ['Aguja amarilla', 'Señala la meta desde el aro del timón'], ['Botón grande', 'Hace lo que muestra su dibujo: subir, hablar, abordar'], ['Palanca', 'Arriba acelera, abajo frena. El dedo puede pasar de una punta a la otra'], ['Más', 'Tócalo, o mantenlo, arrastra hasta una herramienta y suelta'], ['La mitad de arriba', 'Arrastra para mirar y pellizca para acercar']]], teclas: ['Con el teclado', [['W A S D o flechas', 'Moverse, acelerar y frenar'], ['Mayús', 'Correr'], ['E o Entrar', 'El botón grande'], ['Espacio', 'Freno de mano, timbre o truco'], ['R', 'La rueda de herramientas'], ['M', 'El mapa'], ['V', 'Acelerador fijo'], ['F', 'Foto'], ['H', 'Pito'], ['+ y −', 'Acercar y alejar'], ['P o Esc', 'Pausa']]], control: ['Con un control', [['Palanca izquierda', 'Moverse. A fondo, correr'], ['A', 'El botón grande'], ['B', 'Freno de mano, timbre o truco'], ['X', 'La rueda de herramientas'], ['Y', 'El mapa'], ['Gatillos', 'Derecho acelera, izquierdo frena'], ['LB y RB', 'Alejar y acercar'], ['Start', 'Pausa'], ['En los menús', 'La cruceta se mueve, A entra y B vuelve']]] };
      const k0 = this.gp ? 'control' : matchMedia('(pointer:coarse)').matches ? 'toque' : 'teclas', juega = this.libre(); if (juega) Game.paused = true;
      UI.modal(`<div class="pag">Mandos</div><h2>Así se maneja</h2><div class="tg" id="maT">${Object.keys(F).map(k => `<button data-k="${k}">${F[k][0]}</button>`).join('')}</div><dl class="ma-l" id="maL"></dl><div class="row">${juega ? '<button class="btn pri" id="maA">Acomodar mandos</button>' : ''}<button class="btn gh" id="maX">Cerrar</button></div>`, () => { if (juega && UI.cur === 'game' && !M.ED) { Game.paused = false; Game.last = now(); } });
      const pinta = k => { $$('#maT button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); $('#maL').innerHTML = F[k][1].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join(''); }; $$('#maT button').forEach(b => b.onclick = () => pinta(b.dataset.k)); pinta(k0); $('#maX').onclick = () => UI.close(); if ($('#maA')) $('#maA').onclick = () => { this.ED = true; UI.close(); this.acomoda(); };
    },
    /* ---------- acomodar: se arrastra cada pieza a donde quede cómoda ---------- */
    acomoda() {
      const g = $('#game'), m = this.s(), D = document.createElement('div'); D.id = 'acom'; g.classList.add('acom'); D.innerHTML = `<div class="ac-p"><b>Arrastra cada pieza</b><label>Tamaño <input type="range" id="acT" min=".8" max="1.35" step=".05" value="${m.t}"></label><label>Opacidad <input type="range" id="acO" min=".35" max="1" step=".05" value="${m.o}"></label><div class="row"><button class="btn sm gh" id="acR">Como venía</button><button class="btn sm pri" id="acL">Listo</button></div></div>`; g.appendChild(D);
      $('#acT').oninput = e => { m.t = +e.target.value; this.pon(); }; $('#acO').oninput = e => { m.o = +e.target.value; this.pon(); }; $('#acR').onclick = () => { Object.assign(m, { j: [0, 0], b: [0, 0], v: [0, 0], t: 1, o: 1 }); $('#acT').value = 1; $('#acO').value = 1; this.pon(); };
      const P = () => [['j', $('#lbJoy')], ['b', g.querySelector('.lbbtns')], ['v', $('#lbView')]]; let q = null;
      D.addEventListener('pointerdown', e => { if (e.target.closest('.ac-p')) return; let b = null, md = 1e9; for (const [k, x] of P()) { const r = x.getBoundingClientRect(), dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom), d = Math.hypot(dx, dy); if (d < md) { md = d; b = k; } } if (md > 40) return; D.setPointerCapture(e.pointerId); q = { k: b, x: e.clientX, y: e.clientY, a: m[b].slice() }; vib(12); });
      D.addEventListener('pointermove', e => { if (!q) return; m[q.k] = [clamp(q.a[0] + (e.clientX - q.x) / g.clientWidth, -1, 1), clamp(q.a[1] + (e.clientY - q.y) / g.clientHeight, -1, 1)]; this.pon(); }); D.addEventListener('pointerup', () => { q = null; });
      this.finAcom = () => { this.ED = false; this.finAcom = null; D.remove(); g.classList.remove('acom'); Save.write(); Game.paused = false; Game.last = now(); }; $('#acL').onclick = this.finAcom;
    }
  };
  /* ---------- en Ciudad Libre ---------- */
  const mo0 = Libre.mount; Libre.mount = function (st, el) {
    const r = mo0.apply(this, arguments); try { M.RU = null; M._ag = null; M.timon(st); M.palanca(st, $('#lbUp'), $('#lbDown')); const box = el.querySelector('.lbbtns'); box.classList.add('mando'); $('#game').classList.add('enlibre'); const mas = $('#lbMas'); mas.onclick = null; mas.addEventListener('pointerdown', e => { e.preventDefault(); Snd.init(); if (!M.cierra()) M.rueda(st, e); }); mas.addEventListener('click', e => { if (e.detail === 0 && !M.cierra()) M.rueda(st); }); this.updCtl(st); M.pon(); requestAnimationFrame(() => M.pon()); } catch (e) { EM.errors.push('mandos: ' + e.message); } return r;
  };
  const up0 = Libre.updCtl; Libre.updCtl = function (st) { const r = up0.apply(this, arguments); if (Game.st === st) M.boton(st); return r; };
  const st0 = Libre.step; Libre.step = function (st) { const r = st0.apply(this, arguments); if (Game.st === st && !st.auto) M.aguja(st); return r; };
  const ke0 = Libre.key; Libre.key = function (st, k, down) { if (down && (k === 'r' || k === 'R')) { if (!M.cierra()) M.rueda(st); return; } if (M.RU && down) { const n = M.RU.L.length, d = { ArrowRight: 1, ArrowDown: 1, d: 1, s: 1, ArrowLeft: -1, ArrowUp: -1, a: -1, w: -1 }[k]; if (d) { M.RU.mira(((M.RU.i < 0 ? (d > 0 ? -1 : 0) : M.RU.i) + d + n) % n); return; } if (k === 'Enter' || k === ' ' || k === 'e') { M.RU.elige(M.RU.i); return; } } return ke0.call(this, st, k, down); };
  const sp0 = Game.stop; Game.stop = function () { M.cierra(); if (M.finAcom) M.finAcom(); const g = $('#game'); if (g) g.classList.remove('enlibre'); return sp0.apply(this, arguments); };
  const ba0 = UI.back; UI.back = function () { if (M.finAcom) { M.finAcom(); return true; } if (M.cierra()) return true; return ba0.apply(this, arguments); };
  addEventListener('resize', () => { if (M.libre()) M.pon(); });
  /* la palanca también en el bus */
  for (const id of ['bus']) { const m = EM.modes[id], a = m && m.mount; if (a) m.mount = function (st, el) { const r = a.apply(this, arguments); M.palanca(st, el.querySelector('.acc'), el.querySelector('.brk')); const b = el.querySelector('.lbbtns'); if (b) b.classList.add('mando', 'rueda'); return r; }; }
  /* en Ajustes, una puerta a esta hoja */
  const se0 = Menu.settings; Menu.settings = function () { const r = se0.apply(this, arguments), ok = $('#sOk'); if (ok) { const b = document.createElement('button'); b.className = 'btn'; b.style.width = '100%'; b.textContent = 'Mandos: así se maneja'; b.onclick = () => { ok.click(); M.hoja(); }; const h = $('#mBody h3'); if (h) h.insertAdjacentElement('beforebegin', b); } return r; };

  /* ---------- mandos de consola ---------- */
  const ant = {}, GEN = { 0: ' ', 1: 'h', 2: 'v', 3: 'c', 4: 'z', 5: 'g', 6: 'ArrowDown', 7: 'ArrowUp', 12: 'ArrowUp', 13: 'ArrowDown', 14: 'ArrowLeft', 15: 'ArrowRight' }; let raf = 0;
  const foco = (dx, dy) => { const R = $('#modal').hidden ? document.getElementById(UI.cur) : $('#modal'), V = document.getElementById('vin') || document.getElementById('anuncio') || R; if (!V) return; const L = $$('button,a[href],input,select', V).filter(e => !e.disabled && e.offsetWidth && e.checkVisibility()); if (!L.length) return; const a = L.includes(document.activeElement) ? document.activeElement : null; if (!a) { L[0].focus(); return; } const q = a.getBoundingClientRect(), cx = q.left + q.width / 2, cy = q.top + q.height / 2; let b = null, m = 1e9; for (const e of L) { if (e === a) continue; const r = e.getBoundingClientRect(), x = r.left + r.width / 2 - cx, y = r.top + r.height / 2 - cy, p = x * dx + y * dy, l = Math.abs(x * dy - y * dx); if (p < 6) continue; const d = p + l * 2.2; if (d < m) { m = d; b = e; } } if (b) { b.focus(); b.scrollIntoView({ block: 'nearest' }); } };
  const lee = () => {
    raf = 0; const P = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(p => p && p.connected); M.gp = !!P; if (!P) return; raf = requestAnimationFrame(lee); if (document.hidden) return; const ax = i => Math.abs(P.axes[i] || 0) < .22 ? 0 : P.axes[i], x = ax(0), y = ax(1), b = i => !!P.buttons[i] && (P.buttons[i].pressed || P.buttons[i].value > .35), cambia = (k, v) => { const c = !!ant[k] !== v; ant[k] = v; return c; }, baja = i => cambia('b' + i, b(i)) && b(i), st = Game.st, juega = UI.cur === 'game' && st && $('#modal').hidden && !document.getElementById('vin');
    if (juega) {
      if (baja(9)) { Game.pause(); return; } const m = Game.mode;
      if (M.libre()) {
        if (M.RU) { const n = M.RU.L.length, h = Math.hypot(x, y); if (h > .5) M.RU.mira((Math.round((Math.atan2(y, x) + Math.PI / 2) / TAU * n) + n) % n); if (baja(0)) { M.RU.elige(M.RU.i); return; } if (baja(1) || baja(2)) M.cierra(); return; }
        const h = Math.min(1, Math.hypot(x, y)); if (h || ant.joy) { st.joy = h ? { x, y, m: h } : { x: 0, y: 0, m: 0 }; ant.joy = h > 0; if (st.mode !== 'veh' && cambia('run', h > .93)) st.run = h > .93; } if (cambia('b7', b(7))) st.keys.up = b(7); if (cambia('b6', b(6))) st.keys.down = b(6); if (cambia('b1', b(1))) { st.keys.hb = st.hb = b(1); }
        if (cambia('b0', b(0))) { st.act = b(0) ? 1 : 0; if (b(0)) Libre.action.call(m, st); } if (baja(2)) M.rueda(st); if (baja(3)) m.key(st, 'm', true); if (baja(4) && m._zoom) m._zoom(1 / 1.35); if (baja(5) && m._zoom) m._zoom(1.35); if (baja(10)) m.key(st, 'v', true); if (baja(11)) m.key(st, 'h', true); return;
      }
      if (m.key) { for (const i in GEN) if (cambia('b' + i, b(i))) m.key(st, GEN[i], b(i)); for (const [k, v] of [['ArrowLeft', x < -.4], ['ArrowRight', x > .4], ['ArrowUp', y < -.5], ['ArrowDown', y > .5]]) if (cambia(k, v)) m.key(st, k, v); } return;
    }
    if (UI.cur === 'bols' && $('#modal').hidden && baja(2)) { EM.bols.toca(1); return; } for (const [i, dx, dy, v] of [[12, 0, -1, y < -.6], [13, 0, 1, y > .6], [14, -1, 0, x < -.6], [15, 1, 0, x > .6]]) if (cambia('n' + i, b(i) || v) && (b(i) || v)) foco(dx, dy); if (baja(0) && document.activeElement) document.activeElement.click(); if (baja(1)) UI.back();
  };
  addEventListener('gamepadconnected', () => { if (!raf) raf = requestAnimationFrame(lee); UI.toast('Control conectado'); });
})();
