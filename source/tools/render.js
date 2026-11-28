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
  await b.close();
})();
