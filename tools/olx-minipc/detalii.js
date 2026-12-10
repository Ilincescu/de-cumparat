// Mini PC pentru televizor si server: pasul 2, citirea anunturilor.
//
//   node tools/olx-minipc/detalii.js   citeste links.json, scrie det.json
//
// Deschide fiecare anunt cu pret <= 1200 lei care arata a mini PC si ia descrierea,
// parametrii (Firma / Persoana fizica), data si vanzatorul. Filtrarea pe procesor, RAM
// si SSD s-a facut citind descrierile, nu automat: vezi criteriile in docs/mini-pc-tv-server.md
const {chromium}=require('playwright');const fs=require('fs');
const l=require('./links.json');
const c=Object.entries(l).filter(([k,v])=>{const m=v.match(/([\d ]+) lei/);const pr=m?+m[1].replace(/\s/g,''):null;
 return pr!==null&&pr<=1200&&/mini|tiny|micro|m7\d0|m9\d0|m70|elitedesk|prodesk|optiplex|n100|n150|n95|nuc|thinkcentre|usff|desktop mini|dm\b/i.test(v)&&!/cump[aă]r|carcas|rx |rtx/i.test(v)}).map(x=>x[0]);
console.log(c.length);
(async()=>{
const b=await chromium.launch();
const ctx=await b.newContext({locale:'ro-RO',userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36'});
const out={};
async function w(urls){const p=await ctx.newPage();
 for(const u of urls){try{await p.goto(u,{waitUntil:'domcontentloaded',timeout:40000});await p.waitForTimeout(1500);
  out[u]=await p.evaluate(()=>{const g=s=>{const e=document.querySelector(s);return e?e.innerText:''};
   return {title:g('[data-cy="ad_title"]'),price:g('[data-testid="ad-price-container"]'),desc:g('[data-cy="ad_description"]'),params:g('[data-testid="ad-parameters-container"]')||g('ul.css-rn93um'),date:g('[data-cy="ad-posted-at"]'),seller:g('[data-testid="user-profile-link"]')||g('[data-cy="seller_card"]'),loc:g('[data-testid="map-aside-section"]').slice(0,100),body:document.body.innerText.length}});
 }catch(e){out[u]={err:e.message.slice(0,60)}}}await p.close()}
const n=4;await Promise.all(Array.from({length:n},(_,i)=>w(c.filter((_,j)=>j%n==i))));
fs.writeFileSync('det.json',JSON.stringify(out,null,1));console.log(Object.keys(out).length);await b.close()})();
