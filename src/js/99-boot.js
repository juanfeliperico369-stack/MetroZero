/* =====================================================================
   ARRANQUE
   ===================================================================== */
async function boot() {
  Save.load(); Vida.apply();
  const play = $('#bPlay'), playTx = play.querySelector('small'); play.disabled = true; playTx.textContent = 'Cargando el valle…';
  Game.bind(); Menu.bind(); RedView.bind(); Story.bind(); Multi.bind();
  $('#gPause').onclick = () => Game.pause(true);
  Menu.cover();
  if (Save.aviso) { UI.modal(`<h2>Sobre tu partida</h2><p class="m">${Save.aviso}</p><div class="row"><button class="btn pri" id="avOk">Entendido</button></div>`); $('#avOk').onclick = () => UI.close(); }
  try { await MAP.load(); } catch (e) { EM.errors.push('mapa: ' + e.message); }
  try { await VC.init(); } catch (e) { EM.errors.push('ciudad vectorial: ' + e.message); console.error(e); }
  try { NET.build(); } catch (e) { EM.errors.push('red: ' + e.message); console.error(e); }
  try { MAP.estaciones(); } catch (e) { EM.errors.push('estaciones: ' + e.message); console.error(e); }
  play.disabled = false; playTx.textContent = 'Camina, monta y maneja por el valle';
  history.pushState(null, '');
  document.addEventListener('pointerdown', () => { Snd.init(); Snd.resume(); }, { once: true });
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.AndroidBridge) navigator.serviceWorker.register('sw.js').catch(() => { });
  EM.ready = true;
}
boot();
