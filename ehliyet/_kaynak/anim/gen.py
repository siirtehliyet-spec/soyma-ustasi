#!/usr/bin/env python3
# Builds ehliyet/www/animreal.js: realistic animated scenes for EC.anims (overrides .svg by index)
import math, json, sys

RATIO = {'c_ambulans': 136/300, 'c_kirmizi': 140/289, 'c_mavi': 140/287, 'c_mor': 140/287,
         'c_otobus': 95/300, 'c_turuncu': 140/291, 'c_yesil': 140/269}
FONT = "font-family=\"-apple-system,system-ui,Segoe UI,Roboto,Arial\""

class P:
    """Path builder with length tracking and named marks."""
    def __init__(s, x, y):
        s.d = f"M{x:.1f},{y:.1f}"; s.x, s.y = x, y; s.len = 0.0; s.marks = {'start': 0.0}
    def L(s, x, y):
        s.len += math.hypot(x - s.x, y - s.y); s.d += f" L{x:.1f},{y:.1f}"; s.x, s.y = x, y; return s
    def Q(s, cx, cy, x, y):
        n = 40; px, py = s.x, s.y; l = 0
        for i in range(1, n + 1):
            t = i / n
            qx = (1-t)**2*s.x + 2*(1-t)*t*cx + t*t*x; qy = (1-t)**2*s.y + 2*(1-t)*t*cy + t*t*y
            l += math.hypot(qx - px, qy - py); px, py = qx, qy
        s.len += l; s.d += f" Q{cx:.1f},{cy:.1f} {x:.1f},{y:.1f}"; s.x, s.y = x, y; return s
    def A(s, cx, cy, r, a1):
        # arc around (cx,cy) radius r from current point to angle a1 (deg, screen coords)
        a0 = math.degrees(math.atan2(s.y - cy, s.x - cx))
        # choose direction: caller passes a1 possibly beyond +-180 to indicate direction
        da = a1 - a0
        x = cx + r*math.cos(math.radians(a1)); y = cy + r*math.sin(math.radians(a1))
        sweep = 1 if da > 0 else 0; large = 1 if abs(da) > 180 else 0
        s.len += abs(math.radians(da))*r
        s.d += f" A{r},{r} 0 {large} {sweep} {x:.1f},{y:.1f}"; s.x, s.y = x, y; return s
    def mark(s, name):
        s.marks[name] = s.len; return s
    def frac(s, name):
        return s.marks[name] / s.len if name != 'end' else 1.0

def motion(p, dur, tl, auto=False, splines=None):
    """tl: list of (time_seconds, mark_name)."""
    kt = ";".join(f"{t/dur:.4f}" for t, _ in tl)
    kp = ";".join(f"{p.frac(m):.4f}" for _, m in tl)
    rot = ' rotate="auto"' if auto else ''
    if splines:
        return (f'<animateMotion dur="{dur}s" repeatCount="indefinite" path="{p.d}" keyTimes="{kt}" '
                f'keyPoints="{kp}" calcMode="spline" keySplines="{splines}"{rot}/>')
    return (f'<animateMotion dur="{dur}s" repeatCount="indefinite" path="{p.d}" keyTimes="{kt}" '
            f'keyPoints="{kp}" calcMode="linear"{rot}/>')

def blink(times, dur, on_from, on_to, period=0.5):
    """opacity values for a blinker active between on_from..on_to (fractions)."""
    vals = []; kts = []
    steps = int(dur / (period/2))
    for i in range(steps + 1):
        t = i * (period/2) / dur
        if t > 1: t = 1
        active = on_from <= t <= on_to
        v = (1 if i % 2 == 0 else 0) if active else 0
        vals.append(str(v)); kts.append(f"{t:.4f}")
    if kts[-1] != "1.0000":
        vals.append("0"); kts.append("1")
    return f'<animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="{";".join(kts)}" values="{";".join(vals)}"/>'

def car(sp, L, p, dur, tl, auto=True, rot=0, inner='', splines=None, label=None, shadow=True):
    w = L * RATIO[sp]
    r = rot + (90 if auto else 0)
    sh = (f'<rect x="{-w/2+3:.1f}" y="{-L/2+5:.1f}" width="{w:.1f}" height="{L:.1f}" rx="{w*0.35:.1f}" '
          f'fill="#000" opacity=".30"/>') if shadow else ''
    body = (f'<g transform="rotate({r})">{sh}<image href="img/c/{sp}.webp" x="{-w/2:.1f}" y="{-L/2:.1f}" '
            f'width="{w:.1f}" height="{L:.1f}"/>{inner}</g>')
    out = f'<g>{body}{motion(p, dur, tl, auto, splines)}</g>'
    if label:
        out += (f'<g><g transform="translate(0,{-L*0.5-30:.0f})"><rect x="-34" y="-17" width="68" height="34" rx="17" '
                f'fill="#16a34a" stroke="#fff" stroke-width="3"/><text y="8" text-anchor="middle" {FONT} font-size="21" '
                f'font-weight="800" fill="#fff">{label}</text></g>{motion(p, dur, tl, False, splines)}</g>')
    return out

def blinkers(L, w, side, dur, f0, f1):
    x = -w/2 + 6 if side == 'L' else w/2 - 6
    b = blink(None, dur, f0, f1)
    return (f'<g opacity="0">{b}<circle cx="{x:.1f}" cy="{-L/2+10:.1f}" r="11" fill="#ffb000"/>'
            f'<circle cx="{x:.1f}" cy="{L/2-10:.1f}" r="11" fill="#ffb000"/>'
            f'<circle cx="{x:.1f}" cy="{-L/2+10:.1f}" r="20" fill="#ffb000" opacity=".35"/></g>')

def brake(L, w, dur, f0, f1):
    return (f'<g opacity="0"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" '
            f'keyTimes="0;{f0:.3f};{f1:.3f}" values="0;1;0"/>'
            f'<circle cx="{-w/2+9:.1f}" cy="{L/2-6:.1f}" r="14" fill="#ff1a1a" opacity=".85"/>'
            f'<circle cx="{w/2-9:.1f}" cy="{L/2-6:.1f}" r="14" fill="#ff1a1a" opacity=".85"/>'
            f'<circle cx="{-w/2+9:.1f}" cy="{L/2-6:.1f}" r="26" fill="#ff1a1a" opacity=".3"/>'
            f'<circle cx="{w/2-9:.1f}" cy="{L/2-6:.1f}" r="26" fill="#ff1a1a" opacity=".3"/></g>')

def hud(text, x=20, y=20, color="rgba(10,20,30,.62)", size=26):
    w = int(len(text) * size * 0.56) + 36
    return (f'<g transform="translate({x},{y})"><rect width="{w}" height="{size+22}" rx="{(size+22)/2}" fill="{color}"/>'
            f'<text x="18" y="{size+4}" {FONT} font-size="{size}" font-weight="700" fill="#fff">{text}</text></g>')

def person(x, y, color, dur, values, kt, size=1.0, rot=0):
    s = size*1.9
    return (f'<g><g transform="rotate({rot}) scale({s})">'
            f'<ellipse cx="3" cy="4" rx="17" ry="11" fill="#000" opacity=".25"/>'
            f'<ellipse rx="17" ry="10" fill="{color}"/><circle r="8.5" fill="#3b2a1f"/>'
            f'<animateTransform attributeName="transform" type="scale" additive="sum" values="1,1;1,.9;1,1" dur=".5s" repeatCount="indefinite"/></g>'
            f'<animateTransform attributeName="transform" type="translate" dur="{dur}s" repeatCount="indefinite" values="{values}" keyTimes="{kt}"/></g>')

def svg(bg, body, h=600, bgy=0, bgh=600, slice_=False, extra_defs=''):
    par = ' preserveAspectRatio="xMidYMid slice"' if slice_ else ''
    return (f'<svg viewBox="0 0 960 {h}" xmlns="http://www.w3.org/2000/svg" style="background:#222">'
            f'<defs>{extra_defs}</defs>'
            f'<image href="{bg}" x="0" y="{bgy}" width="960" height="{bgh}"{par}/>{body}</svg>')

def kt(*ts, dur):
    return ";".join(f"{t/dur:.4f}" for t in ts)

S = {}

# 0 Kontrolsüz kavşak: sağdan gelen kırmızı önce geçer
dur = 6; L = 120
g = P(520, 700).mark('a').L(520, 470).mark('stop').L(520, -120).mark('end')
r = P(1060, 250).L(-120, 250).mark('end')
body = car('c_kirmizi', L, r, dur, [(0, 'start'), (0.6, 'start'), (3.6, 'end'), (6, 'end')])
body += car('c_yesil', L, g, dur, [(0, 'start'), (1.4, 'stop'), (3.4, 'stop'), (5.2, 'end'), (6, 'end')], label='SİZ')
body += hud('Kontrolsüz kavşak')
S[0] = svg('img/b/kavsak.webp', body)

# 1 Dönel kavşak: içerideki araca yol verilir
dur = 7; L = 105
R = 195; cx, cy = 480, 300
red = P(cx + R*math.cos(math.radians(-40)), cy + R*math.sin(math.radians(-40))).A(cx, cy, R, -358).L(1100, 352).mark('end')
gp = P(-60, 352).L(168, 352).mark('stop')
gp.Q(255, 352, 292, 334)
gp.A(cx, cy, R, 105).L(430, 720).mark('end')
body = car('c_kirmizi', L, red, dur, [(0, 'start'), (5.0, 'end'), (7, 'end')])
body += car('c_yesil', L, gp, dur, [(0, 'start'), (1.3, 'stop'), (2.9, 'stop'), (6.6, 'end'), (7, 'end')], label='SİZ')
body += hud('Dönel kavşak')
S[1] = svg('img/b/donel.webp', body, bgy=-60, bgh=720)

# 2 Yaya geçidi: dur, yaya geçsin
dur = 7; L = 120
g = P(-80, 370).L(345, 370).mark('stop').L(1100, 370).mark('end')
body = car('c_yesil', L, g, dur, [(0, 'start'), (1.6, 'stop'), (4.6, 'stop'), (6.6, 'end'), (7, 'end')], label='SİZ')
body += person(0, 0, '#e11d48', dur, "455,520;455,520;455,90;455,90", kt(0, 1.0, 4.4, 7, dur=dur), rot=90)
body += person(0, 0, '#2563eb', dur, "500,540;500,540;500,110;500,110", kt(0, 1.4, 4.6, 7, dur=dur), rot=90)
body += hud('Yaya geçidi')
S[2] = svg('img/a/yaya.webp', body)

# 3 Ambulans: sağa yanaş, yol ver
dur = 7; L = 120
lights = ('<g><circle cx="-14" cy="-28" r="13" fill="#2563eb"><animate attributeName="opacity" values="1;0;1" dur=".4s" repeatCount="indefinite"/></circle>'
          '<circle cx="14" cy="-28" r="13" fill="#ef4444"><animate attributeName="opacity" values="0;1;0" dur=".4s" repeatCount="indefinite"/></circle>'
          '<circle cx="0" cy="-28" r="22" fill="#60a5fa" opacity=".35"><animate attributeName="opacity" values=".45;.05;.45" dur=".4s" repeatCount="indefinite"/></circle></g>')
g = P(150, 385).mark('a').L(330, 385).Q(420, 385, 470, 432).mark('side').L(560, 432).mark('stop').L(1100, 432).mark('end')
amb = P(-160, 385).L(230, 385).Q(300, 385, 340, 350).L(1150, 350).mark('end')
body = '<path d="M0 299 H960" stroke="#f4f4f4" stroke-width="7" stroke-dasharray="44 36" opacity=".9"/>'
body += car('c_ambulans', 128, amb, dur, [(0, 'start'), (1.0, 'start'), (4.6, 'end'), (7, 'end')], inner=lights)
gw = L*RATIO['c_yesil']
body += car('c_yesil', L, g, dur, [(0, 'start'), (2.4, 'side'), (3.4, 'stop'), (5.0, 'stop'), (6.8, 'end'), (7, 'end')],
            inner=blinkers(L, gw, 'R', dur, 0.12, 0.5), label='SİZ')
body += hud('Arkadan ambulans geliyor')
S[3] = svg('img/b/yol.webp', body)

# 4 Tepe üstü sollama (sürücü görüşü)
dur = 5
arrow = ('<path d="M610 590 C 580 470, 300 450, 320 340 S 420 215, 450 195" fill="none" stroke="#fde047" stroke-width="14" stroke-linecap="round" '
         'stroke-dasharray="520" stroke-dashoffset="520"><animate attributeName="stroke-dashoffset" values="520;0;0;520" keyTimes="0;.45;.85;1" dur="5s" repeatCount="indefinite"/></path>')
line = ('<path d="M325 452 L512 167" stroke="#ffffff" stroke-width="10" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="1.2s" repeatCount="indefinite"/></path>')
warn = ('<g transform="translate(520,140)"><circle r="34" fill="#dc2626" stroke="#fff" stroke-width="5"/>'
        f'<text y="15" text-anchor="middle" {FONT} font-size="44" font-weight="900" fill="#fff">?</text>'
        '<animateTransform attributeName="transform" type="scale" additive="sum" values="1;1.25;1" dur="1s" repeatCount="indefinite"/></g>')
img = ('<g><image href="img/a/tepe.webp" x="0" y="0" width="960" height="600"/>'
       '<animateTransform attributeName="transform" type="scale" values="1;1.03;1" dur="5s" repeatCount="indefinite" additive="sum"/></g>')
body = line + arrow + warn + hud('Tepe üstü, görüş kısıtlı') + hud('Sürekli çizgi', 20, 74, "rgba(220,38,38,.75)", 22)
S[4] = (f'<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" style="background:#222">{img}{body}</svg>')

# 5 Sola dönüş, karşıdan gelen
dur = 7; L = 115
gw = L*RATIO['c_yesil']
g = P(520, 700).L(520, 360).mark('wait').Q(520, 250, 400, 250).L(-140, 250).mark('end')
r = P(440, -120).L(440, 720).mark('end')
body = car('c_kirmizi', L, r, dur, [(0, 'start'), (1.2, 'start'), (4.0, 'end'), (7, 'end')])
body += car('c_yesil', L, g, dur, [(0, 'start'), (1.6, 'wait'), (4.0, 'wait'), (6.4, 'end'), (7, 'end')],
            inner=blinkers(L, gw, 'L', dur, 0.0, 0.75), label='SİZ')
body += hud('Sola dönüş')
S[5] = svg('img/b/kavsak.webp', body)

# 6 Kırmızı ışık
dur = 7; L = 115
light = (f'<g transform="translate(830,30)"><rect width="96" height="250" rx="20" fill="#111" stroke="#444" stroke-width="4"/>'
         f'<circle cx="48" cy="52" r="32" fill="#3a0d0d"/><circle cx="48" cy="125" r="32" fill="#3a2e0d"/><circle cx="48" cy="198" r="32" fill="#0d3a1a"/>'
         f'<circle cx="48" cy="52" r="32" fill="#ff2d2d"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;.66;1" values="1;0;1"/></circle>'
         f'<circle cx="48" cy="198" r="32" fill="#22ff66" opacity="0"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;.66;1" values="0;1;0"/></circle></g>')
g = P(-90, 336).L(220, 336).mark('stop').L(1100, 336).mark('end')
body = car('c_yesil', L, g, dur, [(0, 'start'), (1.8, 'stop'), (4.8, 'stop'), (6.8, 'end'), (7, 'end')], label='SİZ')
body += light + hud('Işıklı kavşak')
S[6] = svg('img/a/isikli.webp', body)

# 7 Takip mesafesi 90 km/s
dur = 6; L = 115
pair = P(400, 360).L(800, 360).mark('end')
bracket = ('<g><path d="M-250 -78 V-62 H50 V-78" fill="none" stroke="#fde047" stroke-width="6"/>'
           f'<rect x="-150" y="-128" width="100" height="44" rx="22" fill="#fde047"/>'
           f'<text x="-100" y="-96" text-anchor="middle" {FONT} font-size="26" font-weight="900" fill="#111">? m</text></g>')
speed = (f'<g transform="translate(-305,72)"><rect x="-70" y="-22" width="140" height="44" rx="22" fill="#16a34a" stroke="#fff" stroke-width="3"/>'
         f'<text y="9" text-anchor="middle" {FONT} font-size="25" font-weight="800" fill="#fff">90 km/s</text></g>')
w = L*RATIO['c_mavi']
grp = (f'<g><g transform="rotate(90)"><rect x="{-w/2+3:.1f}" y="{-L/2+5:.1f}" width="{w:.1f}" height="{L}" rx="20" fill="#000" opacity=".3"/>'
       f'<image href="img/c/c_mavi.webp" x="{-w/2:.1f}" y="{-L/2}" width="{w:.1f}" height="{L}"/></g>'
       f'<g transform="translate(-300,0) rotate(90)"><rect x="{-w/2+3:.1f}" y="{-L/2+5:.1f}" width="{w:.1f}" height="{L}" rx="20" fill="#000" opacity=".3"/>'
       f'<image href="img/c/c_yesil.webp" x="{-w/2:.1f}" y="{-L/2}" width="{w:.1f}" height="{L}"/></g>'
       f'{bracket}{speed}{motion(pair, dur, [(0, "start"), (4.0, "end"), (6, "end")])}</g>')
S[7] = svg('img/a/otoyol.webp', grp + hud('Takip mesafesi'))

# 8 Islak zeminde fren
dur = 7; L = 115
w = L*RATIO['c_yesil']
g = P(-120, 369).L(260, 369).mark('brake').L(800, 369).mark('stop')
rain = ''.join(f'<line x1="{x}" y1="-40" x2="{x-14}" y2="0" stroke="#cfe8ff" stroke-width="3" opacity=".55">'
               f'<animateTransform attributeName="transform" type="translate" values="0,{(x*7)%600 - 40};-90,{(x*7)%600+620}" dur="{0.7+(x%5)*0.08:.2f}s" repeatCount="indefinite"/></line>'
               for x in range(30, 1000, 47))
mark = ('<g><line x1="320" y1="440" x2="320" y2="470" stroke="#fde047" stroke-width="6"/>'
        f'<rect x="320" y="447" height="16" fill="#fde047" width="0"><animate attributeName="width" dur="{dur}s" repeatCount="indefinite" '
        f'keyTimes="0;{1.0/dur:.3f};{4.6/dur:.3f};1" values="0;0;540;540" keySplines="0 0 1 1;.2 .6 .4 1;0 0 1 1" calcMode="spline"/></rect>'
        f'<text x="560" y="510" text-anchor="middle" {FONT} font-size="26" font-weight="800" fill="#fff" opacity="0">Fren mesafesi ?'
        f'<animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;{4.6/dur:.3f};1" values="0;1;0"/></text></g>')
body = car('c_yesil', L, g, dur, [(0, 'start'), (1.0, 'brake'), (4.6, 'stop'), (7, 'stop')], inner=brake(L, w, dur, 1.0/dur, 6.8/dur),
           splines="0 0 1 1;.2 .6 .4 1;0 0 1 1", label='SİZ')
body = mark + body + rain + hud('Islak zemin, fren')
S[8] = svg('img/a/islak.webp', body)

# 9 Şerit değiştirme
dur = 7; L = 112
w = L*RATIO['c_yesil']
b = P(-140, 242).L(1120, 242).mark('end')
g = P(-110, 360).L(300, 360).mark('sig').L(430, 360).mark('lc').Q(520, 360, 600, 242).mark('done').L(1120, 242).mark('end')
body = car('c_mavi', L, b, dur, [(0, 'start'), (2.6, 'end'), (7, 'end')])
body += car('c_yesil', L, g, dur, [(0, 'start'), (2.0, 'sig'), (3.0, 'lc'), (5.0, 'done'), (6.6, 'end'), (7, 'end')],
            inner=blinkers(L, w, 'L', dur, 2.0/dur, 5.0/dur), label='SİZ')
mirror = (f'<g opacity="0" transform="translate(860,60)"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;{2.0/dur:.3f};{3.8/dur:.3f};1" values="0;1;0;0"/>'
          f'<rect x="-70" y="-38" width="140" height="76" rx="20" fill="rgba(10,20,30,.7)"/><rect x="-46" y="-22" width="92" height="44" rx="14" fill="#9fb7c9" stroke="#fff" stroke-width="4"/>'
          f'<text y="70" text-anchor="middle" {FONT} font-size="20" font-weight="700" fill="#fff">Ayna</text></g>')
S[9] = svg('img/a/otoyol.webp', body + mirror + hud('Şerit değiştirme'))

# 10 Gece uzun far
dur = 7; L = 92
w = L*RATIO['c_yesil']
def beam(Lc, wc, longv, shortv, kts):
    # polygon in car-local coords (car points up)
    def poly(ln, spread):
        return f"{-wc/2+4:.0f},{-Lc/2:.0f} {wc/2-4:.0f},{-Lc/2:.0f} {wc/2+spread:.0f},{-Lc/2-ln:.0f} {-wc/2-spread:.0f},{-Lc/2-ln:.0f}"
    vals = ";".join(poly(*v) for v in longv)
    return (f'<polygon points="{poly(*longv[0])}" fill="url(#bm)" opacity=".85">'
            f'<animate attributeName="points" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="{kts}" values="{vals}"/></polygon>')
defs = ('<linearGradient id="bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff7c2" stop-opacity=".95"/>'
        '<stop offset="1" stop-color="#fff7c2" stop-opacity="0"/></linearGradient>')
gb = beam(L, w, [(420, 70), (140, 30), (140, 30)], None, f"0;{2.2/dur:.3f};1")
ob = beam(L, w, [(150, 30)], None, "0")
g = P(-80, 332).L(1060, 332).mark('end')
o = P(1100, 268).L(-120, 268).mark('end')
dark = '<rect width="960" height="600" fill="#000814" opacity=".35"/>'
body = dark + car('c_mor', L, o, dur, [(0, 'start'), (0.4, 'start'), (5.6, 'end'), (7, 'end')], inner=ob)
body += car('c_yesil', L, g, dur, [(0, 'start'), (6.4, 'end'), (7, 'end')], inner=gb, label='SİZ')
body += hud('Gece, karşıdan araç')
body += (f'<g opacity="0" transform="translate(20,74)"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;{2.2/dur:.3f};1" values="1;0;1"/>'
         f'<rect width="190" height="40" rx="20" fill="#2563eb"/><text x="18" y="28" {FONT} font-size="22" font-weight="800" fill="#fff">Uzun far açık</text></g>')
S[10] = svg('img/a/gece.webp', body, extra_defs=defs)

# 11 Yaya geçidine park
dur = 7; L = 120
w = L*RATIO['c_turuncu']
hz = blinkers(L, w, 'L', dur, 1.7/dur, 1.0) + blinkers(L, w, 'R', dur, 1.7/dur, 1.0)
c = P(-90, 375).L(480, 375).mark('park')
body = car('c_turuncu', L, c, dur, [(0, 'start'), (1.7, 'park'), (7, 'park')], inner=hz)
body += person(0, 0, '#e11d48', dur, "455,540;455,540;455,470;330,470;330,250;455,250;455,90",
               kt(0, 2.0, 2.6, 3.6, 4.9, 5.8, 7, dur=dur), rot=90)
body += hud('Park edilen yer?')
S[11] = svg('img/a/yaya.webp', body)

# 12 Demiryolu geçidi
dur = 7; L = 120
g = P(520, 720).L(520, 485).mark('stop')
body = car('c_yesil', L, g, dur, [(0, 'start'), (1.6, 'stop'), (7, 'stop')], auto=False, label='SİZ')
wag = ''
for i in range(4):
    x = i*275
    col = '#b91c1c' if i == 0 else '#1e3a5f'
    wag += (f'<rect x="{x}" y="-30" width="265" height="60" rx="12" fill="{col}"/>'
            f'<rect x="{x+18}" y="-16" width="229" height="32" rx="6" fill="#cbd5e1" opacity=".55"/>'
            + ''.join(f'<rect x="{x+30+k*55}" y="-10" width="30" height="20" rx="3" fill="#64748b"/>' for k in range(4)))
train = (f'<g><g transform="translate(0,4)" opacity=".3"><rect x="0" y="-26" width="1100" height="60" rx="12"/></g>{wag}'
         f'<animateTransform attributeName="transform" type="translate" dur="{dur}s" repeatCount="indefinite" '
         f'keyTimes="0;{2.0/dur:.3f};{6.4/dur:.3f};1" values="1000,297;1000,297;-1200,297;-1200,297"/></g>')
fl = lambda x, y, d: (f'<circle cx="{x}" cy="{y}" r="13" fill="#ff2020"><animate attributeName="opacity" values="1;0;1" dur="1s" begin="{d}s" repeatCount="indefinite"/></circle>'
                      f'<circle cx="{x}" cy="{y}" r="28" fill="#ff2020" opacity=".3"><animate attributeName="opacity" values=".45;0;.45" dur="1s" begin="{d}s" repeatCount="indefinite"/></circle>')
body = body + train + fl(585, 405, 0) + fl(585, 438, 0.5) + fl(376, 190, 0) + fl(376, 157, 0.5) + hud('Hemzemin geçit')
S[12] = svg('img/a/demiryolu.webp', body)

# 13 Okul bölgesi
dur = 8; L = 120
g = P(-90, 370).L(280, 370).mark('slow').L(560, 370).mark('cw').L(1100, 370).mark('end')
body = car('c_yesil', L, g, dur, [(0, 'start'), (1.2, 'slow'), (3.6, 'cw'), (5.4, 'cw'), (7.6, 'end'), (8, 'end')], label='SİZ')
body += person(0, 0, '#f59e0b', dur, "690,540;690,540;690,100;690,100", kt(0, 1.0, 5.0, 8, dur=dur), size=0.8, rot=90)
body += person(0, 0, '#a855f7', dur, "730,555;730,555;730,115;730,115", kt(0, 1.6, 5.2, 8, dur=dur), size=0.8, rot=90)
body += person(0, 0, '#06b6d4', dur, "60,120;480,120;480,120", kt(0, 6, 8, dur=dur), size=0.8)
sign = (f'<g transform="translate(860,470)"><polygon points="0,-62 58,40 -58,40" fill="#fff" stroke="#dc2626" stroke-width="12" stroke-linejoin="round"/>'
        f'<circle cx="-12" cy="-10" r="7" fill="#111"/><circle cx="14" cy="-4" r="6" fill="#111"/>'
        f'<path d="M-12 -2 L-18 26 M-12 2 L-2 26 M14 4 L8 26 M14 6 L22 26" stroke="#111" stroke-width="6" stroke-linecap="round"/></g>')
S[13] = svg('img/a/okul.webp', body + sign + hud('Okul bölgesi'))

# First aid scenes on photos (slice fit 1000x563 -> 960x600)
def fa(src, overlay, title):
    return (f'<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" style="background:#eee">'
            f'<image href="{src}" x="0" y="0" width="960" height="600" preserveAspectRatio="xMidYMid slice"/>{overlay}{hud(title)}</svg>')

# 14 CPR
cpr = (f'<g transform="translate(448,300)"><path d="M0 -70 V-10 M-22 -32 L0 -8 L22 -32" fill="none" stroke="#fde047" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'
       f'<animateTransform attributeName="transform" type="translate" additive="sum" values="0,0;0,22;0,0" dur=".55s" repeatCount="indefinite"/></g>'
       f'<circle cx="448" cy="400" r="30" fill="none" stroke="#fde047" stroke-width="6"><animate attributeName="r" values="20;60" dur=".55s" repeatCount="indefinite"/>'
       f'<animate attributeName="opacity" values="1;0" dur=".55s" repeatCount="indefinite"/></circle>'
       f'<g transform="translate(830,520)"><rect x="-110" y="-40" width="220" height="80" rx="40" fill="rgba(10,20,30,.72)"/>'
       f'<path d="M-62 -4 c0-14 22-18 22 0 c0-18 22-14 22 0 c0 16-22 26-22 30 c0-4-22-14-22-30z" fill="#ef4444" transform="translate(-14,-6)">'
       f'<animateTransform attributeName="transform" type="scale" additive="sum" values="1;1.15;1" dur=".55s" repeatCount="indefinite"/></path>'
       f'<text x="22" y="10" text-anchor="middle" {FONT} font-size="24" font-weight="800" fill="#fff">? / dk</text></g>')
S[14] = fa('img/f/f_kalpmasaji.webp', cpr, 'Kalp masajı hızı')

# 15 Koma pozisyonu (nefes var)
br = ''.join(f'<circle cx="112" cy="292" r="20" fill="none" stroke="#38bdf8" stroke-width="5"><animate attributeName="r" values="18;80" dur="2.4s" begin="{d}s" repeatCount="indefinite"/>'
             f'<animate attributeName="opacity" values=".9;0" dur="2.4s" begin="{d}s" repeatCount="indefinite"/></circle>' for d in (0, 0.8, 1.6))
br += hud('Solunum: var', 20, 74, "rgba(2,132,199,.8)", 22) + hud('Bilinç: kapalı', 230, 74, "rgba(220,38,38,.8)", 22)
S[15] = fa('img/f/f_koma.webp', br, 'Kazazedenin durumu')

# 16 Boğulma (yabancı cisim)
ch = (f'<g transform="translate(548,250)"><circle r="34" fill="none" stroke="#ef4444" stroke-width="7"><animate attributeName="r" values="26;46;26" dur="1s" repeatCount="indefinite"/></circle>'
      f'<circle r="22" fill="#ef4444"/><text y="11" text-anchor="middle" {FONT} font-size="32" font-weight="900" fill="#fff">!</text></g>'
      + hud('Nefes alamıyor', 20, 74, "rgba(220,38,38,.8)", 22) + hud('Konuşamıyor', 238, 74, "rgba(220,38,38,.8)", 22))
S[16] = fa('img/f/f_heimlich.webp', ch, 'Hava yolu tıkanması')

# 17 Koldan kanama
dr = ''.join(f'<circle cx="{463+o}" cy="305" r="6" fill="#b91c1c"><animate attributeName="cy" values="305;400" dur="1.4s" begin="{d}s" repeatCount="indefinite"/>'
             f'<animate attributeName="opacity" values="1;0" dur="1.4s" begin="{d}s" repeatCount="indefinite"/></circle>' for o, d in ((0, 0), (8, .5), (-6, .95)))
dr += (f'<circle cx="463" cy="300" r="30" fill="none" stroke="#fde047" stroke-width="5"><animate attributeName="r" values="24;44;24" dur="1.2s" repeatCount="indefinite"/></circle>')
S[17] = fa('img/f/f_kol.webp', dr, 'Koldan dış kanama')

# 18 Yanık soğutma
wt = ''.join(f'<line x1="{470+o}" y1="100" x2="{470+o}" y2="290" stroke="#e0f2fe" stroke-width="4" stroke-dasharray="14 22" opacity=".8">'
             f'<animate attributeName="stroke-dashoffset" values="0;-72" dur=".45s" repeatCount="indefinite"/></line>' for o in (-6, 4))
wt += (f'<g transform="translate(840,450)"><circle r="70" fill="rgba(10,20,30,.72)"/><circle r="54" fill="#fff"/>'
       f'<line x1="0" y1="0" x2="0" y2="-44" stroke="#dc2626" stroke-width="6" stroke-linecap="round">'
       f'<animateTransform attributeName="transform" type="rotate" values="0;360" dur="3s" repeatCount="indefinite"/></line>'
       f'<circle r="6" fill="#111"/><text y="104" text-anchor="middle" {FONT} font-size="24" font-weight="800" fill="#fff">? dk</text></g>')
S[18] = svg('img/a/yanik.webp', wt + hud('Yanık bölgeyi soğutma'))

# 19 Yokuş aşağı park
yk = (f'<circle cx="482" cy="412" r="70" fill="none" stroke="#fde047" stroke-width="8"><animate attributeName="r" values="62;80;62" dur="1.2s" repeatCount="indefinite"/></circle>'
      f'<path d="M120 150 L330 300" stroke="#fde047" stroke-width="12" stroke-linecap="round" stroke-dasharray="20 18"><animate attributeName="stroke-dashoffset" values="0;-76" dur=".8s" repeatCount="indefinite"/></path>'
      f'<path d="M300 268 L345 312 L290 318 z" fill="#fde047"/>'
      f'<g transform="translate(700,560)"><rect x="-120" y="-24" width="240" height="48" rx="24" fill="rgba(10,20,30,.72)"/>'
      f'<text y="9" text-anchor="middle" {FONT} font-size="24" font-weight="800" fill="#fff">Ön tekerlek yönü?</text></g>')
S[19] = svg('img/a/yokus.webp', yk + hud('Yokuş aşağı, kaldırımlı yol'))


# ================= YENİ ANİMASYONLU SORULAR =================
NEW = []
def Q(k, q, o, e, svgs):
    NEW.append({'k': k, 'q': q, 'o': o, 'e': e, 'svg': svgs})

def stopsign(x, y, s=1.0):
    return (f'<g transform="translate({x},{y}) scale({s})"><rect x="-5" y="20" width="10" height="70" fill="#9ca3af"/>'
            f'<polygon points="-22,-53 22,-53 53,-22 53,22 22,53 -22,53 -53,22 -53,-22" fill="#dc2626" stroke="#fff" stroke-width="6"/>'
            f'<text y="11" text-anchor="middle" {FONT} font-size="30" font-weight="900" fill="#fff">DUR</text></g>')

def tlight(x, y, seq, dur):
    # seq: list of (fraction, 'r'|'y'|'g')
    kts = ";".join(f"{f:.3f}" for f, _ in seq) 
    def op(c): return ";".join('1' if v == c else '0' for _, v in seq)
    return (f'<g transform="translate({x},{y})"><rect width="96" height="250" rx="20" fill="#111" stroke="#444" stroke-width="4"/>'
            f'<circle cx="48" cy="52" r="32" fill="#3a0d0d"/><circle cx="48" cy="125" r="32" fill="#3a2e0d"/><circle cx="48" cy="198" r="32" fill="#0d3a1a"/>'
            + ''.join(f'<circle cx="48" cy="{cy}" r="32" fill="{col}" opacity="0"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="{kts}" values="{op(c)}"/></circle>'
                      for c, cy, col in (('r', 52, '#ff2d2d'), ('y', 125, '#ffc21a'), ('g', 198, '#22ff66'))) + '</g>')

def cyclist(dur, values, ktimes, rot=90):
    return (f'<g><g transform="rotate({rot}) scale(1.6)"><rect x="-4" y="-40" width="8" height="80" rx="4" fill="#111"/>'
            f'<rect x="-22" y="-26" width="44" height="6" rx="3" fill="#333"/>'
            f'<ellipse cx="0" cy="2" rx="20" ry="13" fill="#f59e0b"/><circle cy="-6" r="10" fill="#e5e7eb" stroke="#111" stroke-width="2"/></g>'
            f'<animateTransform attributeName="transform" type="translate" dur="{dur}s" repeatCount="indefinite" values="{values}" keyTimes="{ktimes}"/></g>')

hazard = lambda L, w, dur: blinkers(L, w, 'L', dur, 0, 1) + blinkers(L, w, 'R', dur, 0, 1)
dashes = '<path d="M0 299 H960" stroke="#f4f4f4" stroke-width="7" stroke-dasharray="44 36" opacity=".9"/>'

# 1 DUR levhası
dur = 7; L = 115
g = P(520, 700).L(520, 470).mark('stop').L(520, -120).mark('end')
r = P(1060, 250).L(-120, 250).mark('end')
b = car('c_mavi', L, P(-120, 350).L(1080, 350).mark('end'), dur, [(0, 'start'), (2.0, 'start'), (4.6, 'end'), (7, 'end')])
b += car('c_kirmizi', L, r, dur, [(0, 'start'), (0.4, 'start'), (3.2, 'end'), (7, 'end')])
b += car('c_yesil', L, g, dur, [(0, 'start'), (1.4, 'stop'), (4.6, 'stop'), (6.6, 'end'), (7, 'end')], label='SİZ')
b += stopsign(640, 500, 0.9) + '<path d="M480 415 H560" stroke="#fff" stroke-width="10"/>' + hud('DUR levhalı kavşak')
Q('t', 'DUR levhası bulunan kavşağa gelen sürücü ne yapmalıdır?',
  ['Tam durup ana yoldaki araçlara yol verdikten sonra geçmelidir', 'Yavaşlayıp durmadan geçmelidir', 'Ana yoldaki araçlar ona yol vermelidir', 'Kornaya basarak hızla geçmelidir'],
  'DUR işareti bulunan yerde kavşağa girmeden önce tam durulur; ana yoldaki araçlara yol verildikten sonra geçilir.', svg('img/b/kavsak.webp', b))

# 2 Kavşak çıkışı dolu
dur = 7; L = 110
b = ''
for i, (sp, y0) in enumerate((('c_mor', 130), ('c_kirmizi', 0), ('c_turuncu', -130))):
    b += car(sp, L, P(520, y0 + 80).L(520, y0).mark('end'), dur, [(0, 'start'), (3.5, 'end'), (7, 'end')])
g = P(520, 720).L(520, 480).mark('stop').L(520, 400).mark('peek')
b += car('c_yesil', L, g, dur, [(0, 'start'), (1.6, 'stop'), (7, 'stop')], label='SİZ')
b += (f'<rect x="400" y="200" width="160" height="200" fill="#facc15" opacity="0"><animate attributeName="opacity" values="0;.28;0" dur="1.2s" repeatCount="indefinite"/></rect>')
b += hud('Kavşak çıkışı dolu')
Q('t', 'Kavşağın çıkışı araçlarla doluyken sürücü ne yapmalıdır?',
  ['Kavşağa girmeden beklemelidir', 'Kavşağın ortasına girip beklemelidir', 'Korna çalarak öndekileri uyarmalıdır', 'Karşı şeride geçerek ilerlemelidir'],
  'Kavşak içinde durmak zorunda kalınacaksa kavşağa girilmez; çıkış açılana kadar kavşak dışında beklenir.', svg('img/b/kavsak.webp', b))

# 3 Arıza, reflektör
dur = 7; L = 112; w = L*RATIO['c_yesil']
b = car('c_yesil', L, P(820, 452).L(821, 452).mark('end'), dur, [(0, 'start'), (7, 'end')], inner=hazard(L, w, dur), label='SİZ')
tri = ('<g><polygon points="0,-26 24,16 -24,16" fill="none" stroke="#ef4444" stroke-width="7" stroke-linejoin="round"/>'
       f'<animateTransform attributeName="transform" type="translate" dur="{dur}s" repeatCount="indefinite" values="760,452;760,452;200,452;200,452" keyTimes="0;{1/dur:.3f};{4.5/dur:.3f};1"/></g>')
b += person(0, 0, '#f97316', dur, "760,500;760,500;200,500;200,500;760,500", kt(0, 1.0, 4.5, 5.5, 7, dur=dur), size=1, rot=90)
b += tri
b += (f'<g opacity="0"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;{4.5/dur:.3f};1" values="0;1;0"/>'
      f'<path d="M200 540 V560 H760 V540" fill="none" stroke="#fde047" stroke-width="6"/><rect x="430" y="540" width="100" height="44" rx="22" fill="#fde047"/>'
      f'<text x="480" y="571" text-anchor="middle" {FONT} font-size="26" font-weight="900" fill="#111">? m</text></g>')
b += hud('Yerleşim yeri dışı, arıza')
Q('t', 'Yerleşim yeri dışında arızalanıp yolda kalan aracın yansıtıcı uyarı işareti (reflektör) aracın en az kaç metre gerisine konmalıdır?',
  ['150 metre', '15 metre', '50 metre', '500 metre'],
  'Arızalanan aracın yansıtıcı uyarı işareti yerleşim yerlerinde en az 30 m, yerleşim yerleri dışında en az 150 m geriye konur.', svg('img/a/otoyol.webp', b))

# 4 Sollama sonrası sağ şeride dönüş
dur = 7; L = 110; w = L*RATIO['c_yesil']
bl = car('c_mavi', L, P(-140, 360).L(1100, 360).mark('end'), dur, [(0, 'start'), (7, 'end')])
g = P(-160, 242).L(560, 242).mark('sig').L(640, 242).Q(720, 242, 800, 360).mark('back').L(1120, 360).mark('end')
b = bl + car('c_yesil', L, g, dur, [(0, 'start'), (3.0, 'sig'), (4.6, 'back'), (6.4, 'end'), (7, 'end')],
             inner=blinkers(L, w, 'R', dur, 3.0/dur, 5.0/dur), label='SİZ') + hud('Sollama bitti')
Q('t', 'Sollamayı tamamlayan sürücü ne yapmalıdır?',
  ['Sağ sinyal verip sollanan aracı tehlikeye düşürmeden sağ şeride dönmelidir', 'Sol şeritte yoluna devam etmelidir', 'Hemen önüne kırıp fren yapmalıdır', 'Sinyal vermeden sağa geçmelidir'],
  'Sollama bitince sağ sinyal verilir ve sollanan aracın önüne güvenli mesafede, onu tehlikeye düşürmeden sağ şeride dönülür.', svg('img/a/otoyol.webp', b))

# 5 Sağdan sollama (iki yönlü yol)
dur = 7; L = 112
bl = car('c_mavi', L, P(-100, 385).L(900, 385).mark('end'), dur, [(0, 'start'), (7, 'end')])
g = P(-520, 385).L(140, 385).Q(220, 385, 280, 445).mark('a').L(700, 445).Q(780, 445, 840, 385).L(1200, 385).mark('end')
b = dashes + bl + car('c_yesil', L, g, dur, [(0, 'start'), (6.6, 'end'), (7, 'end')], label='SİZ')
b += (f'<g transform="translate(860,100)"><circle r="44" fill="#dc2626" stroke="#fff" stroke-width="6"/><text y="18" text-anchor="middle" {FONT} font-size="52" font-weight="900" fill="#fff">?</text></g>')
b += hud('Öndeki aracı geçiş')
Q('t', 'Sola dönmeyen öndeki aracı sağından geçen yeşil araç için ne söylenebilir?',
  ['Sağdan sollama yaptığı için kural ihlalidir', 'Doğru yapmıştır', 'Sinyal verirse doğrudur', 'Hızlı geçtiği için sorun yoktur'],
  'Sollama soldan yapılır. Öndeki araç sola dönmek için sinyal verip yola yanaşmadıkça sağdan sollama yasaktır.', svg('img/b/yol.webp', b))

# 6 Sollama öncesi
dur = 8; L = 112; w = L*RATIO['c_yesil']
tr = car('c_otobus', 150, P(200, 385).L(900, 385).mark('end'), dur, [(0, 'start'), (8, 'end')])
g = P(-240, 385).L(140, 385).mark('sig').L(260, 385).Q(340, 385, 400, 215).mark('ov').L(820, 215).Q(900, 215, 960, 385).L(1200, 385).mark('end')
b = dashes + tr + car('c_yesil', L, g, dur, [(0, 'start'), (2.0, 'sig'), (3.2, 'sig'), (7.6, 'end'), (8, 'end')],
                      inner=blinkers(L, w, 'L', dur, 1.0/dur, 3.8/dur), label='SİZ')
b += (f'<g opacity="0" transform="translate(860,60)"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" calcMode="discrete" keyTimes="0;{1.0/dur:.3f};{3.2/dur:.3f};1" values="0;1;0;0"/>'
      f'<rect x="-70" y="-38" width="140" height="76" rx="20" fill="rgba(10,20,30,.7)"/><rect x="-46" y="-22" width="92" height="44" rx="14" fill="#9fb7c9" stroke="#fff" stroke-width="4"/>'
      f'<text y="70" text-anchor="middle" {FONT} font-size="20" font-weight="700" fill="#fff">Ayna</text></g>')
b += hud('Sollamaya hazırlık')
Q('t', 'Sollamaya başlamadan önce sürücü ne yapmalıdır?',
  ['Aynaları kontrol edip sol sinyal vermeli, karşı şeridin boş olduğundan emin olmalıdır', 'Yalnızca kornaya basmalıdır', 'Öndeki aracın sağından geçmelidir', 'Sinyal vermeden aniden sola çıkmalıdır'],
  'Sollamadan önce aynalar kontrol edilir, sol sinyal verilir; karşı yönden gelen trafik ve görüş mesafesi yeterliyse sollanır.', svg('img/b/yol.webp', b))

# 7 Bisikletliyi sollama
dur = 7; L = 112; w = L*RATIO['c_yesil']
g = P(-160, 395).L(160, 395).Q(260, 395, 330, 330).mark('a').L(640, 330).Q(710, 330, 790, 395).L(1150, 395).mark('end')
b = dashes + cyclist(dur, "120,430;720,430", "0;1") + car('c_yesil', L, g, dur, [(0, 'start'), (6.6, 'end'), (7, 'end')], inner=blinkers(L, w, 'L', dur, .15, .45), label='SİZ')
b += hud('Önde bisikletli')
Q('t', 'Önündeki bisikletliyi sollayan sürücü nasıl davranmalıdır?',
  ['Yavaşlayıp güvenli yanal mesafe bırakarak sollamalıdır', 'Kornaya basıp bisikletliyi yoldan çıkarmalıdır', 'Bisikletliye yakın geçerek hızla sollamalıdır', 'Bisikletliyi sağından sollamalıdır'],
  'Bisikletliler rüzgâr ve çukurlar nedeniyle yalpalayabilir; yavaşlanır ve yeterli yanal mesafe bırakılarak sollanır.', svg('img/b/yol.webp', b))

# 8 Sarı ışık
dur = 7; L = 115
g = P(-90, 336).L(220, 336).mark('stop')
b = car('c_yesil', L, g, dur, [(0, 'start'), (2.0, 'stop'), (7, 'stop')], label='SİZ')
b += tlight(830, 30, [(0, 'g'), (0.12, 'y'), (0.45, 'r'), (1, 'r')], dur) + hud('Işık sarıya döndü')
Q('t', 'Yeşil ışık sarıya döndüğünde kavşağa yaklaşan ve güvenle durabilecek durumdaki sürücü ne yapmalıdır?',
  ['Durma çizgisinde durmalıdır', 'Hızlanarak kavşağı geçmelidir', 'Korna çalarak geçmelidir', 'Sağa dönerek yoluna devam etmelidir'],
  'Sarı ışık, kırmızının yanacağını bildirir. Güvenle durabilecek sürücü kavşağa girmeden durma çizgisinde durur.', svg('img/a/isikli.webp', b))

# 9 Sağa dönüşte yaya
dur = 8; L = 110
g = P(-90, 336).L(250, 336).Q(340, 336, 340, 440).mark('wait').L(340, 720).mark('end')
gp = P(-90, 336).L(250, 336).mark('a')
b = car('c_yesil', L, P(-90, 336).L(330, 336).Q(432, 336, 432, 362).mark('wait').L(432, 720).mark('end'), dur,
        [(0, 'start'), (2.0, 'wait'), (5.2, 'wait'), (7.4, 'end'), (8, 'end')], inner=blinkers(L, L*RATIO['c_yesil'], 'R', dur, 0, .7), label='SİZ')
b = person(0, 0, '#e11d48', dur, "330,450;330,450;620,450;620,450", kt(0, 1.2, 5.0, 8, dur=dur)) + b
b += tlight(830, 30, [(0, 'g'), (1, 'g')], dur) + hud('Yeşilde sağa dönüş')
Q('t', 'Yeşil ışıkta sağa dönen sürücü, döndüğü yoldaki yaya geçidinden geçen yayaya karşı ne yapmalıdır?',
  ['Durup yayanın geçmesini beklemelidir', 'Yeşil yandığı için önce kendisi dönmelidir', 'Korna çalarak yayayı uyarmalıdır', 'Hızlanarak yayadan önce dönmelidir'],
  'Dönüş yapan sürücü, döndüğü yoldaki geçitte bulunan yayalara ışık yeşil olsa bile yol vermek zorundadır.', svg('img/a/isikli.webp', b))

# 10 Kavşakta ambulans (yeşil ışık)
dur = 7; L = 115
g = P(-90, 336).L(220, 336).mark('stop').L(1100, 336).mark('end')
amb = P(440, -160).L(440, 760).mark('end')
b = car('c_yesil', L, g, dur, [(0, 'start'), (1.6, 'stop'), (4.4, 'stop'), (6.6, 'end'), (7, 'end')], label='SİZ')
b += car('c_ambulans', 128, amb, dur, [(0, 'start'), (1.0, 'start'), (4.0, 'end'), (7, 'end')], inner=lights)
b += tlight(830, 30, [(0, 'g'), (1, 'g')], dur) + hud('Kavşağa ambulans geliyor')
Q('t', 'Işık yeşil yanarken kavşağa sesli ve ışıklı uyarı veren ambulans yaklaşırsa sürücü ne yapmalıdır?',
  ['Ambulansa yol vermelidir', 'Yeşil yandığı için önce kendisi geçmelidir', 'Ambulansın önünden hızla geçmelidir', 'Korna çalarak geçmelidir'],
  'Geçiş üstünlüğü olan araçlar ışıklı işaretlere uymak zorunda değildir; ışık yeşil olsa da onlara yol verilir.', svg('img/a/isikli.webp', b))

# 11 Dönel kavşaktan çıkış sinyali
dur = 7; L = 105; w = L*RATIO['c_yesil']
gp = P(-60, 352).L(240, 352).Q(268, 350, 292, 334).A(480, 300, 195, 42).mark('sig').A(480, 300, 195, 10).Q(690, 330, 760, 352).L(1100, 352).mark('end')
b = car('c_yesil', L, gp, dur, [(0, 'start'), (6.6, 'end'), (7, 'end')], inner=blinkers(L, w, 'R', dur, .5, .9), label='SİZ') + hud('Dönel kavşaktan çıkış')
Q('t', 'Dönel kavşaktan çıkmak isteyen sürücü hangi sinyali vermelidir?',
  ['Sağa dönüş sinyali', 'Sola dönüş sinyali', 'Dörtlü flaşör', 'Sinyal vermesine gerek yoktur'],
  'Dönel kavşaktan çıkarken sağa dönüş sinyali verilerek diğer sürücüler uyarılır.', svg('img/b/donel.webp', b, bgy=-60, bgh=720))

# 12 Sis
dur = 7; L = 112; w = L*RATIO['c_yesil']
fogl = (f'<g><polygon points="{-w/2+4:.0f},{-L/2:.0f} {w/2-4:.0f},{-L/2:.0f} {w/2+26:.0f},{-L/2-150:.0f} {-w/2-26:.0f},{-L/2-150:.0f}" fill="url(#bm)" opacity=".7"/>'
        f'<circle cx="{-w/2+8:.0f}" cy="{-L/2+4:.0f}" r="9" fill="#fff8d0"/><circle cx="{w/2-8:.0f}" cy="{-L/2+4:.0f}" r="9" fill="#fff8d0"/></g>')
g = P(-120, 369).L(1100, 369).mark('end')
fog = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="420" ry="120" fill="#e5e7eb" opacity=".33"><animate attributeName="cx" values="{x};{x+160};{x}" dur="{9+i}s" repeatCount="indefinite"/></ellipse>'
              for i, (x, y) in enumerate(((200, 150), (700, 260), (300, 420), (820, 520), (480, 330))))
b = car('c_yesil', L, g, dur, [(0, 'start'), (6.8, 'end'), (7, 'end')], inner=fogl, label='SİZ') + fog + '<rect width="960" height="600" fill="#f3f4f6" opacity=".25"/>' + hud('Sisli hava')
Q('t', 'Sisli havada araç kullanan sürücü hangi lambaları yakmalıdır?',
  ['Sis lambalarını ve kısa huzmeli farları', 'Uzun huzmeli farları', 'Yalnızca park lambalarını', 'Hiçbir lambayı yakmamalıdır'],
  'Siste uzun far ışığı sisten yansıyıp görüşü azaltır; sis lambaları ve kısa huzmeli farlar yakılır, hız düşürülür.', svg('img/a/islak.webp', b, extra_defs=defs))

# ----- İlk yardım
def drops(x, y, n=3, col='#b91c1c', fall=90):
    return ''.join(f'<circle cx="{x+o}" cy="{y}" r="5" fill="{col}"><animate attributeName="cy" values="{y};{y+fall}" dur="1.3s" begin="{d}s" repeatCount="indefinite"/>'
                   f'<animate attributeName="opacity" values="1;0" dur="1.3s" begin="{d}s" repeatCount="indefinite"/></circle>' for o, d in ((0, 0), (5, .45), (-4, .9))[:n])
def ring(x, y, r=40, col='#fde047'):
    return (f'<circle cx="{x}" cy="{y}" r="{r}" fill="none" stroke="{col}" stroke-width="6"><animate attributeName="r" values="{r*.8};{r*1.2};{r*.8}" dur="1.2s" repeatCount="indefinite"/></circle>')
def mp(px, py):  # photo px (1000x563) -> svg coords (slice)
    sc = 600/563; return (px*sc - (1000*sc-960)/2, py*sc)

x, y = mp(590, 255)
Q('i', 'Burun kanaması olan kişinin başı nasıl tutulmalıdır?',
  ['Hafifçe öne eğik', 'Geriye doğru yatırılmış', 'Sırtüstü yatırılıp yukarı bakacak şekilde', 'Dizlerin arasına sokulmuş'],
  'Burun kanamasında baş hafifçe öne eğilir, burun kanatları 5–10 dakika sıkılır. Baş geriye atılırsa kan yutulabilir.',
  fa('img/f/f_burun.webp', ring(x, y, 36) + drops(x-4, y+28, fall=70), 'Burun kanaması'))
x, y = mp(390, 210)
Q('i', 'Soluk, soğuk ve terli olan, şok belirtileri gösteren bilinci açık kazazedeye hangi pozisyon verilir?',
  ['Sırtüstü yatırılıp ayakları yaklaşık 30 cm yükseltilir', 'Yüzüstü yatırılır', 'Oturtulup başı geriye atılır', 'Ayağa kaldırılıp yürütülür'],
  'Şok pozisyonunda kazazede sırtüstü yatırılır, ayakları 30 cm kadar yükseltilir ve üstü örtülerek ısı kaybı önlenir.',
  fa('img/f/f_sok.webp', ring(820, 445, 50) + hud('Soluk · soğuk · terli', 20, 74, "rgba(220,38,38,.8)", 22), 'Şok belirtileri'))
x, y = mp(830, 170)
Q('i', 'Araç içinde olup hayati tehlikesi bulunan kazazedeyi araçtan hızla çıkarmak için hangi teknik kullanılır?',
  ['Rautek manevrası', 'Heimlich manevrası', 'Koma pozisyonu', 'Turnike uygulaması'],
  'Yangın gibi hayati tehlike varsa kazazede baş-boyun-gövde ekseni korunarak Rautek manevrasıyla araçtan çıkarılır.',
  fa('img/f/f_rautek.webp', hud('Araçta yangın riski', 20, 74, "rgba(220,38,38,.8)", 22) + ''.join(f'<circle cx="{110+dx}" cy="{230+dy}" r="30" fill="#f97316" opacity=".0"><animate attributeName="opacity" values="0;.75;0" dur="1.1s" begin="{d}s" repeatCount="indefinite"/><animate attributeName="cy" values="{230+dy};{170+dy}" dur="1.1s" begin="{d}s" repeatCount="indefinite"/></circle>' for dx, dy, d in ((0,0,0),(30,10,.35),(-25,8,.7))), 'Kazazede araç içinde'))
x, y = mp(400, 300)
Q('i', 'Kırık şüphesi olan bacağa ilk yardımda ne yapılır?',
  ['Hareket ettirilmeden atelle tespit edilir', 'Kemik yerine oturtulmaya çalışılır', 'Bacak ovularak ısıtılır', 'Kazazede yürütülerek kontrol edilir'],
  'Kırık şüphesinde kırık bölge hareket ettirilmez; üst ve alt eklemleri içine alacak şekilde atelle tespit edilir.',
  fa('img/f/f_atel.webp', ring(x, y, 70), 'Bacakta kırık şüphesi'))
x, y = mp(480, 260)
Q('i', 'Solunum güçlüğü çeken, bilinci açık kazazedeye hangi pozisyon verilir?',
  ['Yarı oturur pozisyon', 'Yüzüstü pozisyon', 'Ayakları yükseltilmiş sırtüstü pozisyon', 'Baş aşağı pozisyon'],
  'Solunum güçlüğü çeken, bilinci açık kazazede yarı oturur pozisyona alınır; bu pozisyon nefes almayı kolaylaştırır.',
  fa('img/f/f_yarioturur.webp', ''.join(f'<circle cx="{x-40}" cy="{y-70}" r="20" fill="none" stroke="#38bdf8" stroke-width="5"><animate attributeName="r" values="16;60" dur="2s" begin="{d}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="2s" begin="{d}s" repeatCount="indefinite"/></circle>' for d in (0, .7, 1.4)) + hud('Nefes almakta zorlanıyor', 20, 74, "rgba(2,132,199,.8)", 22), 'Solunum güçlüğü'))
x, y = mp(500, 470)
Q('i', 'Boyun (omurga) yaralanması şüphesi olan kazazedeye ne yapılmalıdır?',
  ['Baş-boyun-gövde ekseni korunarak hareket ettirilmemelidir', 'Hemen oturtulmalıdır', 'Başı öne eğilmelidir', 'Ayağa kaldırılıp yürütülmelidir'],
  'Omurga yaralanması şüphesinde baş-boyun-gövde ekseni bozulmadan sabitlenir; kazazede gereksiz yere hareket ettirilmez.',
  fa('img/f/f_sabitleme.webp', ring(x, y, 70), 'Boyun yaralanması şüphesi'))

# ----- Motor: gösterge paneli
def dash(icon, title, extra=''):
    gauge = lambda cx, lab, anim: (f'<g transform="translate({cx},330)"><circle r="170" fill="url(#gg)" stroke="#2a2f36" stroke-width="10"/>'
        + ''.join(f'<line x1="0" y1="-150" x2="0" y2="-128" stroke="#cbd5e1" stroke-width="5" transform="rotate({a})"/>' for a in range(-120, 121, 24))
        + f'<text y="80" text-anchor="middle" {FONT} font-size="24" fill="#94a3b8">{lab}</text>'
        + f'<line x1="0" y1="0" x2="0" y2="-135" stroke="#ef4444" stroke-width="7" stroke-linecap="round">{anim}</line><circle r="14" fill="#111"/></g>')
    defs = '<radialGradient id="gg"><stop offset="0" stop-color="#1b2026"/><stop offset="1" stop-color="#0b0e12"/></radialGradient>'
    sp = gauge(220, 'km/s', '<animateTransform attributeName="transform" type="rotate" values="-60;-40;-55;-60" dur="4s" repeatCount="indefinite"/>')
    rp = gauge(740, 'x1000 d/d', '<animateTransform attributeName="transform" type="rotate" values="-70;-50;-65;-70" dur="3s" repeatCount="indefinite"/>')
    ic_ = (f'<g transform="translate(480,330)"><rect x="-95" y="-95" width="190" height="190" rx="30" fill="#0b0e12" stroke="#2a2f36" stroke-width="6"/>'
           f'<circle r="80" fill="#ff2d2d" opacity=".0"><animate attributeName="opacity" values=".45;0;.45" dur="1s" repeatCount="indefinite"/></circle><image href="img/d/{icon}.webp" x="-88" y="-88" width="176" height="176" style="filter:brightness(1.8)"><animate attributeName="opacity" values="1;.55;1" dur="1s" repeatCount="indefinite"/></image></g>')
    return (f'<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" style="background:#05070a"><defs>{defs}</defs>'
            f'<rect width="960" height="600" fill="#0a0d11"/><rect x="20" y="120" width="920" height="420" rx="200" fill="#11151a"/>{sp}{rp}{ic_}{extra}{hud(title)}</svg>')
Q('m', 'Sürüş sırasında gösterge panelinde bu uyarı ışığı (yağ basıncı) yanarsa ne yapılmalıdır?',
  ['Güvenli bir yerde durup motor durdurulmalı, yağ kontrol edilmelidir', 'Yola aynı şekilde devam edilmelidir', 'Hızlanarak yağın dolaşması sağlanmalıdır', 'Yalnızca klima kapatılmalıdır'],
  'Yağ basıncı uyarısı yanıyorsa motor yağsız kalıp ciddi hasar görebilir; güvenli yerde durulup motor kapatılır ve yağ kontrol edilir.',
  dash('d_yag', 'Uyarı ışığı yandı'))
Q('m', 'Gösterge panelinde motor hararet (aşırı ısınma) uyarısı yanarsa sürücü ne yapmalıdır?',
  ['Güvenli yerde durmalı, motor soğumadan radyatör kapağını açmamalıdır', 'Radyatör kapağını hemen açmalıdır', 'Hızlanarak motoru soğutmalıdır', 'Sıcak motora soğuk su dökmelidir'],
  'Motor aşırı ısındığında güvenli yerde durulur. Sıcak radyatörün kapağı açılırsa kaynar su fışkırarak yanığa yol açabilir.',
  dash('d_hararet', 'Uyarı ışığı yandı'))

# ----- Trafik adabı
dur = 8; L = 120
pud = '<ellipse cx="380" cy="425" rx="120" ry="30" fill="#4b6a85" opacity=".55"/><ellipse cx="380" cy="425" rx="120" ry="30" fill="none" stroke="#9cc3e6" stroke-width="3" opacity=".6"/>'
spl = (f'<g opacity="0"><animate attributeName="opacity" dur="{dur}s" repeatCount="indefinite" keyTimes="0;.32;.42;.5;1" values="0;0;.6;0;0"/>'
       + ''.join(f'<circle cx="{380+dx}" cy="{450+dy}" r="6" fill="#bfe0ff"/>' for dx, dy in ((-30, 10), (0, 20), (30, 8), (10, 30))) + '</g>')
g = P(-90, 375).L(200, 375).mark('slow').L(560, 375).mark('pass').L(1100, 375).mark('end')
b = pud + person(0, 0, '#a855f7', dur, "360,480;420,480", "0;1") + spl
b += car('c_yesil', L, g, dur, [(0, 'start'), (1.2, 'slow'), (4.6, 'pass'), (7.6, 'end'), (8, 'end')], label='SİZ')
b += (''.join(f'<line x1="{x}" y1="-40" x2="{x-14}" y2="0" stroke="#cfe8ff" stroke-width="3" opacity=".5"><animateTransform attributeName="transform" type="translate" values="0,{(x*7)%600-40};-90,{(x*7)%600+620}" dur="{0.7+(x%5)*0.08:.2f}s" repeatCount="indefinite"/></line>' for x in range(30, 1000, 60)))
b += hud('Yağmur, su birikintisi')
Q('a', 'Yağmurlu havada yanında yaya bulunan su birikintisinden geçen sürücü nasıl davranmalıdır?',
  ['Yavaşlayarak yayayı ıslatmamaya özen göstermelidir', 'Hızını artırarak hemen geçmelidir', 'Korna çalarak yayayı uzaklaştırmalıdır', 'Hiçbir değişiklik yapmadan geçmelidir'],
  'Saygılı sürücü su birikintilerinden geçerken yavaşlar ve yayaları ıslatmamaya özen gösterir.', svg('img/a/yaya.webp', b))

dur = 8; L = 120
cane = (f'<g><g transform="rotate(90) scale(1.9)"><ellipse cx="3" cy="4" rx="17" ry="11" fill="#000" opacity=".25"/>'
        f'<ellipse rx="17" ry="10" fill="#475569"/><circle r="8.5" fill="#3b2a1f"/><line x1="10" y1="-6" x2="34" y2="-20" stroke="#fff" stroke-width="3.5"/><line x1="30" y1="-18" x2="34" y2="-20" stroke="#dc2626" stroke-width="4"/></g>'
        f'<animateTransform attributeName="transform" type="translate" dur="{dur}s" repeatCount="indefinite" values="470,520;470,520;470,100;470,100" keyTimes="0;{1.0/dur:.3f};{6.0/dur:.3f};1"/></g>')
g = P(-80, 370).L(345, 370).mark('stop').L(1100, 370).mark('end')
b = car('c_yesil', L, g, dur, [(0, 'start'), (1.6, 'stop'), (6.2, 'stop'), (7.8, 'end'), (8, 'end')], label='SİZ') + cane + hud('Beyaz bastonlu yaya')
Q('a', 'Beyaz bastonlu (görme engelli) yaya karşıya geçerken sürücü ne yapmalıdır?',
  ['Durup yayanın güvenle geçmesini sabırla beklemelidir', 'Korna çalarak yayayı uyarmalıdır', 'Yayanın önünden hızla geçmelidir', 'Selektör yaparak geçmelidir'],
  'Beyaz baston görme engelli yayayı gösterir. Sürücü durur, korna çalmadan yayanın güvenle karşıya geçmesini bekler.', svg('img/a/yaya.webp', b))

# ================= EK ANİMASYONLU SORULAR (Aralık 2026) =================
# ----- Gösterge paneli
Q('m', 'Sürüş sırasında gösterge panelinde bu uyarı ışığı (akü / şarj) yanarsa ne anlaşılır?',
  ['Şarj sisteminde (alternatör veya kayış) arıza olduğu', 'Yakıtın azaldığı', 'Farların açık unutulduğu', 'Motor yağının fazla olduğu'],
  'Akü (şarj) ışığı sürüşte yanıyorsa akü şarj edilmiyor demektir; alternatör ya da kayış arızası olabilir, servise başvurulmalıdır.',
  dash('d_aku', 'Uyarı ışığı yandı'))
Q('m', 'Sürüş sırasında fren sistemi uyarı ışığı yanıyorsa aşağıdakilerden hangisi olabilir?',
  ['El freni çekili kalmış ya da fren hidroliği azalmıştır', 'Lastik basıncı fazladır', 'Klima arızalıdır', 'Sis farları açıktır'],
  'Fren uyarı ışığı el freninin çekili olduğunu veya fren hidrolik seviyesinin düştüğünü gösterir; güvenli yerde durulup kontrol edilir.',
  dash('d_fren', 'Uyarı ışığı yandı'))
Q('m', 'Gösterge panelinde bu uyarı ışığı yanıp sesli uyarı geliyorsa ne anlaşılır?',
  ['Emniyet kemeri takılmamıştır', 'Kapı açık kalmıştır', 'Hava yastığı açılmıştır', 'Motor aşırı ısınmıştır'],
  'Kemer uyarısı sürücü veya yolcunun emniyet kemerini takmadığını gösterir; araç hareket etmeden kemerler takılmalıdır.',
  dash('d_kemer', 'Uyarı ışığı yandı'))
Q('m', 'ABS uyarı ışığı sürüş sırasında sürekli yanıyorsa ne anlaşılır?',
  ['ABS sisteminde arıza vardır; frenler çalışır ama kilitlenme önleme devre dışı olabilir', 'Frenler tamamen boşalmıştır', 'El freni çekilidir', 'Araç kış lastiğine ihtiyaç duymaktadır'],
  'ABS ışığı sürekli yanıyorsa ABS devre dışı olabilir. Normal fren çalışır ancak ani frende tekerlekler kilitlenebilir; servise gidilmelidir.',
  dash('d_abs', 'Uyarı ışığı yandı'))
Q('m', 'Gösterge panelinde lastik basıncı uyarı ışığı yanarsa sürücü ne yapmalıdır?',
  ['Güvenli yerde durup lastiklerin havasını kontrol etmelidir', 'Hızlanarak yola devam etmelidir', 'Lastiklerin havasını tamamen indirmelidir', 'Işığı görmezden gelmelidir'],
  'Bu ışık lastiklerden birinin havasının düştüğünü gösterir. Düşük basınçlı lastik yol tutuşunu bozar; durup kontrol edilmelidir.',
  dash('d_lastik', 'Uyarı ışığı yandı'))
Q('m', 'Dizel motorlu araçta kontak açılınca yanan bu ışık (kızdırma bujisi) için sürücü ne yapmalıdır?',
  ['Işık sönene kadar bekleyip sonra marşa basmalıdır', 'Işık yanarken hemen marşa basmalıdır', 'Motoru gaza basarak çalıştırmalıdır', 'Akünün kutup başlarını sökmelidir'],
  'Dizel araçlarda kızdırma ışığı silindirlerin ısıtıldığını gösterir; ışık sönünce marşa basılırsa motor kolay çalışır.',
  dash('d_kizdirma', 'Kontak açıldı'))
Q('m', 'Sürüş sırasında bu uyarı ışığı (yakıt rezervi) yanarsa ne anlaşılır?',
  ['Yakıt azalmıştır, en kısa sürede yakıt alınmalıdır', 'Motor yağı azalmıştır', 'Yakıt deposu tamamen boşalmıştır, motor hemen durur', 'Yakıt filtresi tıkalıdır'],
  'Yakıt ışığı deponun rezerve düştüğünü gösterir. Yakıtın tamamen bitmesi yakıt pompasına zarar verebilir; en kısa sürede yakıt alınır.',
  dash('d_yakit', 'Uyarı ışığı yandı'))
Q('m', 'Hava yastığı (airbag) uyarı ışığı sürüş sırasında sürekli yanıyorsa ne yapılmalıdır?',
  ['Hava yastığı sisteminde arıza olabileceğinden servise gidilmelidir', 'Hava yastığı açılacağı için araç durdurulup terk edilmelidir', 'Emniyet kemeri çıkarılmalıdır', 'Hiçbir şey yapılmasına gerek yoktur'],
  'Bu ışık sürekli yanıyorsa hava yastığı kaza anında açılmayabilir; sistem en kısa sürede serviste kontrol ettirilmelidir.',
  dash('d_airbag', 'Uyarı ışığı yandı'))

# ----- İlk yardım
x, y = mp(500, 380)
gauze = (f'<g transform="translate({x+70},{y-150})"><rect x="-55" y="-35" width="110" height="70" rx="8" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>'
         f'<animateTransform attributeName="transform" type="translate" values="{x+70},{y-170};{x+5},{y-20};{x+5},{y-20}" keyTimes="0;.45;1" dur="3s" repeatCount="indefinite"/></g>')
Q('i', 'Kanayan yaraya bastırılan ilk bez kanla ıslanırsa ne yapılmalıdır?',
  ['Bez kaldırılmadan üzerine yeni bez konup baskıya devam edilir', 'Islak bez çıkarılıp yara açıkta bırakılır', 'Yara suyla yıkanıp kurutulur', 'Baskı bırakılıp kanamanın durması beklenir'],
  'Islanan bez kaldırılırsa oluşmaya başlayan pıhtı bozulur. Bez yerinde bırakılır, üzerine yeni bez konur ve baskıya devam edilir.',
  fa('img/f/f_kanama_bas.webp', ring(x, y, 60, '#ef4444') + drops(x+40, y+40, fall=60) + gauze, 'Bez kanla ıslandı'))
x, y = mp(360, 300); x2, y2 = mp(720, 420)
Q('i', 'Turnike uygulamasıyla ilgili aşağıdakilerden hangisi doğrudur?',
  ['Uygulama saati not edilir ve sağlık ekibi gelene kadar gevşetilmez', 'Her 5 dakikada bir gevşetilip sıkılır', 'Doğrudan yaranın üzerine uygulanır', 'İnce bir iple sıkıca bağlanır'],
  'Turnike yalnızca durdurulamayan uzuv kanamalarında, yaranın üst kısmına uygulanır; saati not edilir ve sağlık ekibine kadar gevşetilmez.',
  fa('img/f/f_turnike.webp', ring(x, y, 60) + ring(x2, y2, 50, '#ef4444') + hud('Saat: 14:32', 20, 74, "rgba(220,38,38,.8)", 22), 'Turnike uygulaması'))
x, y = mp(500, 400)
hands = (f'<g transform="translate({x},{y-60})"><path d="M0 -60 V-6 M-20 -26 L0 -4 L20 -26" fill="none" stroke="#fde047" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'
         f'<animateTransform attributeName="transform" type="translate" additive="sum" values="0,0;0,20;0,0" dur=".55s" repeatCount="indefinite"/></g>')
Q('i', 'Yetişkine kalp masajı yaparken eller göğsün neresine yerleştirilir?',
  ['Göğüs kemiğinin alt yarısına (göğsün ortası)', 'Karın boşluğuna', 'Göğsün sol üst kısmına', 'Boyunun hemen altına'],
  'Yetişkinde kalp masajı için el topuğu göğüs kemiğinin alt yarısına konur; diğer el üzerine kenetlenir ve dirsekler bükülmez.',
  fa('img/f/f_gogus.webp', ring(x, y, 46) + hands, 'Kalp masajı – el pozisyonu'))
x, y = mp(500, 330)
Q('i', 'Karın yaralanmasında organları dışarı çıkmış kazazedeye ne yapılır?',
  ['Organlar içeri sokulmaz, üzeri nemli temiz bezle örtülür', 'Organlar hemen içeri itilir', 'Kazazedeye bol su içirilir', 'Kazazede yüzüstü yatırılır'],
  'Dışarı çıkan organlar içeri sokulmaya çalışılmaz; üzeri nemli temiz bir bezle örtülür, kazazede sırtüstü dizleri bükük pozisyona alınır.',
  fa('img/f/f_karin.webp', ring(x, y, 80, '#ef4444') + hud('Organlar dışarı çıkmış', 20, 74, "rgba(220,38,38,.8)", 22), 'Karın yaralanması'))

# ----- Okul taşıtı
dur = 8; L = 112; BL = 160; bw_ = BL * RATIO['c_otobus']
b = car('c_otobus', BL, P(640, 385).L(641, 385).mark('end'), dur, [(0, 'start'), (8, 'end')], inner=hazard(BL, bw_, dur))
b += (f'<g transform="translate(640,385)"><rect x="-44" y="-16" width="88" height="32" rx="8" fill="#facc15" stroke="#111" stroke-width="3"/>'
      f'<text y="9" text-anchor="middle" {FONT} font-size="20" font-weight="900" fill="#111">OKUL</text></g>')
b += person(0, 0, '#ef4444', dur, "600,470;600,470;600,540;600,540", kt(0, 1.5, 4.5, 8, dur=dur), size=.7)
b += person(0, 0, '#3b82f6', dur, "670,470;670,470;670,540;670,540", kt(0, 2.2, 5.2, 8, dur=dur), size=.7)
g = P(-120, 385).L(420, 385).mark('stop').L(421, 385).mark('end')
b += car('c_yesil', L, g, dur, [(0, 'start'), (2.4, 'stop'), (8, 'stop')], label='SİZ')
b += dashes + hud('Okul taşıtı öğrenci indiriyor')
Q('t', 'Öğrenci indirip bindirmek için durmuş okul taşıtının arkasındaki sürücü ne yapmalıdır?',
  ['Okul taşıtını geçmeden durup beklemelidir', 'Hızlanarak okul taşıtını sollamalıdır', 'Korna çalarak taşıtın hareket etmesini istemelidir', 'Sağından geçerek yoluna devam etmelidir'],
  'Öğrenci indirip bindirmek için duran okul taşıtları geçilmez; çocuklar aniden yola çıkabileceğinden sürücü durup bekler.',
  svg('img/b/yol.webp', b))

# ----- Emniyet şeridi
dur = 8; L = 110
b = ''
for sp, y0, x0, x1 in (('c_mavi', 360, 120, 330), ('c_kirmizi', 360, 380, 590), ('c_mor', 360, 640, 850), ('c_turuncu', 242, 60, 260), ('c_kirmizi', 242, 330, 530), ('c_mavi', 242, 600, 800)):
    b += car(sp, L, P(x0, y0).L(x1, y0).mark('end'), dur, [(0, 'start'), (8, 'end')])
g = P(-140, 452).L(1100, 452).mark('end')
b += car('c_yesil', L, g, dur, [(0, 'start'), (5.5, 'end'), (8, 'end')], label='?')
b += (f'<g transform="translate(860,100)"><circle r="44" fill="#dc2626" stroke="#fff" stroke-width="6"/><text y="18" text-anchor="middle" {FONT} font-size="52" font-weight="900" fill="#fff">!</text>'
      f'<animate attributeName="opacity" values="1;.3;1" dur="1s" repeatCount="indefinite"/></g>')
b += hud('Otoyolda trafik sıkışık')
Q('t', 'Trafik sıkıştığında emniyet şeridinden ilerleyen yeşil araç için ne söylenebilir?',
  ['Emniyet şeridini kullanması yasaktır', 'Doğru yapmıştır, trafiği rahatlatmıştır', 'Dörtlü flaşör yakarsa kullanabilir', 'Hızlı geçtiği için sorun yoktur'],
  'Emniyet şeridi yalnızca acil durumlar, arıza ve ambulans gibi geçiş üstünlüğü olan araçlar içindir; trafik sıkışıklığında kullanılamaz.',
  svg('img/a/otoyol.webp', b))

# ----- Yaya geçidinde duran araç
dur = 8; L = 112
bl = P(-60, 375).L(330, 375).mark('stop').L(1100, 375).mark('end')
b = car('c_mavi', L, bl, dur, [(0, 'start'), (1.6, 'stop'), (5.6, 'stop'), (7.4, 'end'), (8, 'end')])
g = P(-260, 375).L(180, 375).mark('stop').L(1100, 375).mark('end')
b += car('c_yesil', L, g, dur, [(0, 'start'), (2.0, 'stop'), (5.9, 'stop'), (8, 'end')], label='SİZ')
b += person(0, 0, '#a855f7', dur, "475,470;475,470;475,130;475,130", kt(0, 1.4, 5.4, 8, dur=dur))
b += hud('Yaya geçidi')
Q('t', 'Yaya geçidinde yaya için durmuş aracın arkasındaki sürücü ne yapmalıdır?',
  ['Öndeki aracı geçmeden durmalı, yayanın geçmesini beklemelidir', 'Karşı şeride geçip öndeki aracı sollamalıdır', 'Korna çalarak öndeki aracı uyarmalıdır', 'Yayanın önünden hızla geçmelidir'],
  'Yaya geçidi önünde duran araç, geçmekte olan bir yaya olduğunu gösterir. Arkadaki sürücü onu geçmeden durur ve yayanın geçmesini bekler.',
  svg('img/a/yaya.webp', b))

# ================= EK ANİMASYONLAR – 3. paket (kavşak üreticisi, gösterge, polis) =================
# Kavşak geometrisi (kavsak.webp, 960x600): kuzeye giden şerit x=520, güneye giden x=440, batıya giden y=250, doğuya giden y=350
APP = {  # yaklaşım: (başlangıç, durma noktası, düz çıkış), sağ dönüş çıkışı, sol dönüş çıkışı
 'S': dict(st=(520, 720), stop=(520, 470), out=(520, -130), sign=(600, 470)),
 'N': dict(st=(440, -120), stop=(440, 130), out=(440, 730), sign=(360, 130)),
 'E': dict(st=(1090, 250), stop=(640, 250), out=(-130, 250), sign=(735, 150)),
 'W': dict(st=(-130, 350), stop=(320, 350), out=(1090, 350), sign=(240, 450)),
}
RIGHT_OF = {'S': 'E', 'E': 'N', 'N': 'W', 'W': 'S'}
OPP = {'S': 'N', 'N': 'S', 'E': 'W', 'W': 'E'}
def jpath(a, mv):
    d = APP[a]; p = P(*d['st']).L(*d['stop']).mark('stop')
    if mv == 'straight': p.L(*d['out'])
    elif mv == 'left':   # sola dönüş: hedef yön
        tgt = {'S': 'W', 'N': 'E', 'E': 'S', 'W': 'N'}[a]  # S'den gelen sola dönünce batıya gider
        o = APP[OPP[tgt]]['out'] if False else None
        ex = {'S': (-130, 250), 'N': (1090, 350), 'E': (440, 730), 'W': (520, -130)}[a]
        c = {'S': (520, 250), 'N': (440, 350), 'E': (440, 250), 'W': (520, 350)}[a]
        p.Q(c[0], c[1], (c[0] + ex[0]) / 2 if a in 'SN' else c[0], (c[1] + ex[1]) / 2 if a in 'EW' else c[1]).L(*ex)
    elif mv == 'right':
        ex = {'S': (1090, 350), 'N': (-130, 250), 'E': (520, -130), 'W': (440, 730)}[a]
        c = {'S': (520, 350), 'N': (440, 250), 'E': (520, 250), 'W': (440, 350)}[a]
        p.Q(c[0], c[1], ex[0] if a in 'SN' else c[0], ex[1] if a in 'EW' else c[1]) if False else p.Q(c[0], c[1], (c[0] + 120 if a == 'S' else c[0] - 120) if a in 'SN' else c[0], (c[1] - 120 if a == 'E' else c[1] + 120) if a in 'EW' else c[1])
        p.L(*ex)
    p.mark('end'); return p
def jsign(a, kind):
    x, y = APP[a]['sign']
    if kind == 'dur': return stopsign(x, y, 0.7)
    if kind == 'yolver': return (f'<g transform="translate({x},{y})"><rect x="-4" y="10" width="8" height="60" fill="#9ca3af"/>'
                                 f'<polygon points="-46,-36 46,-36 0,44" fill="#fff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/></g>')
    if kind == 'anayol': return (f'<g transform="translate({x},{y})"><rect x="-4" y="10" width="8" height="60" fill="#9ca3af"/>'
                                 f'<rect x="-30" y="-30" width="60" height="60" transform="rotate(45)" fill="#fff" stroke="#111" stroke-width="3"/>'
                                 f'<rect x="-19" y="-19" width="38" height="38" transform="rotate(45)" fill="#facc15"/></g>')
    return ''
def jlight(a, col, dur):
    x, y = APP[a]['sign']
    seq = [(0, col), (1, col)]
    return tlight(x - 30, y - 90, [(0, col)], dur).replace('translate(', 'transform="scale(.55)" data-x="').replace('data-x="', 'translate(', 1) if False else (
        f'<g transform="translate({x - 26},{y - 70}) scale(.52)">' + tlight(0, 0, [(0, col)], dur) + '</g>')
def jscene(cars, signs, lights, title):
    """cars: [(yaklaşım, hareket, sprite, etiket, sıra)] sıra 0 önce geçer"""
    dur = 8; L = 112; b = ''
    for k, v in lights.items(): b += jlight(k, v, dur)
    for k, v in signs.items(): b += jsign(k, v)
    for a, mv, sp, lab, order in cars:
        pth = jpath(a, mv)
        gap = 2.6 if len(cars) == 2 else 2.0; trav = 2.2 if len(cars) == 2 else 1.8
        t0 = 1.6 + order * gap; t1 = t0 + trav
        b += car(sp, L if sp != 'c_otobus' else 150, pth, dur, [(0, 'start'), (1.4, 'stop'), (t0, 'stop'), (t1, 'end'), (dur, 'end')], label=lab)
    return svg('img/b/kavsak.webp', b + hud(title))
JQ = ["Animasyondaki kavşakta ilk geçiş hakkı hangi aracındır?", "Animasyona göre kavşaktan ilk önce hangi araç geçmelidir?", "Animasyondaki durumda önce hangi araç geçer?"]
cols = ['c_yesil', 'c_kirmizi', 'c_mavi', 'c_mor', 'c_turuncu']
def jq(cars_spec, signs, lights, winner, title, e, qi):
    random.shuffle(cols)
    labs = ['1', '2', '3'][:len(cars_spec)]; random.shuffle(labs)
    cars = []
    order = {winner: 0}; nxt = 1
    for i in range(len(cars_spec)):
        if i not in order: order[i] = nxt; nxt += 1
    for i, (a, mv, kind) in enumerate(cars_spec):
        sp = {'amb': 'c_ambulans', 'bus': 'c_otobus'}.get(kind, cols[i])
        cars.append((a, mv, sp, labs[i], order[i]))
    c = '%s numaralı araç' % labs[winner]
    w = ['%s numaralı araç' % l for j, l in enumerate(labs) if j != winner] + ['Kavşağa önce ulaşan araç', 'Hızı yüksek olan araç', 'Hepsi aynı anda geçebilir']
    Q('t', JQ[qi % 3], [c] + w[:3], e, jscene(cars, signs, lights, title)) if False else Q('t', JQ[qi % 3], [c] + w[:3], e, jscene(cars, signs, lights, title))
import random
random.seed(1218)
qi = 0
for a in 'SWNE':
    b_ = RIGHT_OF[a]
    jq([(a, 'straight', 'car'), (b_, 'straight', 'car')], {}, {}, 1, 'Kontrolsüz kavşak',
       'İşaret ve ışık bulunmayan kavşakta her sürücü sağından gelen araca geçiş hakkı verir.', qi); qi += 1
for a in 'SWNE':
    b_ = RIGHT_OF[a]
    jq([(a, 'straight', 'car'), (b_, 'straight', 'car')], {b_: 'dur'}, {}, 0, 'DUR levhalı kavşak',
       'DUR levhası bulunan yoldaki sürücü, sağdan gelse bile tam durup diğer yoldaki araçlara yol verir.', qi); qi += 1
for a in 'SWNE':
    b_ = RIGHT_OF[a]
    jq([(a, 'straight', 'car'), (b_, 'straight', 'car')], {b_: 'yolver', a: 'anayol'}, {}, 0, 'Ana yol – yol ver',
       'Ana yol üzerindeki araç önceliklidir; yol ver levhası olan yoldan gelen araç bekler.', qi); qi += 1
for a in 'SN':
    b_ = RIGHT_OF[a]
    jq([(a, 'straight', 'car'), (b_, 'straight', 'car')], {}, {a: 'g', b_: 'r'}, 0, 'Işıklı kavşak',
       'Işıklı kavşakta yeşil ışıktaki araç geçer; kırmızı ışıktaki araç sağdan gelse bile durur.', qi); qi += 1
for a in 'EW':
    b_ = RIGHT_OF[a]
    jq([(a, 'straight', 'car'), (b_, 'straight', 'amb')], {}, {}, 1, 'Ambulans geliyor',
       'Işıklı ve sesli uyarı veren ambulans geçiş üstünlüğüne sahiptir; diğer araçlar ona yol verir.', qi); qi += 1
for a in 'SW':
    b_ = RIGHT_OF[a]
    jq([(b_, 'straight', 'car'), (a, 'straight', 'amb')], {}, {}, 1, 'Ambulans geliyor',
       'Geçiş üstünlüğü olan araç, sağdan gelme kuralına bakılmaksızın önce geçer.', qi); qi += 1
for a in 'SE':
    jq([(a, 'left', 'car'), (OPP[a], 'straight', 'car')], {}, {}, 1, 'Sola dönüş',
       'Sola dönecek araç, karşı yönden düz gelen araca geçiş hakkı verir.', qi); qi += 1
for a in 'SN':
    b_ = RIGHT_OF[a]; c_ = RIGHT_OF[b_]
    jq([(a, 'straight', 'car'), (b_, 'straight', 'car'), (c_, 'straight', 'car')], {}, {}, 2, 'Üç araç',
       'Her araç sağından gelene yol verir; sağı boş olan araç ilk geçer.', qi); qi += 1

for a in 'SWNE':
    b_ = RIGHT_OF[a]
    jq([(a, 'straight', 'car'), (b_, 'right', 'car')], {}, {}, 1, 'Kontrolsüz kavşak',
       'Kontrolsüz kavşakta sağdan gelen araç önceliklidir; sağa dönüyor olması bu hakkı değiştirmez.', qi); qi += 1
for a in 'SE':
    jq([(a, 'left', 'car'), (OPP[a], 'right', 'car')], {}, {}, 1, 'Sola dönüş',
       'Sola dönecek araç, karşı yönden gelip sağa dönen araca da geçiş hakkı verir.', qi); qi += 1
for a in 'EW':
    jq([(a, 'left', 'car'), (OPP[a], 'straight', 'car')], {}, {a: 'g', OPP[a]: 'g'}, 1, 'Yeşil ışıkta sola dönüş',
       'Yeşil ışıkta sola dönecek araç, karşı yönden düz gelen araca yol vermelidir.', qi); qi += 1
for a in 'EW':
    b_ = RIGHT_OF[a]; c_ = RIGHT_OF[b_]
    jq([(a, 'straight', 'car'), (b_, 'straight', 'car'), (c_, 'straight', 'car')], {}, {}, 2, 'Üç araç',
       'Her araç sağından gelene yol verir; sağı boş olan araç ilk geçer.', qi); qi += 1
for a in 'EW':
    b_ = RIGHT_OF[a]
    jq([(a, 'straight', 'car'), (b_, 'straight', 'car')], {}, {a: 'g', b_: 'r'}, 0, 'Işıklı kavşak',
       'Işıklı kavşakta yeşil ışıktaki araç geçer; kırmızı ışıktaki araç sağdan gelse bile durur.', qi); qi += 1
for a in 'SN':
    b_ = RIGHT_OF[a]
    jq([(a, 'straight', 'car'), (b_, 'right', 'car')], {b_: 'yolver'}, {}, 0, 'Yol ver levhası',
       'Yol ver levhası olan yoldaki sürücü, dönüş yapsa bile kavşaktaki diğer araçlara geçiş hakkı vermelidir.', qi); qi += 1

# ----- Kalan gösterge lambaları
for icon, q_, c_, w_, e_ in (
 ('d_motor', 'Sürüş sırasında bu uyarı ışığı (motor arıza) yanarsa ne yapılmalıdır?', 'Motor yönetim sisteminde arıza vardır; en kısa sürede servise gidilmelidir', ['Işık sönene kadar hızlanılmalıdır', 'Motor yağı boşaltılmalıdır', 'Hiçbir şey yapılmasına gerek yoktur'], 'Motor arıza lambası motor yönetim sistemindeki bir arızayı gösterir; ihmal edilirse motor zarar görebilir.'),
 ('d_esp', 'Virajda bu ışık (ESP) yanıp sönüyorsa ne anlaşılır?', 'Sistem aracın kaymasını önlemek için devrededir; hız azaltılmalıdır', ['ESP arızalanmıştır, araç durdurulmalıdır', 'Lastikler patlamıştır', 'Yakıt bitmiştir'], 'ESP, savrulmayı önlemek için tekerleklere ayrı ayrı fren uygular; yanıp sönmesi sistemin çalıştığını gösterir.'),
 ('d_direksiyon', 'Direksiyon (EPS) uyarı ışığı yanarsa ne olabilir?', 'Direksiyon yardım sistemi devre dışı kalıp direksiyon ağırlaşabilir', ['Direksiyon daha hafifler', 'Frenler tutmaz', 'Farlar söner'], 'Elektrikli direksiyon arızasında direksiyon çevirmek zorlaşır; servise başvurulmalıdır.'),
 ('d_servis', 'Gösterge panelinde bu ışık (servis/bakım) yanıyorsa ne anlaşılır?', 'Periyodik bakım zamanı gelmiştir', ['Motor yağı tamamen bitmiştir', 'Lastik patlamıştır', 'Akü boşalmıştır'], 'Servis lambası planlı bakım zamanını hatırlatır.'),
 ('d_uzunfar', 'Gösterge panelinde bu mavi ışık yanarken karşıdan araç gelirse ne yapılmalıdır?', 'Uzun farlar kısa fara çevrilmelidir', ['Uzun farla devam edilmelidir', 'Farlar tamamen kapatılmalıdır', 'Sis farları yakılmalıdır'], 'Mavi lamba uzun farların açık olduğunu gösterir; karşılaşmada kısa fara geçilir.'),
 ('d_arkasis', 'Görüş düzeldiği hâlde bu ışık (arka sis) yanıyorsa ne yapılmalıdır?', 'Arka sis lambası kapatılmalıdır', ['Açık bırakılmalıdır', 'Uzun far da yakılmalıdır', 'Dörtlüler yakılmalıdır'], 'Arka sis lambası gereksiz kullanılırsa arkadaki sürücüleri kamaştırır.'),
 ('d_sinyal', 'Sinyal gösterge lambası normalden çok hızlı yanıp sönüyorsa ne anlaşılır?', 'Sinyal ampullerinden biri yanmış olabilir', ['Akü tam doludur', 'Motor aşırı ısınmıştır', 'Frenler aşınmıştır'], 'Hızlı yanıp sönme genellikle sinyal ampulü arızasını gösterir.'),
):
    Q('m', q_, [c_] + w_, e_, dash(icon, 'Uyarı ışığı yandı' if icon not in ('d_uzunfar', 'd_sinyal') else 'Gösterge paneli'))

# ----- Trafik görevlisi
arrowsY = (f'<g opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.4s" repeatCount="indefinite"/>'
           f'<path d="M120 300 H300 M270 272 L300 300 L270 328" stroke="#22c55e" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
           f'<path d="M840 300 H660 M690 272 L660 300 L690 328" stroke="#22c55e" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>')
Q('t', 'Animasyondaki trafik görevlisinin göğsüne doğru (karşısından) gelen sürücü ne yapmalıdır?',
  ['Durmalıdır', 'Düz devam etmelidir', 'Sağa dönerek geçmelidir', 'Korna çalıp geçmelidir'],
  'Görevli kollarını yana açtığında önünden ve arkasından gelenler durur; sağından ve solundan gelenler geçer.',
  fa('img/f/p_yan.webp', arrowsY + hud('Yanlardan gelenler geçer', 20, 74, "rgba(22,163,74,.85)", 22), 'Trafik görevlisi'))
upr = ring(*mp(412, 40), 34)
Q('t', 'Trafik görevlisinin animasyondaki gibi kolunu dikey olarak yukarı kaldırması ne anlama gelir?',
  ['Dikkat; kavşak içindekiler hariç tüm yönler durmalıdır', 'Bütün yönler serbestçe geçebilir', 'Sadece yayalar durmalıdır', 'Sadece sağa dönülebilir'],
  'Kolun dikey kaldırılması "dikkat-dur" anlamına gelir; kavşak içinde olanlar kavşağı boşaltır, diğerleri durur.',
  fa('img/f/p_yukari.webp', upr, 'Trafik görevlisi'))

out = "/* animreal.js - gerçekçi animasyonlu soru sahneleri (Gemini arka planları) */\n(function(){var C=window.EC;if(!C||!C.anims)return;var S=" + json.dumps({str(k): v for k, v in S.items()}, ensure_ascii=False) + ",N=" + json.dumps(NEW, ensure_ascii=False) + ";C.anims.forEach(function(x,i){if(S[i])x.svg=S[i];});N.forEach(function(x){C.anims.push(x);});})();\n"
open(sys.argv[1], 'w').write(out)
print(len(S), 'scenes', len(out), 'bytes')
