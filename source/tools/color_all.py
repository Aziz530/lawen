# Simulate a kid coloring every page: flood-fill each body part and the sky, then photograph it.
import json, subprocess, random, sys
from PIL import Image, ImageDraw
pages = json.loads(subprocess.check_output(['node','-e',"const L=require('./src/pages.js');console.log(JSON.stringify(L.PAGES.map(p=>({key:p.key,parts:p.parts}))))"]))
pal=[(230,60,60),(250,170,40),(250,220,60),(80,180,90),(60,140,230),(150,90,200),(240,120,170),(170,110,60)]
random.seed(3)
for p in pages:
    im=Image.open('dist/pages/lawwen-%s.png'%p['key']).convert('RGB'); s=im.size[0]/210
    ImageDraw.floodfill(im,(int(16*s),int(46*s)),(140,200,245),thresh=60)
    for q in p['parts']:
        x,y=int(q['cx']*s),int(q['cy']*s)
        if im.getpixel((x,y))[0]>200 and im.getpixel((x,y))[1]>200 and im.getpixel((x,y))[2]>200:
            ImageDraw.floodfill(im,(x,y),random.choice(pal),thresh=60)
    im.save('test/%s-flat.png'%p['key'])
    subprocess.check_call(['python3','tools/cam_photo.py','test/%s-flat.png'%p['key'],'test/%s-cam.jpg'%p['key'],str(random.choice([45,55,65])),str(random.choice([400,450,500]))])
