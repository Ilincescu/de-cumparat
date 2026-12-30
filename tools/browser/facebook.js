// Pasii c) si f) din prompt-zilnic.txt: cardurile de case si de chirii de pe Marketplace.
// Cautarile ruleaza in alt tab; tab-ul principal sta pe /marketplace/sibiu/, fiindca un tab
// cu o pagina de cautare s-a inchis singur de doua ori (2026-12-26) si a pierdut tot.
//   browser_run_code_unsafe filename tools/browser/facebook.js
//   browser_evaluate "() => window.__fb" filename tools/externe/facebook-raw.json
//   browser_evaluate "() => window.__fc" filename tools/externe/facebook-chirii.json
//   apoi tools/browser/facebook-descrieri.js, de cate ori e nevoie pana da ramase: 0
async (page) => {
  if (!/facebook\.com\/marketplace\/sibiu\/?$/.test(page.url())) await page.goto('https://www.facebook.com/marketplace/sibiu/', { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
  const p = await page.context().newPage();
  const cauta = async (qs, pasi) => {
    const col = {};
    for (const q of qs) {
      await p.goto('https://www.facebook.com/marketplace/sibiu/search/?query=' + encodeURIComponent(q), { waitUntil: 'domcontentloaded', timeout: 45000 }).catch(() => {});
      await p.waitForTimeout(3000);
      let last = -1, same = 0;
      for (let i = 0; i < pasi && same < 4; i++) {
        const got = await p.evaluate(() => [...document.querySelectorAll('a[href*="/marketplace/item/"]')].map(a => ['https://www.facebook.com' + new URL(a.href).pathname, a.innerText]));
        for (const [u, t] of got) if (!col[u]) col[u] = t;
        const n = Object.keys(col).length;
        if (n === last) same++; else { same = 0; last = n; }
        await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await p.waitForTimeout(1500);
      }
    }
    return col;
  };
  const isP = s => /^(\d[\d.,\s]*\s*(RON|lei|€|EUR)|Gratuit|€\s*\d)/i.test(s);
  const carduri = col => Object.entries(col).filter(([, x]) => !/partener/i.test(x)).map(([u, x]) => {
    const l = x.split('\n').map(s => s.trim()).filter(Boolean);
    const t = l.find(s => !isP(s) && !/^Listat/i.test(s)) || '';
    return { l, o: { u, t, p: l.find(isP) || '', loc: l.filter(s => !isP(s) && s !== t && !/^Listat/i.test(s))[0] || '' } };
  });
  const num = s => +(s.replace(/[^\d]/g, '') || 0);

  const c = await cauta(['casa de vanzare'], 45);
  const out = carduri(c).map(x => x.o).filter(x => /sibiu/i.test(x.loc + ' ' + x.t)
    && num(x.p) >= 20000 && num(x.p) <= 400000
    && /\bcas[aăe]\b|vil[aă]|duplex|imobil|locuin/i.test(x.t)
    && !/chiri|structur|modular|din lemn|panouri|combin|^teren|^v[aâ]nd teren|spatiu comercial|apartament decomandat/i.test(x.t));
  await page.evaluate(o => { window.__fb = o; }, { n: out.length, out });

  const f = await cauta(['apartament 2 camere de inchiriat', 'inchiriez apartament 2 camere', 'apartament de inchiriat'], 25);
  const ch = carduri(f).filter(x => x.l.some(s => /sibiu/i.test(s)) && /chiri/i.test(x.o.t) && !/\b[3-5]\s*camere|garsonier/i.test(x.o.t)).map(({ o: { u, t, p } }) => ({ u, t, p }));
  await page.evaluate(o => { window.__fc = o; }, ch);
  const cont = await p.evaluate(() => !!document.querySelector('[aria-label*="Notific"]'));
  await p.close();
  return { cuCont: cont, carduriCase: Object.keys(c).length, case: out.length, carduriChirii: Object.keys(f).length, chirii: ch.length };
}
