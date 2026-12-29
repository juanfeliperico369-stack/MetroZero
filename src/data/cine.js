/* LAS CINEMÁTICAS (4.0): doce momentos de la campaña contados con planos animados (src/js/98ba-cine.js).
   a: antes del nivel · d: después del nivel · tem: paleta de la temporada · m: música · p: planos [plano, texto, opciones].
   Texto «turista||de acá» como en la campaña. Opciones: q quién sale, c cámara [x0, x1, z0, z1], s sonido, y las de cada plano. */
const CINE = [
 { id: 'apertura', t: 'Cuatro y media', a: 1, tem: 0, m: 'story', p: [
  ['valle', 'A las cuatro y media de la mañana el valle todavía no ha decidido despertarse.', { luz: [.08, .45], c: [-60, 60, 1.25, 1] }],
  ['radio', '«Radio Búho. Buenos días a los que se levantan. Buenas noches a los que llegan.»', { s: 'beep' }],
  ['papel', 'Tres palabras escritas a lápiz: busca la Línea Cien.', { txt: '100', c: [40, -20, 1, 1.25] }],
  ['anden', 'Nadie en la estación la ha oído nombrar.||Toda la vida aquí. Y nadie te la había nombrado.', { s: 'whoosh', yo: 1 }],
  ['mapa', 'En el mapa hay metro, tranvía, cable y bus. No hay una línea cien.', { n: 0, s: 'switch' }]] },
 { id: 'once', t: 'Once de la noche', d: 21, tem: 8, m: 'story', p: [
  ['tren', 'Desde hace treinta años el último tren llega a las once.', { noche: 1, s: 'horn' }],
  ['anden', 'Las puertas se cerraban. La gente quedaba al pie de la loma, a oscuras.', { noche: 1, vacio: 1, s: 'door' }],
  ['loma', 'Entonces alguien prendió una linterna y dijo: vamos subiendo.', { n: 2 }],
  ['loma', 'Al otro día fueron cuatro. Al mes, los perros ya no les ladraban.', { n: 7, c: [40, -50, 1.1, 1] }]] },
 { id: 'gente', t: 'No va sobre rieles', d: 30, tem: 2, m: 'menu', p: [
  ['papel', 'Doce personas, un tamal y una lista vieja.', { txt: '1  2  3  4 …' }],
  ['cara', '«Cada uno acompaña a uno. Cuando haya cien, ya no hace falta que nadie nos dirija».', { q: 'M' }],
  ['mapa', 'Buscabas una vía. Una estación. Un trazado.', { n: 24 }],
  ['loma', 'La Línea Cien era gente.', { n: 9, dia: 1, s: 'bell' }]] },
 { id: 'cano', t: 'El asesor', a: 38, tem: 5, m: 'tension', p: [
  ['lluvia', 'Llegó una noche de lluvia, sin paraguas y con libreta.', { uno: 1 }],
  ['cara', 'Ramiro Cano. Cuenta trenes, tornillos y minutos.', { q: 'C', s: 'warn' }],
  ['papel', 'En su página hay treinta rutas. Al lado de cada una, una raya.', { txt: 'rayas' }],
  ['valle', 'Desde su ventana la ciudad cabe en una suma.', { luz: [.9, .7], c: [70, -40, 1, 1.2] }]] },
 { id: 'silla', t: 'Aquí cero', d: 44, tem: 4, m: 'story', p: [
  ['silla', 'La silla de Aurelio lleva veinte años vacía. Efraín la limpia todos los viernes.', { c: [-70, 30, 1.3, 1.05] }],
  ['radio', '«Cincuenta y tres, baja la señora de Caribe. Lleva dos bolsas».', { s: 'beep' }],
  ['loma', 'Y en Caribe, sin que nadie lo ordenara, alguien la esperaba.', { n: 2 }]] },
 { id: 'ocho', t: 'Ramiro, ocho años', d: 56, tem: 5, m: 'story', p: [
  ['hoja', 'Una hoja en blanco, doblada en cuatro.', { n: 0 }],
  ['hoja', 'Por el otro lado, un dibujo: un tren, un señor con gorra y un niño esperando.', { n: 1 }],
  ['ajedrez', 'Su papá acompañaba a toda la ciudad hasta la casa. A la suya llegaba tarde.', { hora: 11 }],
  ['cara', 'Por eso Cano cuenta. Es más fácil contar que esperar.', { q: 'C' }]] },
 { id: 'agua', t: 'Lo decidió el cielo', a: 61, tem: 6, m: 'tension', p: [
  ['valle', 'Primero se calló el viento.', { luz: [.7, .55], nube: 1 }],
  ['lluvia', 'Después cayó un mes de lluvia en una tarde.', { rio: 1, s: 'crash' }],
  ['cabina', 'Los rieles brillan. El freno piensa antes de obedecer.', { lluvia: 1 }],
  ['papel', '«Cuando llueva de verdad, no miren el río: mírense entre ustedes».', { txt: 'agua' }]] },
 { id: 'silbo', t: 'La cuarenta y uno', d: 74, tem: 7, m: 'story', p: [
  ['bici', 'Nube pedaleó hasta donde se acaba el mapa. No dijo una palabra en todo el camino.', {}],
  ['cara', 'Ensayó veinte frases. No le sirvió ninguna.', { q: 'N' }],
  ['ventana', 'Entonces silbó. Tres notas, como cuando tenía seis años.', { on: 0 }],
  ['ventana', 'Y una ventana contestó.', { on: 1, s: 'star' }]] },
 { id: 'apagon', t: 'La noche sin trenes', a: 81, tem: 8, m: 'tension', p: [
  ['valle', 'Siete y doce de la noche. Doscientas mil personas van para la casa.', { luz: [1, 1] }],
  ['valle', 'Se fue primero el norte. Después el centro. Después todo.', { luz: [1, 0], s: 'crash' }],
  ['cabina', 'Los trenes se detuvieron donde iban.', { negro: 1, s: 'door' }],
  ['linternas', 'Un minuto de silencio. Y en una esquina, una linterna.', { n: [0, 2] }],
  ['linternas', 'Y otra. Y otra. Nadie había dado la orden.', { n: [2, 60], s: 'bell' }]] },
 { id: 'voz', t: 'Los oigo a todos', d: 88, tem: 8, m: 'story', p: [
  ['radio', '«Cero para todos».', { s: 'beep' }],
  ['cara', 'Efraín no oía esa voz hace veinte años. La reconoció en la primera letra.', { q: 'E' }],
  ['linternas', 'Mil radios, mil linternas y un viejo contando en voz baja.', { n: [60, 95] }],
  ['radio', '«Qué bonito suena esto».', {}]] },
 { id: 'ajedrez', t: 'Una silla de más', d: 91, tem: 9, m: 'story', p: [
  ['bici', 'La dirección estaba en el sur, detrás de un naranjo.', { dia: 1 }],
  ['ajedrez', 'Un tablero a medias. Un reloj parado a las once.', { hora: 11, mueve: 1 }],
  ['cara', '«Se demoraron», dijo Aurelio. «Menos mal. Así hay más que contar».', { q: 'A' }],
  ['silla', 'Había una silla de más. Llevaba años esperándote.', { casa: 1, s: 'bell' }]] },
 { id: 'final', t: 'La casilla cien', d: 100, tem: 9, m: 'menu', p: [
  ['cabina', 'Niquía. Cuatro y media de la mañana. La palanca está tibia.', { s: 'horn' }],
  ['manos', 'En cada andén alguien levanta la mano. Uno. Dos. Siete.', { s: 'bell' }],
  ['tren', 'Rosalba lleva la cuenta en una servilleta. Efraín la lleva por radio. Marleny lleva arepas.', {}],
  ['avion', 'Cano dejó volar lo que quedaba del plan.', { s: 'whoosh' }],
  ['mapa', 'Noventa y nueve. Y la casilla que faltaba.', { n: 100, s: 'win' }],
  ['valle', 'Radio Búho, cuatro y media de la mañana. Hoy tampoco está solo nadie.', { luz: [.2, 1], sol: 1, c: [50, -50, 1, 1.15] }]] }
];
