/* El Metro · la luz de la ciudad en 3D (5.1): todo lo que se le suma a la tinta de la novela gráfica, escrito aquí y dibujado con
   código, sin archivos de textura ni librerías. El valle (src/3d/valle/) no se toca: se amplían los trozos de sombreador que comparten
   sus materiales y se pone este acabado en lugar del suyo.
   - Materiales: ruido procedural, mapas de normales y de rugosidad (cuatro superficies PBR en un solo arreglo de texturas), brillo
     GGX, borde de luz (fresnel), hojas y piel que dejan pasar la luz (dispersión subsuperficial), asfalto mojado, sombra de las
     nubes, cáusticas en el agua, y reflejos: del cielo (panorama HDR hecho en vivo) y planares (la calle mojada y el río).
   - Imagen: oclusión ambiental, luz y niebla volumétricas (siguen la sombra del sol), nubes volumétricas al alejar la cámara,
     dispersión del aire, desenfoque de movimiento, resplandor de lo que alumbra, tonos ACES y etalonaje por hora. Al final, la tinta.
   - Partículas: hojas, polvo al sol, cocuyos de noche y gotas que salpican. Matas de pasto hechas por código donde hay grama.
   Se acomoda al aparato: si el cuadro se demora, suelta primero lo que más pesa (Acabado3D._medir). En calidad baja no va nada. */
import { THREE, MUNDO_CURVO } from './valle/juego/src/motor.js';
import { Acabado } from './valle/juego/src/acabado.js';

const fijo = v => { v.clone = function () { return this; }; return v; };   // three.js copia los uniformes de cada material; estos se comparten
const CURVA = MUNDO_CURVO.toFixed(6);

/* ---------- las texturas: cuatro superficies de 256 × 256 (normal en RG, rugosidad en B, altura en A) ---------- */
const N = 256;
function azar(s) { return () => (s = s * 16807 % 2147483647) / 2147483647; }
/* ruido de valores que se repite sin costura, en octavas */
function ruido(semilla, base, octavas) {
  const r = azar(semilla), out = new Float32Array(N * N); let amp = 1, tot = 0;
  for (let o = 0, f = base; o < octavas; o++, f *= 2, amp *= 0.5) {
    const G = new Float32Array(f * f); for (let i = 0; i < G.length; i++) G[i] = r(); tot += amp;
    for (let y = 0; y < N; y++) { const v = y * f / N, y0 = v | 0, ty = v - y0, sy = ty * ty * (3 - 2 * ty), A = y0 % f * f, B = (y0 + 1) % f * f; for (let x = 0; x < N; x++) { const u = x * f / N, x0 = u | 0, tx = u - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % f, a = G[A + x0 % f], b = G[A + x1], c = G[B + x0 % f], d = G[B + x1]; out[y * N + x] += amp * (a + (b - a) * sx + (c - a + (a - b - c + d) * sx) * sy); } }
  }
  for (let i = 0; i < out.length; i++) out[i] /= tot; return out;
}
/* las celdas (Worley): la distancia al punto más cercano; da el follaje y las cáusticas */
function celdas(semilla, f) {
  const r = azar(semilla), P = []; for (let i = 0; i < f * f; i++) P.push([r(), r()]); const out = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const u = x * f / N, v = y * f / N, cx = u | 0, cy = v | 0; let m = 9; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const p = P[(cy + j + f) % f * f + (cx + i + f) % f], d = (cx + i + p[0] - u) ** 2 + (cy + j + p[1] - v) ** 2; if (d < m) m = d; } out[y * N + x] = Math.min(1, Math.sqrt(m)); }
  return out;
}
function superficies() {
  const fino = ruido(11, 16, 4), nube = ruido(23, 4, 6), hojas = celdas(31, 12), hojitas = celdas(37, 28), D = new Uint8Array(N * N * 4 * 4);
  const pon = (capa, alto, fuerza, rug, alfa) => {
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, o = (capa * N * N + i) * 4, dx = alto(x + 1 & 255, y) - alto(x - 1 & 255, y), dy = alto(x, y + 1 & 255) - alto(x, y - 1 & 255);
      D[o] = 128 + Math.max(-127, Math.min(127, -dx * fuerza * 127)); D[o + 1] = 128 + Math.max(-127, Math.min(127, -dy * fuerza * 127));
      D[o + 2] = Math.max(0, Math.min(255, rug(x, y) * 255)); D[o + 3] = Math.max(0, Math.min(255, alfa(x, y) * 255));
    }
  };
  const F = (x, y) => fino[y * N + x], Q = (x, y) => nube[y * N + x], C = (x, y) => hojas[y * N + x], c = (x, y) => hojitas[y * N + x];
  /* 0 · grano (asfalto, concreto, revoque): normal y rugosidad del ruido fino; en el alfa, las nubes */
  pon(0, F, 5, (x, y) => 0.55 + 0.5 * F(x, y), (x, y) => (Q(x, y) - 0.5) * 2.2 + 0.5);
  /* 1 · ladrillo a soga, 8 por 16 hiladas: la junta hundida y cada ladrillo con su tono */
  const T = Array.from({ length: 160 }, azar(77)), lad = (x, y) => { const h = y >> 4, u = x + (h & 1) * 16 & 255, a = Math.min(u & 31, 31 - (u & 31)), b = Math.min(y & 15, 15 - (y & 15)); return Math.min(1, Math.min(a, b) / 2) * 0.8 + F(x, y) * 0.2; };
  pon(1, lad, 1.5, (x, y) => 0.95 - 0.2 * lad(x, y), (x, y) => { const h = y >> 4, u = x + (h & 1) * 16 & 255; return lad(x, y) * (0.55 + 0.45 * T[(h * 8 + (u >> 5)) % 160]); });
  /* 2 · teja de barro: canales de 32 px y su traslapo cada 64 */
  const tej = (x, y) => Math.abs(Math.sin(x * Math.PI / 32)) * 0.8 + (y & 63) / 63 * 0.35;
  pon(2, tej, 2.6, (x, y) => 0.75 + 0.2 * F(x, y), (x, y) => tej(x, y) * 0.62 * (0.75 + 0.5 * T[((y >> 6) * 8 + (x >> 5)) % 160]));
  /* 3 · hojas: racimos grandes y hojas chicas; en el alfa, la distancia de celda (el borde de la copa y las cáusticas) */
  const hoj = (x, y) => 1 - C(x, y) * 0.75 - c(x, y) * 0.35;
  pon(3, hoj, 3.4, (x, y) => 0.55 + 0.35 * c(x, y), (x, y) => C(x, y) * 0.62 + c(x, y) * 0.38);
  const t = new THREE.DataArrayTexture(D, N, N, 4); t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return fijo(t);
}

/* ---------- lo que comparten todos los materiales ---------- */
const negra = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); negra.needsUpdate = true;
const VIVAS = { length: 2, 0: negra, 1: negra };   // [el panorama HDR, el reflejo plano]: no es un Array para que three.js no lo copie
const U = {
  rmTex: null, rmVivas: VIVAS, rmSol: fijo(new THREE.Vector4(0, 1, 0, 1)), rmClima: fijo(new THREE.Vector4(0, 0, 0, 1)),   // clima: mojado, noche, tiempo, nubes
  rmEsp: fijo(new THREE.Vector4(0, 0, 0, 0)), rmEspM: fijo(new THREE.Matrix4()), rmViento: fijo(new THREE.Vector4(0, 0, 0, 0))   // espejo: altura, fuerza · viento: corrimiento de las nubes (x, z)
};
const PANO = `vec3 rmCielo(vec3 d, float lod){ return textureLod(rmVivas[0], vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5), lod).rgb; }`;
const DECL = `
uniform sampler2DArray rmTex; uniform sampler2D rmVivas[2]; uniform vec4 rmSol; uniform vec4 rmClima; uniform vec4 rmEsp; uniform mat4 rmEspM; uniform vec4 rmViento; varying vec3 vRm;
float rmRug = 0.8, rmF0 = 0.03, rmPiel = 0.0, rmNube = 1.0, rmMoja = 0.0, rmVid = 0.0, rmBorde = 0.12; vec3 rmBrillo = vec3(0.0); vec3 rmNg = vec3(0.0, 1.0, 0.0);
${PANO}
float rmSombraNube(vec3 p){ float n = texture(rmTex, vec3((p.xz + rmViento.xy) / 1500.0, 0.0)).a * 0.68 + texture(rmTex, vec3((p.xz + rmViento.xy * 1.35) / 520.0, 0.0)).a * 0.32; return 1.0 - 0.42 * rmClima.w * (1.0 - rmClima.y) * smoothstep(0.5, 0.68, n); }
/* el reflejo plano: la ciudad vista desde debajo de la calle (o del río), corrida por la normal */
vec4 rmEspejo(vec3 p, vec3 n){ if (rmEsp.y < 0.01) return vec4(0.0); vec4 q = rmEspM * vec4(p, 1.0); vec2 uv = q.xy / q.w + n.xz * 0.045; vec2 b = smoothstep(vec2(0.0), vec2(0.04), uv) * smoothstep(vec2(0.0), vec2(0.04), 1.0 - uv); return vec4(texture2D(rmVivas[1], uv).rgb, b.x * b.y * rmEsp.y * (1.0 - smoothstep(rmEsp.z, rmEsp.z * 2.5, abs(p.y - rmEsp.x)))); }
`;
/* la superficie: elige su textura por el material, el color y hacia dónde mira; corre la normal, pone la rugosidad y matiza */
const SUPERFICIE = `
{ vec3 N0 = inverseTransformDirection(normal, viewMatrix); rmNg = N0; float dc = distance(vRm, cameraPosition), cerca = 1.0 - smoothstep(130.0, 420.0, dc);
  vec3 T = vec3(1.0, 0.0, 0.0), B = vec3(0.0, 0.0, -1.0), an = abs(N0);
#ifdef RM_FACHADA
  if (N0.y < 0.965) { T = normalize(vec3(N0.z, 0.0, -N0.x) + 1e-5); B = cross(N0, T); }   // las paredes son planas: su textura va por la pared
#elif !defined( RM_SUELO ) && !defined( RM_VIA )
  if (an.x > an.y && an.x > an.z) { T = vec3(0.0, 0.0, 1.0); B = vec3(0.0, 1.0, 0.0); } else if (an.z > an.y) B = vec3(0.0, 1.0, 0.0);
#endif
  vec2 uv = vec2(dot(vRm, T), dot(vRm, B));
  vec3 c = diffuseColor.rgb; float verde = clamp((c.g - max(c.r, c.b)) * 9.0, 0.0, 1.0), barro = smoothstep(1.25, 1.7, c.r / max(c.b, 0.01)) * smoothstep(1.02, 1.2, c.r / max(c.g, 0.01));
  float piso = smoothstep(0.93, 0.985, N0.y), f = 0.0; vec4 t = vec4(0.5, 0.5, 0.8, 0.5); rmNube = rmSombraNube(vRm);
#if defined( RM_SUELO )
  t = texture(rmTex, vec3(uv / 3.4, mix(0.0, 3.0, step(0.5, verde)))); f = mix(0.5, 0.85, verde); rmPiel = verde * 0.45; rmMoja = rmClima.x * piso * (1.0 - verde * 0.8);
  if (verde < 0.5) { vec4 l = texture(rmTex, vec3(uv / 6.4, 1.0)); t.xy = mix(t.xy, l.xy, 0.6 * piso); t.a = mix(t.a, l.a, 0.75 * piso); }   // los andenes y las plazas, de adoquín
  diffuseColor.rgb *= mix(0.84 + 0.26 * t.a, 1.12 - 0.3 * t.a, verde);
#elif defined( RM_VIA )
  t = texture(rmTex, vec3(uv / 2.6, 0.0)); vec4 g = texture(rmTex, vec3(uv / 19.0, 0.0)); f = 0.55; rmMoja = rmClima.x * piso;
  diffuseColor.rgb *= (0.86 + 0.28 * g.a) * (0.94 + 0.12 * t.b);
#elif defined( RM_FACHADA )
  #ifdef USE_MAP
  rmVid = (1.0 - vLiso.x) * smoothstep(0.015, 0.05, sampledDiffuseColor.b - sampledDiffuseColor.r) * (1.0 - piso);
  #endif
  float techo = step(0.3, N0.y), teja = techo * max(barro, 1.0 - piso) * step(N0.y, 0.999);
  t = teja > 0.5 ? texture(rmTex, vec3(uv / 3.0, 2.0)) : barro > 0.5 && techo < 0.5 ? texture(rmTex, vec3(uv / vec2(2.9, 2.6), 1.0)) : texture(rmTex, vec3(uv / 4.2, 0.0));
  f = (teja > 0.5 ? 0.9 : barro > 0.5 ? 0.7 : 0.4) * (1.0 - rmVid); rmMoja = rmClima.x * piso * 0.8;
  diffuseColor.rgb *= mix(1.0, teja > 0.5 ? 0.72 + 0.56 * t.a : barro > 0.5 && techo < 0.5 ? 0.8 + 0.42 * t.a : 0.93 + 0.14 * t.a, cerca * (1.0 - rmVid));
#elif defined( RM_PLANO )
  /* las copas: la normal y el borde salen de las hojas (se recorta al sesgo), y la luz las atraviesa */
  t = texture(rmTex, vec3(uv / mix(4.0, 3.1, verde), mix(0.0, 3.0, step(0.35, verde)))); f = mix(0.35, 1.25, verde); rmPiel = verde * 0.8; rmMoja = rmClima.x * piso * (1.0 - verde);
  if (verde > 0.35) { float ndv = abs(dot(N0, normalize(cameraPosition - vRm))); if (dc < 260.0 && ndv < 0.42 * t.a) discard; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.42, 1.05), 0.85) * (1.22 - 0.55 * t.a); }
#else
  /* la gente y los vehículos: la pintura brilla y la piel deja pasar un poco de luz */
  float piel = smoothstep(1.12, 1.3, c.r / max(c.g, 0.01)) * smoothstep(1.05, 1.25, c.g / max(c.b, 0.01)) * step(c.r / max(c.b, 0.01), 4.0); rmPiel = 0.4 * piel; rmBorde = 0.3; t.b = 0.42 + 0.3 * piel; rmF0 = 0.045;
#endif
  t.xy = (t.xy * 2.0 - 1.0) * f * cerca * (1.0 - 0.75 * rmMoja); vec3 Np = normalize(N0 + T * t.x + B * t.y);
  /* mojado: oscurece, alisa y deja charcos donde el ruido hace hondo */
  float charco = 0.0; if (rmMoja > 0.01) { charco = smoothstep(0.54, 0.74, texture(rmTex, vec3(vRm.xz / 31.0, 0.0)).a) * rmMoja; Np = normalize(mix(Np, N0 + vec3(sin(vRm.x * 9.0 + rmClima.z * 7.0), 0.0, cos(vRm.z * 8.0 - rmClima.z * 6.0)) * 0.012 * rmClima.x, charco)); diffuseColor.rgb *= 1.0 - 0.42 * rmMoja; }
  rmRug = clamp(mix(mix(t.b, 0.34, rmMoja * 0.8), 0.06, max(charco, rmVid)), 0.05, 1.0); rmF0 = mix(rmF0, 0.06, max(charco, rmVid));
  vec3 V = normalize(cameraPosition - vRm); float nv = clamp(dot(Np, V), 0.0, 1.0), fr = rmF0 + (1.0 - rmF0) * pow(1.0 - nv, 5.0) * (1.0 - rmRug * 0.7); vec3 R = reflect(-V, Np);
  vec3 env = rmCielo(vec3(R.x, abs(R.y), R.z), rmRug * 5.5); float usa = max(max(rmVid, charco), smoothstep(0.7, 0.2, t.b) * (1.0 - rmMoja) + 0.18 * rmMoja);
  vec4 e = rmMoja > 0.05 ? rmEspejo(vRm - vec3(0.0, ${CURVA} * dot(vRm.xz - cameraPosition.xz, vRm.xz - cameraPosition.xz), 0.0), Np - N0) : vec4(0.0);
  env = mix(env, e.rgb, e.a); rmBrillo = env * fr * usa * mix(1.0, 5.0, e.a * charco) * (0.35 + 0.65 * max(rmVid, rmMoja));
  /* el borde fresco: el cielo que asoma por la orilla de las cosas */
  rmBrillo += rmCielo(N0, 5.0) * pow(1.0 - clamp(dot(N0, V), 0.0, 1.0), 3.0) * rmBorde * (0.4 + 0.6 * rmPiel + 0.6 * step(0.2, rmBorde)) * diffuseColor.rgb;
  normal = normalize((viewMatrix * vec4(Np, 0.0)).xyz); }`;
/* la luz del sol sobre cada superficie: difusa que envuelve lo que deja pasar luz, y brillo GGX con su rugosidad */
const DIRECTA = `
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 L = directLight.direction, luz = directLight.color * rmNube; float nl = dot( geometryNormal, L ), d = saturate( nl ), e = saturate( ( nl + rmPiel ) / ( ( 1.0 + rmPiel ) * ( 1.0 + rmPiel ) ) );
	vec3 col = BRDF_Lambert( material.diffuseColor ); reflectedLight.directDiffuse += luz * col * mix( d, e, step( 0.01, rmPiel ) );
	/* la luz que atraviesa la hoja o la piel sale más saturada */
	reflectedLight.directDiffuse += luz * col * material.diffuseColor * rmPiel * ( 0.9 * ( 1.0 - d ) + 1.6 * pow( saturate( dot( geometryViewDir, -L ) ), 3.0 ) );
	vec3 H = normalize( L + geometryViewDir ); float nh = saturate( dot( geometryNormal, H ) ), a = rmRug * rmRug, a2 = a * a, q = nh * nh * ( a2 - 1.0 ) + 1.0, nv = saturate( dot( geometryNormal, geometryViewDir ) );
	float D = a2 / ( 3.14159 * q * q + 1e-5 ), G = 0.25 / mix( mix( d, 1.0, a ) * mix( nv, 1.0, a ) + 0.05, 1.0, a ), F = rmF0 + ( 1.0 - rmF0 ) * pow( 1.0 - saturate( dot( H, geometryViewDir ) ), 5.0 );
	reflectedLight.directSpecular += luz * min( D * G * F, 5.0 ) * d;
}`;

let puesto = false;
/* mete lo anterior en los materiales Lambert (toda la ciudad, la gente y los vehículos) y Phong (el agua) de three.js */
export function prepararMateriales() {
  if (puesto) return; puesto = true; const C = THREE.ShaderChunk, falta = [];
  const cambia = (s, a, b, q) => { if (!s.includes(a)) { falta.push(q); return s; } return s.replace(a, () => b); };
  U.rmTex = superficies();
  C.rm_pars = DECL; C.rm_superficie = SUPERFICIE;
  C.lights_lambert_pars_fragment = cambia(C.lights_lambert_pars_fragment, C.lights_lambert_pars_fragment.slice(C.lights_lambert_pars_fragment.indexOf('void RE_Direct_Lambert'), C.lights_lambert_pars_fragment.indexOf('void RE_IndirectDiffuse_Lambert')), DIRECTA + '\n', 'la luz directa');
  for (const k of ['lambert', 'phong']) {
    const S = THREE.ShaderLib[k]; for (const n in U) S.uniforms[n] = { value: U[n] };
    S.vertexShader = cambia(cambia(S.vertexShader, 'void main() {', 'varying vec3 vRm;\nvoid main() {', k + ' v'), '#include <fog_vertex>', '#include <fog_vertex>\n\t{ vec4 rmP = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\n\trmP = instanceMatrix * rmP;\n#endif\n\tvRm = (modelMatrix * rmP).xyz; }', k + ' v2');
    S.fragmentShader = cambia(S.fragmentShader, 'void main() {', '#include <rm_pars>\nvoid main() {', k);
  }
  const L = THREE.ShaderLib.lambert, P = THREE.ShaderLib.phong;
  L.fragmentShader = L.fragmentShader.replace('#include <rm_pars>\n', '');   // en Lambert va antes de la luz directa, que lo usa
  L.fragmentShader = cambia(L.fragmentShader, '#include <lights_lambert_pars_fragment>', '#include <rm_pars>\n#include <lights_lambert_pars_fragment>', 'lambert pars');
  L.fragmentShader = cambia(L.fragmentShader, '#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n#include <rm_superficie>', 'lambert normal');
  L.fragmentShader = cambia(L.fragmentShader, 'reflectedLight.indirectDiffuse + totalEmissiveRadiance;', 'reflectedLight.indirectDiffuse + totalEmissiveRadiance + reflectedLight.directSpecular + rmBrillo;', 'lambert salida');
  /* el agua: refleja el cielo y la ciudad según el ángulo, y en lo claro se mueven las cáusticas */
  P.fragmentShader = cambia(P.fragmentShader, '#include <envmap_fragment>', `#ifdef RM_AGUA
	{ vec3 Na = inverseTransformDirection(normal, viewMatrix), V = normalize(cameraPosition - vRm); vec2 uv = vRm.xz; float t = rmClima.z;
	  float a = texture(rmTex, vec3(uv / 9.0 + vec2(t * 0.021, t * 0.013), 3.0)).a, b = texture(rmTex, vec3(uv / 7.3 - vec2(t * 0.017, -t * 0.019), 3.0)).a, k = pow(clamp(min(a, b) * 1.9, 0.0, 1.0), 5.0);
	  outgoingLight *= rmSombraNube(vRm); outgoingLight += diffuseColor.rgb * k * 1.7 * rmSol.w * max(rmSol.y, 0.0);
	  float fr = 0.05 + 0.95 * pow(1.0 - clamp(dot(Na, V), 0.0, 1.0), 5.0); vec3 R = reflect(-V, Na); vec3 env = rmCielo(vec3(R.x, abs(R.y), R.z), 1.5); vec4 e = rmEspejo(vRm - vec3(0.0, ${CURVA} * dot(uv - cameraPosition.xz, uv - cameraPosition.xz), 0.0), Na); env = mix(env, e.rgb * 2.2, e.a);
	  outgoingLight = mix(outgoingLight, env, clamp(fr * 2.6 + 0.1, 0.0, 0.85)); }
#endif
	#include <envmap_fragment>`, 'agua');
  if (falta.length) throw new Error('la luz 3D no encontró: ' + falta.join(', '));
}
/* a cada material de la ciudad, qué superficie es */
export function marcarMateriales(mat) {
  const D = { terreno: 'RM_SUELO', via: 'RM_VIA', agua: 'RM_AGUA', edificio: 'RM_FACHADA', volumen: 'RM_FACHADA', edificioLejos: 'RM_FACHADA', volumenLejos: 'RM_FACHADA', fantasma: 'RM_FACHADA', plano: 'RM_PLANO', planoLejos: 'RM_PLANO', planoFantasma: 'RM_PLANO' };
  for (const k in D) if (mat[k]) { (mat[k].defines || (mat[k].defines = {}))[D[k]] = ''; mat[k].needsUpdate = true; }
}

/* ---------- el cielo: un panorama HDR de 512 × 256 que se vuelve a pintar con la hora y el viento ---------- */
const PLENO = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const CIELO = `
precision highp sampler2DArray; uniform sampler2DArray rmTex; uniform vec3 uArriba; uniform vec3 uHor; uniform vec4 rmSol; uniform vec4 rmClima; uniform vec4 rmViento; varying vec2 vUv;
float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
float nub(vec2 p){ return texture(rmTex, vec3(p / 9.0, 0.0)).a * 0.62 + texture(rmTex, vec3(p / 3.1 + 0.37, 0.0)).a * 0.27 + texture(rmTex, vec3(p / 1.1, 0.0)).a * 0.11; }
void main(){
  float az = (vUv.x - 0.5) * 6.2831853, el = (vUv.y - 0.5) * 3.14159265; vec3 d = vec3(cos(el) * cos(az), sin(el), cos(el) * sin(az)); float y = max(d.y, 0.0), noche = rmClima.y;
  /* el aire: más hondo arriba, claro en el horizonte y encendido hacia el sol (Rayleigh y Mie, aproximados) */
  vec3 c = mix(uHor, uArriba, pow(y, 0.55)); float s = max(dot(d, rmSol.xyz), 0.0); vec3 oro = mix(vec3(1.0, 0.94, 0.82), vec3(1.0, 0.52, 0.2), 1.0 - smoothstep(0.05, 0.5, rmSol.y));
  c += oro * (0.28 * pow(s, 6.0) + 0.9 * pow(s, 60.0)) * rmSol.w; c += oro * 26.0 * smoothstep(0.9988, 0.9994, s) * rmSol.w;
  if (noche > 0.05) { vec2 g = floor(vUv * vec2(512.0, 256.0)); c += vec3(0.9, 0.95, 1.1) * step(0.9965, h1(g)) * noche * smoothstep(0.05, 0.3, d.y) * (1.0 - rmClima.w * 0.7); c += vec3(2.6, 2.7, 2.4) * smoothstep(0.9975, 0.9985, s) * noche; }
  /* las nubes: la densidad entre dos capas y su propia sombra, mirando hacia el sol */
  if (d.y > 0.015) { vec2 p = d.xz / (d.y + 0.14) * 2.4 + rmViento.xy / 420.0; float cob = mix(0.6, 0.36, rmClima.w), a = smoothstep(cob, cob + 0.2, nub(p)), b = smoothstep(cob, cob + 0.24, nub(p + rmSol.xz * 0.35)); vec3 luz = mix(mix(uHor, vec3(1.0), 0.55) * 1.25, oro * 1.9, 0.45 * pow(s, 3.0) + 0.15); vec3 som = mix(uArriba, uHor, 0.55) * 0.72; vec3 n = mix(luz, som, b * 0.78) * mix(1.0, 0.12, noche); c = mix(c, n, a * 0.94 * smoothstep(0.015, 0.16, d.y)); }
  /* la cordillera: tres filas de cerros, más azules cuanto más lejos, con las luces de las laderas de noche */
  for (int i = 0; i < 3; i++) { float k = float(i), u = vUv.x * (3.0 + k * 2.0) + k * 0.31, r = texture(rmTex, vec3(u, 0.13 + k * 0.29, 0.0)).a * 0.13 + texture(rmTex, vec3(u * 3.0, 0.7, 0.0)).a * 0.035 + 0.035 - k * 0.045; float m = smoothstep(r + 0.006, r - 0.006, el); vec3 cerro = mix(vec3(0.05, 0.11, 0.09), uHor, 0.62 - k * 0.2) * mix(1.0, 0.35, noche); vec2 g = floor(vUv * vec2(1024.0, 512.0)); cerro += vec3(1.6, 1.0, 0.45) * step(0.955, h1(g + k)) * noche * step(el, r - 0.02); c = mix(c, cerro, m); }
  gl_FragColor = vec4(max(c, 0.0), 1.0);
}`;

/* ---------- la luz en el aire, a media resolución: R la oclusión, G los rayos, B las nubes y A su luz ---------- */
const POS = `
uniform sampler2D tDepth; uniform mat4 uInv; uniform vec3 uCam;
vec3 rel(vec2 uv, float z){ vec4 q = uInv * vec4(vec3(uv, z) * 2.0 - 1.0, 1.0); return q.xyz / q.w; }
float granito(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`;
const AIRE = `
#include <packing>
precision highp sampler2DArray; uniform sampler2DArray rmTex; uniform sampler2D tSombra; uniform mat4 uSombraM; uniform vec4 uAire; uniform vec4 uNubes; uniform vec4 rmViento; uniform vec4 rmSol; uniform vec2 uPix; uniform float uPaso; varying vec2 vUv;
${POS}
float densidad(vec3 p){ return texture(rmTex, vec3(p.xz / 210.0 + rmViento.xy / 300.0 + p.y * 0.0031, 0.0)).a * 0.66 + texture(rmTex, vec3(p.xz / 62.0 + rmViento.xy / 160.0 - p.y * 0.008, 0.0)).a * 0.34; }
void main(){
  float z = texture2D(tDepth, vUv).r, az = granito(gl_FragCoord.xy); vec3 p = rel(vUv, z); float L = length(p); vec3 r = p / L;
  /* oclusión ambiental: cuánto tapa lo que rodea a cada punto, a menos de 2,6 m */
  float ao = 1.0;
  if (z < 0.99999 && uPaso > 0.5) {
    vec3 a = rel(vUv + vec2(uPix.x, 0.0), texture2D(tDepth, vUv + vec2(uPix.x, 0.0)).r) - p, b = p - rel(vUv - vec2(uPix.x, 0.0), texture2D(tDepth, vUv - vec2(uPix.x, 0.0)).r), c = rel(vUv + vec2(0.0, uPix.y), texture2D(tDepth, vUv + vec2(0.0, uPix.y)).r) - p, d = p - rel(vUv - vec2(0.0, uPix.y), texture2D(tDepth, vUv - vec2(0.0, uPix.y)).r);
    vec3 n = normalize(cross(dot(a, a) < dot(b, b) ? a : b, dot(c, c) < dot(d, d) ? c : d)); if (dot(n, r) > 0.0) n = -n;
    float R = clamp(uAire.w / L, 3.0, 40.0), s = 0.0;
    for (int i = 0; i < 9; i++) { float k = (float(i) + 0.5) / 9.0, t = az * 6.2831 + float(i) * 2.39996; vec2 q = vUv + vec2(cos(t), sin(t)) * R * k * uPix; vec3 v = rel(q, texture2D(tDepth, q).r) - p; float l = dot(v, v); s += max(0.0, dot(v, n) / sqrt(l + 1e-4) - 0.12) * smoothstep(9.0, 0.0, l); }
    ao = clamp(1.0 - s / 9.0 * 2.5, 0.0, 1.0);
  }
  /* los rayos: se camina desde la cámara preguntando en cada paso si el sol llega (el mapa de sombras); abajo el aire es más espeso */
  float vol = 0.0, tope = min(L, 700.0), pasos = uPaso > 1.5 ? 12.0 : 6.0, ini = max(0.0, tope - uAire.y); float cos1 = dot(r, rmSol.xyz), fase = 0.45 + 0.75 * pow(max(cos1, 0.0), 6.0) + 0.3 * cos1 * cos1;
  for (float i = 0.0; i < pasos; i++) { float t = ini + (tope - ini) * (i + az) / pasos; vec3 w = uCam + r * t; w.y += ${CURVA} * dot(r.xz, r.xz) * t * t; float ll = 1.0; vec4 q = uSombraM * vec4(w, 1.0); q.xyz /= q.w; if (all(greaterThan(q.xyz, vec3(0.0))) && all(lessThan(q.xyz, vec3(1.0)))) ll = step(q.z - 0.002, unpackRGBAToDepth(texture2D(tSombra, q.xy))); vol += ll * exp(-max(w.y - uAire.z, 0.0) / 26.0) * (0.55 + 0.9 * texture(rmTex, vec3(w.xz / 90.0 + rmViento.xy / 70.0, 0.0)).a); }
  vol *= (tope - ini) / pasos * uAire.x * fase;
  /* las nubes bajas: solo cuando la cámara sube por encima de ellas; el centro, donde estás, queda despejado */
  float A = 0.0, luz = 0.0;
  if (uNubes.z > 0.01 && r.y < -0.05) { float t0 = max(0.0, (uNubes.y - uCam.y) / r.y), t1 = min(L, (uNubes.x - uCam.y) / r.y); if (t1 > t0) { float dt = (t1 - t0) / 8.0; for (float i = 0.0; i < 8.0; i++) { vec3 w = uCam + r * (t0 + dt * (i + az)); float hh = (w.y - uNubes.x) / (uNubes.y - uNubes.x), D = smoothstep(0.56, 0.8, densidad(w) - abs(hh - 0.45) * 0.24); float o = (1.0 - A) * (1.0 - exp(-D * dt * 0.035)); luz += o * clamp(0.45 + 0.6 * hh - 1.3 * (densidad(w + rmSol.xyz * 22.0) - 0.62), 0.12, 1.0); A += o; } if (A > 0.001) luz /= A; A *= uNubes.z * smoothstep(0.16, 0.5, length((vUv - 0.5) * vec2(0.8, 1.0))); } }
  gl_FragColor = vec4(ao, clamp(vol, 0.0, 1.0), A, luz);
}`;
/* el resplandor: lo que pasa del umbral, a un cuarto, y dos pasadas de desenfoque */
const CLARO = 'uniform sampler2D tColor; uniform vec2 uPix; uniform float uUmbral; varying vec2 vUv; void main(){ vec3 s = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 o = vec2(i < 2 ? -1.0 : 1.0, i == 0 || i == 2 ? -1.0 : 1.0); vec3 c = min(texture2D(tColor, vUv + o * uPix).rgb, 12.0); float l = max(c.r, max(c.g, c.b)); s += c * clamp((l - uUmbral) / max(l, 0.001), 0.0, 1.0); } gl_FragColor = vec4(s * 0.25, 1.0); }';
const BORROSO = 'uniform sampler2D tColor; uniform vec2 uPix; varying vec2 vUv; void main(){ vec3 s = texture2D(tColor, vUv).rgb * 0.2; for (int i = 1; i < 5; i++) { float k = float(i) * 1.45, w = i == 1 ? 0.17 : i == 2 ? 0.12 : i == 3 ? 0.075 : 0.035; s += (texture2D(tColor, vUv + uPix * k).rgb + texture2D(tColor, vUv - uPix * k).rgb) * w; } gl_FragColor = vec4(s, 1.0); }';

/* el último pase es el de la tinta (acabado.js), con esto antes: se cambia por dónde entra el color y por dónde pasa a la pantalla */
const ANTES = `
uniform sampler2D tAire; uniform sampler2D tBrillo; uniform sampler2D rmVivas[2]; uniform vec4 rmSol; uniform vec4 rmClima; uniform mat4 uPrev; uniform vec3 uMovio; uniform vec4 uBarrido; uniform vec2 uPixA; uniform vec4 uTono2; uniform vec3 uBalance; uniform vec3 uAireC; uniform vec3 uRayoC; uniform float uPasoF;
${POS}${PANO}
/* tonos ACES (el ajuste de Stephen Hill): lo muy claro se dobla sin quemarse y sin perder el color */
vec3 aces(vec3 c){ c = mat3(0.59719, 0.076, 0.0284, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777) * c; c = (c * (c + 0.0245786) - 0.000090537) / (c * (0.983729 * c + 0.432951) + 0.238081); return clamp(mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602) * c, 0.0, 1.0); }
vec3 escena(){
  float z = texture2D(tDepth, vUv).r; vec3 p = rel(vUv, z), r = normalize(p); float L = length(p), hay = 1.0 - step(0.99999, z); vec3 c;
  /* desenfoque de movimiento: hacia donde corrió el mundo desde el cuadro anterior; tú, en el centro, quedas nítido */
  vec4 q = uPrev * vec4(p + uMovio, 1.0); vec2 v = (vUv - (q.xy / q.w * 0.5 + 0.5)) * uBarrido.w; float lv = length(v); v *= min(1.0, 0.014 / max(lv, 1e-5)) * smoothstep(uBarrido.z, uBarrido.z * 2.4, length((vUv - uBarrido.xy) * vec2(uTexel.y / uTexel.x, 1.0))) * hay;
  c = texture2D(tColor, vUv).rgb; if (dot(v, v) > 9e-7) { for (int i = 1; i < 6; i++) c += texture2D(tColor, vUv - v * (float(i) + granito(gl_FragCoord.xy) - 0.5) / 5.0).rgb; c /= 6.0; }
  if (hay < 0.5) c = rmCielo(r, 0.0);
  if (uPasoF > 0.5) {
    vec4 a = (texture2D(tAire, vUv + uPixA * vec2(0.75, 0.75)) + texture2D(tAire, vUv + uPixA * vec2(-0.75, 0.75)) + texture2D(tAire, vUv + uPixA * vec2(0.75, -0.75)) + texture2D(tAire, vUv - uPixA * vec2(0.75, 0.75))) * 0.25;
    c *= mix(vec3(1.0), mix(vec3(0.3, 0.24, 0.42), vec3(1.0), a.r), hay * 0.85);
    /* la dispersión del aire: lo lejano pierde rojo y toma el color del cielo */
    float lejos = max(L - uTono2.z, 0.0) * hay; vec3 ext = exp(-lejos * vec3(0.00042, 0.00062, 0.00098) * uTono2.w); c = c * ext + uAireC * (1.0 - ext) * 0.8;
    c += uRayoC * a.g; c = mix(c, mix(uAireC * 0.55, vec3(1.0, 0.97, 0.93) * (0.25 + 0.95 * rmSol.w), a.a), a.b);
    c += texture2D(tBrillo, vUv).rgb * uTono2.y;
  }
  return max(c, 0.0) * uTono2.x * uBalance;
}
`;

export class Acabado3D extends Acabado {
  constructor(r, op) {
    super(r, op); this.nivel = 0; if (!this.activo) return; this.nivel = 3; this.calidad = op.calidad;
    const RT = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, type: THREE.HalfFloatType, ...o });
    this.pano = RT(); this.pano.setSize(512, 256); Object.assign(this.pano.texture, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, wrapS: THREE.RepeatWrapping });
    this.aire = RT({ type: THREE.UnsignedByteType }); this.b1 = RT(); this.b2 = RT(); this.espejo = RT({ depthBuffer: true });
    VIVAS[0] = this.pano.texture; this._camE = new THREE.PerspectiveCamera(); this._v = this._v || [];
    const mat = (f, u) => new THREE.ShaderMaterial({ vertexShader: PLENO, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false }), v = x => ({ value: x }), com = { rmTex: v(U.rmTex), rmSol: v(U.rmSol), rmClima: v(U.rmClima), rmViento: v(U.rmViento) };
    const pos = this.pos = { tDepth: v(this.rt.depthTexture), uInv: v(new THREE.Matrix4()), uCam: v(new THREE.Vector3()) };
    this.mCielo = mat(CIELO, { ...com, uArriba: v(new THREE.Color('#4f93cf')), uHor: v(new THREE.Color('#d6ecf3')) });
    this.mAire = mat(AIRE, { ...com, ...pos, tSombra: v(negra), uSombraM: v(new THREE.Matrix4()), uAire: v(new THREE.Vector4(0, 260, 0, 900)), uNubes: v(new THREE.Vector4(0, 1, 0, 0)), uPix: v(new THREE.Vector2()), uPaso: v(2) });
    this.mClaro = mat(CLARO, { tColor: v(this.rt.texture), uPix: v(new THREE.Vector2()), uUmbral: v(1) }); this.mBorroso = mat(BORROSO, { tColor: v(null), uPix: v(new THREE.Vector2()) });
    /* el pase de la tinta, ampliado */
    const f = this.mat.fragmentShader, a = 'vec3 c = texture2D(tColor, vUv).rgb;', b = 'vec3 s = aSRGB(c);', o = 'vec2 o = uTexel * uTintaF.z;'; if (![a, b, o].every(x => f.includes(x))) throw new Error('la luz 3D no encontró el pase de la tinta');
    this.mat.fragmentShader = f.replace('uniform sampler2D tDepth;', '').replace('void main() {', () => ANTES + 'void main() {').replace(a, 'vec3 c = escena();').replace(b, 'vec3 s = aSRGB(aces(c));')
      .replace(o, 'vec2 o = uTexel * uTintaF.z * (1.0 + 0.28 * sin(gl_FragCoord.x * 0.061 + 2.0 * sin(gl_FragCoord.y * 0.047)));');   // el trazo no es parejo: lo hace una mano
    Object.assign(this.mat.uniforms, pos, { rmSol: com.rmSol, rmClima: com.rmClima, rmVivas: v(VIVAS), tAire: v(this.aire.texture), tBrillo: v(this.b1.texture), uPrev: v(new THREE.Matrix4()), uMovio: v(new THREE.Vector3()), uBarrido: v(new THREE.Vector4(0.5, 0.5, 0.07, 0)), uPixA: v(new THREE.Vector2()), uTono2: v(new THREE.Vector4(1, 0.6, 100, 1)), uBalance: v(new THREE.Vector3(1, 1, 1)), uAireC: v(new THREE.Color()), uRayoC: v(new THREE.Color()), uPasoF: v(1) });
    this._rot = new THREE.Matrix4(); this._camA = new THREE.Vector3(); this._n = 0;
  }
  _pase(m, rt) { const q = this.escena.children[0], r = this.r; q.material = m; r.setRenderTarget(rt); r.render(this.escena, this.cam); q.material = this.mat; }
  /* el panorama se repinta cuando cambia la hora o cada 40 cuadros (las nubes andan) */
  cielo(arriba, horizonte, gris = 0) { if (!this.activo) return; const u = this.mCielo.uniforms, a = u.uArriba.value.set(arriba), h = u.uHor.value.set(horizonte); if (gris) { const l = a.g * 0.8 + 0.06; a.setRGB(a.r + (l * 0.92 - a.r) * 0.8, a.g + (l - a.g) * 0.8, a.b + (l * 1.1 - a.b) * 0.8); h.multiplyScalar(0.78); } this.mat.uniforms.uAireC.value.copy(u.uHor.value).lerp(u.uArriba.value, 0.4); }
  /* el reflejo plano: la escena desde la cámara reflejada en el plano de la calle o del río, a un cuarto y cada dos cuadros */
  _reflejar(escena, cam, y, W, H) {
    const c = this._camE, V = THREE.Vector3, p = this._ep || (this._ep = [new V(), new V(), new V(), new THREE.Plane(), new THREE.Vector4(), new THREE.Vector4()]), [mira, up, tmp, pl, cp, q] = p, r = this.r;
    cam.getWorldDirection(mira); up.set(0, 1, 0).applyQuaternion(cam.quaternion);
    c.position.set(cam.position.x, 2 * y - cam.position.y, cam.position.z); c.up.set(up.x, -up.y, up.z); tmp.set(c.position.x + mira.x, c.position.y - mira.y, c.position.z + mira.z); c.lookAt(tmp); c.near = cam.near; c.far = cam.far; c.updateMatrixWorld(); c.projectionMatrix.copy(cam.projectionMatrix);
    U.rmEspM.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    /* el plano de corte va en la calle: lo de abajo no se refleja (Lengyel) */
    pl.setFromNormalAndCoplanarPoint(up.set(0, 1, 0), tmp.set(cam.position.x, y + 0.12, cam.position.z)).applyMatrix4(c.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const P = c.projectionMatrix.elements;
    q.set((Math.sign(cp.x) + P[8]) / P[0], (Math.sign(cp.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); cp.multiplyScalar(2 / cp.dot(q)); P[2] = cp.x; P[6] = cp.y; P[10] = cp.z + 1; P[14] = cp.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    const w = Math.max(64, W >> 2), h = Math.max(64, H >> 2); if (this.espejo.width !== w || this.espejo.height !== h) this.espejo.setSize(w, h);
    const auto = r.shadowMap.autoUpdate, f = U.rmEsp.y; r.shadowMap.autoUpdate = false; VIVAS[1] = negra; U.rmEsp.y = 0;
    try { r.setRenderTarget(this.espejo); r.clear(); r.render(escena, c); } finally { r.shadowMap.autoUpdate = auto; VIVAS[1] = this.espejo.texture; U.rmEsp.y = f; }
  }
  /* o: { sol: la luz direccional, foco: [x, y, z], D: distancia de la cámara, jugador, barrido, espejo: altura del plano o null } */
  dibujar(escena, cam, tinta = this.tinta, o = this.op || {}) {
    const r = this.r; if (!this.activo) { r.render(escena, cam); return; }
    const W = r.domElement.width, H = r.domElement.height, u = this.mat.uniforms, info = r.info, auto = info.autoReset, prev = r.getRenderTarget(), n = this.nivel, V2 = (x, a, b) => x.value.set(a, b);
    if (this.rt.width !== W || this.rt.height !== H) { this.rt.setSize(W, H); V2(u.uTexel, 1 / W, 1 / H); }
    const aw = Math.max(2, W >> 1), ah = Math.max(2, H >> 1), bw = Math.max(2, W >> 2), bh = Math.max(2, H >> 2);
    if (this.aire.width !== aw || this.aire.height !== ah) { this.aire.setSize(aw, ah); this.b1.setSize(bw, bh); this.b2.setSize(bw, bh); }
    info.autoReset = false; info.reset(); this._n++;
    try {
      const kc = this.mCielo.uniforms.uHor.value.getHex() + this.mCielo.uniforms.uArriba.value.getHex() * 7; if (this._kc !== kc || this._n % 40 === 1) { this._kc = kc; this._pase(this.mCielo, this.pano); }
      const refleja = n > 2 && o.espejo != null; U.rmEsp.x = refleja ? o.espejo : 0; U.rmEsp.z = o.espejoAlto || 1.6; U.rmEsp.y += ((refleja ? 1 : 0) - U.rmEsp.y) * 0.12; if (U.rmEsp.y < 0.02 && !refleja) U.rmEsp.y = 0;
      if (refleja && this._n % 2) this._reflejar(escena, cam, o.espejo, W, H);
      r.setRenderTarget(this.rt); r.render(escena, cam);
      /* de la pantalla al mundo, contado desde la cámara (con las coordenadas del valle completas se pierde precisión) */
      const R = this._rot.copy(cam.matrixWorldInverse).setPosition(0, 0, 0), M = this._vp || (this._vp = new THREE.Matrix4()); M.multiplyMatrices(cam.projectionMatrix, R); this.pos.uInv.value.copy(M).invert(); this.pos.uCam.value.copy(cam.position);
      u.uPrev.value.copy(this._ant || M); u.uMovio.value.copy(cam.position).sub(this._camA); const salto = !this._ant || u.uMovio.value.length() > 12; if (salto) { u.uPrev.value.copy(M); u.uMovio.value.set(0, 0, 0); }
      (this._ant || (this._ant = new THREE.Matrix4())).copy(M); this._camA.copy(cam.position);
      const nocheN = U.rmClima.y, a = this.mAire.uniforms; u.uPasoF.value = n > 1 ? 1 : 0;
      if (n > 1) {
        a.uPaso.value = n > 2 ? 2 : 1; V2(a.uPix, 1 / aw, 1 / ah); V2(u.uPixA, 1 / aw, 1 / ah); a.uAire.value.w = 2.6 * ah / (2 * Math.tan(cam.fov * Math.PI / 360));
        if (o.sol && o.sol.shadow.map) { a.tSombra.value = o.sol.shadow.map.texture; a.uSombraM.value.copy(o.sol.shadow.matrix); }
        this._pase(this.mAire, this.aire);
        const m = this.mBorroso.uniforms; V2(this.mClaro.uniforms.uPix, 1 / W, 1 / H); this.mClaro.uniforms.uUmbral.value = 1.25 - 0.7 * nocheN; this._pase(this.mClaro, this.b1);
        for (const k of [1, 2.2]) { m.tColor.value = this.b1.texture; V2(m.uPix, k / bw, 0); this._pase(this.mBorroso, this.b2); m.tColor.value = this.b2.texture; V2(m.uPix, 0, k / bh); this._pase(this.mBorroso, this.b1); }
      }
      u.uNear.value = cam.near; u.uFar.value = cam.far; u.uTinta.value = tinta; u.uOrto.value = 0; u.uDia.value = 1 - nocheN; r.setRenderTarget(prev); r.render(this.escena, this.cam);
    } finally { info.autoReset = auto; r.setRenderTarget(prev); }
    this._medir();
  }
  /* suelta lo que más pesa si la mitad de los cuadros pasa del tope: el espejo y los pasos finos; después el aire, la oclusión y el
     resplandor; después la nitidez; al final, todo. No vuelve en la sesión */
  _medir() {
    const t = performance.now(); if (this._t0 === undefined) { this._t0 = this._t = t; this._v = []; this.paso = 'completo'; return; }
    const dt = t - this._t; this._t = t; if (!this.activo || dt > 1000 || t - this._t0 < 3000) return;
    const v = this._v; v.push(dt); let s = 0; for (const x of v) s += x; if (s < 2000 || v.length < 8) return;
    v.sort((x, y) => x - y); const m = v[v.length >> 1]; v.length = 0; if (m <= (this.nivel > 1 ? 37 : 45)) return;
    if (this.nivel === 3) { this.nivel = 2; this.paso = 'sin espejo'; }
    else if (this.nivel === 2) { this.nivel = 1; this.paso = 'sin aire'; }
    else if (this.rt.samples > 0) { this.rt.samples = 0; this.rt.dispose(); this.paso = 'sin antialias'; }
    else if (this.r.getPixelRatio() > 1) { this.r.setPixelRatio(1); this.paso = 'menos nitidez'; }
    else { this.activo = false; this.nivel = 0; for (const x of [this.rt, this.aire, this.b1, this.b2, this.espejo]) x.dispose(); this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.5; this.paso = 'directo'; }
  }
}

/* ---------- las partículas: una caja de aire alrededor de ti, movida entera en la tarjeta gráfica ---------- */
export class Particulas {
  constructor(escena, n = 420) {
    const g = new THREE.BufferGeometry(), s = new Float32Array(n * 4), r = azar(4242); for (let i = 0; i < s.length; i++) s[i] = r();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('semilla', new THREE.BufferAttribute(s, 4));
    const u = this.u = { uFoco: { value: new THREE.Vector3() }, uPx: { value: 1 }, rmClima: { value: U.rmClima }, rmSol: { value: U.rmSol } };
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: u,
      vertexShader: `attribute vec4 semilla; uniform vec3 uFoco; uniform float uPx; uniform vec4 rmClima; varying vec4 vC; varying vec2 vF;
void main(){ float t = rmClima.z, w = semilla.w, lluvia = step(0.35, rmClima.x), noche = rmClima.y; vec3 caja = vec3(96.0, 22.0, 96.0), vel; float tam; vF = vec2(t * (1.0 + 2.0 * semilla.x) + semilla.y * 6.28, 0.0);
  if (lluvia > 0.5 && w < 0.8) { float f = fract(t * 2.2 + semilla.y); vel = vec3(0.0); tam = 0.12 + 0.5 * f; vC = vec4(vec3(0.75, 0.85, 0.95) * 0.7, 0.55) * (1.0 - f); vF.y = 2.0; }
  else if (noche > 0.5 && w < 0.3) { vel = vec3(sin(t * 0.5 + semilla.x * 40.0), 0.4 * cos(t * 0.7 + semilla.z * 30.0), cos(t * 0.43 + semilla.y * 50.0)) * 0.05; tam = 0.34; float p = pow(0.5 + 0.5 * sin(t * 2.0 + semilla.x * 60.0), 4.0); vC = vec4(vec3(1.5, 2.2, 0.5) * p, 0.0); vF.y = 1.0; }
  else if (w < 0.62) { vel = vec3(1.1, -0.75, 0.5); tam = 0.24; vec3 c = semilla.x < 0.34 ? vec3(0.95, 0.68, 0.06) : semilla.x < 0.55 ? vec3(0.85, 0.32, 0.52) : vec3(0.36, 0.5, 0.12); vC = vec4(c * mix(1.0, 0.3, noche), 1.0) * step(semilla.z, 0.6); }
  else { vel = vec3(0.35, 0.12, 0.2); tam = 0.11; vC = vec4(vec3(1.0, 0.9, 0.65), 0.0) * 0.5 * (1.0 - noche); vF.y = 1.0; }
  vec3 p = semilla.xyz * caja + vel * t + vec3(sin(t + semilla.x * 20.0), 0.0, cos(t * 0.8 + semilla.z * 20.0)) * 0.6 * step(vF.y, 0.5) - uFoco; p = mod(p, caja) - caja * vec3(0.5, 0.0, 0.5) + uFoco; if (vF.y > 1.5) p.y = uFoco.y + 0.06; else p.y = uFoco.y + mod(semilla.y * caja.y + vel.y * t, caja.y);
  vec2 d = p.xz - cameraPosition.xz; p.y -= ${CURVA} * dot(d, d); vec4 q = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * q; gl_PointSize = clamp(tam * uPx / -q.z, 1.5, 34.0); vec2 e = abs(p.xz - uFoco.xz) / 48.0; vC *= 1.0 - smoothstep(0.8, 1.0, max(e.x, e.y)); }`,
      fragmentShader: `varying vec4 vC; varying vec2 vF; void main(){ vec2 p = gl_PointCoord * 2.0 - 1.0; float a;
  if (vF.y > 1.5) { float r = length(p); a = smoothstep(0.55, 0.75, r) * smoothstep(1.0, 0.85, r); } else if (vF.y > 0.5) a = pow(max(0.0, 1.0 - length(p)), 2.0); else { float c = cos(vF.x), s = sin(vF.x); p = vec2(c * p.x - s * p.y, s * p.x + c * p.y); p.y *= 1.7 + 1.1 * abs(sin(vF.x * 0.7)); a = 1.0 - smoothstep(0.75, 0.95, length(p)); }
  if (a < 0.01) discard; gl_FragColor = vC * a; }` });
    const p = this.puntos = new THREE.Points(g, m); p.frustumCulled = false; p.renderOrder = 5; p.name = 'm3d-particulas'; escena.add(p);
  }
  paso(x, y, z, px) { this.u.uFoco.value.set(x, y, z); this.u.uPx.value = px; }
}

/* ---------- las matas: pasto y helechos de hojas arqueadas, hechos por código, donde el valle tiene grama ---------- */
export class Matas {
  constructor(escena, mat, n = 520) {
    const P = [], C = [], Nn = [], r = azar(909), a = new THREE.Color('#3f7a2c'), b = new THREE.Color('#9cc653');
    for (let h = 0; h < 9; h++) { const g = h * 2.4 + r(), dx = Math.cos(g), dz = Math.sin(g), alto = 0.45 + r() * 0.5, sale = 0.3 + r() * 0.35, w = 0.09; let ant = null;
      for (let k = 0; k <= 2; k++) { const t = k / 2, q = [dx * sale * t * t, alto * (t - 0.25 * t * t), dz * sale * t * t], an = w * (1 - t), i = [q[0] - dz * an, q[1], q[2] + dx * an], d = [q[0] + dz * an, q[1], q[2] - dx * an], c = a.clone().lerp(b, t); if (ant) for (const [v, cc] of [[ant[0], ant[2]], [ant[1], ant[2]], [d, c], [ant[0], ant[2]], [d, c], [i, c]]) { P.push(...v); C.push(cc.r, cc.g, cc.b); Nn.push(-dx * 0.3, 0.95, -dz * 0.3); } ant = [i, d, c]; } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3)); g.setAttribute('emisivo', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3), 1));
    const m = this.m = new THREE.InstancedMesh(g, mat, n); m.count = 0; m.frustumCulled = false; m.receiveShadow = true; m.name = 'm3d-matas'; escena.add(m); this.n = n; this.M = new THREE.Matrix4(); this.Q = new THREE.Quaternion(); this.Y = new THREE.Vector3(0, 1, 0);
  }
  /* cada mata sale siempre en el mismo sitio (su casilla de 2,6 m); se vuelven a poner al andar 14 m */
  poner(mundo, x, zv) {
    if (this.k && Math.hypot(this.k[0] - x, this.k[1] - zv) < 14 && this.r === mundo.revisionDatos) return; this.k = [x, zv]; this.r = mundo.revisionDatos;
    const c = 2.6, R = 21, i0 = Math.round(x / c), j0 = Math.round(zv / c), E = new THREE.Vector3(), O = new THREE.Vector3(); let n = 0;
    for (let i = -R; i <= R && n < this.n; i++) for (let j = -R; j <= R && n < this.n; j++) {
      const a = i0 + i, b = j0 + j, h = Math.abs(Math.sin(a * 127.1 + b * 311.7) * 43758.5453) % 1; if (h > 0.55) continue; const px = (a + h) * c, pz = (b + (h * 7.3) % 1) * c;
      if (mundo.sueloEn(px, pz).tipo !== 'pasto') continue; const y = mundo.altura(px, pz); if (!Number.isFinite(y)) continue; const e = 0.7 + h * 1.3;
      this.m.setMatrixAt(n++, this.M.compose(O.set(px, y - 0.02, -pz), this.Q.setFromAxisAngle(this.Y, h * 60), E.set(e, e, e)));
    }
    this.m.count = n; this.m.instanceMatrix.needsUpdate = true;
  }
}
export { U as LUZ };
