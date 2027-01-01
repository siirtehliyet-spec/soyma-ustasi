"""Ham Gemini/Canva görsellerini uygulama varlıklarına dönüştürür (www/img/...)."""
import os, json, glob, cv2, numpy as np
from PIL import Image
RAW = '/home/claude/eq2/raw'
OUT = '/home/claude/soyma-ustasi/ehliyet/www/img'
for d in ('s', 'd', 'f', 'c', 'b'):
    os.makedirs(os.path.join(OUT, d), exist_ok=True)
SM = json.load(open('/home/claude/eq2/signmap.json'))

def src(key, prefs=('ehl3_', 'cnv_', 'ehl2_', 'ehl_')):
    for p in prefs:
        for f in (p + key + '.png', p + key + ' (1).png'):
            fp = os.path.join(RAW, f)
            if os.path.exists(fp) and os.path.getsize(fp) > 200000:
                return fp
    return None

def cut_white(fp, thr=232):
    """Kenarlardan beyaz arka planı şeffaf yap (iç beyazlar kalır)."""
    im = cv2.imread(fp, cv2.IMREAD_COLOR)
    h, w = im.shape[:2]
    white = (im.min(axis=2) >= thr).astype(np.uint8)
    # kenarlara bağlı beyaz bölgeler
    n, lab = cv2.connectedComponents(white, connectivity=4)
    border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(border))
    # içerik: en büyük bağlı bileşen (filigran gibi küçük lekeleri at)
    fg = (~bg).astype(np.uint8)
    n2, lab2, st, _ = cv2.connectedComponentsWithStats(fg, connectivity=8)
    if n2 > 1:
        big = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])
        area = st[big, cv2.CC_STAT_AREA]
        keep = np.zeros_like(fg, bool)
        for i in range(1, n2):
            if st[i, cv2.CC_STAT_AREA] > area * 0.02:
                keep |= lab2 == i
        fg = keep
    alpha = (fg * 255).astype(np.uint8)
    alpha = cv2.GaussianBlur(alpha, (3, 3), 0)
    rgba = cv2.cvtColor(im, cv2.COLOR_BGR2RGBA)
    rgba[:, :, 3] = alpha
    ys, xs = np.where(alpha > 20)
    return Image.fromarray(rgba).crop((xs.min(), ys.min(), xs.max() + 1, ys.max() + 1))

def square(img, size, pad=0.03):
    w, h = img.size
    s = int(max(w, h) * (1 + 2 * pad))
    c = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    c.paste(img, ((s - w) // 2, (s - h) // 2), img)
    return c.resize((size, size), Image.LANCZOS)

done = {}
# ---- levhalar ----
for idx, key in SM['m'].items():
    fp = src(key)
    if not fp:
        continue
    im = square(cut_white(fp), 256)
    im.save(os.path.join(OUT, 's', key + '.webp'), quality=88, method=6)
    done[key] = 's'
# ---- gösterge lambaları: koyu kareyi kırp ----
for key in SM['lamps']:
    fp = src(key, ('ehl2_', 'ehl_'))
    if not fp:
        continue
    im = cv2.imread(fp)
    dark = (im.max(axis=2) < 70).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(dark, 8)
    i = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])
    x, y, w, h = st[i, :4]
    m = int(min(w, h) * 0.01)
    crop = cv2.cvtColor(im[y + m:y + h - m, x + m:x + w - m], cv2.COLOR_BGR2RGB)
    Image.fromarray(crop).resize((240, 240), Image.LANCZOS).save(os.path.join(OUT, 'd', key + '.webp'), quality=85, method=6)
    done[key] = 'd'
# ---- fotoğraflar ----
for key in ['f_koma', 'f_sok', 'f_yarioturur', 'f_kalpmasaji', 'f_heimlich', 'f_rautek', 'f_burun', 'f_turnike',
            'f_sabitleme', 'f_atel', 'f_kanama_bas', 'f_kol', 'f_gogus', 'f_karin', 'p_yan', 'p_yukari']:
    fp = src(key, ('ehl3_', 'cnv_', 'ehl2_', 'ehl_'))
    if not fp:
        continue
    im = Image.open(fp).convert('RGB')
    im.thumbnail((1000, 1000), Image.LANCZOS)
    im.save(os.path.join(OUT, 'f', key + '.webp'), quality=80, method=6)
    done[key] = 'f'
# ---- araç sprite'ları ----
for key in ['c_kirmizi', 'c_mavi', 'c_yesil', 'c_turuncu', 'c_mor', 'c_ambulans', 'c_otobus']:
    fp = src(key, ('ehl2_', 'ehl_'))
    if not fp:
        continue
    im = cut_white(fp, 238)
    im.thumbnail((140, 300), Image.LANCZOS)
    im.save(os.path.join(OUT, 'c', key + '.webp'), quality=88, method=6)
    done[key] = im.size
# ---- zeminler (sahne geometrisine hizalı) ----
k = Image.open(src('b_kavsak4', ('ehl_',))).convert('RGB')   # yatay yol y284-472, dikey x573-772
s = 193 / 52.0; cx, cy = 672, 378
k.crop((int(cx - 160 * s), int(cy - 100 * s), int(cx + 160 * s), int(cy + 100 * s))).resize((960, 600), Image.LANCZOS) \
    .save(os.path.join(OUT, 'b', 'kavsak.webp'), quality=80, method=6)
d = Image.open(src('b_donel', ('ehl2_',))).convert('RGB')     # merkez (1358,767)
d.crop((1358 - 1020, 767 - 765, 1358 + 1020, 767 + 765)).resize((960, 720), Image.LANCZOS) \
    .save(os.path.join(OUT, 'b', 'donel.webp'), quality=80, method=6)
y = Image.open(src('b_yol', ('ehl2_',))).convert('RGB')       # yol y515-1015 (500px) -> 120 birim
s = 500 / 120.0
y.crop((int(1360 - 160 * s), int(765 - 100 * s), int(1360 + 160 * s), int(765 + 100 * s))).resize((960, 600), Image.LANCZOS) \
    .save(os.path.join(OUT, 'b', 'yol.webp'), quality=80, method=6)
y.crop((1000, 580, 1000 + 656, 580 + 410)).resize((960, 600), Image.LANCZOS) \
    .save(os.path.join(OUT, 'b', 'asfalt.webp'), quality=80, method=6)
json.dump(done, open('/home/claude/eq2/assets_done.json', 'w'))
print(len(done), 'varlık;', sum(1 for v in done.values() if v == 's'), 'levha')
