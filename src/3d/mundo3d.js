/* El Metro 3D · el mundo: el valle 3D de Run City (su motor three.js, sus sectores, su luz y su acabado), en un lienzo WebGL
   debajo del lienzo del juego. El lienzo del juego queda para la interfaz (los chips, el minimapa, las flechas y los botones).
   - El valle es el de Run City tal cual (el viaducto, las estaciones y los cables salen de los datos de El Metro), con dos cosas
     de El Metro: sus semáforos de 32 s (TRAF, los que paran a los carros) y sus estaciones de EnCicla con las bicis que hay
     de verdad. Por eso de los datos del valle se quitan las estaciones de Las Bicis y los semáforos: los cruces quedan con su
     cebra, y actores.js pone los de El Metro donde el juego los tiene.
   - La luz sigue el reloj de El Metro (SKY.at y Mundo.hour): el cielo, el sol y la noche del valle.
   - La calidad sale de los ajustes de El Metro (Ajustes › Calidad gráfica): «baja» sin sombras. */
import { THREE } from './valle/juego/src/motor.js';
import { MundoOrbe, NOCHE, CORTE } from './valle/juego/src/mundo.js';
import { arteDeBarrios, conEmblematicos } from './valle/juego/src/valle-compartido.js';
import { Acabado, FIRMAS } from './valle/juego/src/acabado.js';
import { Acabado3D, Particulas, Matas, LUZ, prepararMateriales, marcarMateriales } from './render3d.js';

export { THREE };
/* (5.0) la firma de la novela gráfica, la misma mano de la ciudad dibujada: la tinta gruesa y casi negra, el color entero (antes el
   valle salía lavado de gris), las sombras moradas y las luces de papel */
FIRMAS.vineta = { ...FIRMAS.clasica, tinta: '#141018', fuerza: 0.92, propia: 0.08, grosor: 1.5, sat: 1.18, con: 0.2, gamma: 1.14, luz: [0.02, 0.008, -0.02], sombra: [0, 0, 0.02], grad: ['#141018', '#4a3f63', '#d9b98a', '#fbf4e0'], gradF: 0.12, gradSalva: 0.8, tono: ['#3b3a78', '#ffd98f'], tonoF: [0.42, 0.14], papel: ['#fbf4e0', '#141018'], papelF: 0.1, bruma: ['#7f9fbf', '#d6ecf3'], brumaD: [120, 900], brumaF: 0.22, sel: [0, 0.01, 1], vin: 0.2 };
const DIA = { hemi: new THREE.Color('#e8f4ff'), suelo: new THREE.Color('#7a6448'), sol: new THREE.Color('#fff3d6') }, NOCTURNA = { hemi: new THREE.Color('#7f8fc4'), suelo: new THREE.Color('#3d3b5c'), sol: new THREE.Color('#a9b8ec') };
const SIN_BARRIO = { cielo: { estrellas: 0 }, luz: { emisivo: 0.2 } };
/* el marco del valle (indice.json: origen [−75,7; 6,015], x al oriente y z al norte, en metros) y el de El Metro (src/data/valle.js:
   lon0 −75,7 y latN 6,46, x al oriente e y al sur, con las mismas escalas) solo se diferencian en el origen norte‑sur */
export const Z_NORTE = (6.46 - 6.015) * 110574;   // 49 205,43 m: el borde norte del mapa de El Metro, en el eje z del valle
/* de un punto de El Metro (m: x al oriente, y al sur) al valle (x, z al norte) y a la escena de three.js (x, altura, z al sur) */
export const aValle = (x, y) => [x, Z_NORTE - y];
export const aMetro = (x, zv) => [x, Z_NORTE - zv];
const RAIZ = '', QUIETO = matchMedia('(prefers-reduced-motion: reduce)').matches;
const json = u => fetch(u).then(r => { if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); });

/* los semáforos del valle se vuelven cruces con cebra: los de El Metro los pone actores.js donde el juego los tiene */
const indexar0 = MundoOrbe.prototype._indexar;
MundoOrbe.prototype._indexar = function (s, agregar) {
  if (agregar && this.sinSemaforos && s && s.nodos) for (const n of s.nodos) if (n.cruce === 'semaforo') { n.cruce = 'cebra'; n.semaforoValle = true; }
  return indexar0.call(this, s, agregar);
};

/* (13‑dic) lo que se oculta porque te tapa (tapar) tampoco da sombra. Debajo del viaducto, su tablero oculto seguía dejando en la
   calle la sombra de sus cinco losas apiladas, cada una corrida por el sol y sin nada a la vista que la diera: una mancha. La sombra
   se dibuja con este material de profundidad, que descarta lo marcado como oculto (aTapa > 0,75), igual que el material del edificio */
let PROF_SIN_TAPA = null;
function profundidadSinTapa() {
  if (PROF_SIN_TAPA) return PROF_SIN_TAPA;
  const m = PROF_SIN_TAPA = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = sh => {
    sh.vertexShader = 'attribute float aTapa;\nvarying float vTapa;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n\tvTapa = aTapa;');
    sh.fragmentShader = 'varying float vTapa;\n' + sh.fragmentShader.replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n\tif (vTapa > 0.75) discard;');
  };
  m.customProgramCacheKey = () => 'm3d-sombra-sin-tapa';
  return m;
}

export class Mundo3D {
  constructor({ calidad = 'media' } = {}) {
    this.calidad = calidad; this.listo = false; this.error = null; this.cuadros = 0;
    const lienzo = this.lienzo = document.createElement('canvas'); lienzo.id = 'm3d'; lienzo.setAttribute('aria-hidden', 'true');
    lienzo.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;display:none;pointer-events:none;touch-action:none';
    const r = this.render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: false, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(devicePixelRatio || 1, calidad === 'alta' ? 2 : calidad === 'baja' ? 1 : 1.5));
    r.shadowMap.enabled = calidad !== 'baja'; r.shadowMap.type = THREE.PCFShadowMap;
    if (calidad !== 'baja') prepararMateriales();   // (5.1) antes de que se arme ningún material
    const e = this.escena = new THREE.Scene();
    e.background = new THREE.Color('#8fc6d8'); e.fog = new THREE.Fog(new THREE.Color('#dfe7d9'), 420, 1500);
    this.hemi = new THREE.HemisphereLight('#e8f4ff', '#7a6448', 1.5); e.add(this.hemi);
    const sol = this.sol = new THREE.DirectionalLight('#fff3d6', 2.4); sol.castShadow = calidad !== 'baja'; sol.shadow.mapSize.set(calidad === 'alta' ? 2048 : 1024, calidad === 'alta' ? 2048 : 1024);
    Object.assign(sol.shadow.camera, { left: -150, right: 150, top: 150, bottom: -150, near: 10, far: 900 }); sol.shadow.bias = -0.0008; sol.shadow.radius = 2.4; e.add(sol, sol.target);
    this.camara = new THREE.PerspectiveCamera(50, 1, 2, 2600);
    this.acabado = new (calidad === 'baja' ? Acabado : Acabado3D)(r, { calidad: calidad === 'baja' ? 'baja' : 'media', firma: 'vineta' });
    if (calidad !== 'baja') this.particulas = new Particulas(e, calidad === 'alta' ? 620 : 380);
  }
  /* el lienzo va justo antes del lienzo del juego, en su mismo contenedor: queda debajo de la interfaz */
  montar(lienzoJuego) {
    if (this.lienzo.parentNode) return; const p = lienzoJuego.parentNode;
    if (getComputedStyle(p).position === 'static') p.style.position = 'relative';
    p.insertBefore(this.lienzo, lienzoJuego);
  }
  mostrar(si) { const d = si ? 'block' : 'none'; if (this.lienzo.style.display !== d) this.lienzo.style.display = d; }
  /* el valle: los datos de Run City y los sectores alrededor del primer punto (x, zValle). estorbos: lo que las canchas no pisan */
  async abrir(x, zv, progreso, estorbos) {
    try {
      const C = RAIZ;
      const [zonas, hitos, tipologias, arte] = await Promise.all([json(C + 'zonas.json'), json(C + 'hitos-valle.json').catch(() => null), json(C + 'tipologias-medellin.json').catch(() => null), json(C + 'arte-barrios-valle.json').catch(() => null)]);
      let piezas = conEmblematicos(hitos);
      if (piezas) piezas = { ...piezas, piezas: (piezas.piezas || []).filter(p => p.modelo !== 'estacion_bicis') };
      const m = this.mundo = new MundoOrbe({ escena: this.escena, zonas, base: RAIZ, radio: this.calidad === 'baja' ? 340 : 440, piezas, arteBarrios: arteDeBarrios(arte), tipologias, semaforos: null });
      m.sinSemaforos = true; if (this.particulas) { marcarMateriales(m.mat); this.matas = new Matas(this.escena, m.mat.planoLejos, this.calidad === 'alta' ? 700 : 420); }
      m.decoradoHasta = this.calidad === 'alta' ? 260 : 190; m.sombraHasta = 220; m.detalleExtra = 140;
      await m.iniciar();
      if (estorbos && m.sumarEstorbos) { const lista = typeof estorbos === 'function' ? await estorbos() : estorbos; this.estorbos = m.sumarEstorbos(lista); }
      if (m.mar) m.mar.visible = false; m.conMar = false;
      await m.asegurar(x, zv, progreso);
      this.listo = true;
    } catch (err) { this.error = err; console.error('El Metro 3D · el valle:', err); }
  }
  /* ¿está armado el sector de este punto? */
  armado(x, zv) { const m = this.mundo; return !!(this.listo && m && m.sectores.get(m.idSector(x, zv))); }
  /* (14‑dic; el autor: «inicialmente aparece el 2D, y luego carga el 3D … hay que depurar algunas cosas de los videojuegos para que
     queden a la perfección y profesionales») ¿está vestido lo que se ve alrededor de [x, zv]? Su sector y los que tienen el centro a
     menos de r metros, armados y con su detalle (fachadas, decorado, árboles y postes). Al entrar, la espera dura hasta esto */
  vestido(x, zv, r = 240) {
    const m = this.mundo; if (!this.armado(x, zv)) return false;
    let hechos = 0, total = 0;
    for (const s of m.idx.cerca(x, zv, r)) { if (Math.hypot(s.x - x, s.z - zv) > r) continue; total++; if (m.sectores.get(s.id)?.decorado) hechos++; }
    this.vestidos = total ? hechos / total : 1; return hechos === total;
  }
  asegurar(x, zv, progreso) { return this.mundo ? this.mundo.asegurar(x, zv, progreso) : Promise.resolve(); }
  /* la altura del suelo donde se anda: la calle (o el puente, si se va por uno). Sin su sector, NaN (quien pregunta decide) */
  suelo(x, zv, arriba = false) {
    const m = this.mundo; if (!m || !m.sectores.get(m.idSector(x, zv))) return NaN;
    if (arriba) { const s = m.superficie(x, zv); if (s && Number.isFinite(s.h)) return s.h; }
    const h = m.alturaCalle ? m.alturaCalle(x, zv) : m.altura(x, zv); return Number.isFinite(h) ? h : 0;
  }
  /* la luz de la hora de El Metro: el color del cielo, el del horizonte y cuánto es de noche (0 a 1) */
  luz(cielo, horizonte, noche, clima = null) {
    if (cielo && horizonte) this._cielo(cielo, horizonte); else if (cielo) this.escena.background = new THREE.Color(cielo);
    if (horizonte) this.escena.fog.color.set(horizonte);
    const d = 1 - noche; this.sol.intensity = 0.55 + 2.15 * d; this.hemi.intensity = 1.25 + 0.1 * d;
    this.hemi.color.copy(DIA.hemi).lerp(NOCTURNA.hemi, noche); this.hemi.groundColor.copy(DIA.suelo).lerp(NOCTURNA.suelo, noche); this.sol.color.copy(DIA.sol).lerp(NOCTURNA.sol, noche); this._noche = noche;
    if (clima && this.particulas) this._hora(cielo, horizonte, noche, clima);
    if (this.acabado.mat) this.acabado.mat.uniforms.uColor.value.x = FIRMAS.vineta.sat + (this.particulas ? 0.12 : 0) - 0.34 * noche;   // la noche, menos chillona
    if (this.mundo && this.mundo.mat) this.mundo.luzBarrio(SIN_BARRIO, noche, 1); else NOCHE.uNoche.value = noche;   // (5.0) de noche se encienden las ventanas
  }
  /* (5.1) la hora entera: el sol (de noche, la luna) recorre el cielo y mueve las sombras; el panorama, el clima, la exposición y el
     etalonaje la siguen. c: { dir: hacia dónde está el sol, lluvia, nubes, niebla, dorada: cuánto es la hora dorada } */
  _hora(cielo, horizonte, noche, c) {
    const A = this.acabado, L = LUZ.rmSol, K = LUZ.rmClima, d = this._dir || (this._dir = new THREE.Vector3(-0.42, 0.85, -0.31)), t = this._t = (this._t || 0) + 1 / 60, dia = 1 - noche;
    /* bajo el horizonte sale la luna; y nunca tan bajo que la sombra cruce toda la cuadra */
    const s = c.dir[1] > -0.03 ? c.dir : [-c.dir[0], Math.max(0.5, -c.dir[1]), -c.dir[2]], y = Math.max(s[1], 0.42), h = Math.hypot(s[0], s[2]) || 1, k = Math.sqrt(1 - Math.min(0.92, y) ** 2) / h;
    d.set(s[0] * k, Math.min(0.92, y), s[2] * k).normalize(); L.set(c.dir[0], Math.max(-0.2, s[1]), c.dir[2], dia); const l = Math.hypot(L.x, L.y, L.z) || 1; L.x /= l; L.y /= l; L.z /= l; if (c.dir[1] <= -0.03) { L.x = d.x; L.y = d.y; L.z = d.z; }
    this._mojado = (this._mojado || 0) + ((c.lluvia ? 1 : 0) - (this._mojado || 0)) * (c.lluvia ? 0.01 : 0.0015); if (this._t < 0.1) this._mojado = c.lluvia ? 1 : 0;   // la calle se moja rápido y se seca despacio
    K.set(this._mojado, noche, t, c.lluvia ? 1 : c.nubes); LUZ.rmViento.set(t * 7, t * 3.2, 0, 0);
    const o = c.dorada || 0, gris = c.lluvia ? 1 : 0; this.sol.intensity = (0.9 + 3.0 * dia) * (1 - 0.5 * gris); this.hemi.intensity = 1.15 - 0.1 * dia + 0.35 * gris; this.sol.color.lerp(this._oro || (this._oro = new THREE.Color('#ffab5e')), 0.6 * o);
    if (!A.activo) return; A.cielo(cielo, horizonte, gris); const u = A.mat.uniforms;
    u.uTono2.value.set(1.02 + 0.5 * noche + 0.1 * gris, 0.5 + 0.35 * noche, this._D || 100, c.niebla ? 2.6 : 1 - 0.5 * noche); u.uBalance.value.set(1 + 0.07 * o - 0.02 * noche - 0.03 * gris, 1 - 0.01 * o, 1 - 0.1 * o + 0.05 * noche + 0.04 * gris);
    u.uRayoC.value.copy(this.sol.color).multiplyScalar(0.13 * dia + 0.05 * noche); A.mAire.uniforms.uAire.value.x = (0.0016 + 0.0022 * o + (c.niebla ? 0.006 : 0) + 0.0012 * gris);
  }
  /* la altura del agua más cercana al foco (a menos de 110 m), para que el río refleje la ciudad; null si no hay */
  _rio(x, zv) {
    if (this._rioT && this.cuadros - this._rioT < 45) return this._rioY; this._rioT = this.cuadros + 1; let m = 110 * 110, y = null;
    for (const g of this.mundo.sectores.values()) for (const o of g.children || []) if (o.name === 'agua' && o.geometry) { const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i += 2) { const d = (p.getX(i) - x) ** 2 + (p.getZ(i) + zv) ** 2; if (d < m) { m = d; y = p.getY(i); } } }
    return this._rioY = y;
  }
  /* (5.0) la noche: la hilera de faroles de cada calle (los 110 más cercanos): el charco de luz cálida y el bombillo. Salen
     de las calles de El Metro (VC.near), cada 26 m y a lado y lado, siempre en el mismo sitio */
  faroles(x, zv, noche) {
    if (!this._far) {
      const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 }), g = c.getContext('2d'), d = g.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, 'rgba(255,214,138,1)'); d.addColorStop(0.35, 'rgba(255,186,92,.5)'); d.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = d; g.fillRect(0, 0, 64, 64);
      const m = this._far = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -200 }), 220); m.frustumCulled = false; m.count = 0; m.renderOrder = 3; this.escena.add(m);
    }
    const f = this._far; f.visible = noche > 0.05; if (!f.visible) return; f.material.opacity = Math.min(1, noche) * 0.62;
    if (this._farT && this.cuadros - this._farT < 20) return; this._farT = this.cuadros;
    const M = this._farM || (this._farM = new THREE.Matrix4()); let n = 0;
    const y = Z_NORTE - zv, L = [], R = 150;
    for (const c of VC.near(x - R, y - R, x + R, y + R)) {
      if (c.k === 7) continue; const P = c.P, w = (c.w || 8) / 2 + 0.8; let s = 6, lado = 1;
      for (let i = 2; i < P.length; i += 2) {
        const ax = P[i - 2], ay = P[i - 1], dx = P[i] - ax, dy = P[i + 1] - ay, l = Math.hypot(dx, dy); if (l < 0.01) continue;
        for (; s < l; s += 26) { const px = ax + dx * s / l - dy / l * w * lado, py = ay + dy * s / l + dx / l * w * lado, d = Math.hypot(px - x, py - y); lado = -lado; if (d < R) L.push([d, px, py]); }
        s -= l;
      }
    }
    L.sort((a, b) => a[0] - b[0]);
    const T = []; for (const q of L) { if (T.length >= 110) break; if (!T.some(o => Math.hypot(o[1] - q[1], o[2] - q[2]) < 11)) T.push(q); }   // en los cruces, uno solo
    for (const [, px, py] of T) { const h = this.suelo(...aValle(px, py)); if (!Number.isFinite(h)) continue; M.makeScale(19, 1, 19).setPosition(px, h + 0.5, py - Z_NORTE); f.setMatrixAt(n++, M); M.makeScale(2.8, 1, 2.8).setPosition(px, h + 6.4, py - Z_NORTE); f.setMatrixAt(n++, M); }
    f.count = n; f.instanceMatrix.needsUpdate = true;
  }
  /* la bruma empieza más allá de lo que se ve alrededor del foco (D: la distancia de la cámara): lo cercano queda nítido */
  niebla(D, espesa = 0) { this._D = D; const f = this.escena.fog, k = Math.max(0, Math.min(1, espesa)); f.near = D * 1.15 + 160 * (1 - 0.75 * k); f.far = D * 1.15 + 1500 * (1 - 0.7 * k); }
  /* el cielo: un degradado del color de arriba al del horizonte, rehecho solo si cambian */
  _cielo(arriba, horizonte) {
    const k = arriba + horizonte; if (this._cieloK === k) return; this._cieloK = k;
    const c = this._cieloLienzo || (this._cieloLienzo = Object.assign(document.createElement('canvas'), { width: 2, height: 256 })), g = c.getContext('2d'), d = g.createLinearGradient(0, 0, 0, 256);
    d.addColorStop(0, arriba); d.addColorStop(0.62, horizonte); d.addColorStop(1, horizonte); g.fillStyle = d; g.fillRect(0, 0, 2, 256);
    if (!this._cieloTex) { this._cieloTex = new THREE.CanvasTexture(c); this._cieloTex.colorSpace = THREE.SRGBColorSpace; }
    this._cieloTex.needsUpdate = true; this.escena.background = this._cieloTex;
  }
  tam(ancho, alto) {
    const r = this.render, s = r.getSize(this._v2 || (this._v2 = new THREE.Vector2()));
    if (Math.round(s.x) !== Math.round(ancho) || Math.round(s.y) !== Math.round(alto)) r.setSize(ancho, alto, false);
  }
  /* un cuadro: el valle alrededor del foco, la sombra del sol que lo sigue y el acabado de Run City. Lo que tapa al jugador desde la
     cámara (el tablero del viaducto, un puente, un edificio) se oculta entero, como en Run City (tapar). Si estás dentro de lo que
     se oculta (el edificio de una estación, un centro comercial), su silueta baja al 5 %, como en los interiores de Run City: con
     sus pisos y techos al 16 % apilados la pantalla se lavaba de blanco */
  dibujar(foco, jugador = null, presupuestoMs = 6) {
    const [x, y, zv] = foco, s = this.sol;
    if (jugador) {
      CORTE.uCam.value.copy(this.camara.position); CORTE.uJug.value.set(jugador[0], jugador[1] + 1.0, jugador[2]); this.mundo.tapar(CORTE.uCam.value, CORTE.uJug.value);
      const jx = jugador[0], jz = -jugador[2], jy = jugador[1]; let dentro = false;
      for (const o of this.mundo._tapados || []) { const c = o.caja; if (c && jx > c[0] && jx < c[2] && jz > c[1] && jz < c[3] && jy + 1 > (o.base || 0) - 1 && jy < Math.max((o.base || 0) + (o.alto || 0), typeof o.techo === 'number' ? o.techo : -Infinity)) { dentro = true; break; } }
      CORTE.uFantasma.value = dentro ? 0.05 : 0.16;
    }
    this.mundo.actualizar(x, zv, presupuestoMs);
    this._sombraSinTapa(); this.faroles(x, zv, this._noche || 0);
    if (this.mundo.animar) this.mundo.animar(1 / 60);
    if (!this.particulas) { s.target.position.set(x, y, -zv); s.position.set(x - 150, y + 320, -zv - 110); s.target.updateMatrixWorld(); this.acabado.dibujar(this.escena, this.camara); this.cuadros++; return; }
    /* (5.1) la sombra sigue al sol, cubre lo que se ve (más fina de cerca) y se corre por texeles enteros, para que no tiemble */
    const D = this._D || 100, d = this._dir || (this._dir = new THREE.Vector3(-0.42, 0.85, -0.31)), R = D < 70 ? 90 : D < 150 ? 150 : 260, c = s.shadow.camera; if (c.right !== R) { c.left = c.bottom = -R; c.right = c.top = R; c.updateProjectionMatrix(); }
    const tx = 2 * R / s.shadow.mapSize.x, X = Math.round(x / tx) * tx, Y = Math.round(y / tx) * tx, Z = Math.round(-zv / tx) * tx; s.target.position.set(X, Y, Z); s.position.set(X + d.x * 420, Y + d.y * 420, Z + d.z * 420); s.target.updateMatrixWorld();
    const A = this.acabado, j = jugador || [x, y, -zv], rio = A.nivel > 2 && this._mojado < 0.2 ? this._rio(x, zv) : null;
    this.particulas.paso(x, y, -zv, this.lienzo.height / (2 * Math.tan(this.camara.fov * Math.PI / 360))); if (this.matas) this.matas.poner(this.mundo, x, zv);
    if (A.activo) {
      const v = (this._pj || (this._pj = new THREE.Vector3())).set(j[0], j[1] + 1, j[2]).project(this.camara), a = A.mAire.uniforms; a.uAire.value.y = D + 80; a.uAire.value.z = y; a.uNubes.value.set(y + 120, y + 175, Math.max(0, Math.min(1, (D - 230) / 120)) * 0.8, 0);
      A.mat.uniforms.uBarrido.value.set(v.x * 0.5 + 0.5, v.y * 0.5 + 0.5, Math.min(0.2, 3.2 / D), QUIETO ? 0 : 0.55);
      A.op = { sol: s, espejo: this._mojado > 0.2 ? y : rio, espejoAlto: this._mojado > 0.2 ? 1.6 : 3 };
    }
    A.dibujar(this.escena, this.camara); this.cuadros++;
  }
  /* a cada malla de los sectores que lleva la marca de lo oculto (aTapa), su sombra sin lo oculto. Un sector se arma por partes:
     se vuelve a mirar solo cuando cambia cuántas mallas tiene */
  _sombraSinTapa() {
    for (const g of this.mundo.sectores.values()) {
      if (!g || g.userData.m3dSombra === g.children.length) continue;
      g.userData.m3dSombra = g.children.length;
      for (const o of g.children) if (o.isMesh && o.geometry && o.geometry.attributes.aTapa && !o.customDepthMaterial) o.customDepthMaterial = profundidadSinTapa();
    }
  }
}
