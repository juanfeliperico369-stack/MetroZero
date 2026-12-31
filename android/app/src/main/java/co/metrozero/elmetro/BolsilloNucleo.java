package co.metrozero.elmetro;

/**
 * Las reglas del «Turno de bolsillo», iguales a src/js/98i-bolsillo-nucleo.js: solo enteros y la hora.
 * node tools/test-bolsillo.mjs corre las dos versiones con las mismas jugadas y compara el estado completo.
 * Los índices de S están en el archivo de JavaScript.
 */
final class BolsilloNucleo {
    static final int N = 31;
    static final int ABRE = 14000;
    private static final int[][][] EVE = {
            {{0, 0, 0, 65, 0, 0}, {1, 0, 0, 0, 0, 0}}, {{0, 0, 45, 0, 0, 0}, {1, 0, 0, 0, 0, 0}},
            {{1, 20, 0, 0, 0, 0}, {0, -30, 0, 0, 0, 0}}, {{1, 15, 0, 0, 0, 0}, {0, 0, 0, 0, 0, 150}},
            {{1, 0, 30, 0, 0, 0}, {0, 0, -45, 0, 1, 0}}, {{1, 25, 0, 0, 0, 0}, {-2, -35, 0, 0, 0, 0}},
            {{0, 20, 40, 0, 0, 0}, {1, 0, 0, 0, 0, 0}}, {{1, 0, 0, 0, 0, 0}, {0, 0, 0, 40, 0, 0}}};

    private BolsilloNucleo() {
    }

    static long cupo(long[] s) {
        return 60 + 30 * s[17];
    }

    static long sube(long[] s) {
        return 7000 - 600 * s[18];
    }

    static long ancho(long[] s) {
        return 3500 + 300 * s[18];
    }

    static long jornada(long[] s) {
        return (2 + s[20]) * 3600000L;
    }

    private static int az(long[] s, int n) {
        int v = ((int) s[10] * 1103515245 + 12345) & 0x7fffffff;
        s[10] = v;
        return (v >>> 8) % n;
    }

    private static long gente(long[] s, long t) {
        long h = Math.floorDiv(t + s[24] * 60000L, 3600000L) % 24;
        int k = (h >= 6 && h < 9) || (h >= 16 && h < 19) ? 160 : h >= 22 || h < 5 ? 60 : 100;
        return (16 + az(s, 28)) * k * (100 + 15 * s[19]) / 10000;
    }

    private static void objeto(long[] s) {
        int r = az(s, 100);
        int i = r < 68 ? az(s, 12) : r < 94 ? 12 + az(s, 8) : 20 + az(s, 4);
        long b = 1L << i;
        if (((s[14] | s[16]) & b) != 0) s[15]++;
        else s[14] |= b;
        s[28] = i;
    }

    private static void ritmo(long[] s, int d) {
        s[8] = Math.max(0, Math.min(9, s[8] + d));
        if (d > 0 && s[8] % 3 == 0 && s[9] < 3) s[9]++;
    }

    private static void abre(long[] s, int[] tr, long t) {
        s[3] = 1;
        s[4] = t;
        s[5] = ABRE;
        s[13] = 0;
        s[25]++;
        boolean fin = s[1] == 0 || s[1] == tr.length;
        long x = fin ? s[6] : s[6] * (25 + az(s, 36)) / 100;
        s[6] -= x;
        s[30] = x;
        if (t >= s[23] - 60000) {
            s[11] += x * (10 + s[8]) * (100 + s[21]) / 100;
            s[12] += x;
            if (x > 0 && az(s, 1000) < 30 + 5 * s[8]) {
                objeto(s);
                s[27] = 7;
            }
        }
        s[7] = gente(s, t) * (100 + s[29]) / 100;
        s[29] = 0;
    }

    private static void cierra(long[] s, int[] tr, long t, boolean m) {
        long x = t - s[4], q = sube(s), cab = Math.min(s[7], cupo(s) - s[6]);
        long y = x >= q ? cab : Math.min(cab, s[7] * x / q);
        s[6] += y;
        s[28] = y;
        if (!m) {
            if (s[20] > 0 && az(s, 100) < 18 * s[20]) s[27] = 5;
            else {
                s[27] = 4;
                if (s[8] > 0) s[8]--;
            }
        } else if (x < q) s[27] = 2;
        else if (x <= q + ancho(s)) {
            s[27] = 1;
            s[26]++;
            ritmo(s, 1);
        } else {
            s[27] = 3;
            if (s[8] > 0) s[8]--;
        }
        if (s[1] == 0) s[2] = 1;
        else if (s[1] == tr.length) s[2] = -1;
        s[3] = 0;
        s[4] = t;
        s[5] = tr[(int) (s[2] > 0 ? s[1] : s[1] - 1)];
        s[13] = az(s, 100) < 30 ? 1 + az(s, EVE.length) : 0;
    }

    static void avanza(long[] s, int[] tr, long t) {
        if (t < s[4]) s[4] = t;
        if (s[22] > t + jornada(s)) s[22] = t + jornada(s);
        int n = 0;
        while (s[3] != 2 && n++ < 3000) {
            long f = s[4] + s[5];
            if (f > t) break;
            if (f > s[22]) {
                s[3] = 2;
                s[13] = 0;
                s[27] = 0;
                break;
            }
            if (s[3] == 1) cierra(s, tr, f, false);
            else {
                s[27] = 0;
                s[1] += s[2];
                abre(s, tr, f);
            }
        }
        if (t > s[23]) s[23] = t;
    }

    static int accion(long[] s, int[] tr, long t, int a) {
        avanza(s, tr, t);
        s[22] = t + jornada(s);
        if (s[3] == 2) {
            if (a != 1) return 0;
            s[8] = 0;
            abre(s, tr, t);
            s[27] = 9;
            return 9;
        }
        if (s[3] == 1) {
            if (a != 1) return 0;
            cierra(s, tr, t, true);
            return (int) s[27];
        }
        if (s[13] > 0) {
            int[] e = EVE[(int) s[13] - 1][a == 2 ? 1 : 0];
            long r = Math.max(0, s[4] + s[5] - t);
            s[13] = 0;
            s[27] = 8;
            s[28] = a;
            if (e[0] != 0) ritmo(s, e[0]);
            s[5] += r * e[1] / 100;
            s[29] += e[2];
            if (e[3] != 0 && az(s, 100) < e[3]) {
                objeto(s);
                s[27] = 7;
            }
            s[9] = Math.min(3, s[9] + e[4]);
            s[11] += e[5];
            return (int) s[27];
        }
        if (a == 1 && s[9] > 0) {
            long r = s[4] + s[5] - t;
            s[9]--;
            s[5] -= r / 2;
            s[27] = 6;
            return 6;
        }
        return 0;
    }

    static long[] lee(String x) {
        long[] s = new long[N];
        String[] p = x.split(",");
        for (int i = 0; i < N && i < p.length; i++) s[i] = Long.parseLong(p[i].trim());
        return s;
    }

    static String texto(long[] s) {
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < s.length; i++) b.append(i == 0 ? "" : ",").append(s[i]);
        return b.toString();
    }
}
