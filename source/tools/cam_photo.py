# Render a colored page as seen by a real pinhole camera (f = 0.82*W) at an elevation angle.
import sys, math, numpy as np
from PIL import Image
flat, out, elev, dist = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
im = Image.open(flat).convert('RGB'); pw, ph = im.size; s = pw/210.0
W,H = 1280, 960; f = 0.82*W; K = np.array([[f,0,W/2],[0,f,H/2],[0,0,1]])
# page frame: X right, Y down, Z into page. Camera sits toward +Y (page bottom), above page (-Z).
e = math.radians(elev); c = np.array([105,148.5,0.0]) + dist*np.array([0, math.cos(e), -math.sin(e)])
z = np.array([105,148.5,0.0]) - c; z/=np.linalg.norm(z)
x = np.array([1.0,0,0]); y = np.cross(z,x); y/=np.linalg.norm(y)
Rm = np.vstack([x,y,z]); t = -Rm@c
Hm = K@np.column_stack([Rm[:,0],Rm[:,1],t])     # page mm -> pixels
Hpx = Hm@np.diag([1/s,1/s,1])                    # page image px -> photo px
inv = np.linalg.inv(Hpx); inv/=inv[2,2]
w = im.transform((W,H), Image.PERSPECTIVE, inv.flatten()[:8].tolist(), Image.BILINEAR, fillcolor=(110,95,80))
a = np.array(w).astype(float)*0.9 + np.random.normal(0,3,(H,W,3))
Image.fromarray(np.clip(a,0,255).astype('uint8')).save(out, quality=88); print('ok')
