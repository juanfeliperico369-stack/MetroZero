/* =====================================================================
   EL NEGOCIO (4.0) · un solo juego, cuatro canales. Lo decide window.EM_CANAL (node tools/build.mjs --canal X) o el puente nativo.
   - web      La página oficial: gratis, todos los modos abiertos y «Abrir todo» sin pagar. Anuncio por nivel, donaciones y descargas.
   - android / ios   Gratis: se abre jugando. Vende piezas sueltas y la versión desbloqueada (US$ 3, una vez, sin anuncios).
   - premium  La versión completa de Steam, Epic, Microsoft y Amazon: todo abierto y sin anuncios.
   Reglas que el código hace cumplir:
   - Nada se vende que no se pueda ganar jugando (cada pieza tiene su nivel en la campaña y su precio en pasajes).
   - Un anuncio por nivel de la campaña y una sola vez: cien en toda la vida de la partida. Sale al TERMINAR el nivel, se puede cerrar
     y nunca corta una partida.
   - Sin cuentas y sin servidores: la compra queda en el guardado y en la tienda (se restaura desde la tienda).
   El puente nativo (AndroidBridge / iOS) ofrece: tienda() → JSON {compras, anuncios, precios}, comprar(sku), restaurar(), anuncio(),
   abrir(url). Responde con window.EMcompra(sku, ok) y window.EManuncio(ok). Sin puente, no se cobra nada ni se muestra el precio.
   Guardado: Save.d.neg = { plus, abrir, ads: {nivel: 1}, apoyo }.
   ===================================================================== */
(function () {
  const PU = () => window.AndroidBridge || window.PuenteNativo || null, E = typeof ENLACES !== 'undefined' ? ENLACES : { donar: [], tiendas: [], descargas: [], juegos: [], precios: { todo: 3, pieza: .49, grande: .99, apoyo: [] } };
  let info = null, espera = {}, fin = null;
  const N = EM.negocio = {
    MAX_ANUNCIOS: 100,
    canal() { const c = window.EM_CANAL; return c === 'premium' || c === 'android' || c === 'ios' ? c : PU() ? 'android' : 'web'; },
    s() { const d = Save.d; if (!d.neg || typeof d.neg !== 'object') d.neg = {}; const n = d.neg; if (!n.ads || typeof n.ads !== 'object' || Array.isArray(n.ads)) n.ads = {}; return n; },
    puente() { if (info) return info; info = { compras: false, anuncios: false, precios: {} }; try { const p = PU(); if (p && p.tienda) info = Object.assign(info, JSON.parse(p.tienda())); } catch (e) { /* sin tienda */ } return info; },
    completa() { return this.canal() === 'premium' || !!(Save.d && this.s().plus); },
    /* todas las piezas y los niveles abiertos */
    todoAbierto() { return !!Save.d && (this.completa() || (this.canal() === 'web' && !!this.s().abrir)); },
    /* todos los modos sueltos abiertos: la web, la versión completa y quien ya jugaba antes de la 4.0 */
    modosAbiertos() { return EM.headless || this.canal() === 'web' || this.completa() || !!(Save.d.cos && Save.d.cos.vet); },
    modoAbierto(m) { return this.modosAbiertos() || !EM.campana || EM.campana.modoAbierto(m); },
    sku(id) { return id === 'todo' || /^apoyo/.test(id) ? id : 'pz_' + id; },
    usd(id) { return id === 'todo' ? E.precios.todo : /^apoyo/.test(id) ? E.precios.apoyo[+id.slice(6)] : /^(lib|tem|tit)/.test(id) ? E.precios.grande : E.precios.pieza; },
    precioTxt(id) { const p = this.puente().precios[this.sku(id)]; return p || 'US$ ' + this.usd(id).toFixed(2); },
    vende(id) { return (this.canal() === 'android' || this.canal() === 'ios') && this.puente().compras && !(id === 'todo' && this.completa()); },
    /* 5.1 · ¿hay algo que mostrar en la pantalla de apoyo? Lo que todavía no está conectado no se ofrece */
    hay() { return this.canal() === 'web' ? true : this.completa() || this.puente().compras; },
    donar() { return E.donar.filter(d => d.url); },
    /* si la tienda del teléfono dice qué compras tiene la persona, manda ella y no la marca del guardado */
    revisa() { const p = this.puente(); if (p.compras && Array.isArray(p.tengo) && this.canal() !== 'web') { const t = p.tengo.includes('todo') ? 1 : 0; if ((this.s().plus | 0) !== t) { this.s().plus = t; Save.write(); } for (const k of p.tengo) if (/^pz_/.test(k)) EM.coleccion.dar(k.slice(3)); } },
    comprar(id, cb) { if (!this.vende(id)) { UI.toast('La tienda no está disponible en esta versión'); return; } espera[this.sku(id)] = cb || null; try { PU().comprar(this.sku(id)); } catch (e) { UI.toast('No se pudo abrir la tienda'); } },
    entregar(sku) {
      if (sku === 'todo') { this.s().plus = 1; Save.write(); Snd.play('win'); UI.toast('Versión desbloqueada: todo es tuyo, sin anuncios'); }
      else if (/^pz_/.test(sku)) { EM.coleccion.dar(sku.slice(3)); Snd.play('star'); const d = EM.coleccion.dato(sku.slice(3)); if (d) UI.toast('Nueva pieza: ' + d[0]); }
      else if (/^apoyo/.test(sku)) { this.s().apoyo = (this.s().apoyo | 0) + 1; Save.write(); Snd.play('win'); UI.toast('Gracias. De verdad.'); }
      const cb = espera[sku]; espera[sku] = null; if (cb) cb(); else UI.refresh();
    },
    /* un anuncio por nivel: al terminar, una vez, y nunca en la versión completa */
    leToca(n) { return !this.completa() && !this.s().ads[n] && Object.keys(this.s().ads).length < this.MAX_ANUNCIOS; },
    anuncio(n, cb) {
      if (EM.headless || !this.leToca(n)) { cb(); return; } this.s().ads[n] = 1; Save.write(); let ya = false; const sigue = () => { if (ya) return; ya = true; clearTimeout(t); fin = null; cb(); };
      let t = 0; const casa = () => { fin = null; clearTimeout(t); if (!ya) this.casa(n, sigue); };
      if (this.puente().anuncios) { fin = ok => ok ? sigue() : casa(); t = setTimeout(casa, 4000); try { PU().anuncio(); } catch (e) { casa(); } } else casa();
    },
    /* el anuncio de la casa: ocupa el lugar mientras no haya red de anuncios (o no haya internet). Es del propio juego: no sale a ninguna parte solo */
    casa(n, cb) {
      const abre = (E.juegos || []).filter(j => j.url).map(j => ({ t: j.n, d: j.d, b: 'Conocerlo', f: () => this.ir(j.url) }));
      const L = [{ t: 'La colección', d: 'Cien piezas. Cada una tiene su cuento.', b: 'Mirarla después', f: null }, ...abre]; if (this.vende('todo')) L.push({ t: 'Todo, de una vez', d: 'La versión desbloqueada: sin anuncios, para siempre.', b: this.precioTxt('todo'), f: () => this.comprar('todo') }); else L.push({ t: 'Este juego es de una sola persona', d: 'Si te está gustando, cuéntaselo a alguien. Es el mejor apoyo.', b: 'Compartir', f: () => this.compartir() });
      const a = L[n % L.length], D = document.createElement('div'); D.id = 'anuncio'; D.innerHTML = `<div class="an-in"><small>Anuncio</small><canvas width="640" height="420"></canvas><h2>${esc(a.t)}</h2><p>${esc(a.d)}</p><div class="row">${a.f ? `<button class="btn pri" id="anI">${esc(a.b)}</button>` : ''}<button class="btn gh" id="anX" disabled>Seguir (3)</button></div></div>`;
      document.body.appendChild(D); if (EM.comic) EM.comic.escena(D.querySelector('canvas'), ['valle', 'bici', 'noche', 'calle', 'tren'][n % 5], n % 10, n); let s = 3; const x = D.querySelector('#anX'), iv = setInterval(() => { s--; x.textContent = s > 0 ? 'Seguir (' + s + ')' : 'Seguir'; if (s <= 0) { clearInterval(iv); x.disabled = false; } }, 1000);
      x.onclick = () => { clearInterval(iv); D.remove(); cb(); }; const i = D.querySelector('#anI'); if (i) i.onclick = a.f;
    },
    ir(url) { if (!url) return; const p = PU(); try { if (p && p.abrir) { p.abrir(url); return; } } catch (e) { /* cae al navegador */ } window.open(url, '_blank', 'noopener'); },
    compartir() { const t = 'El Metro: un juego sobre Medellín, sin internet. ' + E.web, p = PU(); try { if (p && p.share) { p.share(t); return; } if (navigator.share) { navigator.share({ title: 'El Metro', text: t }).catch(() => { }); return; } } catch (e) { /* copia */ } if (navigator.clipboard) navigator.clipboard.writeText(t).then(() => UI.toast('Copiado')).catch(() => { }); },
    /* ---------- la pantalla: tienda en los celulares; apoyo, descargas y dónde jugar en la página ---------- */
    tienda() {
      UI.show('apoyo'); const web = this.canal() === 'web', S = this.s(), v = this.vende('todo'), http = /^https?:$/.test(location.protocol);
      const bt = (t, url, k) => `<button class="btn sm" ${url ? '' : 'disabled'} data-ir="${k}">${esc(t)}${url ? '' : ' · Muy pronto'}</button>`;
      let h = `<div class="cabeza"><h1>${web ? (this.donar().length ? 'Apóyanos' : 'Descargas y más') : 'Tienda'}</h1><p class="m">Un juego hecho en Medellín, sin cuentas y sin internet. Tu partida es tuya.</p></div>`;
      if (this.completa()) h += `<div class="boxed vineta"><h2>Versión completa</h2><p class="m">Todo es tuyo y no hay anuncios. Sigue la historia a tu ritmo o salta a donde quieras. Gracias.</p></div>`;
      else if (web) h += `<div class="boxed vineta"><h2>Todo abierto, gratis</h2><p class="m">En la página puedes ganarte las cien piezas jugando o abrirlas de una vez, junto con los cien niveles.</p><button class="btn ${S.abrir ? 'gh' : 'pri'}" id="tiAb">${S.abrir ? 'Volver a ganármelo jugando' : 'Abrir todo'}</button></div>`;
      else h += `<div class="boxed vineta"><h2>Versión desbloqueada</h2><p class="m">Todas las piezas, todas las temporadas y todos los niveles, para siempre y sin anuncios. Un solo pago.</p>${v ? `<button class="btn pri" id="tiTodo">Desbloquear · ${this.precioTxt('todo')}</button> <button class="btn sm gh" id="tiRes">Restaurar compras</button>` : '<p class="pag">La tienda se abre cuando el juego se instala desde Google Play o la App Store.</p>'}<p class="m">Lo mismo se gana jugando: cada nivel entrega una pieza.</p></div>`;
      if (v && E.precios.apoyo.length) h += `<h3>Apoyar sin comprar nada</h3><div class="row">${E.precios.apoyo.map((p, i) => `<button class="btn sm" data-ap="${i}">${this.precioTxt('apoyo_' + i)}</button>`).join('')}</div>`;
      if (web) {
        h += `<h3>Apoyar</h3><div class="row">${E.donar.map((d, i) => d.url ? bt(d.n, d.url, 'donar.' + i) : '').join('')}<button class="btn sm gh" id="tiCo">Contarle a alguien</button></div>`;
        if (http) h += `<h3>Descargar para tu computador</h3><p class="m">El juego completo, gratis y sin internet, con la ciudad en 3D.</p><div class="row">${E.descargas.map(d => `<a class="btn sm" href="${d.f}" download>${esc(d.n)}</a>`).join('')}</div>`;
        if (E.tiendas.some(t => t.url)) h += `<h3>Dónde jugar</h3><p class="m">Comprarlo en una tienda es otra forma de apoyarlo.</p><div class="tiendas">${E.tiendas.map((t, i) => t.url ? `<button data-ir="tiendas.${i}"><b>${esc(t.n)}</b><small>${esc(t.d)}</small></button>` : '').join('')}</div>`;
      }
      h += `<h3>Más juegos del valle</h3><div class="tiendas">${E.juegos.map((t, i) => `<button data-ir="juegos.${i}"><b>${esc(t.n)}</b><small>${esc(t.d)}</small></button>`).join('')}</div><p class="pag" style="margin-top:16px">Un anuncio corto al terminar cada nivel nuevo de la campaña: cien en total, y ninguno en el resto del juego.</p>`;
      $('#apBody').innerHTML = h;
      $$('#apBody [data-ir]').forEach(b => b.onclick = () => { const [k, i] = b.dataset.ir.split('.'); this.ir(E[k][+i].url); }); $$('#apBody [data-ap]').forEach(b => b.onclick = () => this.comprar('apoyo_' + b.dataset.ap));
      const q = (id, f) => { const e = $(id); if (e) e.onclick = f; }; q('#tiTodo', () => this.comprar('todo', () => this.tienda())); q('#tiRes', () => { try { PU().restaurar(); } catch (e) { /* sin tienda */ } }); q('#tiCo', () => this.compartir());
      q('#tiAb', () => { S.abrir = S.abrir ? 0 : 1; Save.write(); EM.coleccion.aplicar(); Snd.play('ok'); this.tienda(); });
    }
  };
  window.EMcompra = (sku, ok) => { if (ok) N.entregar(String(sku)); else { espera[sku] = null; } };
  window.EManuncio = ok => { const f = fin; fin = null; if (f) f(!!ok); };
  const b0 = Menu.bind; Menu.bind = function () { const r = b0.apply(this, arguments), x = $('#apBack'); if (x) x.onclick = () => UI.back(); return r; };
})();
