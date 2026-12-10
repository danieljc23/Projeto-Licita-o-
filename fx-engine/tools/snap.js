// node snap.js <id> <ms,ms,...> <outprefix>
const {chromium}=require('playwright');
(async()=>{const [id,list,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text().slice(0,300))});p.on('pageerror',e=>console.log('PAGEERR',e.message.slice(0,300)));
await p.goto(`http://127.0.0.1:5173/fx?v=${id}`,{waitUntil:'networkidle',timeout:120000});
await p.waitForFunction(()=>window.__fx&&window.__fx.ready,null,{timeout:60000});await p.evaluate(()=>document.fonts.ready);
console.log('total',await p.evaluate(()=>window.__fx.total));
for(const ms of list.split(',').map(Number)){await p.evaluate(m=>window.__fx.seek(m),ms);await p.locator('#stage').screenshot({path:`${out}_${ms}.png`});}
await b.close();})();
