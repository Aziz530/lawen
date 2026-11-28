const puppeteer = require('/root/tools/node_modules/puppeteer-core');
const fs=require('fs');
(async()=>{
  const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p = await b.newPage();
  p.on('console',m=>console.log('console:',m.type(),m.text()));
  p.on('pageerror',e=>console.log('PAGEERROR',e.message));
  await p.setViewport({width:400,height:820,deviceScaleFactor:2,isMobile:true,hasTouch:true});
  await p.goto('file://'+__dirname+'/../dist/index.html');
  await new Promise(r=>setTimeout(r,800));
  await p.screenshot({path:'/tmp/home-ar.png',fullPage:true});
  await p.click('#langBtn'); await new Promise(r=>setTimeout(r,300));
  await p.screenshot({path:'/tmp/home-fr.png'});
  await p.setViewport({width:1280,height:960,deviceScaleFactor:1}); await p.goto('file://'+__dirname+'/../dist/index.html'); await new Promise(r=>setTimeout(r,500));
  for (const k of ['camel','turtle','fennec','flamingo','cat','goldfinch','hedgehog','fish','boat','olive']){
    const data='data:image/jpeg;base64,'+fs.readFileSync(__dirname+`/../test/${k}-cam.jpg`).toString('base64');
    await p.evaluate(async(d)=>{const im=new Image();im.src=d;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);window.__lawwen.runPhotoFromCanvas(c);},data);
    await new Promise(r=>setTimeout(r,1500));
    const st=await p.evaluate(()=>({active:window.__lawwen.S.active,shown:window.__lawwen.S.shown,n:window.__lawwen.S.nMarkers}));
    console.log(k,JSON.stringify(st));
    await p.screenshot({path:`/tmp/ar-${k}.png`});
  }
  await b.close();
})();
