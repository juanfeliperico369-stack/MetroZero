/* El Metro 3D · la física del valle (B1 de EnCicla 3D, desde el principio). En la Ciudad Libre 3D y en el Bus 3D se choca con lo que
   se ve: las fachadas, los zócalos de las piezas y las rejas del valle, a la altura a la que vas, y el agua sin puente.
   El Metro ya trae su manejo entero (el de Juega EnCicla adaptado: el choque que desliza, el desatascador, la asistencia de
   carril y de paredes, los niveles de los puentes y los deprimidos): todo eso pregunta a una sola función, VC.solid(x, y, r)
   («¿este punto está ocupado?»), y a VC.agarre(x, y) («¿es vía?»). Aquí, solo mientras se mueve el jugador y el valle de ese
   punto está armado, esas dos preguntas las contesta el valle:
   - VC.solid: el resolver de Run City (MundoOrbe.resolver) a la altura a la que vas, con el radio que pide El Metro (los
     vehículos preguntan por su contorno, a radio 0: aquí, 12 cm), y el agua del valle sin puente encima.
   - VC.agarre: 1 en la vía del valle (y en sus ciclorrutas), 0,7 fuera de ella (andén, plaza o pasto).
   Lo demás de El Metro (los carros, la gente, los buses de ruta y la gente con nombre) sigue con su ciudad de siempre: van por
   sus carriles y sus andenes, que son los del valle. Así nada de la simulación cambia.
   Encima va el muro de pendiente de Run City (motor 5.9.0, fisica/seguridad.js), como en EnCicla 3D: fuera de la vía, una
   ladera más empinada que el tope del vehículo es una pared (70 % o el del vehículo, si es mayor). Siempre se puede bajar.
   Y si al llegar a un punto (al empezar, al bajarte del tren, con 🆘 o con «Ir aquí» del mapa) quedas dentro de una fachada del
   valle, sales al punto libre más cercano: lo hacía El Metro con su ciudad al ponerte en un punto (Libre.libre). */
import { muroDePendiente, pendienteMaxima } from './valle/motor/src/fisica/seguridad.js';
import { aValle, aMetro } from './mundo3d.js';
import { enVia } from './actores.js';

/* el tope de pendiente fuera de la vía con los nombres de Run City */
const ID_RC = { walk: 'foot', bici: 'bike', scooter: 'escooter', monopatin: 'long', skate: 'skate', patines: 'inline', moto: 'moto', taxi: 'auto', carro: 'auto', camioneta: 'camion', bus: 'camion', alimentador: 'camion', metroplus: 'camion' };
const TOPE_M3D = 0.7;   // m por m: desde aquí una ladera fuera de la vía es un talud que se ve (la cámara de arriba no deja ver uno del 40 %)
const topeDe = kind => Math.max(TOPE_M3D, pendienteMaxima(ID_RC[kind] || 'foot'));

export function instalarFisica({ M3D, M3, en3D }) {
  if (typeof VC === 'undefined') return;
  const solid0 = VC.solid, agarre0 = VC.agarre;
  const fis = M3D.fisica = { activa: 0, y: 0, puente: false, choques: 0, muros: 0, liberados: 0, consultas: 0 };
  const listo = (X, Z) => !!(M3.listo && M3.mundo && M3.armado(X, Z));
  /* ¿el valle tiene algo en [X, Z] a la altura y, con el radio r? */
  const ocupado = (X, Z, r, y, puente) => {
    const m = M3.mundo, [qx, qz] = m.resolver(X, Z, Math.max(0.12, r), y);
    if (Math.abs(qx - X) + Math.abs(qz - Z) > 0.01) return true;
    if (!puente && m.agua && m.agua(X, Z) && !(m.superficie(X, Z, Infinity) || {}).puente) return true;
    return false;
  };
  VC.solid = function (x, y, r = 0.4) {
    if (!fis.activa) return solid0.call(this, x, y, r);
    const [X, Z] = aValle(x, y); if (!listo(X, Z)) return solid0.call(this, x, y, r);
    fis.consultas++; return ocupado(X, Z, r, fis.y, fis.puente);
  };
  VC.agarre = function (x, y) {
    if (!fis.activa) return agarre0.call(this, x, y);
    const [X, Z] = aValle(x, y); if (!listo(X, Z)) return agarre0.call(this, x, y);
    return enVia(M3.mundo, X, Z) ? 1 : 0.7;
  };
  /* la altura a la que vas: el tablero si El Metro dice que vas por un puente (st.z > 0) y el valle lo tiene; si no, la calle */
  const alturaDe = st => { const [X, Z] = aValle(st.x, st.y), h = M3.suelo(X, Z, (st.z || 0) > 0); return Number.isFinite(h) ? h : fis.y; };
  /* lo que mueve al jugador, con el valle: el paso a pie, el manejo (driveArcade, deslizar, despues, la asistencia), el bus
     fuera de su corredor, el desatascador, «llevar» (🆘, el mapa) y el acomodo de lo parqueado alrededor */
  const conValle = (M, nombre, muro) => {
    const f = M && M[nombre]; if (typeof f !== 'function') return;
    M[nombre] = function (st, ...a) {
      if (!en3D(M, st)) return f.call(this, st, ...a);
      const x0 = st.x, y0 = st.y, z0 = st.z || 0;
      fis.activa++; fis.puente = z0 > 0; fis.y = alturaDe(st);
      try {
        const r = f.call(this, st, ...a);
        if (muro && (st.x !== x0 || st.y !== y0) && !(z0 > 0) && !((st.z || 0) > 0)) subida(st, x0, y0);
        return r;
      } finally { fis.activa--; }
    };
  };
  /* el muro de pendiente: si el paso subió por una ladera más empinada que el tope, el paso queda a lo largo de ella o no se da */
  function subida(st, x0, y0) {
    const [X0, Z0] = aValle(x0, y0), [X1, Z1] = aValle(st.x, st.y); if (!listo(X0, Z0) || !listo(X1, Z1)) return;
    const m = M3.mundo, kind = st.mode === 'veh' && st.veh ? st.veh.kind : st.kind || 'walk';
    const mu = muroDePendiente({ desde: [X0, Z0], quiso: [X1, Z1], suelo: (a, b) => m.sueloSeguridad(a, b, fis.y), limite: topeDe(kind) });
    if (!mu.muro) return;
    const [qx, qy] = aMetro(mu.quedo[0], mu.quedo[1]);
    if ((qx !== x0 || qy !== y0) && !VC.solid(qx, qy, st.mode === 'walk' ? 0.35 : 0.6)) { st.x = qx; st.y = qy; } else { st.x = x0; st.y = y0; }
    if (st.mode === 'walk') st.wv = Math.min(st.wv || 0, 1.2); else st.vf *= 0.82;
    fis.muros++;
  }
  const L = EM.modes.libre, B = EM.modes.bus;
  conValle(L, 'walk', true); conValle(L, 'drive', true); conValle(L, 'vigila'); conValle(L, 'acomoda'); conValle(L, 'llevar');
  conValle(B, 'driveBus', true);
  /* si quedaste dentro de algo del valle (al empezar, al bajarte del tren, con 🆘 o desde el mapa), sales al punto libre más cercano.
     Se mira con el radio de El Metro a pie (0,35 m) o el medio ancho del vehículo; una vez por cuadro y solo si no te mueve otro */
  fis.liberar = (M, st) => {
    if (!st || st.mode === 'ride' || st.done) return false;
    const [X, Z] = aValle(st.x, st.y); if (!listo(X, Z)) return false;
    const V = st.mode === 'veh' && typeof VEH !== 'undefined' && st.veh ? VEH[st.veh.kind] : null, r = V ? Math.max(0.35, V.wid / 2) : 0.35;
    fis.activa++; fis.puente = (st.z || 0) > 0; fis.y = alturaDe(st);
    try {
      if (!VC.solid(st.x, st.y, r)) return false;
      const q = VC.despeja(st.x, st.y, r, !!V && !V.walk, 80); if (q.x === st.x && q.y === st.y) return false;
      st.x = q.x; st.y = q.y; if (st.cam && !st.camLibre) { st.cam.x = q.x; st.cam.y = q.y; } fis.liberados++; return true;
    } finally { fis.activa--; }
  };
  return fis;
}
