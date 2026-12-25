#!/usr/bin/env node
/* La cuenta del primer año de El Metro 4.0: 20 000 futuros posibles con semilla fija. Es una hipótesis, no un pronóstico: cambia un supuesto
   en S y vuelve a correr. Uso: node tools/simular-negocio.mjs [--json]
   Fuentes y explicación: docs/NEGOCIO-Y-GANANCIAS.md. Todo en dólares, ya sin la comisión de las tiendas; no incluye impuestos. */
const N = 20000; let r = 20261225; const u = () => { r = (r + 0x6D2B79F5) | 0; let t = Math.imul(r ^ (r >>> 15), 1 | r); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const nor = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u()), cola = (med, p90) => med * Math.exp(nor() * Math.log(p90 / med) / 1.2816), tri = (a, m, b) => { const x = u(), c = (m - a) / (b - a); return x < c ? a + Math.sqrt(x * (b - a) * (m - a)) : b - Math.sqrt((1 - x) * (b - a) * (b - m)); };
export const S = {
  esc: {
    solo: { n: 'Sin comunidad', and: [6000, 60000], ios: .12, web: [15000, 120000], des: [500, 4000], mk: [150, 400, 900] },
    comunidad: { n: 'Con comunidad antes de lanzar', and: [30000, 250000], ios: .15, web: [60000, 400000], des: [3000, 20000], mk: [600, 1500, 3500] },
    viral: { n: 'Un video o un creador lo pega', and: [200000, 1200000], ios: .18, web: [300000, 1500000], des: [12000, 60000], mk: [800, 2000, 5000] }
  },
  niveles: [5, 9, 16],            // niveles que termina, en promedio, cada persona que instala (la mayoría 1 a 3; unos pocos, los 100)
  lleno: [.55, .75, .9],          // de cada anuncio pedido, los que sí llegan
  ecpmA: [.8, 1.8, 3], ecpmI: [1.5, 2.6, 4],   // dólares por mil anuncios, Latinoamérica (el piso baja por ser para toda la familia)
  todo: [.002, .006, .015], pieza: [.002, .005, .012], nPieza: [1, 1.8, 4], pPieza: .65,   // compran la versión desbloqueada (US$ 3) · compran piezas sueltas
  comP: .15, comS: .30, regional: [.55, .7, .85],   // comisión de los celulares y de las tiendas de computador · precio regional medio
  steam: [.08, .2, .5], otras: [.1, .25, .5],       // ventas del primer año por cada lista de deseos · Epic, Microsoft y Amazon frente a Steam
  donaW: [.00005, .0003, .001], dona: [2, 4, 8],    // de cada visita a la página, cuántas donan · cuánto
  cuentas: 25 + 99 + 100 + 100, marca: [300, 420, 700]   // Play, Apple (al año), Steam y Epic · la marca propia ante la SIC
};
export const corre = e => {
  const o = []; for (let k = 0; k < N; k++) {
    const A = cola(...e.and), I = A * e.ios, W = cola(...e.web), nv = tri(...S.niveles), ll = tri(...S.lleno), anu = (A * tri(...S.ecpmA) + I * tri(...S.ecpmI)) * Math.min(100, nv) * ll / 1000;
    const reg = tri(...S.regional), des = (A + I) * tri(...S.todo) * 3 * reg * (1 - S.comP), pie = (A + I) * tri(...S.pieza) * tri(...S.nPieza) * S.pPieza * reg * (1 - S.comP), pc = cola(...e.des) * tri(...S.steam) * 3 * reg * (1 - S.comS) * (1 + tri(...S.otras)), don = W * tri(...S.donaW) * tri(...S.dona) * .93, cos = S.cuentas + tri(...S.marca) + tri(...e.mk);
    const t = anu + des + pie + pc + don; o.push({ inst: A + I, anu, des, pie, pc, don, t, cos, neto: t - cos });
  } return o;
};
const q = (L, k, p) => { const s = L.map(x => x[k]).sort((a, b) => a - b); return s[Math.floor(p * (s.length - 1))]; }, med = (L, k) => L.reduce((a, x) => a + x[k], 0) / L.length, f = n => (n < 0 ? '−' : '') + 'US$ ' + Math.round(Math.abs(n)).toLocaleString('es-CO');
const R = {}; for (const k in S.esc) { const L = corre(S.esc[k]); R[k] = { n: S.esc[k].n, inst: [.1, .5, .9].map(p => q(L, 'inst', p)), t: [.1, .5, .9].map(p => q(L, 't', p)), cos: q(L, 'cos', .5), neto: [.1, .5, .9].map(p => q(L, 'neto', p)), gana: L.filter(x => x.neto > 0).length / N, partes: Object.fromEntries(['anu', 'des', 'pie', 'pc', 'don'].map(c => [c, q(L, c, .5)])) }; }
if (process.argv.includes('--json')) console.log(JSON.stringify(R)); else for (const k in R) { const x = R[k]; console.log(`\n${x.n}\n  instalaciones  ${x.inst.map(v => Math.round(v).toLocaleString('es-CO')).join(' · ')}\n  ingresos       ${x.t.map(f).join(' · ')}\n  costos         ${f(x.cos)}\n  lo que queda   ${x.neto.map(f).join(' · ')}   (${(x.gana * 100).toFixed(0)} % de quedar en positivo)\n  de dónde sale  anuncios ${f(x.partes.anu)} · desbloqueada ${f(x.partes.des)} · piezas ${f(x.partes.pie)} · computador ${f(x.partes.pc)} · donaciones ${f(x.partes.don)}`); }
if (!process.argv.includes('--json')) { const mil = 1000 / 1000; console.log(`\nLo máximo que deja una persona con anuncios: 100 anuncios × US$ 1,80 por mil = US$ 0,18. Una versión desbloqueada (US$ 3 − 15 %) = US$ 2,55 = ${Math.round(2.55 / 1.8 * 1000)} anuncios.`); }
