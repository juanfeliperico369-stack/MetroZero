/* El Metro 3D · lo que se mueve en el valle, en 3D. Cada cuadro se lee del juego (Ciudad, TRAF, Gente y el estado de la partida,
   en metros de El Metro) y se pone en el valle con los modelos de Run City. El juego no cambia: aquí solo se mira y se dibuja.
   - Tú: el cuerpo articulado de Run City (comun/modelos/personaje.js) con tu ropa de El Metro (Perfil.ped: piel, pelo, camisa,
     pantalón y gorra), a pie o en tu vehículo: la bici de EnCicla, la patineta y el monopatín eléctricos, el skate, los patines y
     la moto llevan tu cuerpo encima; el taxi, el carro y la camioneta te llevan adentro; el bus, el alimentador y el articulado
     son los buses de Run City. De pasajero (en el metro, el tranvía, el cable o un bus) vas adentro: no se te ve.
   - El tráfico de El Metro (carros, taxis, motos y buses de ruta, en sus carriles y con sus semáforos), la gente de los andenes
     con sus perros y sus paraguas, los vendedores de las estaciones y la gente con nombre (Gente), con su cuerpo.
   - Los trenes de las líneas A y B (tres coches con la franja de su línea, en el viaducto del valle), el tranvía de Ayacucho, el
     Metroplús articulado, los alimentadores y las cabinas de los cables.
   - Los semáforos de 32 s de El Metro (TRAF), en poste, con la luz de su fase; las estaciones de EnCicla y lo que está parqueado
     (taxis, bicis, motos, patinetas, carros, buses): lo que se puede tomar. Las estaciones del Metroplús y los paraderos de los
     alimentadores (los modelos de Run City para El Metro, comun/modelos/paradero-bus.js).
   - La meta (el destino de la historia, del oficio o de la guía): una columna de luz y una flecha que baja. Nada se pinta en el
     suelo.
   Todo va en mallas instanciadas por tipo (pocas llamadas de dibujo) y solo lo que está cerca. */
import { THREE, Z_NORTE, aValle } from './mundo3d.js';
import { crearPersonaje, VESTUARIO_BASE } from './valle/comun/modelos/personaje.js';
import { vehiculo, motoTrafico, ESCALA_REAL } from './valle/comun/modelos/vehiculos.js';
import { CIUDAD } from './valle/comun/modelos/ciudad.js';
import { Multitud } from './valle/comun/modelos/cuerpo.js';
import { busAlimentador } from './valle/comun/modelos/bus-alimentador.js';
import { paraderoAlimentador, estacionCorredor } from './valle/comun/modelos/paradero-bus.js';
import { Malla, materialPlano, mallaRueda, unir } from './valle/comun/modelos/malla.js';
import { MUNDO_CURVO } from './valle/juego/src/motor.js';

/* el rumbo de El Metro (a: 0 al este, crece hacia el sur) al giro en y de un modelo de Run City (su frente mira a −Z) */
export const giroDe = a => Math.atan2(-Math.cos(a), -Math.sin(a));
/* tu vehículo de El Metro (VEH de 36-libre.js) en Run City; los que no están aquí van en los buses de Run City */
export const VEH_RC = { bici: 'bike', scooter: 'escooter', monopatin: 'long', skate: 'skate', patines: 'inline', moto: 'moto', taxi: 'auto', carro: 'auto', camioneta: 'camion' };
/* los peinados de El Metro (PERFIL.peinados: corto, largo, rapado, crespo, coleta y trenzas) con los de Run City que más se parecen, y sus
   gorros (nada, gorra, sombrero aguadeño, casco de bici y gorro de lana): el sombrero no tiene modelo en Run City y el casco va como casco */
const PELO = ['corto', 'coleta', 'calvo', 'afro', 'coleta', 'moño'], GORRO = [null, 'gorra', null, null, 'boina'];
const PEINADO_TRAMA = { 'Rosalba': 5, 'Doña Marleny': 1 };   // el moño de Rosalba y la cola de doña Marleny (PELO); los demás, corto
const K = ESCALA_REAL;   // los vehículos de Run City están a la escala de Run Scooter: así quedan a tamaño real
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
const zs = y => y - Z_NORTE;   // la y de El Metro (al sur) es la z de la escena (también al sur), corrida al borde norte
const hashTxt = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };

/* un tipo de cosa en una malla instanciada: cada cuadro se llena de nuevo con lo que está cerca. kz alarga a lo largo (los buses) */
class Rebano {
  constructor(escena, geo, mat, cap, { sombra = true, color = false, nombre = '' } = {}) {
    const m = this.m = new THREE.InstancedMesh(geo, mat, cap); m.name = 'm3d-' + nombre; m.count = 0; m.frustumCulled = false; m.castShadow = sombra;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    if (color) { m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); m.instanceColor.setUsage(THREE.DynamicDrawUsage); }
    this.cap = cap; this.n = 0; escena.add(m);
  }
  empezar() { this.n = 0; }
  poner(x, y, z, ry = 0, k = 1, color = null, rx = 0, rz = 0, ky = k, kz = k) {
    if (this.n >= this.cap) return false;
    _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e); _m.compose(_p.set(x, y, z), _q, _s.set(k, ky, kz));
    this.m.setMatrixAt(this.n, _m); if (color != null && this.m.instanceColor) this.m.setColorAt(this.n, _c.set(color)); this.n++; return true;
  }
  terminar() { const m = this.m; m.count = this.n; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
}

/* ---------- los modelos que no trae Run City, a la medida de El Metro (sin letras ni logos) ---------- */
function conRuedas(m) {
  const gs = [m.geometria()];
  for (const r of m.ruedas || []) { const g = mallaRueda({ radio: r.radio, ancho: r.ancho, color: r.color, seg: r.seg, aro: r.aro }).geometria(); g.translate(r.centro[0], r.centro[1], r.centro[2]); gs.push(g); }
  return unir(gs);
}
/* el coche del metro (22 m, la franja del color de su línea) y el del tranvía (19,5 m, verde) */
function vagon(largo, ancho, franja) {
  const m = new Malla(), L = largo, W = ancho;
  m.caja(0, 2.0, 0, W, 3.2, L, '#f1f3f4'); m.caja(0, 1.35, 0, W + 0.04, 0.5, L - 0.4, franja);
  m.caja(0, 2.6, 0, W + 0.06, 0.95, L - 2.2, '#22303a'); m.caja(0, 3.72, 0, W - 0.5, 0.3, L - 1.6, '#b9c0c6');
  m.caja(0, 0.32, 0, W - 0.3, 0.55, L - 3, '#3a3f44');
  for (const s of [-1, 1]) m.caja(0, 2.4, s * (L / 2 + 0.02), W - 0.6, 1.0, 0.04, '#2b3640');
  return m;
}
/* la cabina del cable (2,6 × 2,2 m) colgada de su pinza; la franja del color de la línea va aparte */
function cabina() { const m = new Malla(); m.caja(0, -0.7, 0, 0.12, 1.4, 0.12, '#59606c'); m.caja(0, -0.08, 0, 0.5, 0.16, 0.9, '#3a3f44'); m.caja(0, -2.55, 0, 2.2, 2.3, 2.6, '#eef1f3'); m.caja(0, -2.3, 0, 2.24, 0.85, 2.64, '#25323d'); m.caja(0, -1.36, 0, 2.0, 0.1, 2.4, '#c9cdd1'); return m; }
function franjaCabina() { const m = new Malla(); m.caja(0, -3.62, 0, 2.26, 0.22, 2.66, '#ffffff'); return m; }
/* la estación de EnCicla de El Metro: la losa, la barra azul de los anclajes con sus postes verdes y el tótem (a lo largo de z) */
function anclaje() {
  const m = new Malla();
  m.caja(0.35, 0.06, 0, 2.2, 0.12, 8.2, '#cfd4d8');
  m.caja(-0.45, 0.38, -0.3, 0.16, 0.5, 7.2, '#0e2d55');
  for (let i = 0; i < 5; i++) m.caja(-0.45, 0.62, -3.1 + i * 1.4, 0.1, 0.95, 0.1, '#9bd341');
  m.caja(-0.3, 1.15, 3.85, 0.34, 2.2, 0.55, '#0e2d55'); m.caja(-0.12, 1.65, 3.85, 0.02, 0.5, 0.4, '#9bd341', 1);
  return m;
}
/* el perro de la gente (el color va en la instancia) */
function perro() {
  const m = new Malla(), c = '#ffffff';
  m.caja(0, 0.38, 0, 0.22, 0.22, 0.62, c); m.caja(0, 0.54, -0.37, 0.19, 0.19, 0.22, c); m.caja(0, 0.49, -0.5, 0.1, 0.09, 0.12, '#3a2c22');
  for (const sx of [-1, 1]) { m.caja(sx * 0.07, 0.65, -0.33, 0.05, 0.1, 0.05, c); for (const sz of [-1, 1]) m.caja(sx * 0.07, 0.14, sz * 0.22, 0.07, 0.28, 0.07, c); }
  m.caja(0, 0.5, 0.36, 0.04, 0.04, 0.2, c); return m;
}
/* el paraguas abierto, a la altura de la mano (el color va en la instancia) */
function paraguas() { const m = new Malla(); m.cilindro(0, 1.82, 0, 0.58, 0.3, 8, '#ffffff', 0, 0); m.cilindro(0, 1.25, 0, 0.015, 0.6, 4, '#ffffff'); return m; }
/* el carrito del vendedor: la caja con ruedas y el toldo (el toldo y el frente van del color de lo que vende) */
function carrito() {
  const m = new Malla();
  m.caja(0, 0.62, 0, 0.8, 0.7, 1.4, '#e8e4dc'); m.caja(0, 0.62, -0.71, 0.82, 0.5, 0.02, '#ffffff', 0.3);
  for (const sz of [-0.5, 0.5]) m.cilindro(0.42, 0.22, sz, 0.2, 0.06, 10, '#2a2a30');
  for (const sx of [-0.36, 0.36]) m.cilindro(sx, 0.97, 0.6, 0.02, 1.1, 4, '#5d6a72');
  m.caja(0, 2.08, 0.1, 1.3, 0.06, 1.7, '#ffffff', 0.15); return m;
}
const carritoColor = () => { const m = new Malla(); m.caja(0, 2.12, 0.1, 1.32, 0.04, 1.72, '#ffffff', 0.25); m.caja(0, 0.62, -0.72, 0.84, 0.5, 0.02, '#ffffff', 0.4); return m; };
function lampara() { const m = new Malla(); m.ico(0, 0, 0, 0.13, '#ffffff', 1); return m; }
function halo() { const m = new Malla(); m.cilindro(0, 0, 0, 0.6, 0.04, 16, '#ffffff', 1); return m; }
/* la meta: una columna de luz (abierta, sin tapas) y la flecha que baja sobre el destino */
function columnaLuz() {
  const g = new THREE.CylinderGeometry(1, 1, 1, 28, 1, true); g.translate(0, 0.5, 0);
  const n = g.attributes.position.count, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = 1 - g.attributes.position.getY(i);
  g.setAttribute('alfa', new THREE.BufferAttribute(a, 1)); return g;
}
function materialColumna() {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false, uniforms: { uT: { value: 0 } },
    vertexShader: 'attribute float alfa; varying float vA; varying vec3 vC; void main(){ vA = alfa; vC = instanceColor; vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vec2 d = w.xz - cameraPosition.xz; w.y -= ' + MUNDO_CURVO.toFixed(6) + ' * dot(d, d); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform float uT; varying float vA; varying vec3 vC; void main(){ float o = vA * vA * (0.55 + 0.12 * sin(uT * 4.0)); gl_FragColor = vec4(vC * o, o); }'
  });
}
function flecha() { const m = new Malla(); m.en(0, 1.0, 0, 0, Math.PI, 0, 1, 1, 1, q => q.cilindro(0, 0, 0, 0.95, 1.0, 4, '#ffffff', 0.9, 0)); m.cilindro(0, 1.0, 0, 0.34, 1.3, 8, '#ffffff', 0.9); return m; }

export class Actores {
  constructor(escena, mundo3d) {
    this.escena = escena; this.m3 = mundo3d; this.t = 0; this.errores = new Set();
    const mat = this.mat = materialPlano({ emision: 0.35 }), matB = materialPlano({ emision: 1.0 });
    const R = (geo, cap, o) => new Rebano(escena, geo, o && o.brillo ? matB : mat, cap, o);
    const g = m => m.geometria();
    /* el tráfico: los carros llevan su pintura en la instancia (el modelo es blanco donde va el color) */
    this.carros = R(conRuedas(vehiculo('auto', '#ffffff')), 110, { color: true, nombre: 'carros' });
    this.taxis = R(conRuedas(vehiculo('auto', '#f2c400')), 50, { nombre: 'taxis' });
    this.motos = R(g(motoTrafico(0)), 60, { nombre: 'motos' });
    this.camionetas = R(conRuedas(vehiculo('camion', '#1C5C9C')), 8, { nombre: 'camionetas' });
    this.busesRuta = R(g(busAlimentador({ variante: 'corredor', separarRuedas: false })), 30, { color: true, nombre: 'buses-ruta' });
    this.alimentadores = R(g(busAlimentador({ variante: 'alimentador', separarRuedas: false })), 30, { nombre: 'alimentadores' });
    this.articulados = R(g(busAlimentador({ variante: 'corredor', separarRuedas: false })), 40, { nombre: 'metroplus' });
    /* lo que está parqueado y se puede tomar, en dos ruedas o menos */
    this.bicis = R(conRuedas(vehiculo('bike', '#9bd341')), 260, { nombre: 'bicis' });
    this.patinetas = R(conRuedas(vehiculo('escooter', '#2ec4b6')), 40, { nombre: 'patinetas' });
    this.monopatines = R(conRuedas(vehiculo('long', '#3f6fd8')), 30, { nombre: 'monopatines' });
    this.skates = R(conRuedas(vehiculo('skate', '#f08a4b')), 30, { nombre: 'skates' });
    this.patines = R(g(vehiculo('inline', '#ff8fc7')), 30, { nombre: 'patines' });
    this.motosP = R(conRuedas(vehiculo('moto', '#EC343A')), 30, { nombre: 'motos-parqueadas' });
    /* la gente, sus perros y sus paraguas; los vendedores con su carrito */
    /* (13‑dic, B5) la gente de los andenes con el cuerpo con huesos de Run City: camina con su paso, espera con el celular o se queda
       quieta, con su camisa y su piel; toda en una malla instanciada. Lo que hace es lo de El Metro */
    this.gente = new Multitud(escena, 360, { emision: 0.35, nombre: 'm3d-gente' }); this.pasoPed = new WeakMap();
    this.perros = R(g(perro()), 40, { color: true, nombre: 'perros' });
    this.paraguas = R(g(paraguas()), 90, { color: true, sombra: false, nombre: 'paraguas' });
    this.carritos = R(g(carrito()), 30, { nombre: 'carritos' }); this.toldos = R(g(carritoColor()), 30, { color: true, sombra: false, nombre: 'toldos' });
    /* los semáforos de 32 s: el poste y sus tres luces (encendida o apagada por instancia) y un halo para verla desde arriba */
    this.postes = R(g(CIUDAD.semaforo()), 200, { nombre: 'semaforos' });
    this.lamparas = R(g(lampara()), 600, { color: true, sombra: false, brillo: true, nombre: 'lamparas' });
    this.halos = R(g(halo()), 200, { color: true, sombra: false, brillo: true, nombre: 'halos' });
    /* las estaciones de EnCicla, las del Metroplús y los paraderos de los alimentadores */
    this.anclajes = R(g(anclaje()), 40, { nombre: 'encicla' });
    this.corredor = R(g(estacionCorredor()), 30, { nombre: 'estaciones-metroplus' });
    this.paraderos = R(g(paraderoAlimentador()), 90, { nombre: 'paraderos' });
    /* el transporte */
    this.vagones = R(g(vagon(21.4, 3, '#ffffff')), 60, { color: true, nombre: 'metro' });
    this.tranvia = R(g(vagon(18.9, 2.7, '#59AB42')), 16, { nombre: 'tranvia' });
    this.cabinas = R(g(cabina()), 160, { nombre: 'cabinas' }); this.franjas = R(g(franjaCabina()), 160, { color: true, sombra: false, nombre: 'cabinas-franja' });
    /* la meta */
    this.matColumna = materialColumna();
    this.columnas = new Rebano(escena, columnaLuz(), this.matColumna, 8, { color: true, sombra: false, nombre: 'metas' }); this.columnas.m.renderOrder = 5;
    this.flechas = R(g(flecha()), 4, { color: true, sombra: false, brillo: true, nombre: 'flecha-destino' });
    this.todos = [this.carros, this.taxis, this.motos, this.camionetas, this.busesRuta, this.alimentadores, this.articulados, this.bicis, this.patinetas, this.monopatines, this.skates, this.patines, this.motosP,
      this.gente, this.perros, this.paraguas, this.carritos, this.toldos, this.postes, this.lamparas, this.halos, this.anclajes, this.corredor, this.paraderos, this.vagones, this.tranvia, this.cabinas, this.franjas, this.columnas, this.flechas];
    this.postesDe = new Map(); this.parada = new Map(); this.andenes = [];
    this.jug = null; this.jugY = null; this.otros = new Map();
    /* la ciudad va a tamaño real; la gente, un poco más grande para que se lea desde arriba (como en los juegos de mundo abierto
       vistos desde arriba): tú 1,3 veces de lejos y 1 bien de cerca; la gente de los andenes, 1,15 a 1. Lo ajusta _escalas */
    this.escalaJugador = 1.3; this.escalaGente = 1.15;
  }
  _escalas(zoomU) {
    const z = zoomU || 1, lejos = Math.max(0, Math.min(1, (1 - z) / 0.45)), cerca = Math.max(0, Math.min(1, (z - 1) / 2.6));
    this.escalaJugador = 1.7 + 0.3 * lejos - 0.7 * cerca; this.escalaGente = 1.45 + 0.2 * lejos - 0.45 * cerca;   /* (5.0) con la cámara a 84 m, la gente un poco más grande: se reconoce y se sigue */
  }
  /* la altura del suelo del valle en un punto de El Metro (la calle; o el puente, si va arriba). Lo que cae en un sector aún sin armar
     (lejos) toma la altura del jugador: así nada queda 1 400 m bajo el valle */
  alturaEn(x, y, arriba = false) { const h = this.m3.suelo(...aValle(x, y), arriba); return Number.isFinite(h) ? h : this.jugY != null ? this.jugY : 0; }
  _err(k, e) { if (this.errores.has(k)) return; this.errores.add(k); try { EM.errors.push('El Metro 3D · ' + k + ': ' + e.message); } catch { } console.warn('El Metro 3D · ' + k, e); }

  /* ---------- tú ---------- */
  _vestuario(kind, look) {
    const p = look || (typeof Perfil !== 'undefined' && Perfil.ped ? Perfil.ped() : {}), V = typeof VEH !== 'undefined' && kind ? VEH[kind] : null, g = p.gorro | 0;
    return { ...VESTUARIO_BASE, piel: p.skin || VESTUARIO_BASE.piel, colorPelo: p.hair || VESTUARIO_BASE.colorPelo, pelo: PELO[p.peinado | 0] || 'corto', camisa: p.col || '#1C5C9C', pantalon: p.pants || VESTUARIO_BASE.pantalon, casco: g === 3 || kind === 'moto' ? p.hatCol || '#f4f1e6' : null, accesorio: GORRO[g] || null, pintura: V && V.col || '#9bd341' };
  }
  /* tu cuerpo en tu vehículo: se rehace solo si cambias de vehículo o de ropa */
  _modelo(kind) {
    const veh = kind ? VEH_RC[kind] || 'foot' : 'foot', vest = this._vestuario(kind), clave = veh + JSON.stringify(vest);
    if (!this.jug || this.jug.clave !== clave) {
      if (this.jug) this.escena.remove(this.jug.modelo.raiz);
      const modelo = crearPersonaje({ vestuario: vest, vehiculo: veh });
      modelo.raiz.traverse(o => { if (o.isMesh) o.castShadow = true; });
      this.escena.add(modelo.raiz); this.jug = { clave, modelo, fase: 0, lad: 0, yaw: 0, hPrev: null, veh };
    }
    return this.jug;
  }
  /* tu bus (en Ciudad Libre o en el modo Bus): el articulado en dos cuerpos (el de adelante con h, el de atrás con h2) o el bus entero */
  _bus(kind, x, y, h, h2, yb) {
    if (kind === 'metroplus') { const L = 18, F = L * 0.63; this._articulado(x + Math.cos(h) * (L / 2 - F), y + Math.sin(h) * (L / 2 - F), h, h2, L, yb, yb); }   // la articulación, como en Ciudad.articulado
    else if (kind === 'alimentador' || kind === 'feeder') this.alimentadores.poner(x, yb, zs(y), giroDe(h), 1.18, null, 0, 0, 1.12, 12 / 7);
    else this.busesRuta.poner(x, yb, zs(y), giroDe(h), 1.1, '#f6c538', 0, 0, 1.08, 10.5 / 8.8);
  }
  /* el articulado del Metroplús por su articulación (hx, hy): el cuerpo de adelante con rumbo a, el de atrás con a2 (Ciudad.articuladoR) */
  _articulado(hx, hy, a, a2, L, y1, y2) {
    const F = L * 0.63, B = L - F - 0.9, fx = hx + Math.cos(a) * F / 2, fy = hy + Math.sin(a) * F / 2, bx = hx - Math.cos(a2) * (0.9 + B / 2), by = hy - Math.sin(a2) * (0.9 + B / 2);
    this.articulados.poner(fx, y1, zs(fy), giroDe(a), 1.16, null, 0, 0, 1.12, F / 8.8);
    this.articulados.poner(bx, y2 == null ? this.alturaEn(bx, by) : y2, zs(by), giroDe(a2), 1.16, null, 0, 0, 1.12, B / 8.8);
  }
  /* tú en Ciudad Libre: a pie, en tu vehículo o de pasajero (adentro, no se te ve) */
  _jugadorLibre(st, dt, yj) {
    const kind = st.mode === 'veh' && st.veh ? st.veh.kind : null, ride = st.mode === 'ride';
    if (ride || (kind && !VEH_RC[kind])) { if (this.jug) this.jug.modelo.raiz.visible = false; if (kind) this._bus(kind, st.x, st.y, st.h, st.h2 == null ? st.h : st.h2, yj); return; }
    const J = this._modelo(kind), V = kind && typeof VEH !== 'undefined' ? VEH[kind] : null, v = Math.abs(st.vf || 0);
    J.fase += v * dt;
    const dh = J.hPrev == null ? 0 : Math.atan2(Math.sin(st.h - J.hPrev), Math.cos(st.h - J.hPrev)); J.hPrev = st.h; J.yaw = dt > 0 ? J.yaw + (dh / dt - J.yaw) * Math.min(1, dt * 10) : J.yaw;
    /* la inclinación en las curvas de los de dos ruedas (física, un poco exagerada para que se lea en el celular) */
    let obj = 0; if (V && V.ciclo) obj = Math.max(-0.6, Math.min(0.6, -Math.atan(v * J.yaw / 9.81) * 1.4));   // el rumbo de El Metro crece hacia la derecha; el giro en z positivo inclina el modelo a su izquierda
    J.lad += (obj - J.lad) * Math.min(1, dt * 12);
    const r = J.modelo.raiz; r.position.set(st.x, yj + (st.jumpY || 0), zs(st.y)); r.rotation.order = 'YXZ'; r.rotation.set(0, giroDe(st.h), J.lad);
    r.scale.setScalar(this.escalaJugador * (kind === 'taxi' || kind === 'carro' ? 1 / this.escalaJugador : 1)); r.visible = true;
    J.modelo.posar({ rapidez: v, fase: J.fase, tiempo: this.t, enSuelo: !(st.jumpY > 0.05), frenando: v < 0.5, empujando: v > 0.3, giro: J.yaw, dt, caida: 0 });
  }
  /* la gente con nombre de Ciudad Libre (Gente), con su cuerpo y su ropa: hasta 8, las más cercanas */
  _otro(clave, p, dt) {
    let O = this.otros.get(clave);
    if (!O) { const look = p.vest || (typeof Perfil !== 'undefined' && Perfil.ped ? Perfil.ped(p.look || {}) : {}), modelo = crearPersonaje({ vestuario: this._vestuario(null, look), vehiculo: 'foot' }); this.escena.add(modelo.raiz); O = { modelo, fase: 0 }; this.otros.set(clave, O); }
    const v = Math.max(0, p.v || 0); O.fase += v * dt; O.visto = this.t;
    const r = O.modelo.raiz; r.position.set(p.x, this.alturaEn(p.x, p.y), zs(p.y)); r.rotation.set(0, giroDe(p.a || 0), 0); r.scale.setScalar(this.escalaGente * 1.05); r.visible = true;
    O.modelo.posar({ rapidez: v, fase: O.fase, tiempo: this.t, enSuelo: true, empujando: v > 0.3, dt });
  }

  /* ---------- cada cuadro ---------- */
  /* st: el estado de Ciudad Libre o de Bus; modo: 'libre' o 'bus'; yj: la altura a la que vas */
  actualizar(st, modo, dt, yj) {
    this.t += dt; this._dt = dt; this.matColumna.uniforms.uT.value = this.t; this.gente.uT.value = this.t; this._escalas(st.zoomU);
    for (const r of this.todos) r.empezar();
    this.jugY = yj;
    try { if (modo === 'libre') this._jugadorLibre(st, dt, yj); else { if (this.jug) this.jug.modelo.raiz.visible = false; this._bus(st.kind === 'metroplus' ? 'metroplus' : 'alimentador', st.x + Math.cos(st.h) * 2.4, st.y + Math.sin(st.h) * 2.4, st.h, st.h2 == null ? st.h : st.h2, yj); } } catch (e) { this._err('el jugador', e); }
    const cx = st.x, cy = st.y, cerca = (x, y, r) => Math.abs(x - cx) < r && Math.abs(y - cy) < r, alc = 420;
    const tramos = [
      ['las estaciones', () => this._estaciones(st, modo, cerca, alc)],   // antes que la gente: la que espera se para en los andenes
      ['el tráfico', () => this._trafico(cerca, alc)],
      ['la gente', () => this._gente(st, cerca, alc, dt)],
      ['los semáforos', () => this._semaforos(cerca, alc)],
      ['lo parqueado', () => this._parqueados(st, cerca, alc)],
      ['el transporte', () => this._transporte(st, cerca, alc)],
      ['la meta', () => this._meta(st, modo, cerca)]
    ];
    for (const [k, f] of tramos) try { f(); } catch (e) { this._err(k, e); }
    for (const r of this.todos) r.terminar();
    for (const [k, O] of this.otros) if (O.visto !== this.t) { O.modelo.raiz.visible = false; if (this.t - (O.visto || 0) > 20) { this.escena.remove(O.modelo.raiz); this.otros.delete(k); } }
  }
  /* nada (al salir de la ciudad 3D) */
  vaciar() { for (const r of this.todos) { r.empezar(); r.terminar(); } if (this.jug) this.jug.modelo.raiz.visible = false; for (const O of this.otros.values()) O.modelo.raiz.visible = false; }
  _trafico(cerca, alc) {
    for (const c of Ciudad.cars) {
      if (!cerca(c.x, c.y, alc)) continue;
      const alto = typeof VC !== 'undefined' && VC.PG && VC.carAlto ? VC.carAlto(c) : 0; if (alto < -2.5) continue;   // bajo tierra, en el tramo cubierto de un deprimido
      const y = this.alturaEn(c.x, c.y, alto > 0.4), ry = giroDe(c.a || 0), z = zs(c.y);
      switch (c.kind) {
        case 'taxi': this.taxis.poner(c.x, y, z, ry, K.auto); break;
        case 'moto': this.motos.poner(c.x, y, z, ry, K.moto); break;
        case 'bus': this.busesRuta.poner(c.x, y, z, ry, 1.1, c.col || '#f6c538', 0, 0, 1.08, 12 / 8.8); break;
        default: this.carros.poner(c.x, y, z, ry, K.auto, c.col || '#e9eef3');
      }
    }
  }
  _gente(st, cerca, alc, dt) {
    let i = 0;
    for (const q of Ciudad.peds) {
      if (!cerca(q.x, q.y, alc * 0.7) || q.client && st.job && st.job.client === q && st.job.stage === 1 && st.mode === 'veh' && Math.hypot(q.x - st.x, q.y - st.y) < 2) continue; i++;
      const y = this.alturaEn(q.x, q.y) + (this.andenes.length ? this.sobreAnden(q.x, q.y) : 0), z = zs(q.y), ry = giroDe(q.a || 0);
      if (q.dog) { this.perros.poner(q.x, y, z, ry, 1.1, q.col || '#8a5a32'); continue; }
      /* el paso sigue a lo que de verdad avanzó (una zancada de 1,4 m), y se suaviza la rapidez */
      let w = this.pasoPed.get(q); if (!w) { w = { x: q.x, y: q.y, v: 0, fase: (i * 1.7) % 6.28, s: hashTxt((q.col || '') + (q.skin || '') + (q.seed || i)) }; this.pasoPed.set(q, w); }
      const d = Math.hypot(q.x - w.x, q.y - w.y), dtp = Math.max(1e-3, this._dt || 1 / 60); w.x = q.x; w.y = q.y;
      if (d < 3) { w.v += (d / dtp - w.v) * Math.min(1, dtp * 6); w.fase += d * 4.4; } else w.v = 0;
      const anda = w.v > 0.15 && !q.wait, k = (q.kid ? 0.72 : 1) * this.escalaGente;
      this.gente.poner(q.x, y, z, ry, k, { semilla: w.s, clip: anda ? 'caminar' : q.wait && !q.umb && (w.s & 3) ? 'espera' : 'quieto', fase: w.fase, cantidad: anda ? Math.min(1.15, Math.max(0.3, w.v / 1.35)) : 0, camisa: q.col, piel: q.skin });
      if (q.umb) this.paraguas.poner(q.x, y, z, ry, k, q.col || '#1C5C9C');
    }
    /* los vendedores de las estaciones, con su carrito del color de lo que venden */
    for (const v of Ciudad.vendors || []) {
      if (!cerca(v.x, v.y, alc * 0.6)) continue; const y = this.alturaEn(v.x, v.y), z = zs(v.y), ry = giroDe(v.a || 0);
      this.carritos.poner(v.x, y, z, ry, 1); this.toldos.poner(v.x, y, z, ry, 1, v.col || '#F6C538');
      this.gente.poner(v.x + Math.cos(v.a || 0) * 1.1, y, zs(v.y + Math.sin(v.a || 0) * 1.1), ry + Math.PI, this.escalaGente, { semilla: (v.seed || 0) + 7, clip: 'conversa', cantidad: 1, fase: this.t });   // ofrece lo que vende
    }
    /* la gente con nombre (Ciudad Libre): las 8 más cercanas, con cuerpo */
    if (typeof Gente !== 'undefined' && Gente.todos) {
      const L = Gente.todos(st).filter(p => cerca(p.x, p.y, 160)).sort((a, b) => Math.hypot(a.x - st.x, a.y - st.y) - Math.hypot(b.x - st.x, b.y - st.y)).slice(0, 8);
      for (const p of L) this._otro('g:' + ((p.G && p.G.id) || p.id || L.indexOf(p)), p, dt);
    }
    /* la gente de la historia (st.trama): Rosalba, don Efraín, doña Marleny, Wílmar…, con la ropa y la piel de TRAMA_WHO */
    const npcs = st.trama && st.trama.npcs;
    if (npcs) npcs.forEach((n, i) => {
      if (n.done || !cerca(n.x, n.y, 220)) return;
      const W = (typeof TRAMA_WHO !== 'undefined' && (TRAMA_WHO[n.who] || TRAMA_WHO.Pasajero)) || {};
      this._otro('t:' + i + ':' + n.who, { x: n.x, y: n.y, a: n.a, v: 0, vest: { skin: W.skin, hair: W.hair || '#2a1a12', peinado: PEINADO_TRAMA[n.who] || 0, col: n.col || W.col, gorro: W.hat ? 1 : 0, hatCol: W.hat } }, dt);
    });
  }
  /* los semáforos de 32 s de El Metro: un poste en cada esquina, en la acera (fuera de la vía y de las fachadas del valle). El de la
     esquina noroeste y el de la sureste muestran el eje este‑oeste; los otros dos, el norte‑sur (TRAF.state: [EW, NS]) */
  _postes(L) {
    let P = this.postesDe.get(L); if (P) return P;
    const m = this.m3.mundo, [X, Z] = aValle(L.x, L.y); if (!this.m3.armado(X, Z)) return null;
    P = [];
    for (const [sx, sy, eje, ry] of [[-1, -1, 0, Math.PI / 2], [1, 1, 0, -Math.PI / 2], [1, -1, 1, Math.PI], [-1, 1, 1, 0]]) {
      let px = L.x + sx * 6, py = L.y + sy * 6;
      for (const d of [5, 7, 9, 11.5, 14]) {
        const qx = L.x + sx * d, qy = L.y + sy * d, [qX, qZ] = aValle(qx, qy);
        if (m.agua && m.agua(qX, qZ)) continue;
        const [rx, rz] = m.resolver(qX, qZ, 0.3, this.m3.suelo(qX, qZ)); if (Math.abs(rx - qX) + Math.abs(rz - qZ) > 0.01) continue;
        if (enVia(m, qX, qZ)) continue;
        px = qx; py = qy; break;
      }
      P.push({ x: px, y: py, eje, ry, h: this.alturaEn(px, py) });
    }
    this.postesDe.set(L, P); return P;
  }
  _semaforos(cerca, alc) {
    if (typeof TRAF === 'undefined' || !TRAF.lights) return;
    const cb = Save && Save.d && Save.d.settings && Save.d.settings.dalt, COL = cb ? { g: '#35b8ff', y: '#ffc93c', r: '#ff3fa4' } : { g: '#12d39b', y: '#ffb000', r: '#ff3b30' }, APAG = '#2a2f35';
    const t = Ciudad.t, k3 = 1.35, Y = [3.55, 3.25, 2.95], FASE = { r: 0, y: 1, g: 2 };
    for (const L of TRAF.lights) {
      if (!cerca(L.x, L.y, alc * 0.6)) continue;
      const P = this._postes(L); if (!P) continue; const s = TRAF.state(L, t);
      for (const q of P) {
        const f = s[q.eje], z = zs(q.y); this.postes.poner(q.x, q.h, z, q.ry, k3);
        const fx = Math.sin(q.ry), fz = Math.cos(q.ry), on = FASE[f];
        for (let i = 0; i < 3; i++) this.lamparas.poner(q.x + fx * 0.2 * k3, q.h + Y[i] * k3, z + fz * 0.2 * k3, q.ry, k3, i === on ? COL[f] : APAG);
        this.halos.poner(q.x, q.h + 4.1 * k3, z, 0, 1, COL[f]);
      }
    }
  }
  /* lo que está parqueado y se puede tomar (st.parked de Ciudad Libre) y las estaciones de EnCicla (st.docks) */
  _parqueados(st, cerca, alc) {
    for (const p of st.parked || []) {
      if (!cerca(p.x, p.y, alc * 0.7)) continue;
      const y = this.alturaEn(p.x, p.y), z = zs(p.y), ry = giroDe(p.a || 0);
      switch (p.kind) {
        case 'bici': this.bicis.poner(p.x, y, z, ry, K.bike); break;
        case 'scooter': this.patinetas.poner(p.x, y, z, ry, K.escooter); break;
        case 'monopatin': this.monopatines.poner(p.x, y, z, ry, K.long); break;
        case 'skate': this.skates.poner(p.x, y, z, ry, K.skate); break;
        case 'patines': this.patines.poner(p.x, y, z, ry, 1); break;
        case 'moto': this.motosP.poner(p.x, y, z, ry, K.moto); break;
        case 'taxi': this.taxis.poner(p.x, y, z, ry, K.auto); break;
        case 'carro': this.carros.poner(p.x, y, z, ry, K.auto, '#c0392b'); break;
        case 'camioneta': this.camionetas.poner(p.x, y, z, ry, K.camion); break;
        default: this._bus(p.kind, p.x, p.y, p.a || 0, p.a || 0, y);
      }
    }
    for (const D of st.docks || []) { if (!cerca(D.x, D.y, alc * 0.7)) continue; const x = D.x - 0.2, yy = D.y + 1.0; this.anclajes.poner(x, this.alturaEn(x, yy), zs(yy), Math.PI / 2); }
  }
  /* las estaciones del Metroplús y los paraderos de los alimentadores, en su punto de la línea (s.s).
     · El andén del Metroplús, a 5,8 m de la línea: los articulados van a 2,2 m, uno por sentido, y así ninguno lo atraviesa. Va del
       lado donde El Metro pinta el suyo, con el borde de abordar hacia la vía; en el modo Bus, los de tu línea van del lado de tu
       parada (Bus.stopPos: a 5,5 m a la izquierda de tu marcha), y ahí te espera la gente.
     · Los paraderos de los alimentadores, uno a cada lado de la calle, a 5,2 m, mirando a la vía.
     Los andenes quedan en this.andenes: la gente que espera encima (y tú, si subes a pie) se para sobre ellos */
  _estaciones(st, modo, cerca, alc) {
    this.andenes.length = 0;
    if (typeof NET === 'undefined') return;
    const activa = modo === 'bus' ? st.line : null, dirB = st.dir < 0 ? -1 : 1;
    for (const l of NET.lines) {
      if (l.kind !== 'brt' && l.kind !== 'feeder') continue;
      for (const s of l.st || []) {
        if (!cerca(s.x, s.y, alc * 0.8)) continue;
        if (l.kind === 'brt') {
          const D = l.id === activa ? dirB : 1, q = this._enLinea(l, s, -D * 5.8);
          this.corredor.poner(q.x, this.alturaEn(q.x, q.y), zs(q.y), giroDe(q.a) + (D < 0 ? Math.PI : 0));
          this.andenes.push({ x: q.x, y: q.y, c: Math.cos(q.a), s: Math.sin(q.a), l: 5.6, w: 2.2, h: 0.96 });
        } else for (const lado of [1, -1]) {
          const q = this._enLinea(l, s, lado * 5.2);
          this.paraderos.poner(q.x, this.alturaEn(q.x, q.y), zs(q.y), giroDe(q.a) + (lado > 0 ? Math.PI : 0));
        }
      }
    }
  }
  /* el punto de la estación s en su línea, corrido o metros a la derecha de la línea (NET.at); se guarda */
  _enLinea(l, s, o) {
    let M = this.parada.get(s); if (!M) this.parada.set(s, M = new Map());
    let q = M.get(o); if (!q) { const a = NET.at(l.P, Number.isFinite(s.s) ? s.s : NET.project(l.P, s.x, s.y).s, o); q = { x: a.x, y: a.y, a: a.a }; M.set(o, q); }
    return q;
  }
  /* la altura del andén del Metroplús bajo (x, y) de El Metro, o 0 si no hay */
  sobreAnden(x, y) {
    for (const A of this.andenes) { const dx = x - A.x, dy = y - A.y; if (Math.abs(dx * A.c + dy * A.s) < A.l && Math.abs(dy * A.c - dx * A.s) < A.w) return A.h; }
    return 0;
  }
  /* los rieles del valle (el viaducto de las líneas A y B y el tranvía), en una rejilla de 64 m: los trenes de El Metro se ponen
     sobre ellos (el juego decide dónde va cada tren; el valle, por dónde pasa exactamente su vía) */
  _rejillaRieles() {
    const m = this.m3.mundo, Rr = m && m.rieles; if (this._rejDe === Rr) return this._rej;
    this._rejDe = Rr; this._rej = null; if (!Rr) return null; const rej = this._rej = new Map();
    for (const L of Rr) for (let i = 1; i < L.pts.length; i++) {
      const a = L.pts[i - 1], b = L.pts[i], seg = { a, b, el: !!L.elevada };
      for (let gx = Math.floor(Math.min(a[0], b[0]) / 64); gx <= Math.floor(Math.max(a[0], b[0]) / 64); gx++)
        for (let gz = Math.floor(Math.min(a[1], b[1]) / 64); gz <= Math.floor(Math.max(a[1], b[1]) / 64); gz++) { const k = gx * 4096 + gz; let l = rej.get(k); if (!l) rej.set(k, l = []); l.push(seg); }
    }
    return rej;
  }
  _alRiel(x, zv, elevada) {
    const rej = this._rejillaRieles(); if (!rej) return null;
    const gx = Math.floor(x / 64), gz = Math.floor(zv / 64); let mejor = null, dm = 900;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const s of rej.get((gx + i) * 4096 + gz + j) || []) {
      if (s.el !== elevada) continue;
      const a = s.a, dx = s.b[0] - a[0], dz = s.b[1] - a[1], l2 = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (zv - a[1]) * dz) / l2));
      const px = a[0] + dx * t, pz = a[1] + dz * t, d = (px - x) ** 2 + (pz - zv) ** 2;
      if (d < dm) { dm = d; const l = Math.sqrt(l2); mejor = { x: px, z: pz, hx: dx / l, hz: dz / l }; }
    }
    return mejor;
  }
  /* un coche de tren en la vía: sobre el riel del valle si lo hay (cada sentido por su vía, a 1,9 m del eje), si no donde lo pone el
     juego. Devuelve la altura del piso del coche (la que toma la cámara si vas adentro) */
  _coche(reb, q, metro, color) {
    const [x, zv] = aValle(q.x, q.y), hx0 = Math.cos(q.a), hz0 = -Math.sin(q.a);
    let r = metro ? this._alRiel(x, zv, true) : null, elevada = !!r; if (!r) r = this._alRiel(x, zv, false); if (!r && metro) elevada = true;
    let px = x, pz = zv, hx = hx0, hz = hz0;
    /* cada tren por la vía de la derecha de su marcha, como en El Metro (NET.at con dir · 2) */
    if (r) { const s = r.hx * hx0 + r.hz * hz0 < 0 ? -1 : 1; hx = r.hx * s; hz = r.hz * s; const lado = elevada ? 1.9 : 1.6; px = r.x + hz * lado; pz = r.z - hx * lado; }
    const m = this.m3.mundo, y = elevada ? m.altura(px, pz) + 8.25 : this.m3.suelo(px, pz) + 0.2, yy = Number.isFinite(y) ? y : (this.jugY || 0);
    reb.poner(px, yy, -pz, giroDe(Math.atan2(-hz, hx)), 1, color);
    return yy;
  }
  _transporte(st, cerca, alc) {
    const lejos = alc * 2.2, montado = st.mode === 'ride' && st.ride;
    for (const v of Ciudad.transit) {
      const kind = v.line.kind, P = v.line.P, col = v.line.color;
      if (kind === 'metro' || kind === 'tram') {
        const carL = kind === 'metro' ? 22 : 19.5, n = kind === 'metro' ? 3 : 2;
        for (let i = 0; i < n; i++) {
          const s0 = v.s - v.dir * i * (carL + 1), q = Ciudad.cuerda(P, s0 - v.dir * carL * 0.15, s0 - v.dir * carL * 0.85, v.dir * 2); if (!cerca(q.x, q.y, lejos)) continue;
          const y = this._coche(kind === 'metro' ? this.vagones : this.tranvia, q, kind === 'metro', kind === 'metro' ? col : null);
          if (montado === v && i === 0) this.yRide = y + 1.2;
        }
      } else if (kind === 'brt') {
        const L = KIND.brt.len, F = L * 0.63, B = L - F - 0.9, o = v.dir * 2.2, h = NET.at(P, v.s - v.dir * F, o), f = Ciudad.cuerda(P, v.s - v.dir * 1.4, v.s - v.dir * (F - 1.4), o), r = Ciudad.cuerda(P, v.s - v.dir * (F + 1.5), v.s - v.dir * (F + 0.9 + B - 1), o);
        if (!cerca(h.x, h.y, lejos)) continue; const y = this.alturaEn(h.x, h.y);
        this._articulado(h.x, h.y, f.a, r.a, L, y, null);
        if (montado === v) this.yRide = y + 1.0;
      } else if (kind === 'feeder') {
        const K = KIND.feeder, q = Ciudad.cuerda(P, v.s - v.dir * 2.4, v.s - v.dir * (K.len - 2.6), v.dir * 2.2); if (!cerca(q.x, q.y, lejos)) continue;
        const y = this.alturaEn(q.x, q.y); this.alimentadores.poner(q.x, y, zs(q.y), giroDe(q.a), 2.5 / 2.1, null, 0, 0, 1.12, K.len / 7);
        if (montado === v) this.yRide = y + 1.0;
      }
    }
    /* las cabinas de los cables, por los cables del valle (sus torres y sus cotas): una cada 60 m, a 5 m/s, cada sentido por su cable.
       Si vas en una, la tuya va donde el juego te lleva, a la altura de su cable */
    const C = this.m3.mundo && this.m3.mundo.cables, t = Ciudad.t, sep = 60, [px, pzv] = aValle(st.x, st.y), rad = 520;
    if (C) for (const L of C) {
      const A = L.apoyos; if (!A || A.length < 2) continue;
      if (!L._largo) { let acc = 0; L._acum = A.map((p, i) => (acc += i ? Math.hypot(p.x - A[i - 1].x, p.z - A[i - 1].z) : 0)); L._largo = acc; }
      let lejosTodo = true; for (const p of A) if (Math.abs(p.x - px) < rad && Math.abs(p.z - pzv) < rad) { lejosTodo = false; break; } if (lejosTodo) continue;
      const total = L._largo, n = Math.max(1, Math.floor(total / sep)), col = L.color || '#e2231a';
      for (let k = 0; k < n; k++) for (const sd of [1, -1]) {
        const d = sd > 0 ? (k * sep + t * 5) % total : total - (k * sep + t * 5) % total, q = enCable(L, d, sd);
        if (Math.abs(q.x - px) > rad || Math.abs(q.z - pzv) > rad) continue;
        this.cabinas.poner(q.x, q.y, -q.z, q.ry); this.franjas.poner(q.x, q.y, -q.z, q.ry, 1, col);
      }
    }
    if (montado && montado.line.kind === 'cable' && C) {
      let mejor = null, dm = 1e9;
      for (const L of C) { const A = L.apoyos; if (!A || A.length < 2 || !L._largo) continue; for (let i = 1; i < A.length; i++) { const a = A[i - 1], b = A[i], dx = b.x - a.x, dz = b.z - a.z, l2 = dx * dx + dz * dz || 1, u = Math.max(0, Math.min(1, ((px - a.x) * dx + (pzv - a.z) * dz) / l2)), d = (a.x + dx * u - px) ** 2 + (a.z + dz * u - pzv) ** 2; if (d < dm) { dm = d; mejor = { y: a.cable + (b.cable - a.cable) * u, col: L.color || '#e2231a' }; } } }
      if (mejor && dm < 60 * 60) { const ry = giroDe(st.h || 0); this.cabinas.poner(st.x, mejor.y, zs(st.y), ry); this.franjas.poner(st.x, mejor.y, zs(st.y), ry, 1, mejor.col); this.yRide = mejor.y - 3.4; }
    }
  }
  /* la meta: la de la historia, la del oficio o la de la guía (Ciudad Libre), o la próxima parada (Bus) */
  _meta(st, modo, cerca) {
    const J = modo === 'bus' ? (st.ph !== 'stop' ? st.job : null) : st.goal || st.job || st.guia;
    if (!J || J.x == null || !cerca(J.x, J.y, 1200)) return;
    const y = this.alturaEn(J.x, J.y), col = '#F6C538', z = zs(J.y);
    this.columnas.poner(J.x, y, z, 0, 3.2, col, 0, 0, 30);
    const b = Math.abs(Math.sin(this.t * 2.6)) * 1.2; this.flechas.poner(J.x, y + 6.5 + b, z, this.t * 1.6, 1.4, col);
  }
}
/* el punto del cable a la distancia d de su recorrido, corrido 2,4 m hacia el lado de su sentido: [x, y, z] del valle y su giro */
function enCable(L, d, sd) {
  const A = L.apoyos; let i = 1; while (i < A.length - 1 && L._acum[i] < d) i++;
  const a = A[i - 1], b = A[i], seg = (L._acum[i] - L._acum[i - 1]) || 1, u = Math.max(0, Math.min(1, (d - L._acum[i - 1]) / seg)), ux = (b.x - a.x) / seg, uz = (b.z - a.z) / seg;
  return { x: a.x + (b.x - a.x) * u + uz * 2.4 * sd, z: a.z + (b.z - a.z) * u - ux * 2.4 * sd, y: a.cable + (b.cable - a.cable) * u, ry: giroDe(Math.atan2(-uz * sd, ux * sd)) };
}
/* ¿hay una vía de carros (o un puente) bajo [X, Z] del valle? */
export function enVia(m, X, Z) {
  const lv = m.rejVia && m.rejVia.get(Math.floor(X / 40) * 100000 + Math.floor(Z / 40));
  if (lv) for (const v of lv) {
    if (v.ha == null) continue;
    const dx = v.b[0] - v.a[0], dz = v.b[1] - v.a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((X - v.a[0]) * dx + (Z - v.a[1]) * dz) / l2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = X - v.a[0] - t * dx, ez = Z - v.a[1] - t * dz; if (ex * ex + ez * ez <= (v.rs + 0.3) * (v.rs + 0.3)) return true;
  }
  return false;
}
