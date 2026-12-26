#!/usr/bin/env python3
"""Hace las letras propias de El Metro y escribe src/fonts.css.
  Rótulo  («Titulos»): pincel plano, como los letreros pintados de los buses y las chivas del valle.
  Viñeta  («Vineta»):  el mismo trazo con marcador, para los globos y las cajas de la historieta.
  Señales («Senales»): pictogramas propios en lugar de los emojis.
El texto corrido usa Alegreya Sans (Huerta Tipográfica, licencia OFL), recortada a los alfabetos del juego.
Uso: pip install fonttools brotli shapely ; python3 tools/tipografia/hacer.py [carpeta con alegreya-sans-*.woff2]"""
import sys, re, math, io, base64, random, os
from shapely.geometry import MultiPoint, Polygon
from shapely.ops import unary_union
from shapely import affinity
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools import subset
from fontTools.ttLib import TTFont
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
from letras import L, IGUAL, AC, ACENTOS
from signos import S, CHICOS
SALE = os.path.join(AQUI, '..', '..', 'src', 'fonts.css')

def trazos(d, n=14):
    out, cur = [], []
    for c, a in re.findall(r'([MLQCOZ])([^MLQCOZ]*)', d):
        v = [float(x) for x in re.findall(r'-?[\d.]+', a)]
        if c == 'M':
            if cur: out.append(cur)
            cur = [(v[0], v[1])]
        elif c == 'L': cur.append((v[0], v[1]))
        elif c == 'C':
            p0 = cur[-1]; p1, p2, p3 = v[0:2], v[2:4], v[4:6]
            for i in range(1, n + 1):
                t = i / n; u = 1 - t; cur.append(tuple(u**3*p0[k] + 3*u*u*t*p1[k] + 3*u*t*t*p2[k] + t**3*p3[k] for k in (0, 1)))
        elif c == 'O':
            if cur: out.append(cur)
            x, y, a_, b_ = v; out.append([(x + a_*math.cos(i/26*2*math.pi), y + b_*math.sin(i/26*2*math.pi)) for i in range(27)]); cur = []
        elif c == 'Z' and cur: cur.append(cur[0])
    if cur: out.append(cur)
    return out

def pinta(T, plum):
    P = []
    for t in T:
        if len(t) == 1: t = t * 2
        for a, b in zip(t, t[1:]): P.append(MultiPoint([(a[0]+x, a[1]+y) for x, y in plum] + [(b[0]+x, b[1]+y) for x, y in plum]).convex_hull)
    return unary_union(P)

def pluma(w, h, g, corte=.22):
    k = corte; pts = [(-w/2, -h/2 + h*k), (-w/2 + w*k, -h/2), (w/2 - w*k, -h/2), (w/2, -h/2 + h*k), (w/2, h/2 - h*k), (w/2 - w*k, h/2), (-w/2 + w*k, h/2), (-w/2, h/2 - h*k)]
    c, s = math.cos(math.radians(g)), math.sin(math.radians(g)); return [(x*c - y*s, x*s + y*c) for x, y in pts]

def mano(T, sem, a):
    """el pulso: cada letra se corre un poco, siempre igual para la misma letra"""
    r = random.Random(sem); f = [r.uniform(-1, 1) for _ in range(6)]
    return [[(x + a*(f[0]*math.sin(y/170 + f[1]*3) + f[2]*.5), y + a*(f[3]*math.sin(x/140 + f[4]*3) + f[5]*.4)) for x, y in t] for t in T]

def glifo(g, tol=1.4):
    pen = TTGlyphPen(None); g = g.simplify(tol).buffer(0)
    for p in (g.geoms if hasattr(g, 'geoms') else [g]):
        if p.is_empty or p.area < 60: continue
        for an, horario in [(p.exterior, True)] + [(i, False) for i in p.interiors if Polygon(i).area > 60]:
            c = [(round(x), round(y)) for x, y in an.coords[:-1]]
            if (not an.is_ccw) != horario: c.reverse()
            pen.moveTo(c[0]); [pen.lineTo(q) for q in c[1:]]; pen.closePath()
    return pen.glyph()

LADO = {'r': 40, 'o': 24, 'd': 8}
def familia(nombre, plum, pulso, ancho=1., incl=0., lado=1., ac=1.):
    G, W, cm, forma = {'.notdef': TTGlyphPen(None).glyph()}, {'.notdef': 400}, {}, {}
    def pon(ch, base, dib, li, ld, geo=None):
        n = 'u%04X' % ord(ch); T = mano([[(x*ancho, y) for x, y in t] for t in trazos(dib)], ch, pulso); g = pinta(T, plum)
        if geo is not None: g = unary_union([g, geo])
        if incl: g = affinity.skew(g, xs=incl, origin=(0, 0))
        x0, _, x1, _ = g.bounds
        if li == 'n': w = round(410 * ancho * (1 if lado >= 1 else .97)); g = affinity.translate(g, (w - x0 - x1) / 2)
        else: a, b = LADO[li]*lado, LADO[ld]*lado; g = affinity.translate(g, a - x0); w = round(x1 - x0 + a + b)
        G[n], W[n] = glifo(g), w; cm[ord(ch)] = n
    may = [c for c in L if not ('a' <= c <= 'z')]
    for ch in may: pon(ch, ch, L[ch][2], *L[ch][:2])
    for c in 'abcdefghijklmnopqrstuvwxyz': q = L.get(c) or L[c.upper()]; pon(c, c, q[2], *q[:2])
    for a, b in IGUAL.items(): cm[ord(a)] = cm[ord(b)]
    for ac_, par in ACENTOS.items():
        A, B = par.split(':')
        for a, b in zip(A, B):
            for ch, bs in ((a, b), (a.lower(), b.lower() if b.lower() in 'abcdefghijklmnopqrstuvwxyz' else b)):
                if len(ch) != 1 or ord(ch) in cm: continue
                q = L.get(bs) or L[bs.upper()]; tr = trazos(q[2]); xs = [p[0] for t in tr for p in t]; cx = (min(xs) + max(xs)) / 2 + (18 if incl else 0)
                acc = pinta([[(cx*ancho + x*ac, y) for x, y in t] for t in trazos(AC[ac_])], [(x*.78, y*.78) for x, y in plum]); pon(ch, bs, q[2], q[0], q[1], acc)
    for c in 'ÆØŒ': cm[ord(c.lower())] = cm[ord(c)]
    cm[ord('ı')] = cm[ord('I')]
    for c in [k for k in list(cm) if 0x410 <= k <= 0x42F or k in (0x401, 0x407)]: cm[c + (32 if c >= 0x410 else 80)] = cm[c]
    for c, w in ((32, 190), (0xA0, 190), (0x202F, 110), (0x2009, 110)): n = 'esp%X' % c; G[n], W[n], cm[c] = TTGlyphPen(None).glyph(), round(w * ancho), n
    fea = 'feature kern {' + ''.join('pos [%s] [%s] %d;' % (' '.join({cm[ord(x)] for x in a if ord(x) in cm}), ' '.join({cm[ord(x)] for x in b if ord(x) in cm}), k) for a, b, k in (
        ('AaÁáÀàÄä', 'TtVvWwYy', -52), ('TtVvWwYy', 'AaÁáÀàÄä', -56), ('LlRr', 'TtVvWwYy', -36), ('Ll', 'OoCcQqGg', -14), ('TtFfPpVvYyWw', '.,…', -84), ('FfPp', 'AaÁá', -52), ('TtYyKk', 'OoCcÓóSs', -22), ('OoÓóDd', 'TtVvYyAaXx', -14), ('Rr', 'OoCcÓó', -10))) + '} kern;'
    return arma(nombre, G, W, cm, fea)

def arma(nombre, G, W, cm, fea=None, sube=880, baja=-160):
    o = list(G); f = FontBuilder(1000, isTTF=True); f.setupGlyphOrder(o); f.setupCharacterMap(cm); f.setupGlyf(G)
    f.setupHorizontalMetrics({n: (W[n], getattr(f.font['glyf'][n], 'xMin', 0) or 0) for n in o}); f.setupHorizontalHeader(ascent=sube, descent=baja)
    f.setupNameTable(dict(familyName=nombre, styleName='Regular', uniqueFontIdentifier=nombre + ' 1.0', fullName=nombre, psName=nombre.replace(' ', ''), version='Version 1.0', copyright='Letra original del proyecto El Metro. Todos los derechos reservados.'))
    f.setupOS2(sTypoAscender=sube, sTypoDescender=baja, sTypoLineGap=0, usWinAscent=sube, usWinDescent=-baja, sCapHeight=700, sxHeight=700); f.setupPost(keepGlyphNames=False)
    if fea: addOpenTypeFeaturesFromString(f.font, fea)
    return f.font

def senales():
    plum = pluma(2.5, 2.1, -14); G, W, cm = {'.notdef': TTGlyphPen(None).glyph()}, {'.notdef': 600}, {}
    for ch, d in S.items():
        if d[0] == '=': continue
        g = Polygon()
        for cap in d.split('|'):
            m, p = cap[0], cap[2:]; T = trazos(p, 9)
            if m == 't': g = g.union(pinta(T, plum)); continue
            F = unary_union([Polygon(t).buffer(0) for t in T if len(t) > 2])
            if m == 'f': g = g.union(F.buffer(.35, join_style=2, mitre_limit=1.6))
            else: g = g.difference(F)
        ch_ = ch in CHICOS; k = 32 if ch_ else 43; n = 's%05X' % ord(ch); g = affinity.scale(g, k, -k, origin=(0, 0)); x0, y0, x1, y1 = g.bounds
        w = (x1 - x0 + 90) if ch_ else max(1080, x1 - x0 + 60); g = affinity.translate(g, (w - x0 - x1) / 2, 350 - (y0 + y1) / 2); G[n], W[n], cm[ord(ch)] = glifo(g, 2), round(w), n
    for ch, d in S.items():
        if d[0] == '=': cm[ord(ch)] = cm[ord(d[1])]
    return arma('El Metro Senales', G, W, cm)

def b64(f): b = io.BytesIO(); f.flavor = 'woff2'; f.save(b); return base64.b64encode(b.getvalue()).decode()
def cifras(f):
    """las cifras altas y del mismo ancho, sin depender de CSS (así también salen en el lienzo)"""
    G = f['GSUB'].table if 'GSUB' in f else None
    for tag in ('lnum', 'tnum'):
        for r in (G.FeatureList.FeatureRecord if G and G.FeatureList else []):
            if r.FeatureTag != tag: continue
            for li in r.Feature.LookupListIndex:
                for st in G.LookupList.Lookup[li].SubTable:
                    m = getattr(getattr(st, 'ExtSubTable', st), 'mapping', None) or {}
                    for t in f['cmap'].tables:
                        for d in range(48, 58):
                            if t.cmap.get(d) in m: t.cmap[d] = m[t.cmap[d]]
def recorta(arch):
    o = subset.Options(); o.layout_features = ['kern', 'liga', 'mark', 'ccmp', 'tnum', 'lnum']; o.hinting = False; f = TTFont(arch); s = subset.Subsetter(o)
    s.populate(unicodes=[*range(0x20, 0x180), *range(0x400, 0x460), 0x2009, 0x202F, *range(0x2010, 0x2027), 0x2032, 0x20AC, 0x2122, 0x2212, 0x2116]); s.subset(f); cifras(f); return f
if __name__ == '__main__':
    F = {'Titulos': familia('El Metro Rotulo', pluma(140, 94, -11, .1), 8), 'Vineta': familia('El Metro Vineta', pluma(92, 70, 24, .24), 11, ancho=.92, incl=4, lado=1.1, ac=.9), 'Senales': senales()}
    css = ''.join('@font-face{font-family:"%s";font-weight:100 900;%ssrc:url(data:font/woff2;base64,%s) format("woff2")}\n' % (n, {'Vineta': 'size-adjust:112%;', 'Titulos': 'size-adjust:104%;'}.get(n, ''), b64(f)) for n, f in F.items())
    dirt = sys.argv[1] if len(sys.argv) > 1 else ''
    if dirt:
        for a, p in (('500', '100 599'), ('800', '600 900')):
            fs = sorted(x for x in os.listdir(dirt) if re.search(r'-%s-normal' % a, x) and x.endswith('.woff2'))
            for x in fs:
                f = recorta(os.path.join(dirt, x)); cm = sorted(f.getBestCmap())
                if not cm: continue
                r, i = [], 0
                while i < len(cm):
                    j = i
                    while j + 1 < len(cm) and cm[j + 1] == cm[j] + 1: j += 1
                    r.append('U+%X%s' % (cm[i], '-%X' % cm[j] if j > i else '')); i = j + 1
                css += '@font-face{font-family:"Cuerpo";font-weight:%s;size-adjust:109%%;unicode-range:%s;src:url(data:font/woff2;base64,%s) format("woff2")}\n' % (p, ','.join(r), b64(f))
    else: css += ''.join(x for x in open(SALE).read().splitlines(True) if '"Cuerpo"' in x)
    open(SALE, 'w').write(css); print('src/fonts.css', len(css) // 1024, 'KB ·', {n: len(f.getBestCmap()) for n, f in F.items()})
