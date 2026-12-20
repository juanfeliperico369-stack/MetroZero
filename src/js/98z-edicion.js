/* =====================================================================
   EDICIONES (dic-2026) · el mismo juego con dos firmas.
   - «Original»: la dirección del autor (sin marca; es la que no trae window.EM_EDICION).
   - «Edición Claude» (node tools/build.mjs --edicion claude → dist/edicion-claude/; APK co.metrozero.elmetro.claude):
     comparte todo el juego y, en la web, el guardado elmetro.v1. Lleva su firma visual (sello en la portada y acento verde
     tranvía) y su forma de jugar: interfaz más limpia (menos fichas arriba en Ciudad Libre) y el reto del día primero.
   No escribe nada en el guardado: cambia solo cómo se presenta.
   ===================================================================== */
(function () {
  const ed = typeof window !== 'undefined' && window.EM_EDICION;
  EM.edicion = ed === 'claude' ? { id: 'claude', nombre: 'Edición Claude' } : { id: 'original', nombre: 'Original' };
  if (EM.edicion.id !== 'claude' || EM.headless || typeof document === 'undefined') return;
  const pon = () => {
    document.body.classList.add('ed-claude');
    const t = document.querySelector('#cover .titulo');
    if (t && !document.getElementById('edSello')) { const s = document.createElement('span'); s.id = 'edSello'; s.className = 'ed-sello'; s.textContent = 'Edición Claude'; t.after(s); }
    const reto = document.getElementById('bReto'), play = document.getElementById('bPlay');
    if (reto && play && reto.previousElementSibling !== play) play.after(reto);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pon); else pon();
  if (typeof Menu !== 'undefined' && Menu.bind) { const b0 = Menu.bind; Menu.bind = function () { const r = b0.apply(this, arguments); try { pon(); } catch (e) { } return r; }; }
})();
