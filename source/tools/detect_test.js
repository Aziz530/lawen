const fs=require('fs'),vm=require('vm');
vm.runInThisContext(fs.readFileSync(__dirname+'/../lib/cv.js','utf8'));
vm.runInThisContext(fs.readFileSync(__dirname+'/../lib/aruco.js','utf8'));
const {execSync}=require('child_process');
const f=process.argv[2], W=+process.argv[3]||640;
const raw=execSync(`python3 -c "
from PIL import Image;import sys
im=Image.open('${f}').convert('RGBA');w=${W};h=round(im.size[1]*w/im.size[0]);im=im.resize((w,h));sys.stdout.buffer.write(im.tobytes())"`,{maxBuffer:1e8});
const h=raw.length/4/W;
const img={width:W,height:h,data:new Uint8ClampedArray(raw)};
const d=new AR.Detector();
let t=Date.now();const m=d.detect(img);console.log('ms',Date.now()-t,'found',m.length);
m.forEach(k=>console.log(k.id,k.corners.map(c=>c.x.toFixed(0)+','+c.y.toFixed(0)).join(' ')));
