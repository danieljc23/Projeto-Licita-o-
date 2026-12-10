const {chromium}=require('playwright');
(async()=>{const [id,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:2});
p.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));
await p.goto(`http://127.0.0.1:5173/fx?v=${id}&cover=1`,{waitUntil:'networkidle',timeout:120000});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
await p.locator('#stage').screenshot({path:out.replace(/\.jpg$/,'.png')});await b.close();})();
