// Mini PC pentru televizor (filme 4K) si server acasa: pasul 1, cautarea.
//
//   node tools/olx-minipc/cauta.js     scrie links.json in folderul curent
//
// Rulat odata pe 2026-11-22. Cauta pe OLX (sisteme PC) 9 interogari, primele 2 pagini,
// si pastreaza doar linkurile /d/oferta/. OLX da 403 la curl, deci Playwright.
// Dupa el: tools/olx-minipc/detalii.js. Rezultatul si criteriile: docs/mini-pc-tv-server.md
const {chromium}=require('playwright');
const fs=require('fs');
(async()=>{
const b=await chromium.launch();
const ctx=await b.newContext({locale:'ro-RO',userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'});
const p=await ctx.newPage();
const qs=["lenovo tiny","m720q","m920q","m70q","elitedesk mini","prodesk mini","optiplex micro","mini pc n100","mini pc n150"];
const links={};
for(const q of qs){
 for(const pg of [1,2]){
  const u=`https://www.olx.ro/electronice-si-electrocasnice/laptop-calculator-gaming/sisteme-pc-si-gaming/q-${encodeURIComponent(q).replace(/%20/g,'-')}/?page=${pg}`;
  try{
   await p.goto(u,{waitUntil:'domcontentloaded',timeout:45000});
   await p.waitForTimeout(2500);
   const r=await p.$$eval('[data-cy="l-card"]',cs=>cs.map(c=>{const a=c.querySelector('a');return {h:a&&a.href.split('?')[0],t:c.innerText.replace(/\n+/g,' | ').slice(0,200)}}));
   console.log(q,pg,r.length);
   for(const x of r) if(x.h&&x.h.includes('/d/oferta/')) links[x.h]=x.t;
  }catch(e){console.log(q,pg,'ERR',e.message.slice(0,80))}
 }
}
fs.writeFileSync('links.json',JSON.stringify(links,null,1));
console.log(Object.keys(links).length);
await b.close();
})();
