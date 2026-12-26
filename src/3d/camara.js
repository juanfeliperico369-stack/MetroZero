/* El Metro 3D · la cámara: la «3D Cenital» de El Metro (la cámara única del pedido del autor del 25‑nov, la que tenía la Ciudad
   Libre hasta la 3.12: Libre.draw3D), puesta sobre el valle de Run City. Se maneja con los mismos botones y gestos de siempre:
   - El 👁 pasa por los cuatro acercamientos de Libre.ZOOMS; pellizcar acerca y aleja; arrastrar inclina (st.cpo); 📐 cambia el
     ángulo de base (76°, 62° u 82°); 🎥 suelta la cámara para mirar la ciudad.
   - Cenital en los cuatro acercamientos, con el norte arriba (el pedido del autor del 13‑dic: «la cámara de El Metro debe seguir
     siendo naturalmente y definitivamente cenital»). Ya no baja sola ni se va detrás de tu rumbo al acercarse: de cerca solo se
     acerca. Inclinarla con el arrastre o el 📐 sigue siendo elección del jugador (M‑26 de las preguntas pendientes). La palanca
     no gira (st.fangC queda en el norte, y Libre.joyMundo deja arriba como arriba).
   - Mira un poco adelante de ti (4 m a pie, hasta 18 m manejando) y se aleja con la velocidad.
   Lo único nuevo: las alturas son las del valle (la calle, el tablero del viaducto o el cable), no las del mapa 2D, y la cámara no
   baja de 8 a 14 m sobre el suelo del valle que tiene debajo. Lo que el juego pone encima (la flecha del destino, los globos de
   lo que dice la gente) cae sobre lo que señala, proyectado con esta cámara y con la curva del mundo redondeado de Run City. */
import { THREE, Z_NORTE } from './mundo3d.js';
import { MUNDO_CURVO } from './valle/juego/src/motor.js';

const FOV = 0.88 * 180 / Math.PI;   // la de Libre.draw3D (0,88 rad)
/* los tres ángulos de base de El Metro (VC.ANGULOS: Clásica, Más inclinada y Casi cenital). La cámara 3D de la 3.12 les daba 76°, 62°
   y 48°: «Casi cenital» era la más baja. Aquí Clásica sigue en 76° (la de siempre), Más inclinada en 62° y Casi cenital sube a 82° */
const ANG = [1.32, 1.08, 1.44];
const v3 = new THREE.Vector3(), ray = new THREE.Raycaster(), plano = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), ndc = new THREE.Vector2();
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;

export class CamaraM3D {
  /* foco: lo que mira, en la escena [x, y, z]; focoValle: lo mismo en el valle [x, y, zValle] (el que pide Mundo3D.dibujar) */
  constructor(cam) { this.cam = cam; this.ancho = 1; this.alto = 1; this.listo = false; this.E = null; this.D = 60; this.foco = [0, 0, 0]; this.focoValle = [0, 0, 0]; }
  /* st: el estado del modo (Ciudad Libre o Bus): x, y, h (rumbo de El Metro: atan2 con y al sur), zoomU, cpo, camLibre, cam, far,
     mode, vf. alturaEn(x, y): la altura del valle en un punto de El Metro. zj: la altura a la que vas (la calle, el puente, el
     viaducto o el cable). vmax: la rapidez tope de tu vehículo (m/s) */
  poner(st, { zj, alturaEn, vmax = 20, ancho, alto, angI = 1, lejos = null }) {
    const zu = clamp(st.zoomU || 1, 0.35, 4);
    if (st.zoomObj) { st.zoomU = st.zoomObj + ((st.zoomU || 1) - st.zoomObj) * 0.82; if (Math.abs(st.zoomU - st.zoomObj) < 0.004) { st.zoomU = st.zoomObj; st.zoomObj = 0; } }
    const zw = clamp((zu - 2) / 1.6, 0, 1), w = zw * zw * (3 - 2 * zw);   // 0 hasta el zoom 2; 1 en el 3,6: de cerca (solo baja la altura mínima)
    const pitch = clamp((ANG[angI] || 1.08) + (st.cpo || 0) * 0.75, 0.52, 1.44);   // (13‑dic, N3) cenital en los cuatro: ya no baja a 40° de cerca
    st.cyC = st.h; const F = -Math.PI / 2; st.fangC = F;   // el norte arriba, también de cerca
    const lead = st.mode === 'walk' ? 4 : Math.min(18, Math.abs(st.vf || 0) * 0.9);
    const tx = st.camLibre ? st.cam.x : st.x + Math.cos(st.h) * lead, ty = st.camLibre ? st.cam.y : st.y + Math.sin(st.h) * lead;
    const tz = st.camLibre ? alturaEn(tx, ty) : zj;
    const lj = lejos != null ? lejos : st.far;
    /* a pie, 44 m (en la 3D Cenital de la 3.12 eran 68: con la persona a escala del valle quedaba de 7 px); manejando, más lejos con la rapidez */
    const distR = (lj ? 210 : st.mode === 'ride' ? 110 : st.mode === 'veh' ? lerp(92, 124, clamp(Math.abs(st.vf || 0) / Math.max(1, vmax), 0, 1)) : 84) / zu;   // (5.0) a pie, 84 m: la cuadra entera, con sus fachadas y sus techos
    const ex = tx - Math.cos(F) * Math.cos(pitch) * distR, ey = ty - Math.sin(F) * Math.cos(pitch) * distR, ez = Math.max(tz + Math.sin(pitch) * distR, alturaEn(ex, ey) + lerp(14, 8, w));
    const E = this.E || (this.E = { x: ex, y: ey, z: ez }), f = st.camLibre ? 0.35 : 0.18;
    E.x += (ex - E.x) * f; E.y += (ey - E.y) * f; E.z += (ez - E.z) * f;
    if (Math.hypot(E.x - ex, E.y - ey) > 350 || !Number.isFinite(E.z)) { E.x = ex; E.y = ey; E.z = ez; }
    const c = this.cam;
    c.fov = FOV; c.aspect = ancho / alto; c.near = 3.2; c.far = distR + 2200; c.updateProjectionMatrix();
    c.position.set(E.x, E.z, E.y - Z_NORTE); c.up.set(0, 1, 0); c.lookAt(tx, tz + 1.2, ty - Z_NORTE); c.updateMatrixWorld();
    this.ancho = ancho; this.alto = alto; this.foco = [tx, tz, ty - Z_NORTE]; this.focoValle = [tx, tz, Z_NORTE - ty]; this.D = Math.hypot(E.x - tx, E.z - tz, E.y - ty); this.w = w; this.listo = true;
    return this.foco;
  }
  /* la cámara vuelve a arrancar donde toque (al entrar a otra partida) */
  soltar() { this.E = null; this.listo = false; }
  /* de la escena a la pantalla (px del lienzo del juego); null si queda detrás de la cámara */
  pantalla(x, y, z) {
    const c = this.cam; if (!this.listo) return null;
    v3.set(x, y, z).applyMatrix4(c.matrixWorldInverse); if (v3.z > -0.5) return null;
    v3.applyMatrix4(c.projectionMatrix);
    const fx = (v3.x + 1) / 2 * this.ancho, fy = (1 - v3.y) / 2 * this.alto;
    /* fuera del cuadro: plano (la dirección es la buena y la curva no lo trae de vuelta) */
    if (fx < -this.ancho * 0.25 || fx > this.ancho * 1.25 || fy < -this.alto * 0.25 || fy > this.alto * 1.25 || !(MUNDO_CURVO > 0)) return { x: fx, y: fy };
    const dx = x - c.position.x, dz = z - c.position.z;
    v3.set(x, y - MUNDO_CURVO * (dx * dx + dz * dz), z).applyMatrix4(c.matrixWorldInverse); if (v3.z > -0.5) return null;
    v3.applyMatrix4(c.projectionMatrix);
    return { x: (v3.x + 1) / 2 * this.ancho, y: (1 - v3.y) / 2 * this.alto };
  }
  /* de la pantalla (px del lienzo) al suelo a la altura del foco: [x, z] de la escena */
  suelo(X, Y) {
    if (!this.listo) return null;
    ndc.set(X / this.ancho * 2 - 1, 1 - Y / this.alto * 2); ray.setFromCamera(ndc, this.cam);
    plano.constant = -this.foco[1]; const p = ray.ray.intersectPlane(plano, v3); return p ? [p.x, p.z] : null;
  }
}
