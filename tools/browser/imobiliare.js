// Pasii e) si b) din prompt-zilnic.txt, in ordinea asta (limita de cereri e pe toata sesiunea).
//   browser_run_code_unsafe filename tools/browser/imobiliare.js
//   browser_evaluate "() => window.__ic" filename tools/externe/imobiliare-chirii.json
//   browser_evaluate "() => window.__im" filename tools/externe/imobiliare-raw.json
// HTML-ul paginilor ramane in window.__html, deci o reluare nu cere iar ce s-a citit.
async (page) => {
  const CASE = '/vanzare-case-vile/judetul-sibiu/sibiu';
  const CHIRII = '/inchirieri-apartamente/judetul-sibiu/sibiu?rooms=2';
  if (!page.url().startsWith('https://www.imobiliare.ro/')) {
    await page.goto('https://www.imobiliare.ro' + CASE, { waitUntil: 'domcontentloaded', timeout: 60000 }).catch(() => {});
    await page.waitForTimeout(2000);
  }
  return await page.evaluate(async ([CASE, CHIRII]) => {
    const H = window.__html = window.__html || {};
    // innerText e gol pe un document din DOMParser: liniile se iau din nodurile de text
    const linii = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); const r = []; let n; while ((n = w.nextNode())) { const s = n.textContent.trim(); if (s) r.push(s); } return r; };
    const citeste = async (baza, rand) => {
      const seen = new Map(); let pg = 1, stop = 'limita', gata = false, total = 0;
      for (; pg < 60; pg++) {
        const url = baza + (pg > 1 ? (baza.includes('?') ? '&' : '?') + 'page=' + pg : '');
        if (!H[url]) {
          const r = await fetch(url);
          if (r.status !== 200) { stop = r.status + ' la pagina ' + pg; gata = r.status === 404; break; }
          H[url] = await r.text();
        }
        const d = new DOMParser().parseFromString(H[url], 'text/html');
        if (pg === 1) total = +(d.title.match(/(\d[\d.]*)\s+anun/)?.[1] || '0').replace(/\./g, '');
        let nou = 0;
        for (const a of d.querySelectorAll('article')) {
          const href = a.querySelector('a[href*="/oferta/"]')?.getAttribute('href'); if (!href) continue;
          const u = new URL(href, location.origin).href.split('?')[0];
          if (seen.has(u)) continue;
          nou++; seen.set(u, rand(u, linii(a)));
        }
        if (!nou) { stop = 'fara noi la pagina ' + pg; break; }
      }
      return { l: [...seen.values()], stop, gata, total };
    };
    const nr = (l, f) => l.filter(f).length;

    const e = await citeste(CHIRII, (u, l) => {
      const il = l.findIndex(x => /^\/\s*lun/i.test(x));
      const pm = (il > 0 ? l[il - 1] : '').match(/^(\d{1,3}(?:\.\d{3})*)\s*€$/);
      const mp = l.find(x => /^\d+(?:[.,]\d+)?\s*mp$/.test(x));
      return { u, t: l[0], p: pm ? +pm[1].replace(/\./g, '') : null, mp: mp ? String(parseInt(mp)) : null,
        desc: (il > 0 ? l[il + 1] : '') + ' | ' + u.split('/oferta/')[1].replace(/-/g, ' ') + ' | ' + l.join(' ') };
    });
    window.__ic = e.l;

    const b = await citeste(CASE, (u, l) => {
      const ip = l.findIndex((x, i) => i > 0 && /^\d{1,3}(\.\d{3})*\s*€$/.test(x));
      const dupa = ip > 0 ? l.slice(ip + 1, ip + 8) : [];
      const cam = dupa.find(x => /^\d+\s+camer/.test(x)), mp = dupa.find(x => /^\d+(?:[.,]\d+)?\s*mp$/.test(x));
      return { u, t: l[0], p: ip > 0 ? l[ip] : '', camere: cam ? parseInt(cam) : null, mp: mp ? parseInt(mp) : null, desc: l.join(' ') };
    });
    const num = p => +(p.replace(/[^\d]/g, '') || 0);
    const out = b.l.filter(x => num(x.p) > 0 && num(x.p) <= 250000);
    window.__im = { n: out.length, out, toate: b.l.map(x => x.u), total: b.total, complet: b.gata && b.l.length === b.total };
    return {
      chirii: { n: e.l.length, total: e.total, stop: e.stop, faraPret: nr(e.l, x => !x.p), faraMp: nr(e.l, x => !x.mp) },
      case: { toate: b.l.length, total: b.total, stop: b.stop, complet: window.__im.complet, pana250: out.length, faraPret: nr(b.l, x => !x.p), faraMp: nr(out, x => !x.mp) },
    };
  }, [CASE, CHIRII]);
}
