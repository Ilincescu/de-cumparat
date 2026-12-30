// Descrierile anunturilor din window.__fb si window.__fc (puse de facebook.js), in loturi de
// ~3 minute, cate 3 taburi odata (unul singur: 15 anunturi pe lot, 2026-12-30); se ruleaza
// iar pana intoarce ramase: 0. Dupa fiecare lot salveaza din nou window.__fb si window.__fc
// cu browser_evaluate (facebook-raw.json, facebook-chirii.json).
async (page) => {
  const lista = await page.evaluate(() => {
    // Casele din comune nu trec filtrele, deci nu merita ~7 s fiecare
    const comuna = /t[aă]lmaciu|[sș]elimb|[sș]ur[aă] m|cristian|cisn[aă]di|daia|mohu|mandra|slimnic|r[aă]sinari|30 km|la tara/i;
    return window.__fb.out.filter(x => !comuna.test(x.t)).concat(window.__fc).filter(x => x.desc == null).map(x => x.u);
  });
  const t0 = Date.now(); let facute = 0, goale = 0;
  const una = async u => {
    const p = await page.context().newPage();
    let d = '';
    try {
      await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await p.waitForTimeout(2500);
      const b = p.getByRole('button', { name: /Vezi mai mult|Mai mult|See more/ }).first();
      if (await b.count()) { await b.click({ timeout: 3000 }).catch(() => {}); await p.waitForTimeout(500); }
      let txt = await p.evaluate(() => document.body.innerText);
      const sf = txt.search(/Detaliile v[aâ]nz[aă]torului|Informa[tț]ii despre v[aâ]nz[aă]tor/);
      if (sf > 0) txt = txt.slice(0, sf);
      let i = txt.lastIndexOf('Descriere');
      if (i < 0) i = txt.indexOf('Detalii');
      if (i >= 0) d = txt.slice(i).trim();
    } catch (e) { /* ramane gol */ }
    await p.close().catch(() => {});
    facute++; if (!d) goale++;
    await page.evaluate(([u, d]) => { for (const x of window.__fb.out.concat(window.__fc)) if (x.u === u) x.desc = d; }, [u, d]);
  };
  const coada = lista.slice();
  await Promise.all([1, 2, 3].map(async () => { while (coada.length && Date.now() - t0 < 180000) await una(coada.shift()); }));
  return { facute, goale, ramase: lista.length - facute };
}
