/* =====================================================================
   EL PRIMER VIAJE (dic-2026, fase B) · el primer minuto enseña jugando, sin ventanas.
   La primera vez en Ciudad Libre (quien casi no ha jugado): 1) camina a la estación que marca la flecha, 2) súbete a un vehículo
   (bici EnCicla, moto, patineta…: el botón de abajo), 3) rueda 250 m. Cada paso se dice con un aviso corto y el mundo marca
   el destino; al terminar, 30 🎫 y queda guardado (Save.d.primerViaje). Se puede ignorar: nada se bloquea.
   ===================================================================== */
(function () {
  const L = EM.modes.libre, R = EM.mundoRPG; if (!L) return;
  const PASOS = [
    ['🚉 Primer viaje · 1 de 3: camina hasta la estación que marca la flecha', st => st._primV.dEst < 28],
    ['🚲 2 de 3: súbete a un vehículo (toca el botón de abajo junto a una bici EnCicla, una moto o una patineta)', st => st.mode === 'veh'],
    ['🛣️ 3 de 3: rueda 250 m por la ciudad', st => st._primV.km >= 250]
  ];
  const PV = EM.primerViaje = {
    toca() { return !Save.d.primerViaje && (Save.d.stats.games | 0) < 3; },
    terminar(st) { Save.d.primerViaje = 1; Save.d.wallet = (Save.d.wallet | 0) + 30; Save.write(); st._primV = null; if (typeof Snd !== 'undefined') Snd.play('win'); if (EM.jugo) EM.jugo.pop(st, '🎉 +30 🎫', 'g'); L.msg(st, '🎉 ¡Listo! Ya sabes moverte. Junto a cada estación, «jugar» abre sus modos: metro, cable, bus y más', 'g'); }
  };
  const mount0 = L.mount, step0 = L.step;
  L.mount = function (st) {
    const r = mount0.apply(this, arguments);
    if (!st.auto && !st.trama && !st.mis && !EM.headless && PV.toca()) {
      let best = null, bd = 1e9; for (const h of NET.stations) { const d = Math.hypot(h.x - st.x, h.y - st.y); if (d > 30 && d < bd) { bd = d; best = h; } }
      if (best) { st._primV = { paso: 0, est: best, dEst: bd, km: 0, t: 0 }; setTimeout(() => { if (st._primV) this.msg(st, PASOS[0][0] + ' (' + best.name + ')', 'b'); }, 1200); }
    }
    return r;
  };
  L.step = function (st, dt) {
    const r = step0.apply(this, arguments), P = st._primV; if (!P) return r;
    P.dEst = Math.hypot(P.est.x - st.x, P.est.y - st.y); const dd = P.lx == null ? 0 : Math.hypot(st.x - P.lx, st.y - P.ly); P.lx = st.x; P.ly = st.y; if (st.mode === 'veh' && dd < 30) P.km += dd;
    P.t += dt; if (P.t > 12) { P.t = 0; this.msg(st, PASOS[P.paso][0], 'b'); }
    if (PASOS[P.paso][1](st)) { P.paso++; P.t = 0; if (typeof Snd !== 'undefined') Snd.play('coin'); if (P.paso >= PASOS.length) PV.terminar(st); else this.msg(st, '✓ ' + PASOS[P.paso][0], 'g'); }
    return r;
  };
  /* la estación del paso 1: aro en el mapa y flecha en el borde si no se ve */
  if (R && R.draw2D) {
    const d20 = R.draw2D;
    R.draw2D = function (g, st, S, k, x0, y0, x1, y1) {
      const r = d20.apply(this, arguments), P = st && st._primV; if (!P || P.paso !== 0) return r;
      const e = P.est, t = performance.now() / 1000; g.save();
      if (e.x > x0 && e.x < x1 && e.y > y0 && e.y < y1) { const q = S(e.x, e.y), rr = 18 + 6 * Math.sin(t * 4); g.strokeStyle = '#F6C538'; g.lineWidth = 5; g.beginPath(); g.arc(q.x, q.y, rr, 0, TAU); g.stroke(); }
      else { const c = S(st.x, st.y), a = Math.atan2(e.y - st.y, e.x - st.x), W = (x1 - x0) * k, H = (y1 - y0) * k; g.translate(clamp(c.x + Math.cos(a) * 1e4, 46, W - 46), clamp(c.y + Math.sin(a) * 1e4, 110, H - 170)); g.rotate(a); g.fillStyle = '#F6C538'; g.strokeStyle = '#0F2238'; g.lineWidth = 3; g.beginPath(); g.moveTo(20, 0); g.lineTo(-10, -13); g.lineTo(-4, 0); g.lineTo(-10, 13); g.closePath(); g.fill(); g.stroke(); }
      g.restore(); return r;
    };
  }
})();
