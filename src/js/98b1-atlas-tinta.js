/* =====================================================================
   EL ATLAS A TINTA (4.1) · retratos, escenas, postales, medallas e íconos de modo salen del mismo pincel de la historieta.
   Antes eran láminas y dibujos sueltos de varias manos (590 KB dentro del HTML); ahora se dibujan aquí cuando se piden y se guardan en
   memoria. Quien llama no cambia: Atlas.has / url / img / tag con los mismos nombres de siempre.
   ===================================================================== */
(function () {
  if (typeof Atlas === 'undefined' || !EM.comic) return;
  /* id: [escena, paleta, semilla] */
  const ESC = { portada: ['anden', 0, 5], carga: ['espera', 0, 3], iso_centro: ['centro', 9, 4], esc_dia: ['valle', 1, 6], esc_noche: ['valle', 8, 5], esc_ladera_atardecer: ['cable', 0, 8], esc_aguacero: ['lluvia', 6, 4], esc_tango: ['tango', 8, 2], esc_velitas: ['velas', 8, 7], esc_comuna13: ['escaleras', 9, 3], esc_arvi: ['arvi', 2, 5], esc_silleteros: ['silletas', 1, 4], esc_alumbrados: ['luces', 8, 6] };
  const RET = { rosalba: 'R', efrain: 'E', marleny: 'M', wilmar: 'W', nieta: 'Y' }, TON = { alegre: 'sonrisa', triste: 'preocupada', neutra: 'neutral' };
  const GENTE = { agente: { piel: '#c68a5e', pelo: '#16110d', peinado: 'corto', barba: 'ninguna', edad: .3, nariz: 'recta', ojos: '#3b2414', ropa: '#c9dc3a', acc: ['gorra'], colorGorra: '#17304d', fondoTinta: '#5fa8b8' }, pasajero: { piel: '#e8bd98', pelo: '#c9c5bf', peinado: 'corto', barba: 'bigote', edad: .75, nariz: 'aguilena', ojos: '#3b2414', ropa: '#efe4cd', acc: ['sombrero'], fondoTinta: '#d8c79c' } };
  /* medallas e íconos de modo: una ficha de pasaje con su señal; [señal, color] */
  const A = '#1C5C9C', B = '#E38835', T = '#59AB42', J = '#F6C538', P = '#EC343A', H = '#EB318E', N = '#17304d', C = '#1f7a86';
  const FICHA = { logro_primer: ['🚇', A], logro_perfecto: ['📏', T], logro_lineaA: ['↔', A], logro_despacho100: ['🎛', N], logro_mp50: ['🚌', T], logro_cables6: ['🚡', P], logro_tres10: ['⭐', J], logro_flota: ['🎨', H], logro_historia: ['📖', H], logro_datos25: ['📜', B], logro_noche: ['☾', N], logro_madrugada: ['⏰', N], logro_duelo: ['👥', P], logro_red: ['🗺', C], logro_racha3: ['🔥', B], logro_racha7: ['📅', P], logro_mil: ['🎫', J], logro_tinto: ['☕', '#7a4a22'], logro_flores: ['🌸', H], logro_alumbrados: ['✨', N], logro_diez: ['🎯', C], logro_combo8: ['🛹', B], logro_zen: ['🌅', T], logro_intermodal: ['↻', A], logro_ciclista: ['🚲', T],
    ico_modo_libre: ['🚶', A], ico_modo_turismo: ['🧭', T], ico_modo_pasaporte: ['📜', P], ico_modo_bus: ['🚌', T], ico_modo_conduce: ['🚇', A], ico_modo_cableviaje: ['🚡', P], ico_modo_historia: ['📖', H], ico_modo_guia: ['🎫', J], ico_modo_red: ['🗺', C], ico_modo_multi: ['👥', B], ico_modo_arcade: ['🎮', H], ico_modo_carrera: ['🏃', B], ico_modo_tranvia: ['🚋', T], ico_reto: ['📅', P], ico_zen: ['🌅', T], ico_medir: ['⏱', A], ico_skate: ['🛹', B], ico_ciclovia: ['🚲', T] };
  const mem = {}, has0 = Atlas.has, url0 = Atlas.url, web = c => { const u = c.toDataURL('image/webp', .86); return u.length > 40 ? u : c.toDataURL(); };
  const claro = c => { const n = parseInt(c.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 150; };
  const ficha = (sen, col, modo) => {
    const c = mkCanvas(128, 128), g = c.getContext('2d'), TI = '#141018'; g.lineJoin = 'round'; g.translate(64, 64); g.rotate(-.05);
    const borde = r => { g.beginPath(); if (modo) { const q = r * .9; g.moveTo(-q, -q + 8); g.lineTo(-q + 9, -q); g.lineTo(q - 5, -q + 2); g.lineTo(q, -q + 10); g.lineTo(q - 2, q - 7); g.lineTo(q - 10, q); g.lineTo(-q + 6, q - 1); g.lineTo(-q + 1, q - 9); } else for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, d = r - (i % 2 ? 4.5 : 0); g.lineTo(Math.cos(a) * d, Math.sin(a) * d); } g.closePath(); };
    borde(58); g.fillStyle = '#fbf0d8'; g.fill(); g.strokeStyle = TI; g.lineWidth = 5; g.stroke(); borde(48); g.save(); g.translate(-1.5, 1); g.fillStyle = col; g.fill(); g.restore(); g.lineWidth = 2.6; g.stroke(); g.save(); g.clip(); g.fillStyle = 'rgba(20,16,24,.18)'; for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { g.beginPath(); g.arc(-60 + i * 8 + (j % 2) * 4, 50 - j * 7, 3.4 - j * .36, 0, TAU); g.fill(); } g.restore();
    g.font = '400 58px Senales, Titulos, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; const m = g.measureText(sen), y = ((m.actualBoundingBoxAscent || 0) - (m.actualBoundingBoxDescent || 0)) / 2, x = ((m.actualBoundingBoxLeft || 0) - (m.actualBoundingBoxRight || 0)) / 2, cl = claro(col); if (!cl) { g.fillStyle = TI; g.fillText(sen, x + 2.5, y + 3); } g.fillStyle = cl ? TI : '#fffdf6'; g.fillText(sen, x, y); return c;
  };
  const hace = id => {
    if (ESC[id]) { const c = mkCanvas(960, 600), [q, t, s] = ESC[id]; EM.comic.escena(c, q, t, s); return web(c); }
    if (FICHA[id]) return web(ficha(...FICHA[id], id.startsWith('ico_')));
    const m = /^ret_([a-z]+)(?:_(alegre|triste|neutra))?$/.exec(id); if (!m) return '';
    if (GENTE[m[1]]) return EM.rostro.url(GENTE[m[1]], 144, { expresion: 'neutral' }); const x = { expresion: TON[m[2] || 'neutra'] }, q = RET[m[1]]; return !q ? '' : q === 'Y' ? Perfil.retrato(Perfil.ped(), 144, x) : EM.rostro.url(EM.comic.RAS[q], 144, x);
  };
  const vivo = id => !!(ESC[id] || FICHA[id] || /^ret_(rosalba|efrain|nieta)_(alegre|triste|neutra)$|^ret_(marleny|wilmar|agente|pasajero)$/.test(id));
  const letras = () => typeof document === 'undefined' || !document.fonts || document.fonts.check('58px Senales', '🚇'); if (typeof document !== 'undefined' && document.fonts) document.fonts.load('58px Senales', '🚇').catch(() => {});
  Atlas.has = function (id) { return vivo(id) || has0.call(this, id); };
  Atlas.url = function (id) {
    if (!vivo(id)) return url0.call(this, id); if (EM.headless || typeof document === 'undefined') return ''; if (/^ret_nieta/.test(id)) return hace(id); if (mem[id]) return mem[id];
    const u = hace(id); if (!FICHA[id] || letras()) mem[id] = u; return u;
  };
})();
