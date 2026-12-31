package co.metrozero.elmetro;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.RectF;
import android.graphics.drawable.Icon;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.util.Log;

import androidx.annotation.RequiresApi;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * El «Turno de bolsillo» en los avisos del teléfono: el tren sigue su línea y sus botones cierran puertas y deciden, sin abrir el juego.
 * Solo existe si la persona lo encendió y salió del juego. No usa internet ni despierta el teléfono: con la pantalla apagada espera, y al
 * encenderla se pone al día con la hora. Las reglas están en BolsilloNucleo y los textos llegan del juego, ya en su idioma.
 */
public class BolsilloService extends Service {
    static final String PREFS = "bolsillo";
    private static final String CANAL = "turno";
    private static final int AVISO = 1995;
    private static final String A1 = "co.metrozero.elmetro.UNO";
    private static final String A2 = "co.metrozero.elmetro.DOS";
    private static final String FIN = "co.metrozero.elmetro.FIN";

    private final Handler reloj = new Handler(Looper.getMainLooper());
    private final Runnable paso = this::sigue;
    private BroadcastReceiver pantalla;
    private long[] s;
    private int[] tr;
    private JSONObject d;
    private JSONObject x;

    static SharedPreferences prefs(Context c) {
        return c.getApplicationContext().getSharedPreferences(PREFS, MODE_PRIVATE);
    }

    static void guarda(Context c, String json) {
        prefs(c).edit().putString("d", json).remove("fuera").apply();
    }

    /** Lo que el juego necesita al volver: qué turno es, cómo va y si se apagó desde el aviso. */
    static String estado(Context c) {
        try {
            JSONObject q = new JSONObject(prefs(c).getString("d", "{}"));
            if (!q.has("s")) return "null";
            return new JSONObject().put("id", q.getLong("id")).put("s", q.getString("s"))
                    .put("fuera", prefs(c).getBoolean("fuera", false)).toString();
        } catch (JSONException e) {
            return "null";
        }
    }

    static void arranca(Context c) {
        try {
            if (!new JSONObject(prefs(c).getString("d", "{}")).optBoolean("on")) return;
            // startService y no startForegroundService: la app todavía está a la vista, y si se vuelve enseguida el servicio se puede parar sin que Android lo castigue
            c.startService(new Intent(c, BolsilloService.class));
        } catch (JSONException | RuntimeException e) {
            Log.w(MainActivity.TAG, "turno de bolsillo", e);
        }
    }

    static void para(Context c) {
        c.stopService(new Intent(c, BolsilloService.class));
        NotificationManager m = c.getSystemService(NotificationManager.class);
        if (m != null) m.cancel(AVISO);
    }

    @Override
    public IBinder onBind(Intent i) {
        return null;
    }

    private boolean lee() {
        try {
            d = new JSONObject(prefs(this).getString("d", "{}"));
            x = d.getJSONObject("x");
            s = BolsilloNucleo.lee(d.getString("s"));
            JSONArray t = d.getJSONArray("t");
            tr = new int[t.length()];
            for (int i = 0; i < tr.length; i++) tr[i] = t.getInt(i);
            return tr.length > 0 && s[1] >= 0 && s[1] <= tr.length;
        } catch (JSONException | NumberFormatException e) {
            return false;
        }
    }

    private void escribe() {
        try {
            d.put("s", BolsilloNucleo.texto(s));
            prefs(this).edit().putString("d", d.toString()).apply();
        } catch (JSONException e) {
            Log.w(MainActivity.TAG, "turno de bolsillo", e);
        }
    }

    @Override
    public int onStartCommand(Intent in, int flags, int id) {
        boolean ok = lee();
        Notification n = ok ? aviso() : vacio();
        try {
            if (Build.VERSION.SDK_INT >= 34) startForeground(AVISO, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE);
            else startForeground(AVISO, n);
        } catch (RuntimeException e) {
            Log.w(MainActivity.TAG, "turno de bolsillo", e);
            stopSelf();
            return START_NOT_STICKY;
        }
        String a = in == null ? null : in.getAction();
        if (!ok || FIN.equals(a)) {
            if (ok) prefs(this).edit().putBoolean("fuera", true).putString("d", apagado()).apply();
            reloj.removeCallbacks(paso);
            stopForeground(STOP_FOREGROUND_REMOVE);
            stopSelf();
            return START_NOT_STICKY;
        }
        if (A1.equals(a) || A2.equals(a)) {
            BolsilloNucleo.accion(s, tr, System.currentTimeMillis(), A1.equals(a) ? 1 : 2);
            escribe();
        }
        if (pantalla == null) {
            pantalla = new BroadcastReceiver() {
                @Override
                public void onReceive(Context c, Intent i) {
                    sigue();
                }
            };
            registerReceiver(pantalla, new IntentFilter(Intent.ACTION_SCREEN_ON));
        }
        sigue();
        return START_NOT_STICKY;
    }

    private String apagado() {
        try {
            d.put("on", false);
        } catch (JSONException e) {
            Log.w(MainActivity.TAG, "turno de bolsillo", e);
        }
        return d.toString();
    }

    @Override
    public void onDestroy() {
        reloj.removeCallbacks(paso);
        if (pantalla != null) unregisterReceiver(pantalla);
        pantalla = null;
        super.onDestroy();
    }

    /** Pone el turno al día, cambia el aviso si la pantalla está encendida y se cita para el próximo cambio. */
    private void sigue() {
        reloj.removeCallbacks(paso);
        if (s == null) return;
        long t = System.currentTimeMillis();
        long f = s[3], e = s[1], t0 = s[4];
        BolsilloNucleo.avanza(s, tr, t);
        if (f != s[3] || e != s[1] || t0 != s[4]) escribe();
        NotificationManager m = getSystemService(NotificationManager.class);
        if (s[3] == 2) {
            stopForeground(STOP_FOREGROUND_DETACH);
            if (m != null) m.notify(AVISO, aviso());
            stopSelf();
            return;
        }
        PowerManager p = (PowerManager) getSystemService(POWER_SERVICE);
        boolean ve = p == null || p.isInteractive();
        if (ve && m != null) m.notify(AVISO, aviso());
        long falta = s[4] + s[5] - t;
        reloj.postDelayed(paso, !ve ? 60000 : Math.max(120, Math.min(falta + 40, s[3] == 1 ? 1000 : 4000)));
    }

    private PendingIntent toca(String a) {
        Intent i = new Intent(this, BolsilloService.class).setAction(a);
        int fl = PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT;
        return Build.VERSION.SDK_INT >= 26 ? PendingIntent.getForegroundService(this, 0, i, fl) : PendingIntent.getService(this, 0, i, fl);
    }

    private Notification.Builder base() {
        NotificationManager m = getSystemService(NotificationManager.class);
        if (Build.VERSION.SDK_INT >= 26 && m != null && m.getNotificationChannel(CANAL) == null) {
            NotificationChannel c = new NotificationChannel(CANAL, getString(R.string.turno), NotificationManager.IMPORTANCE_DEFAULT);
            c.setSound(null, null);
            c.enableVibration(false);
            c.setShowBadge(false);
            m.createNotificationChannel(c);
        }
        PendingIntent abre = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_IMMUTABLE);
        return (Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(this, CANAL) : new Notification.Builder(this))
                .setSmallIcon(R.drawable.ic_tren).setContentIntent(abre).setOnlyAlertOnce(true).setShowWhen(false)
                .setCategory(Notification.CATEGORY_PROGRESS).setVisibility(Notification.VISIBILITY_PUBLIC).setDeleteIntent(toca(FIN));
    }

    private Notification vacio() {
        return base().setContentTitle(getString(R.string.turno)).build();
    }

    private void boton(Notification.Builder b, String t, String a) {
        b.addAction(new Notification.Action.Builder(Icon.createWithResource(this, R.drawable.ic_tren), t, toca(a)).build());
    }

    private String est(long i) {
        JSONArray n = d.optJSONArray("n");
        return n == null ? "" : n.optString((int) Math.max(0, Math.min(tr.length, i)));
    }

    private Notification aviso() {
        long t = System.currentTimeMillis(), q = BolsilloNucleo.sube(s), z = BolsilloNucleo.ancho(s), va = t - s[4];
        int col = Color.parseColor(d.optString("c", "#1C5C9C"));
        String bordo = x.optString("bordo") + " " + s[6] + "/" + BolsilloNucleo.cupo(s) + " · " + x.optString("ritmo") + " " + s[8];
        Notification.Builder b = base().setColor(col).setSubText(d.optString("l"));
        String titulo, texto, corto;
        if (s[3] == 2) {
            titulo = x.optString("patio");
            texto = est(s[1]);
            corto = "";
            boton(b, x.optString("salir"), A1);
        } else if (s[3] == 1) {
            boolean ya = va >= q && va <= q + z;
            titulo = x.optString("abre") + " · " + est(s[1]);
            texto = x.optString("sube") + " " + s[7] + " · " + bordo;
            corto = ya ? x.optString("corto") : "";
            boton(b, x.optString(ya ? "ya" : "cierra"), A1);
        } else {
            JSONArray e = s[13] > 0 && d.optJSONArray("e") != null ? d.optJSONArray("e").optJSONArray((int) s[13] - 1) : null;
            String sig = est(s[1] + s[2]);
            titulo = e != null ? e.optString(0) : x.optString("sig") + ": " + sig;
            String r = s[27] >= 1 && s[27] <= 6 ? x.optString("r" + s[27]) + " · " : s[27] == 7 && d.optJSONArray("o") != null ? x.optString("r7") + ": " + d.optJSONArray("o").optString((int) s[28]) + " · " : "";
            texto = (e != null ? x.optString("sig") + ": " + sig + " · " : r) + bordo;
            corto = sig;
            if (e != null) {
                boton(b, e.optString(1), A1);
                boton(b, e.optString(2), A2);
            } else if (s[9] > 0) boton(b, x.optString("libre") + " (" + s[9] + ")", A1);
        }
        b.setContentTitle(titulo).setContentText(texto);
        if (s[3] == 2) return b.setAutoCancel(false).setOngoing(false).build();
        boton(b, x.optString("fin"), FIN);
        b.setOngoing(true).setWhen(s[4] + s[5]).setShowWhen(true).setUsesChronometer(true).setChronometerCountDown(true);
        if (Build.VERSION.SDK_INT >= 36) vivo(b, col, va, q, z, corto);
        else {
            if (s[3] == 1) b.setProgress((int) s[5], (int) Math.min(s[5], Math.max(0, va)), false);
            else b.setProgress(1000, (int) (sitio(va) * 1000 / tr.length), false);
            b.setStyle(new Notification.BigPictureStyle().bigPicture(dibujo(col, va, q, z)).setSummaryText(texto));
        }
        return b.build();
    }

    /** Dónde va el tren en la línea, en estaciones. */
    private float sitio(long va) {
        return s[3] == 0 ? s[1] + s[2] * Math.min(1f, Math.max(0f, va / (float) Math.max(1, s[5]))) : s[1];
    }

    /** Android 16 y siguientes: una «actualización en vivo», con la línea y sus estaciones o con el momento de cerrar. */
    @RequiresApi(36)
    private void vivo(Notification.Builder b, int col, long va, long q, long z, String corto) {
        Notification.ProgressStyle p = new Notification.ProgressStyle().setStyledByProgress(false).setProgressTrackerIcon(Icon.createWithResource(this, R.drawable.ic_tren));
        if (s[3] == 1) {
            p.addProgressSegment(new Notification.ProgressStyle.Segment((int) q).setColor(0xFFB0603C))
                    .addProgressSegment(new Notification.ProgressStyle.Segment((int) z).setColor(0xFF2F8F46))
                    .addProgressSegment(new Notification.ProgressStyle.Segment((int) Math.max(1, s[5] - q - z)).setColor(0xFFB02A37))
                    .setProgress((int) Math.min(s[5], Math.max(0, va)));
        } else {
            int de = (int) Math.min(s[1], s[1] + s[2]), a = Math.max(0, Math.min(de - 1, tr.length - 4)), h = Math.min(tr.length, a + 4);   // el tramo y sus vecinos: con la línea entera los puntos no se distinguen
            for (int i = a; i < h; i++) p.addProgressSegment(new Notification.ProgressStyle.Segment(1000).setColor(col));
            for (int i = a + 1; i < h; i++) p.addProgressPoint(new Notification.ProgressStyle.Point((i - a) * 1000).setColor(Color.WHITE));
            p.setProgress((int) Math.max(0, Math.min((h - a) * 1000, (sitio(va) - a) * 1000)));
        }
        Bundle e = new Bundle();
        e.putBoolean("android.requestPromotedOngoing", true);
        b.addExtras(e).setStyle(p);
        if (!corto.isEmpty()) b.setShortCriticalText(corto);
    }

    /** Hasta Android 15: la línea dibujada, con el tren en su sitio o la barra del momento justo. */
    private Bitmap dibujo(int col, long va, long q, long z) {
        int w = 1000, h = 260;
        Bitmap m = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
        Canvas c = new Canvas(m);
        c.drawColor(0xFF141A34);
        Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        p.setTextAlign(Paint.Align.CENTER);
        p.setFakeBoldText(true);
        float a = 60, b = w - 60, y = 190;
        if (s[3] == 1) {
            float u = (b - a) / s[5];
            p.setColor(0xFFB0603C);
            c.drawRect(a, 150, a + q * u, 215, p);
            p.setColor(0xFF2F8F46);
            c.drawRect(a + q * u, 150, a + (q + z) * u, 215, p);
            p.setColor(0xFFB02A37);
            c.drawRect(a + (q + z) * u, 150, b, 215, p);
            p.setColor(0xFFFFFFFF);
            float v = a + Math.min(s[5], Math.max(0, va)) * u;
            c.drawRect(v - 6, 138, v + 6, 227, p);
            p.setTextSize(64);
            c.drawText(est(s[1]), w / 2f, 92, p);
            return m;
        }
        int de = (int) Math.min(s[1], s[1] + s[2]), i0 = Math.max(0, Math.min(de - 1, tr.length - 3)), i1 = Math.min(tr.length, i0 + 3);
        float u = (b - a - 120) / (i1 - i0);
        a += 60;
        p.setColor(col);
        c.drawRect(i0 > 0 ? 0 : a, y - 9, i1 < tr.length ? w : a + u * (i1 - i0), y + 9, p);
        for (int i = i0; i <= i1; i++) {
            float e = a + (i - i0) * u;
            p.setColor(0xFFFFFFFF);
            c.drawCircle(e, y, 17, p);
            p.setColor(i == s[1] + s[2] ? 0xFFF6C538 : 0xFFFFFFFF);
            p.setTextSize(34);
            String n = est(i);
            while (n.length() > 4 && p.measureText(n) > u - 14) n = n.substring(0, n.length() - 2).trim() + "…";
            c.drawText(n, e, y + 58, p);
        }
        float v = a + (sitio(va) - i0) * u;
        for (int k = -1; k <= 1; k++) {
            RectF r = new RectF(v + k * 76 - 36, 92, v + k * 76 + 36, 160);
            p.setColor(0xFFF2F4F5);
            c.drawRoundRect(r, 12, 12, p);
            p.setColor(col);
            c.drawRect(r.left, 134, r.right, 146, p);
            p.setColor(0xFFFFD76A);
            c.drawRect(r.left + 8, 102, r.left + 30, 126, p);
            c.drawRect(r.right - 30, 102, r.right - 8, 126, p);
        }
        return m;
    }
}
