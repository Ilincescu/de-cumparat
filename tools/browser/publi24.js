// Rezerva pentru publi24, cand update.js scrie "publi24: EROARE ... 403" (2026-12-31: 403 la
// cereri directe, dar pagina merge din browser). Aceleasi campuri ca publi24() din surse-case.js.
//   browser_run_code_unsafe filename tools/browser/publi24.js
//   browser_evaluate "() => window.__p24" filename tools/externe/publi24-raw.json
//   node tools/surse-case.js fisier tools/externe/publi24-raw.json --scrie
async (page) => {
  const B = 'https://www.romimo.ro/case/vanzare/sibiu/sibiu/';
  if (!page.url().startsWith(B)) await page.goto(B, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
  return await page.evaluate(async B => {
    const out = []; let stop = 'limita', p = 1;
    const text = s => new DOMParser().parseFromString(s || '', 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
    for (; p <= 20; p++) {
      const r = await fetch(B + (p > 1 ? '?pag=' + p : ''));
      if (!r.ok) { stop = r.status + ' la pagina ' + p; break; }
      const m = (await r.text()).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      const l = m ? JSON.parse(m[1].replace(/[\u0000-\u001f]+/g, ' ')).itemListElement || [] : [];
      const noi = l.filter(x => x.url && !out.some(y => y.url.endsWith(x.url)));
      if (!noi.length) { stop = 'fara noi la pagina ' + p; break; }
      for (const x of noi) {
        const o = x.offers || {};
        out.push({ src: 'publi24', titlu: text(x.name), descriere: text(x.description), pret: o.priceCurrency === 'EUR' ? Math.round(+o.price) : null, url: 'https://www.publi24.ro/' + String(x.url).replace(/^\//, '') });
      }
    }
    window.__p24 = { n: out.length, out };
    return { n: out.length, stop, faraPret: out.filter(x => !x.pret).length };
  }, B);
}
