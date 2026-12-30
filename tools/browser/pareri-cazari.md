# Parerile despre cazarile din Raja Ampat, citite din browser

S-a nascut pe 30 decembrie 2026, cind Mihai a intrebat "ai cautat la comentarii doar
de pe site nu si de pe booking ?" si apoi "de peste tot". Pina atunci tot clasamentul
statea pe parerile de pe site-ul asociatiei, care tine chiar pensiunile alea.

Corpusul si analiza pe zone: `tools/raja-ampat/pareri.js`.
Fisierul: `tools/snapshots/raja-ampat-pareri-toate.json`.

## Booking

**Nu merge cu fetch.** Raspunde `202` cu o pagina goala de 8 KB, fara niciun text de
parere. Se citeste numai din browser.

Si oricum ajuta putin: din cele 133 de cazari citite pe 27 decembrie, **niciuna dintre
pensiunile din top nu e pe Booking** (Yenros, Korain, Junior, Kayafyof, Sawedi, Tanjung
Mansuar, Kordiris, Mandarin). Sint pensiuni de familie, se vind direct. Cu pareri sint
doar patru: Beser Bay 8,4 din 139, Nyandetor 8,1 din 10, Yenanas 8,5 din 4, Yendebabo
7,5 din 4.

## Google Maps

Merge, si e singura sursa adevarata din afara asociatiei pentru pensiunile astea.

Pasii, pentru fiecare loc:

1. `navigate` la `https://www.google.com/maps/search/<numele>+<insula>+Raja+Ampat`
2. asteapta 2 secunde
3. `javascript_tool` cu rutina de mai jos

Prima data pe sesiune apare bannerul de cookie-uri: se apasa **Respinge tot** (butonul
cu textul exact), nu Accepta tot.

```js
await (async()=>{
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  // cautarea poate ramine pe lista de rezultate: intra in primul
  if(!/\/place\//.test(location.href)){
    const a=[...document.querySelectorAll('a[href*="/maps/place/"]')][0];
    if(a){ a.click(); await sleep(4000); }
  }
  // fila de recenzii e un [role="tab"], nu un buton
  let tab=null;
  for(let i=0;i<10 && !tab;i++){
    tab=[...document.querySelectorAll('[role="tab"]')]
      .find(b=>/recenz|review/i.test((b.getAttribute('aria-label')||'')+' '+(b.textContent||'')));
    if(!tab) await sleep(800);
  }
  if(tab) tab.click();
  await sleep(3000);
  const pane=()=>[...document.querySelectorAll('div')]
    .filter(d=>d.scrollHeight>d.clientHeight+200&&d.clientHeight>250)
    .sort((a,b)=>b.scrollHeight-a.scrollHeight)[0];
  for(let i=0;i<22;i++){ const p=pane(); if(p) p.scrollTop=p.scrollHeight; await sleep(650); }
  for(const b of document.querySelectorAll('button')){
    const t=(b.textContent||'').trim().toLowerCase();
    if(t==='mai multe'||t==='more'){ try{b.click()}catch(e){} }
  }
  await sleep(1500);
  const out=[]; const vaz=new Set();
  for(const el of document.querySelectorAll('[data-review-id]')){
    const t=(el.innerText||'').replace(/\s+/g,' ').trim();
    if(t.length<60) continue;
    const k=t.slice(0,80); if(vaz.has(k)) continue; vaz.add(k);
    out.push(t.slice(0,1100));
  }
  return {titlu:document.title, n:out.length, pareri:out};
})()
```

**Ce se stie ca nu merge:**

- `return` la primul nivel nu e permis in `javascript_tool`: totul se invaleste in
  `await (async()=>{ ... })()`.
- Un selector care cauta fila printre `button` nu o gaseste. Fila e `[role="tab"]`.
- Cautarea nu intra totdeauna intr-un loc anume; cind ramine pe lista, pasul 1 de mai
  sus o salveaza.
- Derularea aduce numai 5-10 pareri odata, nu toate. Pentru un semnal pe zone e mai bine
  sa citesti **multe locuri cu citeva pareri** decit un singur loc cu toate.
- Parerile vin traduse in romana, fiindca interfata e in romana. Textul original se vede
  apasind "Vezi continutul original", dar pentru numarat traducerea ajunge.

Rezultatul se scrie intr-un fisier si se baga in corpus:

```
node tools/raja-ampat/pareri.js --adauga <fisier.json>
```

Fiecare parere: `{sursa:'google', cazare, data, nota, text}`. Zona se pune singura,
dupa harta din `pareri.js`.
