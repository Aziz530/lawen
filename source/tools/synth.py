"""Engine test bench, step 1: make synthetic phone-camera photos of all 10 colored pages.

For every page it colors the drawing like a kid would (flood fills in the body parts and the
sky), then photographs it with a pinhole camera under many conditions: angle, distance,
rotation, light, blur, and fingers covering markers. It records the true page->photo
homography so the test can measure how far the engine's tracking is from the truth.

  python3 source/tools/synth.py            -> source/test/out/*.jpg + manifest.json
"""
import json, math, pathlib, random, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

R = pathlib.Path(__file__).resolve().parent.parent          # source/
PAGES_DIR = R.parent / 'pages'
OUT = R / 'test' / 'out'
W, H = 720, 1280                                              # phone held upright: portrait 720p frames
F = 0.82 * max(W, H)                                          # same focal guess as the app
PX_PER_MM = 6.0                                               # working resolution of the page art

# name, elevation (deg above the page), distance (mm), yaw (deg), extras.
# "core" scenarios must pass; the others measure the limits and are reported only.
SCENARIOS = [
    ('top-down',      85, 420,   0, {}, True),
    ('tilt-60',       60, 450,   0, {}, True),
    ('tilt-45',       45, 450,   0, {}, True),
    ('low-35',        35, 480,   0, {}, False),
    ('far',           65, 650,   0, {}, True),
    ('near',          75, 340,   0, {}, False),
    ('side-30',       55, 450,  30, {}, True),
    ('rotated-90',    60, 450,  90, {}, True),
    ('upside-down',   60, 450, 180, {}, True),
    ('dim-light',     60, 450,   0, {'gain': 0.42, 'noise': 9}, True),
    ('warm-gradient', 55, 450,  10, {'gradient': True}, True),
    ('blur',          60, 450,   0, {'blur': 1.6}, True),
    ('one-covered',   60, 450,   0, {'cover': ['tr']}, True),
    ('two-covered',   60, 450,   0, {'cover': ['tr', 'bl']}, False),
    # limits: expected to fail sometimes, they show where the engine stops working
    ('very-far',      65, 850,   0, {}, False),
    ('grazing-25',    25, 520,   0, {}, False),
    ('heavy-blur',    60, 450,   0, {'blur': 2.6}, False),
    ('very-dark',     60, 450,   0, {'gain': 0.22, 'noise': 12}, False),
    ('glare',         60, 450,   0, {'glare': True}, False),
    ('landscape',     60, 450,  90, {'size': (1280, 720)}, False),
]

def load_pages():
    js = "const L=require('./src/pages.js');console.log(JSON.stringify({MS:26,MPOS:{tl:[8,8],tr:[176,8],bl:[8,263],br:[176,263]},pages:L.PAGES.map(p=>({key:p.key,ids:p.ids,parts:p.parts}))}))"
    return json.loads(subprocess.check_output(['node', '-e', js], cwd=R))

PALETTE = [(230, 60, 60), (250, 170, 40), (250, 220, 60), (80, 180, 90), (60, 140, 230), (150, 90, 200), (240, 120, 170), (170, 110, 60)]

def color_page(key, parts, rnd):
    im = Image.open(PAGES_DIR / f'lawwen-{key}.png').convert('RGB')
    im = im.resize((int(210 * PX_PER_MM), int(297 * PX_PER_MM)), Image.LANCZOS)
    s = PX_PER_MM
    ImageDraw.floodfill(im, (int(16 * s), int(46 * s)), (140, 200, 245), thresh=60)   # sky
    for q in parts:
        x, y = int(q['cx'] * s), int(q['cy'] * s)
        if min(im.getpixel((x, y))) > 200:
            ImageDraw.floodfill(im, (x, y), rnd.choice(PALETTE), thresh=60)
    return im

def camera_h(elev, dist, yaw, W=W, H=H):
    """Homography page-mm -> photo-px for a camera looking at the page centre."""
    e, t = math.radians(elev), math.radians(yaw)
    ctr = np.array([105, 148.5, 0.0])
    c = ctr + dist * np.array([math.sin(t) * math.cos(e), math.cos(t) * math.cos(e), -math.sin(e)])
    z = ctr - c; z /= np.linalg.norm(z)
    x = np.array([math.cos(t), -math.sin(t), 0.0]); x -= z * x.dot(z); x /= np.linalg.norm(x)
    y = np.cross(z, x)
    Rm = np.vstack([x, y, z]); tv = -Rm @ c
    f = 0.82 * max(W, H)
    K = np.array([[f, 0, W / 2], [0, f, H / 2], [0, 0, 1]])
    Hm = K @ np.column_stack([Rm[:, 0], Rm[:, 1], tv])
    return Hm / Hm[2, 2]

def photograph(page_im, Hmm, extras, meta, rnd):
    W, H = extras.get('size', (720, 1280))
    Hpx = Hmm @ np.diag([1 / PX_PER_MM, 1 / PX_PER_MM, 1])
    inv = np.linalg.inv(Hpx); inv /= inv[2, 2]
    bg = (112, 96, 82)
    img = page_im.transform((W, H), Image.PERSPECTIVE, inv.flatten()[:8].tolist(), Image.BILINEAR, fillcolor=bg)
    d = ImageDraw.Draw(img)
    for corner in extras.get('cover', []):                     # a fingertip over the marker
        mx, my = meta['MPOS'][corner]; ms = meta['MS']
        cx, cy = mx + ms * 0.55, my + ms * 0.5
        poly = []
        for k in range(24):
            a = 2 * math.pi * k / 24
            px, py = cx + math.cos(a) * ms * 0.42, cy + math.sin(a) * ms * 0.62
            v = Hmm @ np.array([px, py, 1.0]); poly.append((v[0] / v[2], v[1] / v[2]))
        d.polygon(poly, fill=(214, 168, 140))
    a = np.asarray(img).astype(float)
    if extras.get('glare'):                                    # shiny paper under a lamp, over the top-left marker
        v = Hmm @ np.array([30.0, 30.0, 1.0]); gx, gy = v[0] / v[2], v[1] / v[2]
        yy, xx = np.mgrid[0:H, 0:W]
        a += 230 * np.exp(-(((xx - gx) / (W * 0.09)) ** 2 + ((yy - gy) / (W * 0.07)) ** 2))[..., None]
    if extras.get('gradient'):
        g = np.linspace(0.55, 1.0, W)[None, :, None]
        a = a * g * np.array([1.0, 0.92, 0.78])
    a *= extras.get('gain', 0.92)
    a += np.random.default_rng(rnd.randrange(1 << 30)).normal(0, extras.get('noise', 3), a.shape)
    out = Image.fromarray(np.clip(a, 0, 255).astype('uint8'))
    if extras.get('blur'):
        out = out.filter(ImageFilter.GaussianBlur(extras['blur']))
    return out

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    meta = load_pages()
    rnd = random.Random(7)
    cases = []
    for pi, p in enumerate(meta['pages']):
        page_im = color_page(p['key'], p['parts'], rnd)
        for name, elev, dist, yaw, extras, core in SCENARIOS:
            Hmm = camera_h(elev, dist, yaw, *extras.get('size', (W, H)))
            f = f"{p['key']}--{name}.jpg"
            photograph(page_im, Hmm, extras, meta, rnd).save(OUT / f, quality=88)
            cases.append({'file': f, 'page': p['key'], 'pageIndex': pi, 'scenario': name, 'core': core,
                          'elev': elev, 'dist': dist, 'yaw': yaw, 'size': list(extras.get('size', (W, H))), 'H': Hmm.flatten().tolist()})
    (OUT / 'manifest.json').write_text(json.dumps({'width': W, 'height': H, 'cases': cases}, indent=1), encoding='utf-8')
    print(f'{len(cases)} photos in {OUT}')

if __name__ == '__main__':
    main()
