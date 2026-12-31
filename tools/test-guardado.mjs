#!/usr/bin/env node
/* Ninguna partida se pierde sin copia ni sin aviso. Uso: node tools/test-guardado.mjs (después de build). */
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import { spawn } from 'node:child_process'; import path from 'node:path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const srv = spawn(process.execPath, [path.join(root, 'tools/server.mjs'), '8766'], { stdio: 'ignore' }); await new Promise(r => setTimeout(r, 600));
const browser = await chromium.launch(), fallos = [];
const bueno = JSON.stringify({ v: 1, wallet: 5000, camp: { q: 't', sig: 40 } });
async function abre(ini, sinEspacio) {
  const ctx = await browser.newContext({ locale: 'es-CO' }), page = await ctx.newPage(), errs = [];
  page.on('pageerror', e => errs.push(e.message));
  await ctx.addInitScript(([ini, sin]) => {
    if (!sessionStorage.getItem('s')) { for (const k in ini) localStorage.setItem(k, ini[k]); sessionStorage.setItem('s', 1); }
    if (sin) Storage.prototype.setItem = function () { throw new Error('QuotaExceededError'); };
  }, [ini, !!sinEspacio]);
  await page.goto('http://localhost:8766/'); await page.waitForFunction(() => window.EM && EM.ready, null, { timeout: 60000 });
  const ve = () => page.evaluate(() => ({ wallet: EM.save.d.wallet, sig: EM.save.d.camp.sig, x: EM.save.d.libre.x, texto: document.body.innerText, main: localStorage.getItem('elmetro.v1'), roto: localStorage.getItem('elmetro.v1.roto'), ok: localStorage.getItem('elmetro.v1.ok') }));
  return { page, ctx, errs, ve };
}
function espera(nombre, cond) { console.log((cond ? 'bien  ' : 'FALLA ') + nombre); if (!cond) fallos.push(nombre); }
let t = await abre({ 'elmetro.v1': bueno }), r = await t.ve();
espera('una partida buena abre igual y deja copia', r.wallet === 5000 && r.sig === 40 && r.ok === bueno && !r.texto.includes('no se pudo leer')); await t.ctx.close();
for (const [n, raw] of [['cortada', bueno.slice(0, -7)], ['de otra versión', bueno.replace('"v":1', '"v":2')]]) {
  t = await abre({ 'elmetro.v1': raw }); r = await t.ve();
  espera(n + ': avisa y deja la copia intacta', r.roto === raw && r.texto.includes('no se pudo leer')); await t.ctx.close();
  t = await abre({ 'elmetro.v1': raw, 'elmetro.v1.ok': bueno }); r = await t.ve();
  espera(n + ': recupera la última buena', r.wallet === 5000 && r.sig === 40 && JSON.parse(r.main).wallet === 5000 && r.roto === raw);
  await t.page.reload(); await t.page.waitForFunction(() => window.EM && EM.ready); r = await t.ve();
  espera(n + ': al volver a abrir sigue ahí', r.wallet === 5000 && r.sig === 40); await t.ctx.close();
}
t = await abre({ 'elmetro.v1': JSON.stringify({ v: 1, camp: { sig: 'x' }, libre: { x: 'a' } }) }); r = await t.ve();
espera('números raros se corrigen', r.sig === 0 && r.x === 0);
await t.page.click('#bPlay'); await t.page.waitForTimeout(2500);
const em = await t.page.evaluate(() => EM.errors);
espera('y Ciudad Libre no falla', !t.errs.length && !em.length); await t.ctx.close();
t = await abre({ 'elmetro.v1': bueno }, true);
await t.page.evaluate(() => EM.save.write()); r = await t.ve();
espera('sin espacio, avisa', r.texto.includes('No pude guardar')); await t.ctx.close();
t = await abre({ 'elmetro.v1': bueno.slice(0, -7) }, true);
await t.page.evaluate(() => EM.save.write()); r = await t.ve();
espera('si no pudo copiar la dañada, no la pisa', r.main === bueno.slice(0, -7)); await t.ctx.close();
await browser.close(); srv.kill();
console.log(fallos.length ? 'RESULTADO: ' + fallos.length + ' fallos' : 'RESULTADO: OK, ninguna partida se pierde');
process.exit(fallos.length ? 1 : 0);
