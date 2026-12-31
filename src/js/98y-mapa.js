/* =====================================================================
   UN SOLO MAPA Y LA INTERFAZ LIMPIA
   Desde la 7.0.0 la ciudad es una sola (21z-volumen.js y 97g-una-ciudad.js): ya no se elige entre «Dibujada» y «En 3D». Una partida
   que traía el 3D elegido abre igual, con lo suyo; la elección vieja se olvida.
   «Limpia»: menos fichas arriba y el reto del día primero (settings.limpia, Ajustes).
   ===================================================================== */
(function () {
  const S = () => (Save.d && Save.d.settings) || {};
  const M = EM.mapa = {
    limpia() {
      const si = !!S().limpia, reto = $('#bReto'), play = $('#bPlay'); document.body.classList.toggle('limpia', si);
      if (reto && play) { if (this._sig === undefined) this._sig = reto.nextElementSibling; if (si) play.after(reto); else if (play.nextElementSibling === reto) reto.parentNode.insertBefore(reto, this._sig); } Menu.tren(play);
    }
  };
  if (EM.headless || typeof document === 'undefined') return;
  /* la dirección puede traer ?interfaz=limpia; ?mapa= es de antes y solo se limpia */
  const deLaDireccion = () => { const q = new URLSearchParams(location.search), i = q.get('interfaz'), v = S().mapa !== undefined; if (i) S().limpia = i === 'limpia' ? 1 : 0; delete S().mapa; if (i || v) Save.write(); if (i || q.get('mapa')) try { history.replaceState(null, '', location.pathname); } catch (e) { /* file:// */ } };
  const b0 = Menu.bind; Menu.bind = function () { const r = b0.apply(this, arguments); deLaDireccion(); M.limpia(); return r; };
  const set0 = Menu.settings; Menu.settings = function () {
    const r = set0.apply(this, arguments), q = document.querySelector('#mBody .tg[data-q]'); if (!q || $('#sLimpia')) return r; const d = document.createElement('div');
    d.innerHTML = `<div class="pag">Interfaz</div><div class="tg" id="sLimpia"><button data-v="0" class="${S().limpia ? '' : 'on'}">Completa</button><button data-v="1" class="${S().limpia ? 'on' : ''}">Limpia</button></div>`;
    q.previousElementSibling.before(d); for (const b of d.querySelectorAll('#sLimpia button')) b.onclick = () => { S().limpia = +b.dataset.v; Save.write(); M.limpia(); for (const x of d.querySelectorAll('#sLimpia button')) x.classList.toggle('on', x === b); };
    return r;
  };
})();
