# Simulate a kid's colored page photographed at an angle.
import sys, random
from PIL import Image, ImageDraw, ImageFilter
src, key, out = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert('RGB')
s = im.size[0] / 210.0
fills = {
 'camel': [((105,150),(214,160,90)),((140,150),(214,160,90)),((62,148),(214,160,90)),((95,112),(214,160,90)),((60,195),(200,140,80)),((140,195),(190,130,70)),((172,95),(220,170,100)),((150,120),(214,160,90)),
           ((95,140),(200,40,50)),((95,158),(30,90,200)),((38,68),(255,210,0)),((105,245),(240,200,120)),((60,80),(120,200,255)),((105,150-28),(200,40,50))],
 'turtle': [((70,150),(60,170,80)),((60,124),(90,190,90)),((150,124),(90,190,90)),((105,78),(110,200,100)),((105,128),(150,90,40)),((105,153),(170,110,50)),((105,178),(150,90,40)),
            ((60,80),(80,170,240)),((36,234),(255,140,0)),((172,212),(255,200,0)),((80,206),(90,190,90)),((130,206),(90,190,90))],
}[key]
for (x,y),c in fills:
    ImageDraw.floodfill(im,(int(x*s),int(y*s)),c,thresh=60)
im.save(out.replace('.jpg','-flat.png'))
# perspective photo
W,H=1280,960
sc = 3.0  # px per mm in photo approx
quad = [(260,90),(1030,150),(1120,900),(170,860)] if len(sys.argv)<5 else [(470,170),(810,170),(1120,900),(160,900)]
pw,ph = im.size
import numpy as np
def coeffs(dst, srcp):
    A=[];B=[]
    for (x,y),(u,v) in zip(dst,srcp):
        A.append([x,y,1,0,0,0,-u*x,-u*y]);B.append(u)
        A.append([0,0,0,x,y,1,-v*x,-v*y]);B.append(v)
    return np.linalg.solve(np.array(A,float),np.array(B,float)).tolist()
c=coeffs(quad,[(0,0),(pw,0),(pw,ph),(0,ph)])
bg=Image.new('RGB',(W,H),(120,100,80))
warped=im.transform((W,H),Image.PERSPECTIVE,c,Image.BILINEAR,fillcolor=(120,100,80))
# lighting gradient (warm, dimmer one side)
g=Image.linear_gradient('L').resize((W,H)).rotate(90)
arr=np.array(warped).astype(float)
shade=0.65+0.3*(np.array(g).astype(float)/255.0)
arr=arr*shade[...,None]*np.array([1.0,0.95,0.85])
arr+=np.random.normal(0,4,arr.shape)
out_im=Image.fromarray(np.clip(arr,0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8))
out_im.save(out,quality=85)
print('ok',out)
