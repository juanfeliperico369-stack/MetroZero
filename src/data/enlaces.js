/* ENLACES Y TIENDA (4.0): lo único que se llena al publicar. Un enlace vacío se muestra como «Muy pronto»; nunca se inventa.
   donar: páginas de apoyo del autor · tiendas: la ficha del juego en cada una · descargas: relativas a la página oficial. */
const ENLACES = {
  web: 'https://juanfeliperico369-stack.github.io/MetroZero/',
  donar: [{ n: 'Apoyo desde la página', url: '' }],
  tiendas: [{ id: 'play', n: 'Google Play', d: 'Gratis, con compras', url: '' }, { id: 'ios', n: 'App Store', d: 'Gratis, con compras', url: '' }, { id: 'steam', n: 'Steam', d: 'Completa', url: '' }, { id: 'epic', n: 'Epic Games Store', d: 'Completa', url: '' }, { id: 'ms', n: 'Microsoft Store', d: 'Completa', url: '' }, { id: 'amazon', n: 'Amazon Games', d: 'Completa', url: '' }],
  descargas: [{ n: 'Windows', f: 'descargas/El-Metro-Windows.zip' }, { n: 'macOS', f: 'descargas/El-Metro-Mac.zip' }, { n: 'Linux', f: 'descargas/El-Metro-Linux.zip' }],
  juegos: [{ n: 'EnCicla', d: 'La misma ciudad, en bici.', url: 'https://juanfeliperico369-stack.github.io/BicicletasUno/' }, { n: 'Run City', d: 'El valle entero, corriendo.', url: 'https://juanfeliperico369-stack.github.io/Run-City/' }],
  /* precios de referencia en dólares; en las tiendas manda el precio que ellas muestran */
  precios: { todo: 3, pieza: .49, grande: .99, apoyo: [1, 3, 5] }
};
