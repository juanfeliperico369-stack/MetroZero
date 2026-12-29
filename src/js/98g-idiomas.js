/* =====================================================================
   IDIOMAS (4.0) · el juego se escribe en español y se traduce al mostrarse, sin tocar el resto del código.
   - La clave es la frase en español. Los números se vuelven «#» para que una entrada sirva para todas las cifras: «Nivel #» → «Level #».
   - Orden: el idioma elegido → inglés → español. La historia y las cinemáticas están completas en español y en inglés.
   - Los nombres de calles, barrios y estaciones no se traducen: son los del lugar.
   Datos: src/data/idiomas.js (interfaz) y src/data/historia_en.js. Guardado: Save.d.lang ('' = el del aparato).
   ===================================================================== */
(function () {
  const LISTA = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', de: 'Deutsch', it: 'Italiano', ru: 'Русский', tr: 'Türkçe', id: 'Bahasa Indonesia', ja: '日本語', zh: '简体中文', ko: '한국어' };
  const VISTOS = ['es', 'en'];   // 5.1: solo se ofrecen los que están completos; los otros diez guardan su avance en src/data/idiomas.js y se añaden aquí al terminarlos
  const D = {}, NUM = /\d+(?:[.,:]\d+)*/g; for (const k in LISTA) D[k] = new Map();
  /* 5.1 · plantillas: «Bajas en {}» sirve para cualquier estación. Se prueban solo cuando la frase exacta no está, y el resultado se recuerda */
  const PLA = [], ya = new Map(), esc2 = t => t.replace(/[.*+?^$()[\]\\|]/g, '\\$&').replace(/#/g, '\\d+(?:[.,:]\\d+)*').replace(/\{\}/g, '(.+?)');
  const carga = (l, es, t) => { if (es && t) { D[l].set(es, t); if (l === 'en' && es.includes('{}')) PLA.push([new RegExp('^' + esc2(es).replace(/\\d\+\(\?:\[\.,:\]\\d\+\)\*/g, '(\\d+(?:[.,:]\\d+)*)') + '$'), t, es.replace(/[^#{]/g, ''), t.replace(/[^#{]/g, '')]); } };
  const plantilla = k => { if (ya.has(k)) return ya.get(k); let r = null; for (const [x, t, a, b] of PLA) { const m = x.exec(k); if (!m) continue; const N = [], T = []; for (let i = 0; i < a.length; i++) (a[i] === '#' ? N : T).push(m[i + 1]); r = t.replace(/#|\{\}/g, c => c === '#' ? N.shift() || '' : (q => q == null ? '' : EM.idioma.tr(q))(T.shift())); break; } if (ya.size > 600) ya.clear(); ya.set(k, r); return r; };
  if (typeof IDIOMAS !== 'undefined') { const L = IDIOMAS.orden; for (const r of IDIOMAS.t.split('\n')) { const c = r.split('~'); if (c.length > 1) L.forEach((l, i) => carga(l, c[0], c[i + 1])); } for (const r of IDIOMAS.en.split('\n')) { const c = r.split('~'); if (c.length > 1) carga('en', c[0], c[1]); } }
  if (typeof HISTORIA_EN !== 'undefined' && typeof COLECCION !== 'undefined') { const P = HISTORIA_EN.piezas.trim().split('\n').map(x => x.split('~')); let n = 0; for (const f in COLECCION) for (const i in COLECCION[f].it) { const p = COLECCION[f].it[i], q = P[n++]; if (q) { carga('en', p[0], q[0]); carga('en', p[1], q[1]); } } }
  const I = EM.idioma = {
    LISTA, D, falta: null, l: 'es',
    aparato() { for (const x of (navigator.languages || [navigator.language || 'es'])) { const k = String(x).slice(0, 2).toLowerCase(); if (VISTOS.includes(k)) return k; } return 'en'; },
    /* una frase; si no está, intenta cambiando las cifras por # */
    tr(s) {
      if (this.l === 'es' && !this.falta) return s; const t = String(s), k = t.trim(); if (!k || !/[a-záéíóúñ]{2}/i.test(k)) return s; const A = D[this.l], B = D.en; let r = A.get(k) || null, n = null;
      if (r == null && NUM.test(k)) { NUM.lastIndex = 0; n = k.match(NUM); const q = k.replace(NUM, '#'); r = A.get(q) || B.get(k) || B.get(q) || null; if (r) { let i = 0; r = r.replace(/#/g, () => n[i++] || ''); } } NUM.lastIndex = 0;
      if (r == null) r = B.get(k) || null; if (r == null) r = plantilla(k); if (r == null) r = this.partes(k); if (r == null) { if (this.falta) this.falta.add(n ? k.replace(NUM, '#') : k); NUM.lastIndex = 0; return s; } return t.replace(k, () => r);
    },
    /* «Bus · Arena de la 13», «Nivel 24: Popular», «🚇 5 paradas»: cada parte por su lado; si ninguna está, null */
    partes(k) {
      const m = /^([^\p{L}\p{N}«¿¡(]+\s)(.+)$/u.exec(k); if (m) { const r = this.tr(m[2]); return r === m[2] ? null : m[1] + r; } for (const c of [' · ', ': ', ' → ']) if (k.includes(c)) { const p = k.split(c), q = p.map(x => this.tr(x)); return q.some((x, i) => x !== p[i]) ? q.join(c) : null; } return null;
    },
    nodo(n) {
      if (n.nodeType === 3) { const v = n.nodeValue; if (n._tr === v) return; const p = n.parentElement; if (p && (p.closest('[data-notr],script,style,textarea'))) return; const r = this.tr(v); n._tr = r; if (r !== v) n.nodeValue = r; return; }
      if (n.nodeType !== 1 || n.tagName === 'CANVAS' || n.tagName === 'SCRIPT') return; for (const a of ['aria-label', 'placeholder', 'title']) { const v = n.getAttribute(a); if (v && n['_t' + a] !== v) { const r = this.tr(v); n['_t' + a] = r; if (r !== v) n.setAttribute(a, r); } } for (let c = n.firstChild; c; c = c.nextSibling) this.nodo(c);
    },
    mira() { if (this.ob || typeof MutationObserver === 'undefined') return; this.ob = new MutationObserver(L => { for (const m of L) { if (m.type === 'characterData') this.nodo(m.target); else for (const n of m.addedNodes) this.nodo(n); } }); this.ob.observe(document.body, { childList: true, subtree: true, characterData: true }); this.nodo(document.body); },
    pon(l) { this.l = VISTOS.includes(l) ? l : this.aparato(); document.documentElement.lang = this.l; if (this.l !== 'es' || this.falta) this.mira(); },
    /* cambiar de idioma: se guarda y se vuelve a cargar, así no queda nada mezclado */
    cambia(l) { Save.d.lang = l; Save.write(); location.reload(); },
    selector() { return `<label class="row lang" data-notr><span>${esc(this.tr('Idioma'))}</span><select id="sLang" aria-label="${esc(this.tr('Idioma'))}">${VISTOS.map(k => [k, LISTA[k]]).map(([k, n]) => `<option value="${k}" ${k === this.l ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`; }
  };
  EM.tr = s => I.tr(s);
  if (EM.headless || typeof document === 'undefined') return;
  /* la historia en inglés para todo idioma que no sea español */
  const H = typeof HISTORIA_EN !== 'undefined' ? HISTORIA_EN : null, otra = () => H && I.l !== 'es'; let LN = null;
  if (H && EM.campana) {
    const lin = i => (LN || (LN = H.niveles.trim().split('\n').map(x => x.split('~'))))[i], base = i => EM.campana.NIV[i].v;
    EM.campTx = i => { if (!otra()) return null; const q = lin(i), v = base(i), n = v[5].length; if (!q) return null; const d = v[7]; return { t: q[0], f: q.slice(1, 1 + n), c: q[1 + n], d: d ? [q[2 + n], [q[3 + n], d[1][1], q[4 + n]], [q[5 + n], d[2][1], q[6 + n]]] : null }; };
    EM.campAzar = () => otra() ? H.azar.map((t, i) => [t, CAMPANA_AZAR[i][1]]) : CAMPANA_AZAR; EM.campEco = () => otra() ? H.eco : CAMPANA_ECO; EM.campFin = () => otra() ? H.fin : CAMPANA_FIN; EM.campTemp = a => otra() ? { t: H.temporadas[a][0], h: H.temporadas[a][1] } : { t: CAMPANA[a].t, h: CAMPANA[a].hoja }; EM.cineTx = id => { const c = otra() && H.cine[id]; return c ? { t: c[0], p: c.slice(1) } : null; };
  }
  const s0 = Menu.settings; Menu.settings = function () { const r = s0.apply(this, arguments), b = $('#mBody'), h = b && b.querySelector('h2'); if (h) { h.insertAdjacentHTML('afterend', I.selector()); $('#sLang').onchange = e => I.cambia(e.target.value); } return r; };
  const b0 = Menu.bind; Menu.bind = function () { I.pon(Save.d.lang || ''); return b0.apply(this, arguments); };
})();
