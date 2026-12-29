/* =====================================================================
   UN SOLO JUEGO, DOS MANERAS DE VER LA CIUDAD (5.0, el autor: «el tipo de mapa o gráficos se vuelva opcional»)
   - «Dibujada»: la ciudad de siempre, liviana. · «En 3D»: el mismo valle en volumen, con su luz y su sombra.
     Cambia solo cómo se ve en la Ciudad Libre y en los buses; la partida, la historia, el dinero y las misiones son los mismos.
     Se elige en la portada, en Ajustes y en la Pausa, y se cambia sin salir de la partida (settings.mapa).
   - «Limpia»: menos fichas arriba y el reto del día primero (settings.limpia). Era la firma de la otra edición; ahora es una opción.
   El código 3D va dentro del HTML, inerte (#codigo3d): no ocupa memoria hasta que se elige. Los sectores del valle se piden de
   valle/ al acercarse. Si esta copia no trae esa carpeta o el celular no puede, se sigue en la ciudad dibujada, y se dice.
   ===================================================================== */
(function () {
  const S = () => (Save.d && Save.d.settings) || {}, D3 = {}, pend = {};
  /* cada sector se entrega solo: EM3D("V100_150", {…}) */
  const E3 = window.EM3D = (k, d) => { D3[k] = d; };
  E3.pedir = u => {
    const k = String(u).split('?')[0].split('/').pop().replace(/\.json$/, '');
    return pend[k] || (pend[k] = new Promise(res => {
      const s = document.createElement('script'), fin = ok => { s.remove(); delete pend[k]; const d = D3[k]; delete D3[k]; res({ ok: ok && !!d, status: ok && d ? 200 : 404, json: () => Promise.resolve(d) }); };
      s.src = 'valle/' + encodeURIComponent(k) + '.js'; s.onload = () => fin(true); s.onerror = () => fin(false); document.head.appendChild(s);
    }));
  };
  let puede = null, carga = null, falla = '';
  const M = EM.mapa = {
    /* ¿este aparato puede con el 3D? */
    puede() { if (EM.headless || typeof document === 'undefined') return false; if (puede == null) { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); puede = !!g && !!document.getElementById('codigo3d'); const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { puede = false; } } return puede; },
    elegido() { return S().mapa === '3d' ? '3d' : 'dibujo'; },
    en3d() { return this.elegido() === '3d' && !falla && this.puede(); },
    listo() { return !!window.METRO3D; },
    /* enlaza los módulos en orden y arranca la capa 3D (src/3d/metro3d.js), una sola vez */
    cargar() {
      return carga || (carga = (async () => {
        const e = document.getElementById('codigo3d'), L = JSON.parse(e.textContent), U = {};
        for (const [r, s] of L) U[r] = URL.createObjectURL(new Blob([s.replace(/"@@([^"]+)"/g, (_, d) => JSON.stringify(U[d]))], { type: 'text/javascript' }));
        await import(U[L[L.length - 1][0]]); if (!window.METRO3D || METRO3D.error) throw new Error((window.METRO3D && METRO3D.error) || 'no arrancó');
      })().catch(e => { this.no(String((e && e.message) || e)); }));
    },
    /* no se pudo: la ciudad dibujada sigue, y la elección queda guardada para la próxima vez */
    no(m) { if (falla) return; falla = m; console.warn('La ciudad en 3D:', m); this.tapa(false); try { UI.toast(/^https?:$/.test(location.protocol) && navigator.onLine === false ? 'Sin internet para traer esta parte en 3D: sigues en la ciudad dibujada' : 'No se pudo abrir el 3D aquí: sigues en la ciudad dibujada'); } catch (e) { /* sin interfaz */ } this.pinta(); },
    poner(v) {
      if (v === '3d' && !this.puede()) { UI.toast('Este aparato no puede mostrar el 3D'); return; }
      if (v === '3d' && falla) { falla = ''; if (!window.METRO3D) carga = null; else if (METRO3D.reabrir) METRO3D.reabrir(); }
      if (v === '3d' && ((navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4))) UI.toast('En este aparato el 3D puede ir lento: si pasa, vuelve a la dibujada en la Pausa');
      S().mapa = v; Save.write(); this.pinta(); this._len = 0; if (v === '3d') { this.cargar(); if (this.aqui()) this.espera(); }
    },
    aqui() { return UI.cur === 'game' && !Game.duel && (Game.mode === EM.modes.libre || Game.mode === EM.modes.bus); },
    /* mientras el código 3D llega, el juego espera en pausa: la ciudad dibujada no se asoma antes */
    espera() {
      if (!this.en3d() || this.listo() || !this.aqui()) return; const st = Game.st, mia = !Game.paused; if (mia) Game.paused = true; this.tapa(true);
      this.cargar().then(() => { this.tapa(false); if (mia && Game.st === st && $('#modal').hidden) { Game.paused = false; Game.last = now(); } });
    },
    tapa(si) { let t = $('#tapa3d'); if (!si) { if (t) t.remove(); return; } if (t) return; t = document.createElement('div'); t.id = 'tapa3d'; t.setAttribute('role', 'status'); t.innerHTML = '<b>El valle en 3D</b><span>Preparando la ciudad…</span>'; $('#game').appendChild(t); },
    /* el selector: dos dibujos hechos por código, el plano y la maqueta */
    dibujos: {
      dibujo: '<svg viewBox="0 0 64 40" aria-hidden="true"><rect width="64" height="40" fill="#cfe0b4"/><path d="M0 29 64 13" stroke="#f1ece0" stroke-width="8"/><path d="M22 0 34 40" stroke="#f1ece0" stroke-width="6"/><path d="M0 9C16 13 14 2 30 0" stroke="#7fb7cf" stroke-width="5" fill="none"/><g fill="#c8643c" stroke="#141414" stroke-width="1.4"><path d="M4 14h11v8H4z"/><path d="M40 24h14v10H40z"/><path d="M42 3h10v8H42z"/></g><path d="M0 29 64 13" stroke="#1c5c9c" stroke-width="2"/></svg>',
      '3d': '<svg viewBox="0 0 64 40" aria-hidden="true"><rect width="64" height="40" fill="#bfe0ea"/><path d="M0 22 14 11 26 19 42 6 64 20V40H0z" fill="#7fa65c"/><path d="M0 34 64 25V40H0z" fill="#d9d2c0"/><g stroke="#141414" stroke-width="1.2" stroke-linejoin="round"><path d="M8 17 17 21V35L8 31z" fill="#c8643c"/><path d="M17 21 25 17V31L17 35z" fill="#8f3f22"/><path d="M8 17 16 13 25 17 17 21z" fill="#e9a27a"/><path d="M38 9 47 13V33L38 29z" fill="#f1ece0"/><path d="M47 13 55 9V29L47 33z" fill="#b9b09a"/><path d="M38 9 46 5 55 9 47 13z" fill="#fff"/></g></svg>'
    },
    selector() { const v = this.elegido(), b = (k, n, d) => `<button type="button" data-mapa="${k}" aria-pressed="${v === k}" class="${v === k ? 'on' : ''}">${this.dibujos[k]}<span><b>${n}</b><small>${d}</small></span></button>`; return `<div class="mapa-el" role="group" aria-label="Cómo se ve la ciudad">${b('dibujo', 'Dibujada', 'Liviana')}${b('3d', 'En 3D', 'Pide buen celular')}</div>`; },
    enlaza(raiz, luego) { for (const b of raiz.querySelectorAll('[data-mapa]')) b.onclick = () => { Snd.init(); Snd.play('tap'); this.poner(b.dataset.mapa); if (luego) luego(); }; },
    pinta() { const v = this.elegido(); for (const b of document.querySelectorAll('[data-mapa]')) { const on = b.dataset.mapa === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); } },
    /* si el 3D va muy lento un rato largo, se dice una vez y se explica cómo volver */
    vigila(dt) { if (this._len < 0 || !this.en3d() || !this.listo() || !this.aqui()) return; this._len = Game.ft > .09 ? (this._len || 0) + dt : 0; if (this._len > 15) { this._len = -1; UI.toast('El 3D va lento en este aparato. En la Pausa puedes pasar a la ciudad dibujada.'); } },
    limpia() {
      const si = !!S().limpia, reto = $('#bReto'), play = $('#cvMapa'); document.body.classList.toggle('limpia', si);
      if (reto && play) { if (this._sig === undefined) this._sig = reto.nextElementSibling; if (si) play.after(reto); else if (play.nextElementSibling === reto) reto.parentNode.insertBefore(reto, this._sig); } Menu.tren($('#bPlay'));
    }
  };
  if (EM.headless || typeof document === 'undefined') return;
  /* la dirección puede traer la elección: ?mapa=3d (la página vieja de El Metro 3D manda aquí) y ?interfaz=limpia */
  const deLaDireccion = () => { const q = new URLSearchParams(location.search), m = q.get('mapa'), i = q.get('interfaz'); if (m === '3d' || m === 'dibujo') S().mapa = m; if (i) S().limpia = i === 'limpia' ? 1 : 0; if (m || i) { Save.write(); try { history.replaceState(null, '', location.pathname); } catch (e) { /* file:// */ } } };
  const b0 = Menu.bind; Menu.bind = function () {
    const r = b0.apply(this, arguments); deLaDireccion();
    const pl = $('#bPlay'); if (pl && !$('#cvMapa')) { const d = document.createElement('div'); d.id = 'cvMapa'; d.innerHTML = M.selector(); pl.after(d); M.enlaza(d); }   /* debajo de «Ciudad Libre», que es donde se nota */
    M.limpia(); if (M.en3d()) setTimeout(() => M.cargar(), 250); return r;
  };
  const set0 = Menu.settings; Menu.settings = function () {
    const r = set0.apply(this, arguments), q = document.querySelector('#mBody .tg[data-q]'); if (!q || $('#sMapa')) return r; const d = document.createElement('div'); d.id = 'sMapa';
    d.innerHTML = `<div class="pag">Así se ve la ciudad (Ciudad Libre y buses)</div>${M.selector()}<div class="pag">Interfaz</div><div class="tg" id="sLimpia"><button data-v="0" class="${S().limpia ? '' : 'on'}">Completa</button><button data-v="1" class="${S().limpia ? 'on' : ''}">Limpia</button></div>`;
    q.previousElementSibling.before(d); M.enlaza(d); for (const b of d.querySelectorAll('#sLimpia button')) b.onclick = () => { S().limpia = +b.dataset.v; Save.write(); M.limpia(); for (const x of d.querySelectorAll('#sLimpia button')) x.classList.toggle('on', x === b); };
    return r;
  };
  const pa0 = Game.pause; Game.pause = function (on = !this.paused) {
    const r = pa0.call(this, on), x = $('#pzX'); if (!on || !x || !M.aqui() || $('#pzMapa')) return r; const d = document.createElement('div'); d.id = 'pzMapa'; d.innerHTML = '<div class="pag">Así se ve la ciudad</div>' + M.selector(); x.parentNode.after(d);
    for (const b of d.querySelectorAll('[data-mapa]')) b.onclick = () => { Snd.play('tap'); UI.close(); M.poner(b.dataset.mapa); }; return r;
  };
  setInterval(() => { if (!Game.paused) M.vigila(1); }, 1000);
  const s0 = Game.start; Game.start = function () { const r = s0.apply(this, arguments); M.espera(); return r; };
})();
