#!/usr/bin/env node
/* Trae a este repositorio la ciudad 3D del valle (5.0): desde aquí El Metro se construye solo, sin pedirle nada a otro proyecto.
   Se corre únicamente para renovar esa ciudad; el juego se construye con node tools/build.mjs.
     src/3d/valle/**.js          los módulos de la ciudad 3D (no se editan aquí: se renuevan con este comando)
     src/3d/datos/valle-N.br     los datos del valle (5 788 archivos), comprimidos en paquetes
     src/3d/datos/valle.json     qué hay en los paquetes y su huella
   Uso: RUN_CITY=<carpeta en el commit de src/3d/origen.json> node tools/traer-valle.mjs */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { promisify } from 'node:util'; import { execFileSync } from 'node:child_process';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), S3 = path.join(ROOT, 'src', '3d'), CFG = JSON.parse(fs.readFileSync(path.join(S3, 'origen.json'), 'utf8'));
const RC = process.env.RUN_CITY, falla = m => { console.error('✗ ' + m); process.exit(1); }; if (!RC) falla('pon en RUN_CITY la carpeta de la ciudad 3D');
if (execFileSync('git', ['-C', RC, 'rev-parse', 'HEAD^{tree}'], { encoding: 'utf8' }).trim() !== execFileSync('git', ['-C', RC, 'rev-parse', CFG.commit + '^{tree}'], { encoding: 'utf8' }).trim()) falla('RUN_CITY no está en el commit ' + CFG.commit);
const reImp = /(?:import|export)\s[^'"`;]*?from\s*['"]([^'"]+)['"]|import\s*['"]([^'"]+)['"]/g, vistos = new Set(), cola = [];
for (const f of fs.readdirSync(S3).filter(f => f.endsWith('.js'))) for (const m of fs.readFileSync(path.join(S3, f), 'utf8').matchAll(reImp)) { const u = m[1] || m[2]; if (u.startsWith('./valle/')) cola.push(u.slice(8)); }
while (cola.length) { const r = path.normalize(cola.pop()); if (vistos.has(r)) continue; vistos.add(r); for (const m of fs.readFileSync(path.join(RC, r), 'utf8').matchAll(reImp)) cola.push(path.join(path.dirname(r), m[1] || m[2])); }
fs.rmSync(path.join(S3, 'valle'), { recursive: true, force: true }); for (const r of vistos) { const a = path.join(S3, 'valle', r); fs.mkdirSync(path.dirname(a), { recursive: true }); fs.copyFileSync(path.join(RC, r), a); }
const ciudad = path.join(RC, CFG.ciudad), L = [...CFG.datos.map(d => path.join(RC, d)), ...fs.readdirSync(ciudad).filter(f => /^V\d+_\d+\.json$/.test(f) || CFG.sueltos.includes(f)).sort().map(f => path.join(ciudad, f))];
const nombres = L.map(f => path.basename(f, '.json')); if (new Set(nombres).size !== nombres.length) falla('hay dos archivos de datos con el mismo nombre');
const out = path.join(S3, 'datos'), N = 8, por = Math.ceil(L.length / N), br = promisify(zlib.brotliCompress), K = zlib.constants; fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const h = crypto.createHash('sha256'), P = []; for (let i = 0; i < N; i++) { const T = L.slice(i * por, (i + 1) * por).map(f => Buffer.from(JSON.stringify(JSON.parse(fs.readFileSync(f, 'utf8'))))); T.forEach(b => h.update(b)); P.push({ n: nombres.slice(i * por, (i + 1) * por), t: T.map(b => b.length), b: Buffer.concat(T) }); }
await Promise.all(P.map(async (p, i) => fs.writeFileSync(path.join(out, `valle-${i}.br`), await br(p.b, { params: { [K.BROTLI_PARAM_QUALITY]: 10, [K.BROTLI_PARAM_LGWIN]: 24, [K.BROTLI_PARAM_SIZE_HINT]: p.b.length } }))));
fs.writeFileSync(path.join(out, 'valle.json'), JSON.stringify({ huella: h.digest('hex').slice(0, 12), paquetes: P.map(p => ({ n: p.n.join(' '), t: p.t.join(' ') })) }));
console.log(vistos.size, 'módulos ·', L.length, 'archivos ·', (P.reduce((a, p) => a + p.b.length, 0) / 1048576).toFixed(0), 'MB →', (fs.readdirSync(out).reduce((a, f) => a + fs.statSync(path.join(out, f)).size, 0) / 1048576).toFixed(1), 'MB');
