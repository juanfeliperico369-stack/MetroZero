/* La ciudad en 3D dentro del juego (5.0). La usa tools/build.mjs:
     codigo()        el <script> inerte con los módulos 3D: no se lee ni pesa hasta que alguien elige «En 3D»
     datos(dist)     dist/valle/*.js, un archivo por sector: se piden solo los de alrededor. Son <script> y no fetch para que
                     también abran con doble clic desde la carpeta del computador (file://)
   Sin librerías: los módulos se enlazan al abrir, en orden, desde el propio HTML (src/js/98y-mapa.js). */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import vm from 'node:vm';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), S3 = path.join(ROOT, 'src', '3d'), IDX = JSON.parse(fs.readFileSync(path.join(S3, 'datos', 'valle.json'), 'utf8'));
export const HUELLA = IDX.huella;
const limpia = t => t.replace(/^[ \t]*\/\*(?:(?!\*\/)[\s\S])*\*\/[ \t]*\r?\n/gm, '').replace(/^[ \t]*\/\/[^\n]*\r?\n/gm, '');
export function codigo() {
  const L = [], hecho = new Set(), abiertos = new Set(), falla = m => { throw new Error('la ciudad 3D: ' + m); };
  const entra = r => {
    if (hecho.has(r)) return; if (abiertos.has(r)) falla('importación en círculo en ' + r); abiertos.add(r);
    let s = fs.readFileSync(path.join(S3, r), 'utf8'); if (!/vendor/.test(r)) s = limpia(s);
    s = s.replace(/((?:^|[\n;}])\s*(?:import|export)\s[^'"`;]*?from\s*|(?:^|\n)import\s*)(['"])(\.[^'"]+)\2/g, (_, a, q, u) => { const d = path.normalize(path.join(path.dirname(r), u)); if (!fs.existsSync(path.join(S3, d))) falla(r + ' importa ' + u + ', que no está'); entra(d); return a + '"@@' + d + '"'; });
    if (!/vendor/.test(r) && /\bfetch\(/.test(s)) s = 'const fetch = globalThis.EM3D.pedir;\n' + s;
    if (vm.SourceTextModule) new vm.SourceTextModule(s); hecho.add(r); L.push([r, s]);
  };
  entra('metro3d.js');
  for (const f of fs.readdirSync(S3)) if (f.endsWith('.js') && !hecho.has(f)) falla(f + ' no se usa');
  return { html: '<script type="text/plain" id="codigo3d">' + JSON.stringify(L).replace(/</g, '\\u003c') + '</script>\n', n: L.length };
}
/* escribe los sectores una sola vez por versión de los datos */
export function datos(dist) {
  const dir = path.join(dist, 'valle'), sello = path.join(dir, 'version.txt'); if (fs.existsSync(sello) && fs.readFileSync(sello, 'utf8') === HUELLA) return 0;
  fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); let n = 0;
  IDX.paquetes.forEach((p, i) => { const b = zlib.brotliDecompressSync(fs.readFileSync(path.join(S3, 'datos', `valle-${i}.br`))), T = p.t.split(' '); let o = 0; p.n.split(' ').forEach((k, j) => { const l = +T[j]; fs.writeFileSync(path.join(dir, k + '.js'), `EM3D("${k}",${b.subarray(o, o + l).toString()});\n`); o += l; n++; }); if (o !== b.length) throw new Error('la ciudad 3D: el paquete ' + i + ' no cuadra'); });
  fs.writeFileSync(sello, HUELLA); return n;
}
