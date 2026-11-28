// usage: node render.js outdir
const puppeteer = require('/root/tools/node_modules/puppeteer-core');
const fs = require('fs'), path = require('path');
const L = require('../src/pages.js');
const out = process.argv[2];
const ff = (n,f)=>`@font-face{font-family:'Baloo Bhaijaan 2';font-weight:400 800;src:url(data:font/woff2;base64,${fs.readFileSync('/root/dl/fonts/'+f).toString('base64')}) format('woff2');unicode-range:${n}}`;
const fontCSS = ff('U+0600-06FF,U+FB50-FDFF,U+FE70-FEFC,U+200C-200E','ar.woff2')+ff('U+0000-00FF,U+2000-206F','lat.woff2')+ff('U+0100-02BA','latext.woff2');
(async()=>{
  const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  const p = await b.newPage();
  for (const pg of L.PAGES){
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${fontCSS}@page{size:A4;margin:0}html,body{margin:0}svg{display:block;width:210mm;height:297mm}</style></head><body>${L.pageSVG(pg)}</body></html>`;
    await p.setContent(html,{waitUntil:'load'}); await p.evaluateHandle('document.fonts.ready');
    await p.pdf({path:path.join(out,`lawwen-${pg.key}.pdf`),width:'210mm',height:'297mm',printBackground:true});
    await p.setViewport({width:794,height:1123,deviceScaleFactor:3.125}); // ~300dpi A4 = 2481x3509
    await p.screenshot({path:path.join(out,`lawwen-${pg.key}.png`),clip:{x:0,y:0,width:794,height:1123}});
  }
  // booklet: cover + all pages
  const cover = `<section class="cover"><div class="arch"><div class="logo">لوّن</div><div class="lat">Lawwen</div></div>
    <h1>كرّاس التلوين السحري</h1><h2>Mon cahier de coloriage magique</h2>
    <ol><li><bdi dir=rtl><b>لوّن الصفحة</b></bdi> · <bdi>Colorie la page</bdi></li><li><bdi dir=rtl><b>افتح التطبيق ووجّه الكاميرا</b></bdi> · <bdi>Ouvre l’appli et vise la page</bdi></li><li><bdi dir=rtl><b>شوف رسمتك تتحرّك!</b></bdi> · <bdi>Regarde ton dessin bouger !</bdi></li></ol>
    <p class="url">aziz530.github.io/lawen</p>
    <div class="list">${L.PAGES.map((p,i)=>`<span>${i+1}. <bdi>${p.title.ar}</bdi> · <bdi dir=ltr>${p.title.fr}</bdi></span>`).join('')}</div>
    <p class="note"><bdi dir=rtl>لا تلوّن المربّعات السوداء في الزوايا</bdi> · <bdi>Ne colorie pas les carrés noirs des coins</bdi><br><bdi>Imprimer à 100 % (taille réelle)</bdi> · <bdi dir=rtl>اطبع بالحجم الحقيقي (100%)</bdi></p></section>`;
  const css = `${fontCSS}@page{size:A4;margin:0}html,body{margin:0;font-family:'Baloo Bhaijaan 2',sans-serif}svg{display:block;width:210mm;height:297mm;page-break-after:always}
    .cover{width:210mm;height:297mm;box-sizing:border-box;padding:22mm 18mm;text-align:center;page-break-after:always;color:#10233a}
    .arch{width:70mm;height:84mm;margin:0 auto 10mm;border:3mm solid #0b5cad;border-bottom:0;border-radius:35mm 35mm 0 0;display:flex;flex-direction:column;justify-content:center}
    .logo{font-size:30mm;font-weight:800;line-height:1;color:#0b5cad}.lat{font-size:10mm;font-weight:800;color:#d6246e}
    h1{font-size:12mm;margin:0;line-height:1.2}h2{font-size:8mm;margin:0 0 8mm;font-weight:800;color:#0b5cad}
    ol{list-style:none;padding:0;margin:0 0 6mm;font-size:5mm;line-height:1.7}.url{font-size:6mm;font-weight:800;color:#d6246e;margin:0 0 6mm}
    .list{display:grid;grid-template-columns:1fr 1fr;gap:1.5mm 6mm;font-size:3.8mm;text-align:start;direction:rtl;margin-bottom:8mm}.note{font-size:3.6mm;color:#4b5a6b}`;
  await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${cover}${L.PAGES.map(pg=>L.pageSVG(pg)).join('')}</body></html>`,{waitUntil:'load'});
  await p.evaluateHandle('document.fonts.ready');
  await p.pdf({path:path.join(out,'lawwen-cahier.pdf'),width:'210mm',height:'297mm',printBackground:true});
  await p.setViewport({width:794,height:1123,deviceScaleFactor:1});
  await p.screenshot({path:'/tmp/cover.png',clip:{x:0,y:0,width:794,height:1123}});
  await b.close();
})();
