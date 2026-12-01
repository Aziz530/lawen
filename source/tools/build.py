"""Build the single-file app: source/src/index.html + lib + fonts -> source/dist/index.html.
With --deploy, also copy it to the repo root index.html (what GitHub Pages serves)."""
import base64, pathlib, shutil, sys
R = pathlib.Path(__file__).resolve().parent.parent
def b64(f): return base64.b64encode((R / 'fonts' / f).read_bytes()).decode()
ff = lambda rng, f: "@font-face{font-family:'Baloo Bhaijaan 2';font-weight:400 800;font-display:swap;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}" % (b64(f), rng)
fonts = ff('U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC,U+200C-200E', 'ar.woff2') + ff('U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC', 'lat.woff2') + ff('U+0100-02BA,U+1E00-1EFF', 'latext.woff2')
t = (R / 'src/index.html').read_text(encoding='utf-8')
rep = {'{{FONTS}}': fonts, '{{THREE}}': (R / 'lib/three.min.js').read_text(encoding='utf-8'), '{{CV}}': (R / 'lib/cv.js').read_text(encoding='utf-8'),
       '{{ARUCO}}': (R / 'lib/aruco.js').read_text(encoding='utf-8'), '{{PAGES}}': (R / 'src/pages.js').read_text(encoding='utf-8'), '{{APP}}': (R / 'src/app.js').read_text(encoding='utf-8')}
for k, v in rep.items():
    assert k in t, k
    t = t.replace(k, v.replace('</script', '<\\/script'))
(R / 'dist').mkdir(exist_ok=True)
(R / 'dist/index.html').write_text(t, encoding='utf-8')
print('built', R / 'dist/index.html', len(t))
if '--deploy' in sys.argv:
    shutil.copy(R / 'dist/index.html', R.parent / 'index.html')
    print('deployed to', R.parent / 'index.html')
