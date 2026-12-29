/* La ciudad en 3D · la entrada. Desde la 5.0 es una opción del mismo juego (src/js/98y-mapa.js la carga al elegir «En 3D»): su portada, la historia, los modos, sus textos, su música
   y su guardado (elmetro.v1). Lo único que cambia es el mapa jugable de los dos modos que andan por la ciudad, Ciudad Libre y Bus:
   ahí el mundo es el valle 3D (mundo3d.js), todo lo que se mueve en él es 3D (actores.js) y la cámara es la «3D Cenital» de
   El Metro puesta sobre el valle (camara.js). Los demás modos siguen como siempre. El tablero, el minimapa, los letreros, los
   botones y la palanca son los de El Metro, encima, en su lienzo; nada 2D va encima de ti ni se pinta en el suelo.
   Cómo entra (por donde El Metro ya tenía su vista 3D hasta la 3.12):
   - Libre.gl y Bus.gl dicen «hay 3D»: el cuadro deja transparente el lienzo del juego (25-game.js) y debajo se ve el valle.
   - Libre.draw3D, que el dibujo de Ciudad Libre llama cuando hay 3D: el cuadro 3D y lo que va encima. Así lo que otros módulos
     ponen alrededor de ese dibujo (los avisos de puntos de 96c-jugo.js) sigue saliendo como siempre.
   - Bus.draw: el modo Bus no tenía vista 3D. En el 3D se dibuja el valle y, encima, lo que el Bus pintaba encima del mapa: el
     nombre de las paradas, la flecha a la próxima, el minimapa, el velocímetro, los avisos de puntos y el fantasma.
   - Game.stop: el valle se esconde.
   - VC.solid y VC.agarre, mientras te mueves, contestan con el valle (fisica3d.js, la B1 de EnCicla 3D). */
import { Mundo3D, Z_NORTE, aValle } from './mundo3d.js';
import { CamaraM3D } from './camara.js';
import { Actores } from './actores.js';
import { instalarFisica } from './fisica3d.js';
import { CalleViva } from './valle/juego/src/calle-viva.js';
import { Personas } from './valle/juego/src/personas.js';

const BERRIO = [14563, 26007];   // Parque Berrío en el valle (x y z del valle), por si no se encuentra San Antonio
const TANF = Math.tan(0.44);      // la mitad del campo de visión de la cámara (0,88 rad, el de El Metro)
const DOS_PI = Math.PI * 2;
const hayWebGL = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
/* la calidad: ?calidad=baja|media|alta; si no, «baja» con la calidad gráfica baja de El Metro; si no, según el celular */
const calidad = (() => {
  const q = new URLSearchParams(location.search).get('calidad'); if (q === 'baja' || q === 'media' || q === 'alta') return q;
  const s = typeof Save !== 'undefined' && Save.d && Save.d.settings; if (s && s.q === 'low') return 'baja';
  return Math.min(innerWidth, innerHeight) < 600 || (navigator.hardwareConcurrency || 8) <= 4 ? 'media' : 'alta';
})();

const M3D = window.METRO3D = { activo: false, listo: false, error: null, cuadros: 0, ms: 0, calidad, version: 1 };
try {
  if (typeof Libre === 'undefined' || typeof Bus === 'undefined' || typeof Game === 'undefined') console.warn('El Metro 3D: no encontré el juego');
  else if (!hayWebGL) sinWebGL();
  else instalar();
} catch (e) { M3D.error = String((e && e.message) || e); console.error('El Metro 3D:', e); }

/* sin WebGL el juego sigue entero con su mapa de siempre; se avisa una vez, al entrar a la ciudad */
function sinWebGL() {
  M3D.error = 'sin WebGL'; const s0 = Game.start; let dicho = false;
  Game.start = function (id) { const r = s0.apply(this, arguments); if (!dicho && (id === 'libre' || id === 'bus')) { dicho = true; try { UI.gmsg('Este celular no tiene WebGL: sigues con el mapa de siempre', 'y'); } catch { } } return r; };
}

function instalar() {
  const L = Libre, B = Bus;
  const M3 = M3D.mundo = new Mundo3D({ calidad }), cam = M3D.camara = new CamaraM3D(M3.camara), act = M3D.actores = new Actores(M3.escena, M3);
  const estado = M3D.estado = { capa: null };   // el modo que se dibuja sobre el valle (Libre o Bus), o ninguno
  estilos(); const carga = cargador();
  let ultimoT = performance.now(), esperando = false, pausaMia = false, yUlt = 0;
  /* el valle empieza a cargar en San Antonio (donde arranca Ciudad Libre) mientras se está en la portada */
  const inicio = (() => { try { const h = (NET.stations || []).find(s => s.name === 'San Antonio'); if (h) return aValle(h.x, h.y); } catch { } return BERRIO; })();
  let abierto; const abrir = () => { M3.error = null; abierto = M3.abrir(...inicio, p => carga.avance(p)).then(() => {
    M3D.listo = M3.listo; M3D.error = M3.error && String(M3.error.message || M3.error);
    /* (13‑dic, B4) de la calle viva de Run Scooter, la gente que trota, patina y monta en bici por las ciclorrutas, con sus perros.
       Los puestos no: El Metro ya pone sus carretas, sus toldos y sus perros. Solo se ve: la interfaz de El Metro no cambia */
    if (M3.listo && M3.mundo) try { M3D.calle = new CalleViva({ escena: M3.escena, mundo: M3.mundo, calidad, semilla: 23, puestos: false }); } catch (e) { console.warn('El Metro 3D, la calle viva:', e); }
    /* (13‑dic, B5) la gente con sentido de Run City, quieta: la que se sienta en las bancas de los parques y las plazas, conversa en
       las esquinas y ve el partido en las canchas. La que camina, espera el bus y cruza sigue siendo la de El Metro, con sus semáforos
       y sus paraderos (andan: false, paraderos: false). Solo se ve: la interfaz no cambia */
    if (M3.listo && M3.mundo) fetch('personalidades-valle.json').then(r => r.ok ? r.json() : null).catch(() => null).then(P => {
      if (P) try { M3D.personas = new Personas({ escena: M3.escena, mundo: M3.mundo, calidad, semilla: 31, personalidades: P, andan: false, paraderos: false }); } catch (e) { console.warn('El Metro 3D, la gente:', e); }
    });
  }); };
  abrir(); M3D.reabrir = () => { if (M3.error) abrir(); };   // (5.0) si faltó internet, volver a elegir «En 3D» lo intenta otra vez

  /* ¿va el valle en este modo? No en el duelo de mesa, ni sin pantalla, ni si el valle no pudo abrir */
  const usable = M => Game.mode === M && !Game.duel && !M3.error && !EM.headless && EM.mapa.en3d();   // (5.0) solo si se eligió «En 3D»
  for (const M of [L, B]) {
    const gl0 = M.gl;
    M.gl = function (st) {
      if (usable(M)) { if (M === L && st && st.vista3 !== 'cen3d') { st.vista3 = 'cen3d'; st.zoomObj = 0; st.zoomU = 1; L.updCtl(st); } return true; }   // la «3D Cenital»: sus acercamientos, gestos y palanca
      if (M3.error && Game.mode === M && EM.mapa.en3d()) EM.mapa.no(String(M3.error.message || M3.error));
      if (estado.capa === M) suelta();
      if (M === L && st && st.vista3 === 'cen3d') { st.vista3 = null; st.cyo = st.cpo = st.zoomObj = 0; st.zoomU = 1; L.updCtl(st); }   // (5.0) de vuelta a la ciudad dibujada, con su cámara
      return gl0 ? gl0.call(this, st) : false;
    };
  }
  L.draw3D = function (g, st, vp) { cuadro(L, g, st, vp); };
  const busDraw0 = B.draw;
  B.draw = function (g, st, vp) { if (!usable(B)) return busDraw0.apply(this, arguments); cuadro(B, g, st, vp); };

  /* el valle se esconde al dejar la partida (y al empezar otra: Game.start llama a stop) */
  const stop0 = Game.stop;
  Game.stop = function () { try { return stop0.apply(this, arguments); } finally { suelta(); cam.soltar(); act.vaciar(); } };
  function suelta() {
    estado.capa = null; M3.mostrar(false); M3D.activo = false; document.body.classList.remove('m3d-on');
    if (pausaMia) { pausaMia = false; Game.paused = false; Game.last = now(); } if (!esperando) carga.ocultar();
  }
  /* si el valle de aquí aún no está armado (al empezar lejos de donde se cargó, o al ir a otro punto desde el mapa) se espera con
     el juego en pausa: nunca un hueco */
  function esperar(X, Z) {
    carga.mostrar();
    if (esperando) return; esperando = true;
    if (!Game.paused) { Game.paused = true; pausaMia = true; }
    abierto.then(() => M3.asegurar(X, Z, p => carga.avance(p * 0.8))).catch(e => { M3.error = M3.error || e; M3D.error = String(e && e.message || e); }).finally(() => { esperando = false; if (!estado.capa) carga.ocultar(); });
  }
  function soltarPausa() { if (pausaMia && !esperando) { pausaMia = false; Game.paused = false; Game.last = now(); } if (!esperando) carga.ocultar(); }
  /* (14‑dic) armado pero aún sin vestir (las fachadas y el decorado se hacen por partes): la espera sigue, ahora con todo el tiempo
     del cuadro para vestirlo, y debajo el 3D ya se dibuja (así sus sombreadores están listos cuando la espera se va). Tope: 7 s */
  let entrada = 0;
  function vestir(X, Z) {
    carga.mostrar(); carga.avance(0.8 + 0.2 * (M3.vestidos || 0));
    if (!Game.paused) { Game.paused = true; pausaMia = true; }
    try { M3.mundo.actualizar(X, Z, 34); } catch (e) { console.warn('El Metro 3D, vestir el valle:', e); entrada = 0; }
  }

  /* la física del valle (B1): mientras te mueves en el 3D, VC.solid y VC.agarre contestan con el valle */
  const fis = instalarFisica({ M3D, M3, en3D: (M, st) => estado.capa === M && !M3.error && M3.armado(...aValle(st.x, st.y)) });

  /* ---------- un cuadro ---------- */
  let lento = 0, dicho = false;
  function cuadro(M, g, st, vp) {
    const t0 = performance.now(), dt = Math.min(0.1, Math.max(0.001, (t0 - ultimoT) / 1000)); ultimoT = t0;
    const cv = g.canvas, W = vp.w, H = vp.h, dpr = W / Math.max(1, cv.clientWidth || W), ancho = W / dpr, alto = H / dpr, bus = M === B;
    const llega = !M3D.activo;   // el primer cuadro de la partida (o el primero de vuelta a la ciudad)
    estado.capa = M; M3D.activo = true; document.body.classList.add('m3d-on');
    M3.montar(cv);
    const [X, Z] = aValle(st.x, st.y);
    if (llega) entrada = performance.now();
    if (!M3.listo || !M3.armado(X, Z)) { entrada = performance.now(); esperar(X, Z); M3.mostrar(false); return; }
    if (entrada && performance.now() - entrada < 7000 && !M3.vestido(X, Z)) vestir(X, Z);
    else { entrada = 0; soltarPausa(); }
    try {
      if (!bus && fis) fis.liberar(L, st);
      /* la altura a la que vas: la calle, el tablero del puente (si El Metro dice que vas por uno) o el andén del Metroplús a pie */
      const arriba = bus ? enPuente(st) : (st.z || 0) > 0, h = M3.suelo(...aValle(st.x, st.y), arriba);
      let yj = Number.isFinite(h) ? h : yUlt;
      if (!bus && st.mode === 'walk' && !arriba) yj += act.sobreAnden(st.x, st.y);
      act.actualizar(st, bus ? 'bus' : 'libre', Game.paused ? 0 : dt, yj);
      if (M3D.calle) { let hora = 12, lluvia = 0; try { hora = Mundo.hour(); lluvia = Mundo.weather(hora).rain ? 1 : 0; } catch { } M3D.calle.paso(Game.paused ? 0 : dt, { x: X, z: Z, velocidad: 0, enSuelo: true }, { hora, lluvia }, { hablar: false }); }
      if (M3D.personas) { let hora = 12, lluvia = 0; try { hora = Mundo.hour(); lluvia = Mundo.weather(hora).rain ? 1 : 0; } catch { } M3D.personas.paso(Game.paused ? 0 : dt, { x: X, z: Z, velocidad: 0 }, { hora, lluvia }); }
      if (!bus && st.mode === 'ride' && Number.isFinite(act.yRide)) yj = act.yRide;   // de pasajero: el piso del tren, del bus o de la cabina
      yUlt = yj; M3D.yj = yj;
      M3.tam(ancho, alto);
      const F = camara(M, st, yj, ancho, alto);
      luz();
      M3.dibujar(cam.focoValle, [st.x, yj, st.y - Z_NORTE]); M3.mostrar(true); M3D.cuadros++;
      encima(M, g, st, vp, W, H, dpr, F, yj);
    } catch (e) { if (!M3D._err) { M3D._err = 1; try { EM.errors.push('El Metro 3D: ' + e.message); } catch { } console.error(e); } }
    M3D.ms = M3D.ms * 0.9 + (performance.now() - t0) * 0.1;
    /* (5.0) si el aparato va justo (menos de 14 cuadros por segundo durante 8 s) se cuenta una vez dónde se cambia */
    lento = !Game.paused && Game.ft > 0.07 ? lento + dt : 0; if (lento > 8 && !dicho) { dicho = true; try { UI.gmsg('¿Va lento? En Pausa puedes pasar a la ciudad dibujada', 'y'); } catch { } }
  }
  /* ¿el bus va por el tablero de un puente? (lo mismo que mira el Bus para dibujarse encima: un puente en su mismo sentido) */
  function enPuente(st) {
    try { if (typeof VC === 'undefined' || !VC.PG || !VC.puenteEn) return false; const P = VC.puenteEn(st.x, st.y, null, 0.5); if (!P || P.B.pe) return false; const u = VC.puAt(P.B, P.s); return Math.abs(u.ux * Math.cos(st.h) + u.uy * Math.sin(st.h)) > 0.86; } catch { return false; }
  }
  /* la cámara. En Ciudad Libre, la suya (st: acercamientos del 👁, pellizco, inclinación, cámara libre). En el Bus, la de CamUI
     (su zoom, su ángulo 📐 y su cámara libre 🎥), vista por un estado aparte; st._k queda en px por metro para que arrastrar
     la cámara libre del Bus mueva lo justo. Devuelve hacia dónde mira (el rumbo de la cámara en El Metro) */
  const prox = {};
  function camara(M, st, yj, ancho, alto) {
    const angI = (Save.d && Save.d.settings && Save.d.settings.angulo) | 0, alturaEn = (x, y) => act.alturaEn(x, y);
    if (M === L) {
      const V = st.mode === 'veh' && st.veh && typeof VEH !== 'undefined' ? VEH[st.veh.kind] : null;
      cam.poner(st, { zj: yj, alturaEn, vmax: (V && V.vmax) || 20, ancho, alto, angI });
      return st.fangC;
    }
    const V = B.V(st);
    Object.assign(prox, { x: st.x, y: st.y, h: st.h, vf: st.vf, mode: 'veh', far: !!st.far, zoomU: st.zoomU || 1, cpo: 0, camLibre: !!st.camLibre });
    prox.cam = { x: st.x + (st.camLibre ? st.camDx || 0 : 0), y: st.y + (st.camLibre ? st.camDy || 0 : 0) };
    cam.poner(prox, { zj: yj, alturaEn, vmax: (V && V.vmax) || 16, ancho, alto, angI });
    st._k = alto / (2 * cam.D * TANF);
    return prox.fangC;
  }
  /* la luz, el cielo y la niebla de la hora y el clima de El Metro (Mundo.hour, SKY, Mundo.weather): el valle se oscurece de noche
     con su propia luz, y con neblina se cierra y se blanquea. La hora dorada ya viene en los colores del cielo de SKY */
  function luz() {
    let espesa = 0;
    try {
      const h = Mundo.hour(), s = SKY.at(h), w = Mundo.weather(h) || {}; espesa = w.fog ? 1 : 0;
      const nb = espesa ? s.fog.map((c, i) => c * 0.45 + [0.88, 0.9, 0.92][i] * 0.55) : s.fog;
      const l = Mundo.light(h); M3.luz(SKY.hex(s.top), SKY.hex(nb), l.night, { dir: s.sun.dir, lluvia: !!w.rain, niebla: espesa, nubes: w.clouds || 0.35, dorada: l.golden || 0 });
    } catch { }
    M3.niebla(cam.D, espesa);
  }

  /* ---------- lo que va encima, en el lienzo de El Metro (px del lienzo = px CSS × dpr) ---------- */
  function encima(M, g, st, vp, W, H, dpr, F, yj) {
    const P = (x, y, h) => { const q = cam.pantalla(x, h, y - Z_NORTE); return q && { x: q.x * dpr, y: q.y * dpr }; };
    const suelo = (x, y) => act.alturaEn(x, y), fuera = { x: -9999, y: -9999 };
    const kg = H / (2 * cam.D * TANF);   // px del lienzo por metro, a la distancia de lo que mira la cámara
    /* dónde estás en la pantalla: tu cuerpo (a pie o en tu vehículo de Ciudad Libre) o tu bus, de la cola al frente. Ningún letrero
       se pinta encima: si caería sobre ti, ese cuadro no sale (vuelve en cuanto te mueves) */
    let yoA, yoB, yoR;
    if (M === B) { const c = Math.cos(st.h), s = Math.sin(st.h), l = (B.V(st).len || 12) / 2; yoA = P(st.x + c * (2.4 - l), st.y + s * (2.4 - l), yj + 1.6); yoB = P(st.x + c * (2.4 + l), st.y + s * (2.4 + l), yj + 1.6); yoR = Math.max(10 * dpr, 1.5 * kg); }
    else { yoA = yoB = P(st.x, st.y, yj + 0.9); yoR = Math.max(12 * dpr, (st.mode === 'veh' ? 2.4 : 1) * kg); }
    const tapa = (x, y, w, h) => {
      if (!yoA || !yoB) return false;
      const cx = x, cy = y - h / 2, dx = yoB.x - yoA.x, dy = yoB.y - yoA.y, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((cx - yoA.x) * dx + (cy - yoA.y) * dy) / L2)) : 0;
      return Math.abs(yoA.x + dx * t - cx) < w / 2 + yoR && Math.abs(yoA.y + dy * t - cy) < h / 2 + yoR;
    };
    if (typeof Ciudad !== 'undefined') { Ciudad.partsDraw(g, (x, y) => P(x, y, suelo(x, y) + 0.4) || fuera, kg); globos(g, P, suelo, dpr, tapa); }
    rotulos(M, g, st, P, suelo, dpr, tapa);
    clima(g, W, H, st.t);
    if (M === L) {
      destino(g, st, P, suelo, W, H, dpr, F, st.goal || st.job || st.guia);
      if (st.flash > 0) { st.flash -= 0.016; g.fillStyle = 'rgba(255,255,255,' + st.flash * 2 + ')'; g.fillRect(0, 0, W, H); }
      L.minimap(g, st, W, H);
    } else {
      paradas(g, st, P, suelo, dpr, tapa);
      destino(g, st, P, suelo, W, H, dpr, F, st.ph !== 'stop' ? st.job : null);
      L.minimap(g, st, W, H);
      velocimetro(g, st, W, H, dpr);
      fantasma(g, st, vp, P, suelo, dpr, tapa);
      if (EM.jugo && EM.jugo.activo && EM.jugo.activo(st)) EM.jugo.draw(g, W, H);
    }
  }
  /* el clima de El Metro encima del valle, con su mismo código (Mundo.overlay): la lluvia, que cae sobre todo, y los adornos de la
     fecha. La noche, la hora dorada y la neblina no: en el 3D las ponen la luz, el cielo y la niebla del valle (luz()) */
  let sinTinte = null;
  function clima(g, W, H, t) {
    if (typeof Mundo === 'undefined' || !Mundo.overlay || !Mundo.light) return;
    if (!sinTinte) sinTinte = Object.create(Mundo, { light: { value() { const l = Mundo.light(); return Object.assign({}, l, { golden: 0, w: Object.assign({}, l.w, { fog: 0 }) }); } } });
    Mundo.overlay.call(sinTinte, g, W, H, t, { noNight: true, noGrain: true });
  }
  const PALE = () => (typeof PAL !== 'undefined' ? PAL : { mostaza: '#F6C538', negro: '#141414', mante: '#fbe7b0', rojo: '#EC343A' });
  /* lo que dice la gente: el globo de siempre, sobre su cabeza */
  function globos(g, P, suelo, dpr, tapa) {
    const C = PALE(); g.font = '700 ' + Math.round(11 * dpr) + 'px Cuerpo, Senales, sans-serif'; g.textAlign = 'center';
    for (const b of Ciudad.bubbles || []) {
      const q = P(b.x, b.y, suelo(b.x, b.y) + 2.2); if (!q) continue;
      const w = g.measureText(b.txt).width + 10 * dpr, h = 16 * dpr, y = q.y - 8 * dpr - h; if (tapa(q.x, y + h, w, h)) continue;
      g.globalAlpha = Math.max(0, Math.min(1, b.t)); g.fillStyle = '#fff'; g.strokeStyle = C.negro; g.lineWidth = 1.5 * dpr;
      g.fillRect(q.x - w / 2, y, w, h); g.strokeRect(q.x - w / 2, y, w, h); g.fillStyle = C.negro; g.fillText(b.txt, q.x, y + h * 0.74); g.globalAlpha = 1;
    }
    g.textAlign = 'left';
  }
  /* los letreros: el «!» de los clientes del taxi, el nombre de la gente con nombre cerca (con 💬 si aún no la conoces), la gente
     de la historia con su marca, las estaciones del metro, el tranvía y los cables, y las zonas de actividades */
  function rotulos(M, g, st, P, suelo, dpr, tapa) {
    const C = PALE(), rot = (t, x, y, col) => {
      const fs = parseFloat(g.font.split('px')[0].split(' ').pop()) || 12 * dpr; if (tapa(x, y + fs * 0.25, g.measureText(t).width + 6 * dpr, fs * 1.2)) return;
      g.lineWidth = 3 * dpr; g.strokeStyle = 'rgba(255,255,255,.92)'; g.strokeText(t, x, y); g.fillStyle = col || '#0f2238'; g.fillText(t, x, y);
    };
    g.textAlign = 'center';
    for (const p of Ciudad.peds || []) {
      if (!p.client || Math.abs(p.x - st.x) > 320 || Math.abs(p.y - st.y) > 320) continue;
      const q = P(p.x, p.y, suelo(p.x, p.y) + 2.4); if (!q || tapa(q.x, q.y + 2 * dpr, 16 * dpr, 16 * dpr)) continue;
      g.fillStyle = C.mostaza; g.strokeStyle = C.negro; g.lineWidth = 1.5 * dpr; g.beginPath(); g.arc(q.x, q.y - 6 * dpr, 7 * dpr, 0, DOS_PI); g.fill(); g.stroke();
      g.fillStyle = C.negro; g.font = '700 ' + Math.round(11 * dpr) + 'px Cuerpo, Senales, sans-serif'; g.fillText('!', q.x, q.y - 2 * dpr);
    }
    if (M === L) {
      g.font = '700 ' + Math.round(12 * dpr) + 'px Cuerpo, Senales, sans-serif';
      if (typeof Gente !== 'undefined' && Gente.todos) for (const p of Gente.todos(st)) { if (Math.hypot(p.x - st.x, p.y - st.y) > 40) continue; const q = P(p.x, p.y, suelo(p.x, p.y) + 2.4); if (q) rot(p.G.n + ((Save.d.gente || {})[p.G.id] || p.tur ? '' : ' 💬'), q.x, q.y); }
      for (const h of (typeof NET !== 'undefined' && NET.stations) || []) {
        if (Math.abs(h.x - st.x) > 500 || Math.abs(h.y - st.y) > 500) continue;
        const l = h.lines.find(l => l.kind === 'metro' || l.kind === 'tram' || l.kind === 'cable'); if (!l) continue;
        const q = P(h.x, h.y, suelo(h.x, h.y) + (l.kind === 'metro' ? 13 : l.kind === 'cable' ? 9 : 6)); if (q) rot('🚉 ' + h.name, q.x, q.y, '#1C5C9C');
      }
      const npcs = st.trama && st.trama.npcs;
      if (npcs) for (const n of npcs) {
        if (n.done || Math.abs(n.x - st.x) > 220 || Math.abs(n.y - st.y) > 220) continue;
        const q = P(n.x, n.y, suelo(n.x, n.y) + 2.5); if (!q) continue;
        const txt = n.who === 'Pasajero' ? 'Pasajero' : n.who, fh = Math.round(16 * dpr), bob = Math.sin(st.t * 4 + n.x) * 3 * dpr;
        g.font = '800 ' + Math.round(11 * dpr) + 'px Cuerpo, Senales, sans-serif'; const w = g.measureText(txt).width + 10 * dpr; if (tapa(q.x, q.y, Math.max(w, 18 * dpr), fh + 24 * dpr)) continue;
        g.fillStyle = 'rgba(12,37,51,.88)'; g.fillRect(q.x - w / 2, q.y - fh, w, fh); g.fillStyle = C.mostaza; g.fillText(txt, q.x, q.y - fh * 0.28);
        g.fillStyle = n.mark === '?' ? '#7ab648' : C.mostaza; g.strokeStyle = C.negro; g.lineWidth = 2 * dpr; g.beginPath(); g.arc(q.x, q.y - fh - 12 * dpr + bob, 9 * dpr, 0, DOS_PI); g.fill(); g.stroke();
        g.fillStyle = C.negro; g.font = '900 ' + Math.round(12 * dpr) + 'px Cuerpo, Senales, sans-serif'; g.fillText(n.mark || '!', q.x, q.y - fh - 8 * dpr + bob);
      }
      /* las zonas de actividades (36c): sus alturas son las del mapa de El Metro; aquí, las mismas sobre el suelo del valle */
      if (EM.mundoRPG && EM.mundoRPG.hud3D) {
        g.font = '700 ' + Math.round(12 * dpr) + 'px Cuerpo, Senales, sans-serif';
        const elev = (x, y) => (typeof MAP !== 'undefined' && MAP.elevM ? MAP.elevM(x, y) : 0);
        EM.mundoRPG.hud3D(g, st, (x, y, z) => P(x, y, suelo(x, y) + (z - elev(x, y))), rot, dpr);
      }
    }
    g.textAlign = 'left';
  }
  /* el destino fuera de la pantalla: la flecha al borde que apunta hacia él, según hacia dónde mira la cámara (F). En la pantalla
     lo marcan la columna de luz y la flecha del valle (actores.js) */
  function destino(g, st, P, suelo, W, H, dpr, F, J) {
    if (!J || J.x == null) return;
    const q = P(J.x, J.y, suelo(J.x, J.y) + 2); if (q && q.x > 20 * dpr && q.x < W - 20 * dpr && q.y > 60 * dpr && q.y < H - 20 * dpr) return;
    const f = F == null ? -Math.PI / 2 : F, dx = J.x - st.x, dy = J.y - st.y, ad = dx * Math.cos(f) + dy * Math.sin(f), de = -dx * Math.sin(f) + dy * Math.cos(f), a = Math.atan2(-ad, de);
    const C = PALE(), r = Math.min(W, H) * 0.4;
    g.save(); g.translate(W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r); g.rotate(a);
    g.fillStyle = C.mostaza; g.strokeStyle = C.negro; g.lineWidth = 2 * dpr; g.beginPath(); g.moveTo(16 * dpr, 0); g.lineTo(-10 * dpr, -11 * dpr); g.lineTo(-4 * dpr, 0); g.lineTo(-10 * dpr, 11 * dpr); g.closePath(); g.fill(); g.stroke(); g.restore();
  }
  /* Bus: el nombre de la parada anterior, la de ahora (en mostaza) y las tres siguientes, sobre su andén o su paradero */
  function paradas(g, st, P, suelo, dpr, tapa) {
    const line = NET.byId[st.line]; if (!line) return; const C = PALE();
    g.font = '700 ' + Math.round(13 * dpr) + 'px Cuerpo, Senales, sans-serif'; g.textAlign = 'center';
    for (let i = Math.max(0, st.ni - 1); i < Math.min(st.stops.length, st.ni + 4); i++) {
      const q0 = B.stopPos(line, st.stopS[i], st.dir, st.kind), q = P(q0.x, q0.y, suelo(q0.x, q0.y) + 4.4); if (!q) continue;
      const nm = line.st[st.stops[i]].name, cur = i === st.ni; if (tapa(q.x, q.y + 4 * dpr, g.measureText(nm).width + 6 * dpr, 17 * dpr)) continue;
      g.lineWidth = 3 * dpr; g.strokeStyle = 'rgba(253,251,245,.92)'; g.strokeText(nm, q.x, q.y); g.fillStyle = cur ? '#8a5d00' : C.negro; g.fillText(nm, q.x, q.y);
    }
    g.textAlign = 'left';
  }
  /* Bus: el velocímetro de siempre, abajo al centro */
  function velocimetro(g, st, W, H, dpr) {
    const C = PALE(), V = B.V(st), R = 44 * dpr, cx = W * 0.5 - 16 * dpr, cy = H - 18 * dpr, v = Math.abs(st.vf);
    g.fillStyle = 'rgba(16,46,80,.9)'; g.beginPath(); g.arc(cx, cy, R, Math.PI, DOS_PI); g.fill(); g.strokeStyle = C.mante; g.lineWidth = 2 * dpr; g.stroke();
    const an = Math.PI + Math.PI * Math.max(0, Math.min(1, v / V.vmax)); g.strokeStyle = v > V.vmax * 0.96 ? C.rojo : '#fff'; g.lineWidth = 2.5 * dpr;
    g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(an) * R * 0.8, cy + Math.sin(an) * R * 0.8); g.stroke();
    g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = '700 ' + (R * 0.4) + 'px Titulos, sans-serif'; g.fillText(Math.round(v * 3.6), cx, cy - R * 0.18);
    g.fillStyle = C.mante; g.font = '700 ' + (R * 0.16) + 'px Cuerpo, Senales, sans-serif'; g.fillText('KM/H · MÁX ' + Math.round(V.vmax * 3.6 * 0.96), cx, cy - R * 0.02); g.textAlign = 'left';
  }
  /* Bus: el fantasma de tu mejor vuelta (48a): cuánto te lleva o le llevas, en el borde izquierdo, y su marca en el valle */
  function fantasma(g, st, vp, P, suelo, dpr, tapa) {
    const FA = EM.reto && EM.reto.fantasma, trial = st && st._ghostTrial; if (!FA || !trial || !FA.get || !FA.at || !FA.point) return;
    const best = FA.get('bus', trial.lv), ghost = best && FA.at(best, trial.t); if (!ghost) return;
    const pos = FA.point('bus', st, B); if (!pos) return;
    const Fr = best.frames, i0 = Math.min(Fr.length - 1, Math.round(trial.t / 0.1)), qx = pos.x * 10, qy = pos.y * 10; let kb = i0, db = Infinity;
    for (let k = Math.max(0, i0 - 600), k1 = Math.min(Fr.length - 1, i0 + 600); k <= k1; k++) { const ex = Fr[k][0] - qx, ey = Fr[k][1] - qy, d = ex * ex + ey * ey; if (d < db) { db = d; kb = k; } }
    const lejos = db > 250000, dif = trial.t - kb * 0.1, s1 = Math.abs(dif).toFixed(1).replace('.', ','), gap = Math.hypot(pos.x - ghost.x, pos.y - ghost.y);
    const txt = lejos ? '👻 a ' + Math.round(gap) + ' m' : Math.abs(dif) < 0.15 ? '👻 a la par' : dif > 0 ? '👻 te lleva ' + s1 + ' s' : '👻 le llevas ' + s1 + ' s';
    g.save(); g.font = '700 ' + Math.round(13 * dpr) + 'px Cuerpo, Senales, sans-serif';
    const bx = 8 * dpr, by = Math.round(vp.h * 0.4), bw = Math.ceil(g.measureText(txt).width) + 20 * dpr, bh = 26 * dpr;
    g.globalAlpha = 0.84; g.fillStyle = lejos || Math.abs(dif) < 0.15 ? '#154a80' : dif > 0 ? '#8a2a2e' : '#2f6b3c'; g.beginPath(); if (g.roundRect) g.roundRect(bx, by, bw, bh, bh / 2); else g.rect(bx, by, bw, bh); g.fill();
    g.globalAlpha = 1; g.fillStyle = '#f1ece0'; g.textAlign = 'left'; g.fillText(txt, bx + 10 * dpr, by + bh * 0.69);
    const q = P(ghost.x, ghost.y, suelo(ghost.x, ghost.y) + 1.6); if (q && q.x >= 0 && q.y >= 0 && q.x < vp.w && q.y < vp.h && !tapa(q.x, q.y + 13 * dpr, 26 * dpr, 26 * dpr)) { g.globalAlpha = 0.38; g.fillStyle = '#59AB42'; g.beginPath(); g.arc(q.x, q.y, 13 * dpr, 0, DOS_PI); g.fill(); }
    g.restore();
  }

  /* el valle sigue cargando hacia donde estás aunque el juego no dibuje (el mapa grande lo congela) */
  setInterval(() => {
    const st = Game.st; if (!M3.listo || esperando || !st || !Number.isFinite(st.x) || (Game.mode !== L && Game.mode !== B) || !EM.mapa.en3d()) return;
    if (estado.capa && Game.raf) return;   // si el juego dibuja, el cuadro ya lo lleva
    M3.mundo.actualizar(...aValle(st.x, st.y), 3);
  }, 500);
}

/* los estilos de la capa 3D: la espera, el lienzo de El Metro sin pixelar encima del valle y sin la bruma del mapa cenital 2D */
function estilos() {
  const st = document.createElement('style'); st.id = 'm3dEstilos';
  st.textContent = '#m3dCarga{position:absolute;inset:0;display:none;place-items:center;background:#0f2a45e6;z-index:30;pointer-events:auto;transition:opacity .25s ease-out}#m3dCarga.m3d-sale{opacity:0;pointer-events:none}#m3dCarga .m3d-c{display:grid;gap:10px;justify-items:center;padding:22px 26px;border-radius:18px;background:#163a5c;border:2px solid #F6C538;color:#fdfbf5;font:600 16px Cuerpo,system-ui,sans-serif;min-width:220px}#m3dCarga b{font:700 22px Titulos,system-ui,sans-serif;color:#F6C538}#m3dCarga i{display:block;width:180px;height:8px;border-radius:4px;background:#ffffff22;overflow:hidden}#m3dCarga u{display:block;height:100%;width:8%;background:#F6C538;transition:width .2s}body.m3d-on #gcv{image-rendering:auto}body.m3d-on #cenBruma{display:none!important}@media (prefers-reduced-motion:reduce){#m3dCarga u{transition:none}}';
  document.head.appendChild(st);
}
/* la espera, con la cara de El Metro (azul de noche y mostaza), solo si al entrar a la ciudad el valle de ese punto aún no está */
function cargador() {
  let caja = null, barra = null, n = 0;
  const armar = () => {
    if (caja) return; caja = document.createElement('div'); caja.id = 'm3dCarga'; caja.setAttribute('role', 'status'); caja.setAttribute('aria-live', 'polite');
    caja.innerHTML = '<div class="m3d-c"><b>El valle en 3D</b><span>Preparando la ciudad…</span><i><u></u></i></div>';
    barra = caja.querySelector('u'); (document.getElementById('game') || document.body).appendChild(caja);
  };
  /* (14‑dic) la espera se va con un fundido de un cuarto de segundo (antes se cortaba de golpe) */
  let fundido = 0;
  return {
    mostrar() { armar(); if (fundido) { clearTimeout(fundido); fundido = 0; caja.classList.remove('m3d-sale'); } if (caja.style.display !== 'grid') { n = 0; caja.style.display = 'grid'; } },
    ocultar() { if (!caja || caja.style.display === 'none' || fundido) return; caja.classList.add('m3d-sale'); fundido = setTimeout(() => { fundido = 0; caja.classList.remove('m3d-sale'); caja.style.display = 'none'; }, 260); },
    avance(p) { if (!barra) return; n = Math.max(n, typeof p === 'number' ? p : (p && (p.hechos / Math.max(1, p.total))) || 0); barra.style.width = Math.round(8 + 92 * Math.min(1, n)) + '%'; }
  };
}
