/* =====================================================================
   UN SOLO MAPA (7.0.0) · lo pidió el autor: «unifica el mapa y estilos».
   El suelo, las calles y los techos los pinta a mano la ciudad de siempre (11-ciudad2.js, 11-edificios.js, 20b) en planta; aquí se les
   levanta el volumen: muros, tejados a dos aguas, hitos y árboles son geometría de verdad (WebGL 2, sin librerías), con las fachadas del
   mismo dibujante y el mismo contorno de tinta. Una sola cámara, cenital: la lente está corrida hacia el sur, así que lo que está a ras de
   piso queda exactamente en su sitio (carros, gente, vías y rótulos se pintan encima como siempre) y lo alto se abre al pasar.
     pantalla = centro + (x − mx, y − my − ob·h) · k / (1 − h·q)      ob: la inclinación (📐) · q: cuánto se abre la lente (0 = la de siempre)
   Capas de un cuadro: suelo pintado → lo que va a ras de piso → este volumen → viaducto, puentes y cables → rótulos.
   Si el aparato no puede (sin WebGL 2, calidad baja o muy justo) se ve la misma ciudad con los muros pintados: mismo mapa, mismo estilo.
   ===================================================================== */
VC.sube = (S, x, y, h) => { const p = S(x, y - h * VC.ob), V = VC.vol; if (V && V.on && V.q) { const f = 1 / (1 - h * V.q); p.x = V.cx + (p.x - V.cx) * f; p.y = V.cy + (p.y - V.cy) * f; } return p; };
(function () {
  const V = VC.vol = { on: false, q: 0, cx: 0, cy: 0, QM: .0021, forzar: null, esc: 1, ms: 0, n: { regiones: 0, muros: 0, techos: 0, arboles: 0, dibujos: 0, texturas: 0 } };
  Object.assign(V, { empieza() { return false; }, suelo(f) { return f(); }, pinta() { }, plano(g, W, H, mx, my, k) { MAP.drawTop(g, W, H, mx, my, k); }, luces() { return false; }, fin() { } });
  if (EM.headless || typeof document === 'undefined') return;
  const PX = 32, CEL = 40, M4x = i => { i &= 15; return (i & 1) | (i & 2) << 1 | (i & 4) << 2 | (i & 8) << 3; }, morton = (i, j) => M4x(i) | M4x(j) << 1;
  let gl = null, cv = null, muerto = false, perdido = 0, P1, P2, P3, TA, TC, uN = null, arq = null, plantilla;
  let mallas = new Map(), hitos = new Map(), alto = false; const texs = new Map(), vacias = [0, 1, 2, 3, 4].map(() => new Map());

  /* ---------- sombreadores ---------- */
  const cab = d => '#version 300 es\n' + d + 'precision highp float;precision highp int;precision mediump sampler2DArray;\nuniform vec4 uV;uniform vec4 uL;uniform vec4 uJ;uniform vec2 uW;uniform float uT;uniform float uNoche;\nuniform mat4 uM;uniform vec2 uDer;uniform vec4 uNi;uniform vec3 uLuz;\n', CAB = cab('');   // uM, uNi y uLuz: solo con la cámara de los modos de manejo (M3)
  const NIEBLA = '\n#ifdef M3\nvec3 lejos(vec3 q,float d){return mix(uNi.rgb,mix(q*uLuz,vec3(.078,.125,.314),.55*uNoche),exp(-d*uNi.w));}\n#endif\n';
  const PROY = '\n#ifdef M3\nvec4 proy(vec3 p){return uM*vec4(p.x,p.z,p.y,1.);}\n#else\nvec4 proy(vec3 p){float h=p.z*uL.z;vec2 r=vec2(p.x-uV.x,p.y-uV.y-uL.x*h);return vec4(r.x*uV.z,-r.y*uV.w,.9995+(uL.y-.0078)*h,1.-h*uL.y);}\n#endif\n';
  /* lo que tapa al jugador se abre: solo lo que está delante de él (más al sur) y cae sobre su figura */
  const ABRE = 'float abre(float by){if(uJ.w<=0.)return 1.;float d=length(gl_FragCoord.xy-uJ.xy);return mix(1.,mix(.2,1.,smoothstep(uJ.w*.62,uJ.w,d)),step(uJ.z,by));}\n';
  const VS1 = CAB + PROY + 'layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec4 c;layout(location=3)in vec4 d;out vec4 vb;out vec3 vc;flat out vec4 vd;out float vy;flat out float vl;\nvoid main(){vec3 p=a.xyz/32.;gl_Position=proy(p);vb=b/256.;vc=c.rgb;vl=floor(c.a*255.+.5);vd=d;vy=p.y-uV.y;\n#ifdef M3\nvy=gl_Position.w;\n#endif\n}';
  const FS1 = CAB + ABRE + NIEBLA + 'uniform sampler2DArray uA;uniform float uU[64];in vec4 vb;in vec3 vc;flat in vec4 vd;in float vy;flat in float vl;out vec4 o;\nfloat hs(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}\n'
    + 'void main(){float pz=min(floor(vb.y),max(0.,floor(vb.w+.01)-1.));vec4 t=vec4(0.);vec2 uv=vec2(vb.x*.25,-vb.y);vec2 gx=dFdx(uv),gy=dFdy(uv);if(vl<250.)t=textureGrad(uA,vec3(uv,vl+min(pz,1.)),gx,gy);\n'
    /* de noche: solo las ventanas encendidas (la segunda pasada, que se suma) */
    + 'float luz=0.;vec3 cl=vec3(0.);if(uNoche>0.){float un=vl<250.?abs(uU[int(vl)]):1.;vec2 ce=vec2(vb.x*un*.25,vb.y);vec2 fc=fract(ce),fw=max(fwidth(ce),vec2(1e-4));float gr=un>6.?2.:1.;float r=hs(vec2(floor(ce.x/gr)+vd.x*255.,pz*7.+vd.x*91.));\n'
    + 'float az=t.a>.01?(t.b-t.r)/t.a:0.;float ve=smoothstep(.03,.09,az)*smoothstep(.3,.6,t.a);if(pz>.5&&vl<250.){vec2 m=smoothstep(vec2(.24,.3)-fw,vec2(.24,.3)+fw,fc)*(1.-smoothstep(vec2(.76,.78)-fw,vec2(.76,.78)+fw,fc));ve=m.x*m.y;}if(vl>=250.)ve=0.;\n'
    + 'luz=vd.z>.5?1.:ve*step(r,un>6.?.26:.44);cl=mix(vec3(1.,.72,.34),vec3(1.,.88,.62),fract(r*17.));if(r<.03)cl=vec3(.55,.78,1.);}\n#ifndef M3\nif(uNoche>0.){o=vec4(cl*luz*uNoche*abre(vy),luz*uNoche);return;}\n#endif\n'
    + 'float s=vd.y;vec3 w=vc;vec3 q=mix(w,t.rgb/max(t.a,.004),t.a);q*=mix(vec3(.60,.565,.70),vec3(1.03,1.,.95),s);\n'
    /* el contorno de tinta: esquinas y remate, de grosor fijo en la pantalla */
    + 'vec2 f=max(fwidth(vb.xy),vec2(1e-5));float ex=vb.z>0.?min(vb.x,vb.z-vb.x)/f.x:99.;float ey=(vb.w-vb.y)/f.y;float e=min(ex,ey);float tin=1.-smoothstep(uW.x*.55,uW.x*.55+1.,e);tin=max(tin,.55*(1.-smoothstep(uW.x*.4,uW.x*.4+1.,vb.y/f.y)));tin*=clamp(1.5-2.4*max(f.x,f.y),0.,1.);\n'
    + 'q=mix(q,vec3(.075,.07,.115),tin*.86);\n#ifdef M3\nq=lejos(q,vy);q+=cl*luz*uNoche*exp(-vy*uNi.w)*.95;o=vec4(q,1.);\n#else\nfloat al=abre(vy);o=vec4(q*al,al);\n#endif\n}';
  const VS2 = CAB + PROY + 'uniform vec4 uC;layout(location=0)in vec4 a;layout(location=1)in vec4 c;out vec2 uv;out vec3 vc;out float vy;out float vh;\nvoid main(){vec3 p=a.xyz/32.;gl_Position=proy(p);uv=(p.xy-uC.xy)*uC.zw;vc=c.rgb*(.72+.36*c.a);vy=p.y-uV.y;vh=p.z;\n#ifdef M3\nvy=gl_Position.w;vh=0.;\n#endif\n}';
  const FS2 = CAB + ABRE + NIEBLA + 'uniform sampler2D uS;uniform float uTx;in vec2 uv;in vec3 vc;in float vy;in float vh;out vec4 o;\nvoid main(){\n#ifndef M3\nif(uNoche>0.){o=vec4(0.);return;}\n#endif\nvec3 q=uTx>.5?texture(uS,uv).rgb:vc;q=mix(q,q*1.05+.012,clamp(vh/60.,0.,1.));\n#ifdef M3\no=vec4(lejos(q,vy),1.);\n#else\nfloat al=abre(vy);o=vec4(q*al,al);\n#endif\n}';
  /* árboles: el tronco y tres capas de la misma copa dibujada; el viento va a 12 poses por segundo, como animado a mano */
  const VS3 = CAB + PROY + 'layout(location=0)in vec4 t;layout(location=1)in vec4 i;layout(location=2)in vec4 j;out vec2 uv;flat out float ly;out float tn;out float vy;\nvoid main(){float r=i.z/32.,H=j.y/32.,pal=step(1.5,j.w);vec3 p=vec3(i.xy/32.,0.);float cap=t.w;if(cap<.5){p.x+=t.x*(pal>.5?.24:.3);p.z=t.z*H*.92;tn=t.x<0.?.62:.8;ly=-1.;uv=vec2(0.);}\n'
    + 'else{float n=cap-1.;float e=n<.5?1.:n<1.5?.8:.5;float hh=n<.5?.58:n<1.5?.82:1.;if(pal>.5){e=n<.5?1.:0.;hh=1.;}float an=j.z*.0245+n*1.7;vec2 c=vec2(t.x*cos(an)-t.y*sin(an),t.x*sin(an)+t.y*cos(an));float vi=sin(floor(uT*12.)/12.*1.3+i.x*.013+n*.5)*.05*hh;\n#ifdef M3\n/* de lado, la copa es una sola bola dibujada que mira a la cámara, con otra más clara encima */\nif(n>1.5||(pal>.5&&n>.5))e=0.;p.xy+=uDer.xy*(t.x*r*e+(n>.5?-.16*r:0.)+vi*r);p.z=pal>.5?H*.92+t.y*r*.62:max(H-r*.82,r*.7)+t.y*r*.9*e+(n>.5?r*.3:0.);\n#else\np.xy+=c*r*e+vec2(vi*r,0.);p.z=H*hh;\n#endif\ntn=pal>.5?1.:n<.5?.7:n<1.5?.97:1.14;ly=j.x;uv=t.xy*.5+.5;}\n'
    + 'p.z+=i.w/32.;vy=i.y/32.-uV.y+.6;gl_Position=proy(p);\n#ifdef M3\nvy=gl_Position.w;\n#endif\n}';
  const FS3 = CAB + ABRE + NIEBLA + 'uniform sampler2DArray uA;in vec2 uv;flat in float ly;in float tn;in float vy;out vec4 o;\nvoid main(){vec4 t=vec4(.36,.24,.17,1.);if(ly>-.5){t=texture(uA,vec3(uv,ly));t.a=clamp((t.a-.45)/max(fwidth(t.a),.05)+.5,0.,1.);if(t.a<.05)discard;}\n#ifdef M3\no=vec4(lejos(t.rgb*tn,vy),t.a);\n#else\nif(uNoche>0.){o=vec4(0.);return;}float al=t.a*abre(vy);o=vec4(t.rgb*tn*al,al);\n#endif\n}';
  const prog = (v, f) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name.replace('[0]', ''); u[a] = gl.getUniformLocation(p, a); } return { p, u }; };

  /* ---------- las fachadas: el mismo dibujante de la ciudad pinta cada tipo una vez (planta baja y piso tipo) ---------- */
  const TIPOS = {   // nombre: [edificio de muestra, ancho de la muestra en metros, ventanas que trae]
    casa0: [{ k: 0, z: 'laureles', s: .13, cw: '#f4efe4', pis: 2 }, 12.4, 4], casa1: [{ k: 0, z: 'laureles', s: .31, cw: '#f4efe4', pis: 2 }, 12.4, 4], casa2: [{ k: 0, z: 'laureles', s: .52, cw: '#f4efe4', pis: 2 }, 12.4, 4], casa3: [{ k: 0, z: 'laureles', s: .66, cw: '#f4efe4', pis: 2 }, 12.4, 4],
    lad0: [{ k: 0, z: 'mixto', s: .2, cw: '#b5593c', pis: 2 }, 12.4, 4], lad1: [{ k: 0, z: 'mixto', s: .44, cw: '#b5593c', pis: 2 }, 12.4, 4], lad2: [{ k: 0, z: 'mixto', s: .69, cw: '#b5593c', pis: 2 }, 12.4, 4],
    tienda0: [{ k: 0, z: 'centro', s: .27, cw: '#f4efe4', pis: 2 }, 13.5, 3], tienda1: [{ k: 0, z: 'centro', s: .83, cw: '#f4efe4', pis: 2 }, 13.5, 3], mural0: [{ k: 0, z: 'ladera', s: .9101, cw: '#b5593c', pis: 2 }, 12.4, 4], mural1: [{ k: 0, z: 'ladera', s: .9534, cw: '#b5593c', pis: 2 }, 12.4, 4],
    torre0: [{ k: 1, z: 'laureles', s: .3, cw: '#f4efe4', pis: 5 }, 12.8, 4], torre1: [{ k: 1, z: 'laureles', s: .61, cw: '#f4efe4', pis: 5 }, 12.8, 4], centro: [{ k: 1, z: 'centro', s: .36, cw: '#f4efe4', pis: 5 }, 12.8, 4], bajo: [{ k: 1, z: 'laureles', s: .22, cw: '#f4efe4', pis: 3 }, 12.8, 4],
    vidrio: [{ k: 2, z: 'centro', s: .4, cw: '#4f88ad', pis: 4 }, 12.8, 8], inst: [{ k: 5, z: 'laureles', s: .4, cw: '#f4efe4', pis: 4 }, 9.6, 4], comercio: [{ k: 8, z: 'centro', s: .57, cw: '#f4efe4', pis: 4 }, 13.5, 3], bodega: [{ k: 3, z: 'mixto', s: .3, cw: '#bfc0bb', pis: 1 }, 14, 1], parqueo: [{ k: 14, z: 'centro', s: .4, cw: '#b9b8b2', pis: 3 }, 12.8, 4],
    ajedrez: [null, 12.8, 4], parteluz: [null, 12.8, 8]
  };
  const ANCHO = 256, PISO = 64;
  function atlas() {
    arq = {}; uN = new Float32Array(64); const nT = Object.keys(TIPOS).length, t = TA = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 6, gl.RGBA8, ANCHO, PISO, nT * 2);
    const ob0 = VC.ob; let i = 0; gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    for (const id in TIPOS) {
      const [b, L, un] = TIPOS[id], pis = b ? b.pis : 2, c = mkCanvas(ANCHO, PISO * pis), g = c.getContext('2d', { willReadFrequently: true }), dz = 3.05, up = pis * dz; g.setTransform(ANCHO / L, 0, 0, PISO / dz, 0, PISO * pis);
      try { VC.ob = 1; if (b) VC.fachada(g, Object.assign({ x: 0, y: 0, hw: L / 2, hd: 5, h: up }, b), 0, 0, L, 0, L, up, true); else if (id === 'ajedrez') { g.fillStyle = 'rgba(38,38,44,.86)'; for (let f = 0; f < 4; f++) for (let q = f % 2; q < 8; q += 2) g.fillRect(q * L / 8, -(f + 1) * dz / 2, L / 8, dz / 2); g.fillStyle = '#33485c'; for (let f = 0; f < 2; f++) for (let q = 0; q < 4; q++) g.fillRect((q + .36) * L / 4, -f * dz - 2.4, L / 14, 1.7); } else { g.fillStyle = '#3b4f63'; for (let f = 0; f < 2; f++) g.fillRect(0, -f * dz - 2.6, L, 2.1); g.fillStyle = '#eceae4'; for (let q = 0; q < 8; q++) g.fillRect(q * L / 8, -up, .5, up); } } finally { VC.ob = ob0; }
      const alto = Math.min(pis - 1, 2);
      for (const [n, f] of [[0, 0], [1, alto]]) { const d = mkCanvas(ANCHO, PISO); d.getContext('2d').drawImage(c, 0, PISO * (pis - 1 - f), ANCHO, PISO, 0, 0, ANCHO, PISO); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i + n, ANCHO, PISO, 1, gl.RGBA, gl.UNSIGNED_BYTE, d); uN[i + n] = un; }
      arq[id] = { c: i, m: L / un, u: 4 / un }; i += 2;
    }
    gl.generateMipmap(gl.TEXTURE_2D_ARRAY); filtro(gl.TEXTURE_2D_ARRAY, gl.REPEAT, gl.LINEAR_MIPMAP_LINEAR);
    // las copas de los árboles, por especie y variante
    V.ESP = ['mango', 'ficus', 'amarillo', 'rosado', 'lila', 'palma']; const t2 = TC = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t2); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 6, gl.RGBA8, 72, 72, 18); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    V.ESP.forEach((e, a) => { for (let v = 0; v < 3; v++) gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, a * 3 + v, 72, 72, 1, gl.RGBA, gl.UNSIGNED_BYTE, relleno(VC.copa(e, v))); }); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); filtro(gl.TEXTURE_2D_ARRAY, gl.CLAMP_TO_EDGE, gl.LINEAR_MIPMAP_LINEAR);
  }
  /* la copa con su color extendido bajo lo transparente: los bordes no salen oscuros al reducirla */
  function relleno(c) { const d = mkCanvas(72, 72), g = d.getContext('2d', { willReadFrequently: true }); g.drawImage(c, 0, 0); const I = g.getImageData(0, 0, 72, 72), D = I.data; let r = 0, v = 0, b = 0, n = 0; for (let i = 0; i < D.length; i += 4) if (D[i + 3] > 200) { r += D[i]; v += D[i + 1]; b += D[i + 2]; n++; } for (let i = 0; i < D.length; i += 4) if (D[i + 3] < 8) { D[i] = r / n * .7; D[i + 1] = v / n * .7; D[i + 2] = b / n * .7; } return I; }
  const filtro = (T, w, m) => { gl.texParameteri(T, gl.TEXTURE_WRAP_S, w); gl.texParameteri(T, gl.TEXTURE_WRAP_T, w); gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, m); gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, gl.LINEAR); };

  /* programas, fachadas y copas para un contexto; d: '' o la variante M3 */
  function monta(d) {
    const f = t => t.replace(CAB, () => cab(d)); P1 = prog(f(VS1), f(FS1)); P2 = prog(f(VS2), f(FS2)); P3 = prog(f(VS3), f(FS3)); atlas();
    const q = [-1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, -1, 0, 0, 0, 1, 0, 1, 0, -1, 0, 1, 0]; for (let n = 1; n <= 3; n++) q.push(-1, -1, 0, n, 1, -1, 0, n, 1, 1, 0, n, -1, -1, 0, n, 1, 1, 0, n, -1, 1, 0, n);
    plantilla = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, plantilla); gl.bufferData(gl.ARRAY_BUFFER, new Int8Array(q), gl.STATIC_DRAW);
  }
  function init() {
    if (gl || muerto) return !!gl;
    try {
      cv = V.cv = document.createElement('canvas'); const c = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, powerPreference: 'high-performance' }); if (!c) throw new Error('sin WebGL 2');
      /* un aparato que dibuja el 3D con el procesador (sin tarjeta) se queda con los muros pintados */
      const x = c.getExtension('WEBGL_debug_renderer_info'), r = x ? String(c.getParameter(x.UNMASKED_RENDERER_WEBGL)) : ''; V.tarjeta = r; if (/swiftshader|llvmpipe|software|basic render/i.test(r) && !V.forzar) throw new Error('sin tarjeta gráfica');
      gl = c; monta('');
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; muerto = ++perdido > 2; mallas.clear(); hitos.clear(); texs.clear(); });
    } catch (e) { muerto = true; gl = null; V.motivo = e.message; }
    return !!gl;
  }
  V.puede = () => { const s = (Save.d && Save.d.settings) || {}; if (V.forzar === 0 || ((s.q === 'low' || s.volumen === 0) && !V.forzar)) return false; return VC.on && init(); };

  /* ---------- armar la geometría ---------- */
  const rgbM = new Map(), rgb8 = h => { let c = rgbM.get(h); if (!c) { const n = parseInt(String(h).replace('#', '').replace(/^(.)(.)(.)$/, '$1$1$2$2$3$3'), 16); rgbM.set(h, c = isNaN(n) ? (String(h).match(/[\d.]+/g) || [180, 180, 180]).slice(0, 3).map(Number) : [n >> 16, n >> 8 & 255, n & 255]); } return c; };
  /* orejas: un polígono simple en triángulos (índices) */
  function orejas(P) {
    const n = P.length / 2, I = [], out = []; let A = 0; for (let i = 0, j = n - 1; i < n; j = i++) A += P[2 * j] * P[2 * i + 1] - P[2 * i] * P[2 * j + 1]; for (let i = 0; i < n; i++) I.push(A > 0 ? i : n - 1 - i);
    const X = i => P[2 * i], Y = i => P[2 * i + 1], cr = (a, b, c) => (X(b) - X(a)) * (Y(c) - Y(a)) - (Y(b) - Y(a)) * (X(c) - X(a)); let g = 0;
    while (I.length > 3 && g++ < 2000) { let ok = 0; for (let i = 0; i < I.length; i++) { const a = I[(i + I.length - 1) % I.length], b = I[i], c = I[(i + 1) % I.length]; if (cr(a, b, c) <= 0) continue; let d = 0; for (const p of I) { if (p === a || p === b || p === c) continue; if (cr(a, b, p) >= 0 && cr(b, c, p) >= 0 && cr(c, a, p) >= 0) { d = 1; break; } } if (d) continue; out.push(a, b, c); I.splice(i, 1); ok = 1; break; } if (!ok) { I.splice(0, 1); } }
    if (I.length === 3) out.push(I[0], I[1], I[2]); return out;
  }
  class Arma {
    constructor(ox, oy) { this.ox = ox; this.oy = oy; this.m = []; this.t = new Map(); this.b = 0; this.z0 = alto ? MAP.elevM(ox + 320, oy + 320) : 0; }
    pisa(x, y) { if (alto) this.b = MAP.elevM(x, y) - this.z0; }
    v(x, y, h, u, w, U, W, c, l, s, tn, k) { this.m.push(x, y, h + this.b, u, w, U, W, c, l, s, tn, k); }
    /* un muro de (ax, ay) a (bx, by), entre z0 y z1; T: tipo de fachada (o null, liso) */
    muro(ax, ay, bx, by, z0, z1, col, T, pis, s, arriba) {
      const L = Math.hypot(bx - ax, by - ay); if (L < .05 || z1 <= z0) return; const nx = (by - ay) / L, tn = clamp(.6 - .4 * nx + (-(bx - ax) / L < 0 ? .1 : 0), .08, 1), A = arriba || [ax, ay, bx, by];
      let U = Math.max(1, Math.round(L / 3.2)), lay = 255; if (T) { const n = Math.max(1, Math.round(L / T.m)); if (L > 1.7) { U = n * T.u; lay = T.c; } else U = L / T.m * T.u; } const W = Math.min(120, pis || Math.max(1, Math.round((z1 - z0) / 3.05)));
      const q = [[ax, ay, z0, 0, 0], [bx, by, z0, U, 0], [A[2], A[3], z1, U, W], [ax, ay, z0, 0, 0], [A[2], A[3], z1, U, W], [A[0], A[1], z1, 0, W]]; for (const [x, y, h, u, w] of q) this.v(x, y, h, u, w, U, W, col, lay, s, tn, 0);
    }
    prisma(P, z0, z1, col, T, pis, s) { const n = P.length / 2; let A = 0; for (let i = 0, j = n - 1; i < n; j = i++) A += P[2 * j] * P[2 * i + 1] - P[2 * i] * P[2 * j + 1]; for (let e = 0; e < n; e++) { const f = (e + 1) % n, a = A > 0 ? e : f, b = A > 0 ? f : e; this.muro(P[2 * a], P[2 * a + 1], P[2 * b], P[2 * b + 1], z0, z1, col, T, pis, s); } }
    liso(p, col, tn, k = 0) { for (const [x, y, h] of p) this.v(x, y, h, .5, .5, 0, 1e2, col, 255, 0, tn, k); }
    /* un triángulo de techo: se corta por la cuadrícula de 40 m para que cada pedazo tome su pintura del trozo que le toca */
    techo(a, b, c, col, luz = 1) {
      const ox = this.ox, oy = this.oy, i0 = Math.floor((Math.min(a[0], b[0], c[0]) - ox) / CEL), i1 = Math.floor((Math.max(a[0], b[0], c[0]) - ox - 1e-4) / CEL), j0 = Math.floor((Math.min(a[1], b[1], c[1]) - oy) / CEL), j1 = Math.floor((Math.max(a[1], b[1], c[1]) - oy - 1e-4) / CEL);
      const corta = (P, e, lim, sg) => { const o = []; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length], dp = (p[e] - lim) * sg, dq = (q[e] - lim) * sg; if (dp >= 0) o.push(p); if ((dp > 0 && dq < 0) || (dp < 0 && dq > 0)) { const t = dp / (dp - dq); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]); } } return o; };
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { let P = [a, b, c]; if (i0 !== i1) P = corta(corta(P, 0, ox + i * CEL, 1), 0, ox + (i + 1) * CEL, -1); if (j0 !== j1 && P.length > 2) P = corta(corta(P, 1, oy + j * CEL, 1), 1, oy + (j + 1) * CEL, -1); if (P.length < 3) continue; const key = i + ',' + j; let q = this.t.get(key); if (!q) this.t.set(key, q = { i, j, d: [] }); for (let n = 1; n < P.length - 1; n++) for (const p of [P[0], P[n], P[n + 1]]) q.d.push(p[0], p[1], p[2] + this.b, col, luz); }
    }
    tapa(P, z, col) { const I = P.length === 8 ? [0, 1, 2, 0, 2, 3] : orejas(P); for (let i = 0; i < I.length; i += 3) this.techo(...[0, 1, 2].map(q => [P[2 * I[i + q]], P[2 * I[i + q] + 1], z]), col); }
    listo(dentro) {
      const cxy = [this.ox + 320, this.oy + 320], nm = this.m.length / 12, B = new ArrayBuffer(nm * 24), S = new Int16Array(B), U = new Uint8Array(B), m = this.m, e = v => clamp(Math.round(v), -32767, 32767);
      for (let i = 0; i < nm; i++) { const q = i * 12, a = i * 12, b = i * 24, c = rgb8(m[q + 7]); S[a] = e((m[q] - cxy[0]) * PX); S[a + 1] = e((m[q + 1] - cxy[1]) * PX); S[a + 2] = e(m[q + 2] * PX); S[a + 3] = 0; S[a + 4] = e(m[q + 3] * 256); S[a + 5] = e(m[q + 4] * 256); S[a + 6] = e(m[q + 5] * 256); S[a + 7] = e(m[q + 6] * 256); U[b + 16] = c[0]; U[b + 17] = c[1]; U[b + 18] = c[2]; U[b + 19] = m[q + 8]; U[b + 20] = m[q + 9] * 255; U[b + 21] = m[q + 10] * 255; U[b + 22] = m[q + 11] * 255; U[b + 23] = 0; }
      const C = [...this.t.values()].sort((p, q) => morton(p.i, p.j) - morton(q.i, q.j)); let nt = 0; for (const c of C) nt += c.d.length / 5; const B2 = new ArrayBuffer(nt * 12), S2 = new Int16Array(B2), U2 = new Uint8Array(B2), R = dentro ? new Int32Array(514) : [], cel = []; let o = 0;
      for (const c of C) { const o0 = o, d = c.d; for (let i = 0; i < d.length; i += 5, o++) { const k = rgb8(d[i + 3]); S2[o * 6] = e((d[i] - cxy[0]) * PX); S2[o * 6 + 1] = e((d[i + 1] - cxy[1]) * PX); S2[o * 6 + 2] = e(d[i + 2] * PX); U2[o * 12 + 8] = k[0]; U2[o * 12 + 9] = k[1]; U2[o * 12 + 10] = k[2]; U2[o * 12 + 11] = clamp(d[i + 4], 0, 1.4) / 1.4 * 255; } cel.push([c.i, c.j, o0, o - o0]); }
      const vao = (datos, atr, paso) => { if (!datos.byteLength) return null; const a = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW); for (const [l, t, n, of] of atr) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, t, n, paso, of); } gl.bindVertexArray(null); return { a, b }; };
      const M = { ox: this.ox, oy: this.oy, cx: cxy[0], cy: cxy[1], z0: this.z0, nm, nt, cel, t0: now() }; M.vm = vao(B, [[0, gl.SHORT, false, 0], [1, gl.SHORT, false, 8], [2, gl.UNSIGNED_BYTE, true, 16], [3, gl.UNSIGNED_BYTE, true, 20]], 24); M.vt = vao(B2, [[0, gl.SHORT, false, 0], [1, gl.UNSIGNED_BYTE, true, 8]], 12);
      if (dentro) { M.rg = new Map(); for (const S0 of [40, 80, 160]) { const n = S0 / CEL; for (const [i, j, o0, c] of cel) { if (i < 0 || j < 0 || i > 15 || j > 15) continue; const k = S0 * 1e4 + Math.floor(i / n) * 100 + Math.floor(j / n), r = M.rg.get(k); if (r) r[1] += c; else M.rg.set(k, [o0, c]); } } M.fuera = cel.filter(([i, j]) => i < 0 || j < 0 || i > 15 || j > 15); }
      return M;
    }
  }
  const suelta = M => { for (const v of [M.vm, M.vt, M.va]) if (v) { gl.deleteVertexArray(v.a); gl.deleteBuffer(v.b); } };
  /* qué fachada le toca a un edificio (los mismos criterios del dibujante) */
  function tipoDe(b) {
    const k = b.k, z = b.z, s = b.s; if (k === 14) return 'parqueo'; if (k === 3 || k === 9 || k === 11) return 'bodega'; if (k === 8) return 'comercio'; if (k === 4 || k === 5 || k === 7 || k === 13) return 'inst';
    if (k === 1 || k === 2) { if (/^#[3-6]/.test(b.cw)) return 'vidrio'; if (z === 'centro' || (z !== 'poblado' && s > .72)) return 'centro'; return b.pis > 3 ? s < .5 ? 'torre0' : 'torre1' : 'bajo'; }
    if ((z === 'ladera' || z === 'mixto') && s > .93 && b.pis <= 2) return s > .965 ? 'mural0' : 'mural1'; if (z === 'centro' || (z !== 'poblado' && s > .72)) return s < .5 ? 'tienda0' : 'tienda1';
    return /^#[abc][4-7]/.test(b.cw) ? 'lad' + ((s * 97 | 0) % 3) : 'casa' + ((s * 97 | 0) % 4);
  }
  function edificio(M, b) {
    VC.estilo(b); M.pisa(b.x, b.y); const P = b.P || VC.esqP(b), T = arq[tipoDe(b)], pis = b.k === 3 || b.k === 9 || b.k === 11 ? 1 : Math.max(1, b.pis || Math.round(b.h / 3.05)), h = b.h, s = b.s;
    if (alto) M.prisma(P, -6, 0, '#6f675c', null, 1, 0);   // en la loma los muros bajan hasta el terreno
    if (b.k === 12) { const r = Math.max(2, (b.hw + b.hd) / 2), H = Math.max(4, r * 1.2), Q = []; for (let i = 0; i < 14; i++) Q.push(b.x + Math.cos(i / 14 * TAU) * r, b.y + Math.sin(i / 14 * TAU) * r); const nq = Q.length / 2; for (let i = 0; i < nq; i++) { const j = (i + 1) % nq, tn = clamp(.6 - .4 * Math.cos((i + .5) / nq * TAU), .1, 1); M.liso([[Q[2 * i], Q[2 * i + 1], 0], [Q[2 * j], Q[2 * j + 1], 0], [Q[2 * j], Q[2 * j + 1], H], [Q[2 * i], Q[2 * i + 1], 0], [Q[2 * j], Q[2 * j + 1], H], [Q[2 * i], Q[2 * i + 1], H]], b.cw, tn); } M.tapa(Q, H, b.cr); return; }
    if (b.k === 10) { for (let i = 0; i < P.length; i += 2) { const q = VC.cuadro(P[i] + (b.x - P[i]) * .03, P[i + 1] + (b.y - P[i + 1]) * .03, 0, -.14, .14, -.14, .14); M.prisma(q, 0, h, '#6d6a66', null, 1, 0); } M.tapa(P, h, b.cr); return; }
    M.prisma(P, 0, h, b.cw, T, pis, s);
    if (b.rt === 'teja' && !b.P) {   // dos aguas de verdad: la cumbrera va a lo largo del lado largo, los hastiales son muro
      const lu = b.hw >= b.hd, ax = lu ? b.ux : -b.uy, ay = lu ? b.uy : b.ux, la = lu ? b.hw : b.hd, ls = lu ? b.hd : b.hw, vx = ay, vy = -ax, z = h + Math.min(ls * .62, 3.2), al = .35, C = (a, d, zz) => [b.x + ax * a + vx * d, b.y + ay * a + vy * d, zz], r1 = C(-la - al, 0, z), r2 = C(la + al, 0, z);
      for (const sd of [1, -1]) { const e1 = C(-la - al, (ls + al) * sd, h - .25), e2 = C(la + al, (ls + al) * sd, h - .25); M.techo(e1, e2, r2, b.cr, vx * sd > 0 ? .8 : 1.1); M.techo(e1, r2, r1, b.cr, vx * sd > 0 ? .8 : 1.1); }
      for (const sd of [1, -1]) { const p = C(la * sd, ls * sd, h), q = C(la * sd, -ls * sd, h), o = C(la * sd, 0, z - .15); M.liso([p, q, o], b.cw, clamp(.6 - .4 * ax * sd, .1, 1)); M.liso([q, p, o], b.cw, clamp(.6 - .4 * ax * sd, .1, 1)); }
    } else {
      M.tapa(P, h, b.cr);
      if (b.rt === 'azotea' && b.hw > 5 && b.hd > 5 && b.pis >= 3) { const m = Math.min(b.hw, b.hd), w = Math.min(7, m * .8), hh = w * .7, iz = s < .5 ? -1 : 1, a = Math.atan2(b.uy, b.ux), x0 = iz * b.hw * .4 - w / 2, y0 = -b.hd * .4 - hh * .1 - .75, Q = VC.cuadro(b.x, b.y, a, x0, x0 + w, y0, y0 + hh); if (!b.P || VC.enPol(b.P, b.x, b.y)) { M.prisma(Q, h, h + 2.8, b.cw, null, 1, 0); M.tapa(Q, h + 2.8, b.cw); } }   // el cuarto de máquinas
    }
    if (b.k === 6) { const sd = b.uy >= 0 ? 1 : -1, x = b.x + b.ux * (b.hw - 2.2) * sd, y = b.y + b.uy * (b.hw - 2.2) * sd, Q = VC.cuadro(x, y, Math.atan2(b.uy, b.ux), -2.1, 2.1, -2.1, 2.1), H = h + 9; M.prisma(Q, 0, H, b.cw, null, 1, 0); aguja(M, Q, H, H + 4.4, x, y, b.cr); }   // el campanario
  }
  /* una cubierta en punta, y una cúpula */
  function aguja(M, Q, z, zt, x, y, col) { const n = Q.length / 2, sg = VC.area2(Q) > 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = [Q[2 * i], Q[2 * i + 1], z], b = [Q[2 * j], Q[2 * j + 1], z], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (sg ? 1 : -1) * (b[1] - a[1]) / L; M.liso(sg ? [a, b, [x, y, zt]] : [b, a, [x, y, zt]], col, clamp(.7 - .35 * nx, .1, 1)); } }
  function cupula(M, x, y, z, r, col) { const N = 16, R = [[1, 0], [1, .3], [.93, .62], [.72, .95], [.4, 1.18], [.05, 1.27]]; for (let q = 0; q < R.length - 1; q++) for (let i = 0; i < N; i++) { const a = i / N * TAU, b = (i + 1) / N * TAU, p = (t, k) => [x + Math.cos(t) * r * R[k][0], y + Math.sin(t) * r * R[k][0], z + r * R[k][1]], tn = clamp(.62 - .38 * Math.cos((a + b) / 2) - .12 * Math.sin((a + b) / 2) + q * .05, .08, 1); M.liso([p(a, q), p(b, q), p(b, q + 1), p(a, q), p(b, q + 1), p(a, q + 1)], col, tn); } }
  /* los hitos: se les pide el mismo dibujo de siempre a un dibujante que, en vez de pintar, anota sus muros, techos, puntas y cúpulas */
  const nada = mkCanvas(1, 1).getContext('2d'), FACH = { vidrio: 'vidrio', republicano: 'centro', moderno: 'inst', palacio: 'ajedrez', aguja: 'parteluz', estadio: 'parqueo', basilica: null, iglesia: null };
  function hito(H) {
    const M = new Arma(Math.floor(H.cx / 640) * 640, Math.floor(H.cy / 640) * 640), T = arq[FACH[H.k]] || null, R = Object.create(VC), sd = (H.cx * 7 | 0) % 97 / 97; let nr = 0; M.pisa(H.cx, H.cy);
    R.ob = 0; R.ventanas = () => { }; R.pol = VC.pol; R.muros = (g, Q, z0, z1, col) => { M.prisma(Q, z0, z1, col, z0 ? null : T, 0, sd); return []; }; R.techo = (g, Q, z, col) => { if (z > .5) { if (H.k === 'estadio') nr++; else M.tapa(Q, z, col); } }; R.piramide = (g, Q, z, zt, x, y, col) => aguja(M, Q, z, zt, x, y, col); R.cupula = (g, x, y, z, r, col) => cupula(M, x, y, z, r, col);
    if (H.k === 'botero') { const Q = H.P[0], S = []; for (let i = 0; i < 120 && S.length < 23; i++) { const x = H.x0 + 4 + h2(i, 1, 23) * (H.x1 - H.x0 - 8), y = H.y0 + 4 + h2(i, 2, 23) * (H.y1 - H.y0 - 8); if (VC.dentroP(Q, x, y) && S.every(([a, b]) => Math.hypot(a - x, b - y) > 7)) S.push([x, y]); } for (const [x, y] of S) { const r = 1.1 + h2(x | 0, y | 0, 3) * .5; M.prisma(VC.cuadro(x, y, 0, -r, r, -r, r), 0, .9, '#d8cfbc', null, 1, 0); M.tapa([x - r, y - r, x + r, y - r, x + r, y + r, x - r, y + r], .9, '#d8cfbc'); cupula(M, x, y, .9, r * .95, '#6b5133'); cupula(M, x, y, .9 + r * 1.05, r * .55, '#85683f'); } }
    else if (H.k === 'luces') { const Q = H.P[0]; for (let y = Math.floor(H.y0 / 8) * 8 + 4; y < H.y1; y += 8) for (let x = Math.floor(H.x0 / 8) * 8 + 4; x < H.x1; x += 8) if (VC.dentroP(Q, x, y)) { const q = VC.cuadro(x, y, 0, -.22, .22, -.22, .22); M.prisma(q, 0, 22, '#b9bcc0', null, 1, 0); for (const [i, j] of [[0, 1], [1, 2], [2, 3], [3, 0]]) M.liso([[q[2 * i], q[2 * i + 1], 22], [q[2 * j], q[2 * j + 1], 22], [q[2 * j], q[2 * j + 1], 24], [q[2 * i], q[2 * i + 1], 22], [q[2 * j], q[2 * j + 1], 24], [q[2 * i], q[2 * i + 1], 24]], '#fff6d8', 1, 1); M.tapa(q, 24, '#fff6d8'); } }
    else if (H.k === 'alpujarra') { const Q = H.P[0], n = Q.length / 2, sg = VC.area2(Q) > 0, t = Q.map((v, i) => i % 2 ? H.cy + (v - H.cy) * .88 : H.cx + (v - H.cx) * .88); let Lm = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n; Lm = Math.max(Lm, Math.hypot(Q[2 * j] - Q[2 * i], Q[2 * j + 1] - Q[2 * i + 1])); } for (let e = 0; e < n; e++) { const f = (e + 1) % n, a = sg ? e : f, b = sg ? f : e, L = Math.hypot(Q[2 * b] - Q[2 * a], Q[2 * b + 1] - Q[2 * a + 1]), lar = L > Lm * .45; M.muro(Q[2 * a], Q[2 * a + 1], Q[2 * b], Q[2 * b + 1], 0, H.h, lar ? '#b7b8bb' : '#eceae4', lar ? arq.parteluz : null, 0, sd, [t[2 * a], t[2 * a + 1], t[2 * b], t[2 * b + 1]]); } M.tapa(t, H.h, '#d9d7d0'); const q = VC.cuadro(H.cx, H.cy, H.ang, -5, 5, -3, 3); M.prisma(q, H.h, H.h + 2.6, '#cfcdc6', null, 1, 0); M.tapa(q, H.h + 2.6, '#bdbab2'); }
    else VC.hito.call(R, nada, H, 0, {});
    if (H.k === 'estadio') {   // las graderías bajan en anillos hacia la cancha
      const O = H.P[0], C = H.C, sC = C ? Math.sqrt(Math.abs(VC.area2(C)) / Math.abs(VC.area2(O))) : .55, N = 6, h = H.h, an = i => { const f = 1 - (1 - sC * 1.04) * i / N, z = i === N ? .2 : h - (h - 2) * i / N, r = []; for (let j = 0; j < O.length; j += 2) r.push([H.cx + (O[j] - H.cx) * f, H.cy + (O[j + 1] - H.cy) * f, z]); return r; };
      for (let i = 0; i < N; i++) { const a = an(i), b = an(i + 1), n = a.length; for (let j = 0; j < n; j++) { const q = (j + 1) % n, c = i % 2 ? '#9aa3ad' : '#b4bcc5'; M.techo(a[j], a[q], b[q], c); M.techo(a[j], b[q], b[j], c); } }
    }
    if (H.k === 'rocas') for (const [i, Q] of H.P.entries()) { const z = H.h * [1, .82, .7][i % 3]; let x = 0, y = 0; for (let j = 0; j < Q.length; j += 2) { x += Q[j] * 2 / Q.length; y += Q[j + 1] * 2 / Q.length; } aguja(M, Q, z, z + 3, x, y, '#4a4c54'); }
    return M.listo(false);
  }
  /* la malla de una región de 640 m se arma por partes, con unos milisegundos por cuadro: nada se traba al avanzar */
  function region(rx, ry, hasta) {
    const key = rx * 4096 + ry; let R = mallas.get(key); if (R && !R.arma) { R.uso = now(); return R; }
    if (!R) mallas.set(key, R = { arma: new Arma(rx * 640, ry * 640), i: 0, Rg: VC.region(rx, ry) }); R.uso = now();
    const B = R.Rg.bs, A = R.arma; while (R.i < B.length) { edificio(A, B[R.i++]); if (!(R.i & 7) && now() > hasta) return null; }
    const Rg = R.Rg; R = A.listo(true); R.uso = now(); mallas.set(key, R);
    // árboles: una ficha por árbol (sitio, radio, piso, especie, altura y giro)
    const T = Rg.trees, n = T.length / 4, D = new Int16Array(n * 8); for (let i = 0; i < n; i++) { const x = T[4 * i], y = T[4 * i + 1], r = T[4 * i + 2] * 1.12, e = VC.especie(x, y, VC.zona ? VC.zona(x, y) : '', T[4 * i + 3]), pal = e === 'palma'; D.set([(x - R.cx) * PX, (y - R.cy) * PX, r * PX, alto ? (MAP.elevM(x, y) - R.z0) * PX : 0, V.ESP.indexOf(e) * 3 + (h2(x | 0, y | 0, 6) * 3 | 0), (pal ? r * 2.7 : r * 1.55 + 1.2) * PX, h2(x | 0, y | 0, 8) * 255, pal ? 2 : 1], i * 8); }
    if (n) { const a = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(a); gl.bindBuffer(gl.ARRAY_BUFFER, plantilla); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.BYTE, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, D, gl.STATIC_DRAW); for (const [l, of] of [[1, 0], [2, 8]]) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.SHORT, false, 16, of); gl.vertexAttribDivisor(l, 1); } gl.bindVertexArray(null); R.va = { a, b }; R.na = n; }
    if (mallas.size > 16) { let v = null, vk; for (const [k, m] of mallas) if (!v || m.uso < v.uso) { v = m; vk = k; } if (!v.arma) suelta(v); mallas.delete(vk); }
    return R;
  }
  /* la pintura de un trozo, en la tarjeta */
  function textura(c) { let t = texs.get(c); if (t) { t.uso = V.cuadro; return t.t; } t = { t: gl.createTexture(), uso: V.cuadro }; texs.set(c, t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); filtro(gl.TEXTURE_2D, gl.CLAMP_TO_EDGE, gl.LINEAR); if (texs.size > 150) for (const [k, q] of texs) if (V.cuadro - q.uso > 90) { gl.deleteTexture(q.t); texs.delete(k); } return t.t; }

  /* ---------- el cuadro ---------- */
  /* llega antes del suelo: decide si este cuadro lleva volumen. d: píxeles del lienzo por píxel CSS */
  V.empieza = function (o) {
    V.on = false; V.q = 0; V.k = o.k; vigila(); if (!MAP.ready || o.k < 1.15 || !V.puede()) return false;
    const u = clamp((o.k / o.d - .85) / .6, 0, 1); V.on = true; V.q = V.QM * u * u * (3 - 2 * u); V.cx = o.W / 2 + (o.shx || 0); V.cy = o.H / 2 + (o.shy || 0); V.o = o; V.cuadro = (V.cuadro || 0) + 1; return true;
  };
  /* lo que se pinta aquí adentro usa los trozos en planta (techos sin levantar, sin copas) */
  V.suelo = function (f) { if (!V.on) return f(); const c0 = VC.cache; VC.cache = V.planos || (V.planos = vacias); VC._plano = 1; try { return f(); } finally { VC.cache = c0; VC._plano = 0; } };
  function pasada(W, H, noche) {
    const o = V.o, { mx, my, k } = o, ob = VC.ob, L = VC.pick(k), S = L.S, n = Math.round(S * L.sc), t = now(), J = o.j, hasta = now() + .006; let dib = 0;
    const x0 = mx - W / 2 / k - 12, x1 = mx + W / 2 / k + 12, y0 = my - H / 2 / k - 12, y1 = my + H / 2 / k, sur = 95 * ob + 30, R = [];
    for (let ry = Math.floor((y0 - 40) / 640); ry <= Math.floor((y1 + sur) / 640); ry++) for (let rx = Math.floor((x0 - 30) / 640); rx <= Math.floor((x1 + 30) / 640); rx++) { const m = region(rx, ry, V.nueva ? 1e12 : hasta); if (m) R.push(m); else V.pend = 1; }
    for (const h of VC.HT || []) { if (h.x1 < x0 - 30 || h.x0 > x1 + 30 || h.y1 < y0 - 30 || h.y0 > y1 + h.h * ob * 1.5 + 30) continue; let m = hitos.get(h); if (!m) hitos.set(h, m = hito(h)); R.push(m); }
    const crece = M => { const e = clamp((t - M.t0) / .55, 0, 1), q = 1 - e; return e >= 1 ? 1 : 1 - q * q * q * (1 + 1.4 * e); }, com = (P, M) => { const u = P.u; gl.uniform4f(u.uV, mx - M.cx, my - M.cy, 2 * k / W, 2 * k / H); gl.uniform4f(u.uL, ob, V.q, crece(M), 0); };
    const pon = P => { gl.useProgram(P.p); const u = P.u; u.uJ && gl.uniform4f(u.uJ, J ? J.x * V.esc2 : 0, J ? (o.H - J.y) * V.esc2 : 0, J ? J.gy - my + .3 : 1e6, J ? J.r * V.esc2 : 0); u.uW && gl.uniform2f(u.uW, clamp(o.d * 1.05, 1, 2.4) * V.esc2, 0); u.uT && gl.uniform1f(u.uT, o.t || 0); u.uNoche && gl.uniform1f(u.uNoche, noche || 0); };
    pon(P1); gl.uniform1i(P1.u.uA, 1); gl.uniform1fv(P1.u.uU, uN); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, TA); gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT);
    for (const M of R) if (M.vm) { com(P1, M); gl.bindVertexArray(M.vm.a); gl.drawArrays(gl.TRIANGLES, 0, M.nm); dib++; }
    gl.disable(gl.CULL_FACE); pon(P2); gl.uniform1i(P2.u.uS, 0); gl.activeTexture(gl.TEXTURE0);
    const trozo = (cx, cy) => { const key = cx * 4096 + cy, C = V.planos[L.i]; let c = C.get(key); if (!c && !noche && MAP.prisa && now() < MAP.prisa) { V.suelo(() => { c = VC.trozo(L, cx, cy); }); C.set(key, c); } return c; };
    for (const M of R) if (M.vt) { com(P2, M); gl.bindVertexArray(M.vt.a);
      const pinta = (cx, cy, o0, c) => { const q = noche ? null : trozo(cx, cy); gl.uniform1f(P2.u.uTx, q ? 1 : 0); if (q) { gl.bindTexture(gl.TEXTURE_2D, textura(q)); const e = L.sc / (n + 2); gl.uniform4f(P2.u.uC, cx * S - 1 / L.sc - M.cx, cy * S - 1 / L.sc - M.cy, e, e); } gl.drawArrays(gl.TRIANGLES, o0, c); dib++; };
      if (M.rg) { const bx = M.ox / S, by = M.oy / S, N = 640 / S, i0 = Math.max(0, Math.floor((x0 - M.ox) / S)), i1 = Math.min(N - 1, Math.floor((x1 - M.ox) / S)), j0 = Math.max(0, Math.floor((y0 - M.oy) / S)), j1 = Math.min(N - 1, Math.floor((y1 + sur - M.oy) / S)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const r = M.rg.get(S * 1e4 + i * 100 + j); if (r) pinta(bx + i, by + j, r[0], r[1]); } for (const [i, j, o0, c] of M.fuera) pinta(Math.floor((M.ox + i * CEL) / S), Math.floor((M.oy + j * CEL) / S), o0, c); }
      else for (const [i, j, o0, c] of M.cel) pinta(Math.floor((M.ox + i * CEL) / S), Math.floor((M.oy + j * CEL) / S), o0, c); }
    pon(P3); gl.uniform1i(P3.u.uA, 1); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, TC); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    for (const M of R) if (M.va) { com(P3, M); gl.bindVertexArray(M.va.a); gl.drawArraysInstanced(gl.TRIANGLES, 0, 24, M.na); dib++; }
    gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE); gl.bindVertexArray(null); if (!noche) Object.assign(V.n, { regiones: R.length, dibujos: dib, muros: R.reduce((a, m) => a + m.nm / 3, 0), techos: R.reduce((a, m) => a + m.nt / 3, 0), arboles: R.reduce((a, m) => a + (m.na || 0), 0), texturas: texs.size });
  }
  /* el volumen, encima de lo que va a ras de piso */
  V.pinta = function (g) {
    if (!V.on || !gl) return; const o = V.o, { W, H } = o, t0 = performance.now(), w = Math.max(2, Math.round(W * V.esc)), h = Math.max(2, Math.round(H * V.esc)); V.pend = 0; V.nueva = !V._ult || dist(V._ult[0], V._ult[1], o.mx, o.my) > 700; V._ult = [o.mx, o.my]; V.esc2 = V.esc;
    if (cv.width < w || cv.height < h || cv.width > w * 1.6) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    pasada(W, H, 0); V.nueva = 0; g.save(); g.imageSmoothingEnabled = V.esc !== 1; g.drawImage(cv, 0, cv.height - h, w, h, o.shx || 0, o.shy || 0, W, H); g.restore(); V.ms = V.ms * .9 + (performance.now() - t0) * .1;
  };
  /* de noche: las ventanas encendidas, a media resolución, sumadas encima de la oscuridad */
  V.luces = function (g, night, t) {
    if (!V.on || !gl) return false; if (night < .25) return true; const o = V.o, { W, H } = o, w = Math.round(W * V.esc / 2), h = Math.round(H * V.esc / 2); V.esc2 = V.esc / 2; gl.viewport(0, 0, w, h); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); pasada(W, H, clamp(night * (.93 + .07 * Math.sin(t * 1.7)), 0, 1));
    g.save(); g.globalCompositeOperation = 'lighter'; g.imageSmoothingEnabled = true; g.drawImage(cv, 0, cv.height - h, w, h, o.shx || 0, o.shy || 0, W, H); g.globalAlpha = .3; const e = 3 * o.d; g.drawImage(cv, 0, cv.height - h, w, h, (o.shx || 0) - e, (o.shy || 0) - e, W + 2 * e, H + 2 * e); g.restore(); return true;
  };
  /* para los mapas de arriba de los demás modos: suelo y volumen de una vez; lo que va encima se pinta después */
  V.plano = function (g, W, H, mx, my, k, d = 1) { const si = this.empieza({ W, H, mx, my, k, d, t: now() % 3600 }); this.suelo(() => MAP.drawTop(g, W, H, mx, my, k)); if (si) { this.pinta(g); this.fin(); } };
  V.fin = function () { V.on = false; V.q = 0; };
  /* ---------- la misma ciudad con la cámara de los modos de manejo (la usa 97f-una-ciudad.js) ---------- */
  let E3 = null; const con = f => { const g = [gl, P1, P2, P3, TA, TC, plantilla, mallas, hitos, alto]; ({ gl, P1, P2, P3, TA, TC, plantilla, mallas, hitos } = E3); alto = true; try { return f(); } finally { Object.assign(E3, { P1, P2, P3, TA, TC, plantilla }); [gl, P1, P2, P3, TA, TC, plantilla, mallas, hitos, alto] = g; } };
  V.abre3D = g => { if (E3 && E3.gl === g) return !E3.mal; E3 = { gl: g, mallas: new Map(), hitos: new Map() }; try { con(() => monta('#define M3\n')); } catch (e) { E3.mal = 1; V.motivo3 = e.message; } return !E3.mal; };
  /* L: las regiones [rx, ry] de la ventana, de la más cercana a la más lejana; o: matriz VP, ojo, niebla, luz y noche */
  V.pinta3D = (L, o) => con(() => {
    const hasta = now() + (o.apuro ? 1e9 : .006), R = []; let dib = 0; for (const [x, y] of L) { const m = region(x, y, hasta); if (m) R.push(m); else break; }
    for (const h of VC.HT || []) if (!h.libre && L.some(([x, y]) => h.cx >= x * 640 && h.cx < x * 640 + 640 && h.cy >= y * 640 && h.cy < y * 640 + 640)) { let m = hitos.get(h); if (!m) { if (now() > hasta) break; hitos.set(h, m = hito(h)); } R.push(m); }
    const ve = R.filter(M => o.ve([M.ox - 60, M.z0 - 200, M.oy - 60, M.ox + 700, M.z0 + 400, M.oy + 700]));
    const pon = P => { gl.useProgram(P.p); const u = P.u; u.uNi && gl.uniform4f(u.uNi, o.niebla[0], o.niebla[1], o.niebla[2], o.fd); u.uLuz && gl.uniform3fv(u.uLuz, o.luz); u.uW && gl.uniform2f(u.uW, o.tinta, 0); u.uT && gl.uniform1f(u.uT, o.t); u.uNoche && gl.uniform1f(u.uNoche, o.noche); u.uJ && gl.uniform4f(u.uJ, 0, 0, 0, 0); u.uDer && gl.uniform2f(u.uDer, o.der[0], o.der[1]); }, com = (P, M) => { const m = o.VP, a = new Float32Array(16); for (let i = 0; i < 12; i++) a[i] = m[i]; for (let i = 0; i < 4; i++) a[12 + i] = m[i] * M.cx + m[4 + i] * M.z0 + m[8 + i] * M.cy + m[12 + i]; gl.uniformMatrix4fv(P.u.uM, false, a); };
    gl.disable(gl.CULL_FACE); pon(P1); gl.uniform1i(P1.u.uA, 1); gl.uniform1fv(P1.u.uU, uN); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, TA); for (const M of ve) if (M.vm) { com(P1, M); gl.bindVertexArray(M.vm.a); gl.drawArrays(gl.TRIANGLES, 0, M.nm); dib++; }
    pon(P2); P2.u.uTx && gl.uniform1f(P2.u.uTx, 0); P2.u.uS && gl.uniform1i(P2.u.uS, 0); for (const M of ve) if (M.vt) { com(P2, M); gl.bindVertexArray(M.vt.a); gl.drawArrays(gl.TRIANGLES, 0, M.nt); dib++; }
    pon(P3); gl.uniform1i(P3.u.uA, 1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, TC); gl.enable(gl.SAMPLE_ALPHA_TO_COVERAGE); for (const M of ve) if (M.va) { com(P3, M); gl.bindVertexArray(M.va.a); gl.drawArraysInstanced(gl.TRIANGLES, 0, 24, M.na); dib++; } gl.disable(gl.SAMPLE_ALPHA_TO_COVERAGE);
    gl.bindVertexArray(null); gl.bindTexture(gl.TEXTURE_2D_ARRAY, null); gl.activeTexture(gl.TEXTURE0); V.n3 = { regiones: ve.length, dibujos: dib, muros: ve.reduce((a, m) => a + m.nm / 3, 0) }; return dib;
  });
  /* si el celular va justo: primero menos resolución del volumen; si ni así, los muros pintados (el mismo mapa) */
  let mal = 0, tv = 0; function vigila() { const t = now(), dt = Math.min(.2, t - tv); tv = t; if (V.forzar || Game.paused || !gl) return; mal = Game.ft > .045 ? mal + dt : Math.max(0, mal - dt * .5); if (mal > 5) { mal = 0; if (V.esc > .7) V.esc = .66; else { Save.d.settings.volumen = 0; Save.write(); } } };
})();
