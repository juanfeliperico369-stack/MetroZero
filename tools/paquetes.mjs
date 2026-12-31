#!/usr/bin/env node
/* Paquetes de computador (4.0), sin dependencias: el juego en un solo HTML y un lanzador que lo abre en su propia ventana.
   node tools/paquetes.mjs            → dist/descargas/El-Metro-Computador.zip      (gratis, para la página: Windows, Mac y Linux)
   node tools/paquetes.mjs --premium  → dist/tiendas/El-Metro-Completo-*.zip             (canal premium, para las tiendas de pago)
   El guardado queda en el navegador que abre el juego y se respalda con «Exportar partidas». */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { execFileSync } from 'node:child_process';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), PR = process.argv.includes('--premium'), out = path.join(root, 'dist', PR ? 'tiendas' : 'descargas');
execFileSync(process.execPath, [path.join(root, 'tools/build.mjs'), ...(PR ? ['--canal', 'premium'] : [])], { stdio: 'inherit' });
const src = path.join(root, 'dist', PR ? 'canal-premium' : ''), html = fs.readFileSync(path.join(src, 'index.html')), ico = fs.readFileSync(path.join(src, 'icon-512.png'));
/* un ZIP mínimo: entradas comprimidas con deflate, nombres en UTF-8 y permisos de Unix (los lanzadores salen ejecutables) */
const zip = L => {
  const A = [], C = []; let off = 0; for (const [n, d, mode] of L) {
    const name = Buffer.from(n), data = Buffer.from(d), z = zlib.deflateRawSync(data, { level: 9 }), crc = zlib.crc32(data), h = Buffer.alloc(30), c = Buffer.alloc(46);
    h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(0x0800, 6); h.writeUInt16LE(8, 8); h.writeUInt16LE(0, 10); h.writeUInt16LE(0x5c21, 12); h.writeUInt32LE(crc, 14); h.writeUInt32LE(z.length, 18); h.writeUInt32LE(data.length, 22); h.writeUInt16LE(name.length, 26);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(0x0314, 4); h.copy(c, 6, 4, 30); c.writeUInt32LE(((0o100000 | (mode || 0o644)) << 16) >>> 0, 38); c.writeUInt32LE(off, 42); A.push(h, name, z); C.push(c, name); off += 30 + name.length + z.length;
  }
  const cd = Buffer.concat(C), e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(L.length, 8); e.writeUInt16LE(L.length, 10); e.writeUInt32LE(cd.length, 12); e.writeUInt32LE(off, 16); return Buffer.concat([...A, cd, e]);
};
const LEE = so => `EL METRO\r\n\r\nPara jugar: ${so}\r\nTo play: ${so}\r\n\r\nFunciona sin internet y sin instalar nada: usa el navegador del computador (Edge, Chrome o Chromium para verlo en su propia ventana).\r\n«El Metro en la barra» abre solo el turno de bolsillo: una franja pequeña junto a la barra de tareas, para dejar el tren andando mientras haces otra cosa.\r\nIt runs offline with nothing to install, using your computer's browser. "El Metro en la barra" opens only the pocket shift: a small strip by your taskbar.\r\n\r\nTus partidas quedan en ese navegador. En Ajustes puedes exportar una copia.\r\n`;
const bat = '@echo off\r\nsetlocal enabledelayedexpansion\r\nset "J=%~dp0juego\\index.html"\r\nset "U=file:///!J:\\=/!"\r\nset "U=!U: =%%20!"\r\nfor %%B in ("%ProgramFiles(x86)%\\Microsoft\\Edge\\Application\\msedge.exe" "%ProgramFiles%\\Microsoft\\Edge\\Application\\msedge.exe" "%ProgramFiles%\\Google\\Chrome\\Application\\chrome.exe" "%ProgramFiles(x86)%\\Google\\Chrome\\Application\\chrome.exe" "%LocalAppData%\\Google\\Chrome\\Application\\chrome.exe") do if exist %%B (\r\n  start "" %%B --app="!U!"\r\n  exit /b\r\n)\r\nstart "" "%J%"\r\n';
const mac = '#!/bin/bash\ncd "$(dirname "$0")" || exit 1\nU="file://$(pwd | sed \'s/ /%20/g\')/juego/index.html"\nfor A in "Google Chrome" "Microsoft Edge" "Brave Browser" "Chromium"; do\n  if [ -d "/Applications/$A.app" ]; then open -na "$A" --args --app="$U"; exit 0; fi\ndone\nopen "juego/index.html"\n';
const lin = '#!/bin/sh\ncd "$(dirname "$0")" || exit 1\nU="file://$(pwd | sed \'s/ /%20/g\')/juego/index.html"\nfor A in google-chrome google-chrome-stable chromium chromium-browser microsoft-edge brave-browser; do\n  if command -v "$A" >/dev/null 2>&1; then exec "$A" --app="$U"; fi\ndone\nexec xdg-open "juego/index.html"\n';
/* 6.0: «El Metro en la barra» abre solo la franja del turno de bolsillo, pequeña y pegada a la barra de tareas (?franja=1) */
const barra = t => t.replace('--app="!U!"', '--app="!U!?franja=1" --window-size=820,240').replaceAll('--app="$U"', '--app="$U?franja=1" --window-size=820,240');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
/* 5.0: el juego va entero, con la ciudad en 3D (juego/valle/). En la página, una sola descarga con los tres lanzadores; para las tiendas, un paquete por sistema */
const D = 'El Metro/', J = [[D + 'juego/index.html', html], [D + 'juego/icon-512.png', ico], [D + 'juego/favicon-32.png', fs.readFileSync(path.join(src, 'favicon-32.png'))], ...fs.readdirSync(path.join(src, 'valle')).filter(f => f.endsWith('.js')).map(f => [D + 'juego/valle/' + f, fs.readFileSync(path.join(src, 'valle', f))])];
const LZ = [['Windows', ['El Metro (Windows).bat', bat, 0, ['El Metro en la barra (Windows).bat', barra(bat)]], 'doble clic en «El Metro (Windows).bat»'], ['Mac', ['El Metro (Mac).command', mac, 0o755, ['El Metro en la barra (Mac).command', barra(mac), 0o755]], 'doble clic en «El Metro (Mac).command» (la primera vez: clic derecho, Abrir)'], ['Linux', ['el-metro-linux.sh', lin, 0o755, ['el-metro-barra-linux.sh', barra(lin), 0o755]], './el-metro-linux.sh']];
const sale = (n, L) => { const f = path.join(out, n); fs.writeFileSync(f, zip([...L.flatMap(l => [l[1], l[1][3]]).map(q => [D + q[0], q[1], q[2]]), [D + 'LEEME.txt', LEE(L.map(l => (L.length > 1 ? '\r\n  ' + l[0] + ': ' : '') + l[2]).join(''))], ...J])); console.log(path.relative(root, f), (fs.statSync(f).size / 1048576).toFixed(1) + ' MB'); };
if (PR) for (const l of LZ) sale('El-Metro-Completo-' + l[0] + '.zip', [l]); else sale('El-Metro-Computador.zip', LZ);
