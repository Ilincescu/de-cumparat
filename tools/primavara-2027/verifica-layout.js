// Verifica ca pagina primavara-2027.html nu depaseste latimea ecranului (390 si 1024 px)
// si ca fiecare link din meniu duce la o sectiune existenta.
// Rulare din radacina repo-ului: node tools/primavara-2027/verifica-layout.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const url = 'file://' + path.resolve('primavara-2027.html');
  for (const w of [390, 1024]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    await p.goto(url);
    const r = await p.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
      navOk: [...document.querySelectorAll('nav a')].every(a => document.querySelector(a.getAttribute('href'))),
    }));
    console.log(w, JSON.stringify(r));
  }
  await b.close();
})();
