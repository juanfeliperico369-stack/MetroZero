/* =====================================================================
   EL CALENDARIO REAL EN LA CIUDAD (dic-2026, fase B) · las fiestas de Mundo.fiestas() se vuelven juego en Ciudad Libre.
   Ese día aparecen ocho cosas para recoger cerca de ti (luces, buñuelos, velitas, flores o sellos de la ciclovía), con una
   flecha en el borde si no las ves. Cada una da 5 🎫; las ocho, 60 🎫 y un dato: lo que todos saben y lo que pocos saben.
   La ciclovía (domingos y festivos, de 7 a 13 h) se juega en bici, patineta, skate o patines.
   Una vez por día (Save.d.cal). Para probar otra fecha: ?fecha=2026-08-09T10:00. Nunca abre ventanas: todo es en el mundo.
   ===================================================================== */
(function () {
  const L = EM.modes.libre, R = EM.mundoRPG; if (!L || typeof Mundo === 'undefined' || !Mundo.fiestas) return;
  const EV = {
    feria: { n: 'Feria de las Flores', ico: '🌸', col: '#EB318E', obj: 'flores para la silleta', dato: ['En agosto los silleteros bajan de Santa Elena con sus silletas llenas de flores.', 'El primer Desfile de Silleteros fue en 1957; la silleta era una silla de madera con la que antes se cargaban personas y mercancía por las lomas.'] },
    velitas: { n: 'Noche de Velitas', ico: '🕯', col: '#F6C538', obj: 'velitas', dato: ['El 7 de diciembre se encienden velas y faroles en andenes y balcones.', 'Es la víspera de la fiesta de la Inmaculada Concepción, que la Iglesia proclamó como dogma en 1854.'] },
    novena: { n: 'Novena de aguinaldos', ico: '🍩', col: '#E38835', obj: 'buñuelos', dato: ['Del 16 al 24 de diciembre se reza la novena con buñuelos y natilla.', 'La novena la escribió fray Fernando de Jesús Larrea en el siglo XVIII; los gozos que se cantan los agregó después la madre María Ignacia.'] },
    alumbrados: { n: 'Alumbrados', ico: '✨', col: '#F6C538', obj: 'luces del alumbrado', dato: ['En diciembre el río y los barrios de Medellín se llenan de luces.', 'Los alumbrados que organiza EPM vienen de finales de los años sesenta; cada año cambian de tema y muchas figuras las arman artesanos de la ciudad durante meses.'] },
    ciclovia: { n: 'Ciclovía', ico: '🚲', col: '#59AB42', obj: 'sellos de la ciclovía', rueda: true, dato: ['Los domingos y festivos algunas vías se cierran para bicis, patines y peatones.', 'La ciclovía recreativa nació en Bogotá en 1974 y la idea se llevó a ciudades de todo el mundo.'] }
  };
  const ORDEN = ['feria', 'velitas', 'novena', 'alumbrados', 'ciclovia'], N = 8, PIEZA = 5, PREMIO = 60;
  const fecha = () => { const q = typeof location !== 'undefined' && /[?&]fecha=([0-9T:-]+)/.exec(location.search); const d = q ? new Date(q[1]) : new Date(); return isNaN(d) ? new Date() : d; };
  const dia = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  const C = EM.calendario = {
    EV, N, PIEZA, PREMIO,
    hoy(d = fecha()) {
      const F = new Set(Mundo.fiestas(d).map(f => f.k)), h = d.getHours();
      if (typeof domingoOFestivo === 'function' && domingoOFestivo(d) && h >= 7 && h < 13) F.add('ciclovia');
      const k = ORDEN.find(x => F.has(x)); return k ? Object.assign({ k }, EV[k]) : null;
    },
    datos() { return Save.d.cal || (Save.d.cal = { dia: '', k: '', hecho: 0 }); },
    /* ocho puntos en el suelo libre, a 50–240 m, repartidos alrededor */
    sembrar(st, ev) {
      const it = [], suelo = (x, y) => !(typeof VC !== 'undefined' && VC.on && VC.solid && VC.solid(x, y, 1.2));
      for (let i = 0, t = 0; it.length < N && t < 400; t++) { const a = (it.length / N) * TAU + h2(t, st.x | 0, 7) * .7, r = 50 + h2(t, st.y | 0, 11) * 190, x = st.x + Math.cos(a) * r, y = st.y + Math.sin(a) * r; if (suelo(x, y)) it.push({ x, y, ok: 0 }); i++; }
      return { k: ev.k, ev, it, got: 0 };
    },
    rueda(st) { const V = st.mode === 'veh' && st.veh && VEH[st.veh.kind]; return !!(V && (V.ciclo || st.veh.kind === 'bici')); }
  };
  if (!L) return;
  const mount0 = L.mount, step0 = L.step;
  L.mount = function (st) {
    const r = mount0.apply(this, arguments);
    try {
      if (st.auto || st.trama || st.mis || EM.headless) return r;
      const ev = C.hoy(), D = C.datos(), hoy = dia(fecha()); if (!ev || (D.dia === hoy && D.k === ev.k && D.hecho)) return r;
      st._cal = C.sembrar(st, ev);
      this.msg(st, ev.ico + ' Hoy es ' + ev.n + ': recoge ' + N + ' ' + ev.obj + (ev.rueda ? ' rodando (bici, patineta, skate o patines)' : '') + '. La flecha te guía', 'b');
    } catch (e) { EM.errors.push('calendario: ' + e.message); }
    return r;
  };
  L.step = function (st, dt) {
    const r = step0.apply(this, arguments), K = st._cal; if (!K || K.got >= N) return r;
    const rad = st.mode === 'veh' ? 7 : 4.5;
    for (const p of K.it) {
      if (p.ok || Math.abs(p.x - st.x) > rad || Math.abs(p.y - st.y) > rad) continue;
      if (K.ev.rueda && !C.rueda(st)) { if (!st._calAviso) { st._calAviso = 1; this.msg(st, '🚲 Los sellos de la ciclovía se ganan rodando: toma una EnCicla', 'y'); } continue; }
      p.ok = 1; K.got++; Save.d.wallet = (Save.d.wallet | 0) + PIEZA; if (EM.jugo) EM.jugo.pop(st, K.ev.ico + ' ' + K.got + '/' + N, 'y'); if (typeof Snd !== 'undefined') Snd.play('coin');
      if (K.got >= N) {
        const D = C.datos(); D.dia = dia(fecha()); D.k = K.k; D.hecho = 1; Save.d.wallet += PREMIO; Save.write();
        if (typeof Snd !== 'undefined') Snd.play('win'); if (EM.jugo) EM.jugo.pop(st, '🎉 +' + PREMIO + ' 🎫', 'g');
        this.msg(st, '🎉 ' + K.ev.n + ' completa. ' + K.ev.dato[0] + ' Lo que pocos saben: ' + K.ev.dato[1], 'g');
      }
    }
    return r;
  };
  /* dibujo: 2D (círculos con su ícono y flecha al más cercano fuera de pantalla) y 3D (faros de color que giran) */
  if (R && R.draw2D) {
    const d20 = R.draw2D;
    R.draw2D = function (g, st, S, k, x0, y0, x1, y1) {
      const r = d20.apply(this, arguments), K = st && st._cal; if (!K || K.got >= N) return r;
      const t = performance.now() / 1000; let cerca = null, dc = 1e9;
      g.save();
      for (const p of K.it) {
        if (p.ok) continue; const d = Math.hypot(p.x - st.x, p.y - st.y); if (d < dc) { dc = d; cerca = p; }
        if (p.x < x0 - 10 || p.x > x1 + 10 || p.y < y0 - 10 || p.y > y1 + 10) continue;
        const q = S(p.x, p.y), rr = Math.max(11, 3 * k) * (1 + .12 * Math.sin(t * 4 + p.x));
        g.globalAlpha = .35; g.fillStyle = K.ev.col; g.beginPath(); g.arc(q.x, q.y, rr * 1.8, 0, TAU); g.fill();
        g.globalAlpha = 1; g.beginPath(); g.arc(q.x, q.y, rr, 0, TAU); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
        g.font = Math.round(rr * 1.2) + 'px Cuerpo, Senales, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(K.ev.ico, q.x, q.y + 1);
      }
      if (cerca && (cerca.x < x0 || cerca.x > x1 || cerca.y < y0 || cerca.y > y1)) {
        const c = S(st.x, st.y), a = Math.atan2(cerca.y - st.y, cerca.x - st.x), W = (x1 - x0) * k, H = (y1 - y0) * k, m = 46;
        const tx = clamp(c.x + Math.cos(a) * 1e4, m, W - m), ty = clamp(c.y + Math.sin(a) * 1e4, m + 60, H - m - 120);
        g.translate(tx, ty); g.rotate(a); g.fillStyle = K.ev.col; g.strokeStyle = '#fff'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(18, 0); g.lineTo(-10, -12); g.lineTo(-4, 0); g.lineTo(-10, 12); g.closePath(); g.fill(); g.stroke();
        g.rotate(-a); g.fillStyle = '#fff'; g.font = '700 11px Cuerpo, Senales, sans-serif'; g.textAlign = 'center'; g.fillText(Math.round(dc) + ' m', 0, 26);
      }
      g.restore(); return r;
    };
  }
  if (R && R.draw3D) {
    const d30 = R.draw3D;
    R.draw3D = function (G, st) {
      const r = d30.apply(this, arguments), K = st && st._cal; if (!K || K.got >= N) return r;
      const c = [parseInt(K.ev.col.slice(1, 3), 16) / 255, parseInt(K.ev.col.slice(3, 5), 16) / 255, parseInt(K.ev.col.slice(5, 7), 16) / 255], t = performance.now() / 1000;
      for (const p of K.it) { if (p.ok || Math.abs(p.x - st.x) > 300 || Math.abs(p.y - st.y) > 300) continue; const z = MAP.elevM(p.x, p.y), b = .3 * Math.sin(t * 3 + p.x); G.box(p.x, z + .2, p.y, 0, .25, .25, 1.4 + b, [1, 1, 1]); G.box(p.x, z + 1.7 + b, p.y, t * 1.5 + p.y, 1.1, 1.1, 1.1, c); }
      return r;
    };
  }
})();
