/* =====================================================================
   TURNO DE BOLSILLO · EL NÚCLEO (6.0) · un tren que hace su línea solo, con una decisión por estación.
   Reglas puras: solo enteros y la hora, sin pantalla. El mismo código está en Java (android/…/BolsilloNucleo.java) para que la partida siga
   en los avisos del teléfono; node tools/test-bolsillo.mjs comprueba que los dos dan lo mismo.
   El estado S es una lista de enteros (los índices, abajo). T son los milisegundos de cada tramo de la línea.
   - Viaja (F = 0): a veces pasa algo a bordo y se escoge entre dos salidas. Si no, se puede gastar una vía libre.
   - Puertas (F = 1): la gente sube. Cerrar justo cuando subió el último y antes de atrasarse da ritmo; con ritmo se gana más y cada tres
     aciertos seguidos dan una vía libre. Si nadie toca nada, el conductor cierra solo, sin ritmo.
   - Patio (F = 2): pasadas unas horas sin que nadie mire el tren, se guarda y espera.
   ===================================================================== */
const Bols = EM.bols = {
  /* versión, estación, sentido, fase, inicio, duración, a bordo, en el andén, ritmo, vías libres, azar, por cobrar (centésimos), pasajeros,
     evento, objetos nuevos, repetidos, objetos que ya se tienen, vagones, puertas, andén, auxiliar, por ciento extra, tope de la jornada, hora
     más tarde vista, huso en minutos, estaciones servidas, cierres justos, último resultado, último dato, aire extra, bajaron */
  V: 0, E: 1, D: 2, F: 3, T0: 4, DUR: 5, P: 6, FILA: 7, RIT: 8, VL: 9, AZ: 10, BOL: 11, PAX: 12, EV: 13, OBJ: 14, REP: 15, TEN: 16, VAG: 17, PUE: 18, AND: 19, AUX: 20, PCT: 21, LIM: 22, ALTO: 23, TZ: 24, EST: 25, JUS: 26, RES: 27, DAT: 28, AIRE: 29, BAJ: 30, N: 31,
  ABRE: 14000, NEV: 8,
  /* lo que hace cada salida: ritmo, tiempo del tramo (%), gente en la próxima (%), posibilidad de objeto (%), vías libres, centésimos */
  EVE: [[[0, 0, 0, 65, 0, 0], [1, 0, 0, 0, 0, 0]], [[0, 0, 45, 0, 0, 0], [1, 0, 0, 0, 0, 0]], [[1, 20, 0, 0, 0, 0], [0, -30, 0, 0, 0, 0]], [[1, 15, 0, 0, 0, 0], [0, 0, 0, 0, 0, 150]], [[1, 0, 30, 0, 0, 0], [0, 0, -45, 0, 1, 0]], [[1, 25, 0, 0, 0, 0], [-2, -35, 0, 0, 0, 0]], [[0, 20, 40, 0, 0, 0], [1, 0, 0, 0, 0, 0]], [[1, 0, 0, 0, 0, 0], [0, 0, 0, 40, 0, 0]]],
  cupo(S) { return 60 + 30 * S[17]; }, sube(S) { return 7000 - 600 * S[18]; }, ancho(S) { return 3500 + 300 * S[18]; }, jornada(S) { return (2 + S[20]) * 3600000; },
  az(S, n) { S[10] = (Math.imul(S[10], 1103515245) + 12345) & 0x7fffffff; return (S[10] >>> 8) % n; },
  nuevo(T, sem, t, tz) { const S = new Array(this.N).fill(0); S[0] = 1; S[2] = 1; S[10] = sem & 0x7fffffff; S[24] = tz | 0; S[22] = t + this.jornada(S); S[23] = t; this.abre(S, T, t); S[6] = 0; return S; },
  /* la gente que espera: más en las horas pico de verdad (de 6 a 9 y de 4 a 7) y menos de noche */
  gente(S, t) { const h = Math.floor((t + S[24] * 60000) / 3600000) % 24, k = (h >= 6 && h < 9) || (h >= 16 && h < 19) ? 160 : h >= 22 || h < 5 ? 60 : 100; return Math.floor((16 + this.az(S, 28)) * k * (100 + 15 * S[19]) / 10000); },
  objeto(S) { const r = this.az(S, 100), i = r < 68 ? this.az(S, 12) : r < 94 ? 12 + this.az(S, 8) : 20 + this.az(S, 4), b = 1 << i; if ((S[14] | S[16]) & b) S[15]++; else S[14] |= b; S[28] = i; },
  ritmo(S, d) { S[8] = Math.max(0, Math.min(9, S[8] + d)); if (d > 0 && S[8] % 3 === 0 && S[9] < 3) S[9]++; },
  abre(S, T, t) {
    S[3] = 1; S[4] = t; S[5] = this.ABRE; S[13] = 0; S[25]++; const fin = S[1] === 0 || S[1] === T.length, x = fin ? S[6] : Math.floor(S[6] * (25 + this.az(S, 36)) / 100); S[6] -= x; S[30] = x;
    if (t >= S[23] - 60000) { S[11] += Math.floor(x * (10 + S[8]) * (100 + S[21]) / 100); S[12] += x; if (x > 0 && this.az(S, 1000) < 30 + 5 * S[8]) { this.objeto(S); S[27] = 7; } }
    S[7] = Math.floor(this.gente(S, t) * (100 + S[29]) / 100); S[29] = 0;
  },
  /* cierra las puertas en t. m: 1 lo hizo la persona, 0 se cerraron solas */
  cierra(S, T, t, m) {
    const x = t - S[4], q = this.sube(S), cab = Math.min(S[7], this.cupo(S) - S[6]), y = x >= q ? cab : Math.min(cab, Math.floor(S[7] * x / q)); S[6] += y; S[28] = y;
    if (!m) { if (S[20] > 0 && this.az(S, 100) < 18 * S[20]) S[27] = 5; else { S[27] = 4; if (S[8] > 0) S[8]--; } } else if (x < q) S[27] = 2; else if (x <= q + this.ancho(S)) { S[27] = 1; S[26]++; this.ritmo(S, 1); } else { S[27] = 3; if (S[8] > 0) S[8]--; }
    if (S[1] === 0) S[2] = 1; else if (S[1] === T.length) S[2] = -1;
    S[3] = 0; S[4] = t; S[5] = T[S[2] > 0 ? S[1] : S[1] - 1]; S[13] = this.az(S, 100) < 30 ? 1 + this.az(S, this.NEV) : 0;
  },
  /* pone el estado al día. Si el reloj se atrasó, el tramo empieza de nuevo y no paga hasta alcanzar la hora ya vista */
  avanza(S, T, t) {
    if (t < S[4]) S[4] = t; if (S[22] > t + this.jornada(S)) S[22] = t + this.jornada(S); let n = 0;
    while (S[3] !== 2 && n++ < 3000) { const f = S[4] + S[5]; if (f > t) break; if (f > S[22]) { S[3] = 2; S[13] = 0; S[27] = 0; break; } if (S[3] === 1) this.cierra(S, T, f, 0); else { S[27] = 0; S[1] += S[2]; this.abre(S, T, f); } }
    if (t > S[23]) S[23] = t; return n;
  },
  /* a: 1 el botón principal, 2 el segundo. Devuelve lo que pasó (0: nada) */
  accion(S, T, t, a) {
    this.avanza(S, T, t); S[22] = t + this.jornada(S);
    if (S[3] === 2) { if (a !== 1) return 0; S[8] = 0; this.abre(S, T, t); S[27] = 9; return 9; }
    if (S[3] === 1) { if (a !== 1) return 0; this.cierra(S, T, t, 1); return S[27]; }
    if (S[13] > 0) { const e = this.EVE[S[13] - 1][a === 2 ? 1 : 0], r = Math.max(0, S[4] + S[5] - t); S[13] = 0; S[27] = 8; S[28] = a; if (e[0]) this.ritmo(S, e[0]); S[5] += Math.trunc(r * e[1] / 100); S[29] += e[2]; if (e[3] && this.az(S, 100) < e[3]) { this.objeto(S); S[27] = 7; } S[9] = Math.min(3, S[9] + e[4]); S[11] += e[5]; return S[27]; }
    if (a === 1 && S[9] > 0) { const r = S[4] + S[5] - t; S[9]--; S[5] -= Math.floor(r / 2); S[27] = 6; return 6; }
    return 0;
  }
};
