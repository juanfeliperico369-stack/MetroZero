/* =====================================================================
   UNA SOLA CIUDAD TAMBIÉN AL MANEJAR (7.0.0) · «unifica el mapa y estilos»
   Conducir, Al volante, la carrera y el cable usan el mundo de G3 (22-gl.js). Aquí ese mundo recibe:
   · los mismos edificios, hitos y árboles que levanta 21z-volumen.js para el mapa, con su fachada y su contorno de tinta,
     puestos sobre el relieve;
   · el mismo suelo pintado, con todo el detalle alrededor tuyo (un tapete de 240 m que se rellena por trozos);
   · la misma luz: dos tonos, sombra morada, luz de papel y la noche azul del mapa.
   Sin WebGL 2 o en calidad baja quedan los volúmenes simples, con la misma luz.
   ===================================================================== */
(function () {
  if (EM.headless || typeof document === 'undefined' || typeof G3 === 'undefined' || !G3.draw || !VC.vol || !VC.vol.pinta3D) return;
  const U = G3.ciudad = { on: false, cuenta: 0 }, TZ = 40, NT = 6;   // 22-gl.js divide por TZ·NT = 240 m
  const puede = () => { const s = Save.d.settings; if (!G3.g2 || !VC.on || !VC.piso3D || (s.q === 'low' && !VC.vol.forzar)) return false; if (U.soft == null) { const gl = G3.gl, x = gl.getExtension('WEBGL_debug_renderer_info'); U.soft = /swiftshader|llvmpipe|software|basic render/i.test(x ? String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)) : ''); } return (!U.soft || !!VC.vol.forzar) && VC.vol.abre3D(G3.gl); };
  /* las regiones de 640 m de la ventana, de la más cercana a la más lejana */
  const regiones = (cx, cz) => { const L = [], R = G3.liviano ? 640 : 960, a = Math.floor(cx / 640), b = Math.floor(cz / 640); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const d = Math.hypot((a + i + .5) * 640 - cx, (b + j + .5) * 640 - cz); if (d < R) L.push([a + i, b + j, d]); } return L.sort((p, q) => p[2] - q[2]); };
  /* lo que ya levanta el volumen no se repite como cajas: en la ventana solo quedan los puentes y las siluetas de más lejos */
  const e0 = G3.edifCerca, p0 = G3.edifCercaPasos;
  G3.edifCerca = function (cx, cz, real) {
    if (!real || (EM.cenital && EM.cenital.activo) || !puede()) return e0.apply(this, arguments);
    const m = this.railMask(), K = new Set(regiones(cx, cz).map(r => r[0] * 4096 + r[1])), g = { edifReales: this.edifReales, arboles3D: this.arboles3D, railMask: this.railMask };
    this.edifReales = function (bm, x, z, R) { this.puentes3D(bm, x, z, R); }; this.arboles3D = () => { }; this.railMask = () => ({ has: k => m.has(k) || K.has(Math.floor((k % MW) * TM / 640) * 4096 + Math.floor(Math.floor(k / MW) * TM / 640)) });
    try { return e0.apply(this, arguments); } finally { Object.assign(this, g); }
  };
  if (p0) G3.edifCercaPasos = function* (cx, cz, real) { if ((EM.cenital && EM.cenital.activo) || !puede()) return yield* p0.apply(this, arguments); yield; return this.edifCerca(cx, cz, real); };
  /* el tapete: el suelo pintado del mapa a 8 px por metro, que da la vuelta sobre sí mismo mientras avanzas */
  const T = { t: null, k: [], c: null, h: null };
  function tapete(G, x, z) {
    const gl = G.gl; if (!T.t || T.gl !== gl) { T.gl = gl; T.k = new Array(NT * NT).fill(-1); T.c = mkCanvas(320, 320); T.t = gl.createTexture(); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, T.t); gl.texStorage2D(gl.TEXTURE_2D, 8, gl.RGBA8, 320 * NT, 320 * NT); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, a, b); const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); }
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, T.t);
    const i0 = Math.round(x / TZ) - NT / 2, j0 = Math.round(z / TZ) - NT / 2, F = []; for (let j = j0; j < j0 + NT; j++) for (let i = i0; i < i0 + NT; i++) { const s = ((j % NT) + NT) % NT * NT + ((i % NT) + NT) % NT, k = i * 4096 + j; if (T.k[s] !== k) F.push([Math.hypot(Math.max(0, i * TZ - x, x - i * TZ - TZ), Math.max(0, j * TZ - z, z - j * TZ - TZ)), i, j, s, k]); }
    F.sort((a, b) => a[0] - b[0]); const t0 = performance.now(), L = VC.L.find(l => l.S === TZ); let n = 0;
    while (F.length && (T.k.every(k => k < 0) || !n || performance.now() - t0 < (U.primero ? 1e9 : 5))) { const [, i, j, s, k] = F.shift(); VC._plano = 1; let c; try { c = VC.trozo(L, i, j); } finally { VC._plano = 0; } T.c.getContext('2d').drawImage(c, -1, -1); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texSubImage2D(gl.TEXTURE_2D, 0, (s % NT) * 320, Math.floor(s / NT) * 320, gl.RGBA, gl.UNSIGNED_BYTE, T.c); T.k[s] = k; n++; if (U.primero && n > 20) break; }
    if (n) gl.generateMipmap(gl.TEXTURE_2D); gl.activeTexture(gl.TEXTURE0); const r = Math.min(98, F.length ? F[0][0] : 98); return r < 12 ? [0, 0, 0, 0] : [x, z, r * .7, r];
  }
  /* la tinta: el cuadro se dibuja aparte (con sus bordes suavizados) y al pasarlo a la pantalla se le traza el contorno donde cambia la
     profundidad. 1/distancia es lineal en un plano, así que su laplaciano solo salta en los bordes y las esquinas: trenes, buses, gente,
     estaciones y casas quedan con la misma línea */
  const F = {};
  function lienzo(gl, w, h) {
    if (F.gl !== gl) {
      Object.assign(F, { gl, w: 0, mal: 0 }); const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; }, p = F.p = gl.createProgram();
      gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0.,1.);}'));
      gl.attachShader(p, sh(gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float;uniform sampler2D C;uniform highp sampler2D D;uniform float g;out vec4 o;float z(ivec2 q){return 1.-texelFetch(D,clamp(q,ivec2(0),textureSize(D,0)-1),0).r;}\n'
        + 'void main(){ivec2 q=ivec2(gl_FragCoord.xy);int s=int(g);float c=z(q),a=z(q+ivec2(s,0)),b=z(q-ivec2(s,0)),e=z(q+ivec2(0,s)),f=z(q-ivec2(0,s));float m=max(max(a,b),max(e,f));m=max(m,c);float k=(abs(a+b-2.*c)+abs(e+f-2.*c))/max(m,1e-7);float d=1.2/max(m,1e-7);float t=smoothstep(.035,.11,k)*(1.-smoothstep(120.,520.,d))*step(1.3,d);vec3 x=texelFetch(C,q,0).rgb;o=vec4(mix(x,vec3(.075,.07,.115),t*.8),1.);}'));
      gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); F.v = gl.createVertexArray(); F.n = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
    }
    if (F.w !== w || F.h !== h) {
      for (const t of [F.tc, F.td]) if (t) gl.deleteTexture(t); for (const r of [F.rc, F.rd]) if (r) gl.deleteRenderbuffer(r); for (const f of [F.fm, F.fr]) if (f) gl.deleteFramebuffer(f); F.w = w; F.h = h;
      const rb = f => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, F.n, f, w, h); return r; }, tx = f => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, f, w, h); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return t; };
      gl.activeTexture(gl.TEXTURE0); F.rc = rb(gl.RGBA8); F.rd = rb(gl.DEPTH_COMPONENT24); F.tc = tx(gl.RGBA8); F.td = tx(gl.DEPTH_COMPONENT24);
      F.fm = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, F.fm); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, F.rc); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, F.rd); const a = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
      F.fr = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, F.fr); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, F.tc, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, F.td, 0); const b = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (a !== gl.FRAMEBUFFER_COMPLETE || b !== a) throw new Error('sin lienzo aparte');
    }
  }
  const entinta = gl => {
    const { w, h } = F; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, F.fm); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, F.fr); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT, gl.NEAREST); gl.invalidateFramebuffer(gl.READ_FRAMEBUFFER, [gl.COLOR_ATTACHMENT0, gl.DEPTH_ATTACHMENT]); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(F.p); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, F.td); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, F.tc); gl.uniform1i(gl.getUniformLocation(F.p, 'C'), 0); gl.uniform1i(gl.getUniformLocation(F.p, 'D'), 3); gl.uniform1f(gl.getUniformLocation(F.p, 'g'), w > 900 ? 2 : 1); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(F.v); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(null);
  };
  const d0 = G3.draw;
  G3.draw = function (cam, opts = {}) {
    if (!this.ok || (EM.cenital && EM.cenital.activo)) { this.dib = this.cer = null; return d0.apply(this, arguments); }
    const li = Mundo.light(opts.hour != null ? opts.hour : 12), o = li.golden || 0, ll = opts.rain ? .9 : 1, luz = [ll, ll * (1 - .1 * o), ll * (1 - .24 * o)], on = U.on = puede(); this.dib = [luz[0], luz[1], luz[2], 1]; this.cer = null;
    if (!on) return d0.apply(this, arguments);
    const ex = cam.eye[0], ez = cam.eye[2]; U.primero = !U._p || dist(U._p[0], U._p[1], ex, ez) > 400; U._p = [ex, ez]; if (!this.liviano) this.cer = tapete(this, ex, ez);
    /* más definición si el aparato va sobrado: el regulador (96d-rendimiento.js) la baja solo */
    if (!this.simple && Save.d.settings.px3d !== 'fino') opts = Object.assign({}, opts, { escala: Math.max(opts.escala || .82, Math.min(1.25, (window.devicePixelRatio || 1) * .62)) });
    const gl = this.gl; let aparte = !this.liviano && !F.mal; if (aparte) { try { const t = this.medida(opts); lienzo(gl, t[0], t[1]); gl.bindFramebuffer(gl.FRAMEBUFFER, F.fm); gl.clear(gl.COLOR_BUFFER_BIT); } catch (e) { F.mal = 1; U.motivo = e.message; aparte = false; gl.bindFramebuffer(gl.FRAMEBUFFER, null); } }
    const dyn = opts.dyn, sky = SKY.at(opts.hour != null ? opts.hour : 12), yo = this;
    const V = M4.look(cam.eye, cam.at), r = d0.call(this, cam, Object.assign({}, opts, { dyn: G => {
      const W = yo.win; VC.vol.pinta3D(regiones(W.cx, W.cz), { VP: yo.VP, ve: bb => yo.vis(yo.VP, bb), der: [V[0], V[8]], niebla: opts.fog || sky.fog, fd: (opts.fogd || 1 / 9000) * (opts.rain ? 2.2 : 1), luz, noche: sky.night, tinta: clamp(yo.vw / 420, .8, 2), t: now() % 3600, apuro: U.primero });
      yo.gl.useProgram(yo.P.p); yo.gl.activeTexture(yo.gl.TEXTURE0); if (dyn) dyn(G);
    } })); if (aparte) entinta(gl); return r;
  };
})();
