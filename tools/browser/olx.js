// Pasii a) si d) din prompt-zilnic.txt, dintr-o bucata. Scris 2026-12-30: acelasi cod
// fusese retastat in fiecare sesiune zilnica.
//   browser_run_code_unsafe filename tools/browser/olx.js
//   browser_evaluate "() => window.__olx" filename tools/externe/olx-raw.json
//   browser_evaluate "() => window.__oc"  filename tools/externe/olx-chirii.json
async (page) => {
  const CASE = 'https://www.olx.ro/imobiliare/case-de-vanzare/sibiu/?currency=EUR&search%5Bfilter_float_price%3Ato%5D=250000';
  const CHIRII = 'https://www.olx.ro/imobiliare/apartamente-garsoniere-de-inchiriat/2-camere/sibiu/?currency=EUR';
  if (!page.url().startsWith('https://www.olx.ro/')) await page.goto(CASE, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
  return await page.evaluate(async ([CASE, CHIRII]) => {
    const cut = s => (s || '').split('.css-')[0].trim();
    const doc = async u => new DOMParser().parseFromString(await (await fetch(u)).text(), 'text/html');
    const citeste = async base => {
      const seen = new Map(); let goale = 0, fara = 0, sig1 = null, pagini = 0, stop = 'limita';
      for (let pg = 1; pg < 40; pg++) {
        let cards = [];
        for (let t = 0; t < 3; t++) {
          cards = [...(await doc(base + '&page=' + pg)).querySelectorAll('[data-cy="l-card"]')];
          if (cards.length) break;
          await new Promise(r => setTimeout(r, 1500));
        }
        pagini = pg;
        if (!cards.length) { if (++goale >= 2) { stop = '2 pagini goale'; break; } continue; }
        goale = 0;
        const s = cards.map(c => c.querySelector('a[href]')?.getAttribute('href')).join('|');
        if (pg === 1) sig1 = s; else if (s === sig1) { stop = 'iar pagina 1'; break; }
        let nou = 0;
        for (const c of cards) {
          const a = [...c.querySelectorAll('a[href]')].find(x => x.getAttribute('href').includes('/d/oferta/'));
          if (!a) continue;
          const u = new URL(a.getAttribute('href'), location.origin).href.split('?')[0].split('#')[0];
          if (seen.has(u)) continue;
          nou++;
          const ld = (c.querySelector('[data-testid="location-date"]')?.textContent || '').trim();
          seen.set(u, { u, t: (c.querySelector('h4,h6')?.textContent || a.textContent).trim(), p: cut(c.querySelector('[data-testid="ad-price"]')?.textContent), ld });
        }
        if (nou) fara = 0; else if (++fara >= 4) { stop = '4 pagini fara noi'; break; }
      }
      return { l: [...seen.values()], pagini, stop };
    };
    const pe6 = async (l, f) => { for (let i = 0; i < l.length; i += 6) await Promise.all(l.slice(i, i + 6).map(o => f(o).catch(e => { o.err = String(e); }))); };

    const a = await citeste(CASE);
    const out = a.l.map(({ ld, ...o }) => ({ ...o, loc: ld.split(' - ')[0].trim() }));
    await pe6(out, async o => {
      const d = await doc(o.u);
      o.desc = (d.querySelector('[data-cy="ad_description"]')?.textContent || '').trim();
      o.params = [...d.querySelectorAll('[data-testid="ad-parameters-container"] p')].map(p => p.textContent.trim());
    });
    window.__olx = { n: out.length, out };

    const b = await citeste(CHIRII);
    await pe6(b.l, async o => {
      const d = await doc(o.u);
      const m = [...d.querySelectorAll('[data-testid="ad-parameters-container"] p')].map(p => p.textContent).join(' ').match(/Suprafa[tț][aă] util[aă]:\s*(\d+)/i);
      o.mp = m ? m[1] : null;
      o.z = (o.t + ' ' + (d.querySelector('[data-cy="ad_description"]')?.textContent || '').trim()).slice(0, o.t.length + 401);
    });
    window.__oc = b.l;
    const nr = (l, f) => l.filter(f).length;
    return {
      case: { n: out.length, pagini: a.pagini, stop: a.stop, faraPret: nr(out, x => !/\d/.test(x.p)), faraDesc: nr(out, x => !x.desc) },
      chirii: { n: b.l.length, pagini: b.pagini, stop: b.stop, faraPret: nr(b.l, x => !/\d/.test(x.p)), faraMp: nr(b.l, x => !x.mp), erori: nr(b.l, x => x.err) },
    };
  }, [CASE, CHIRII]);
}
