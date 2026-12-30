async (page) => {
  // Pasul g) din prompt-zilnic.txt: grupul de case Sibiu, pagina "Listari case Sibiu" plus cautarea pe cartiere.
  const G = 'https://www.facebook.com/groups/673147667311690/';
  const tinte = [G + 'user/61565829146479/'].concat(['gusterita', 'turnisor', 'tiglari', 'lupeni', 'terezian', 'lazaret', 'arhitectilor'].map(q => G + 'search/?q=' + q));
  const done = await page.evaluate(() => (window.__fg = window.__fg || { posts: {}, gata: [] }).gata);
  const t0 = Date.now();
  for (const url of tinte) {
    if (done.includes(url)) continue;
    if (Date.now() - t0 > 170000) break;
    const p = await page.context().newPage();
    const posts = {};
    try {
      await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await p.waitForTimeout(4000);
      let last = -1, same = 0;
      for (let i = 0; i < 60 && same < 4; i++) {
        const got = await p.evaluate(() => {
          // "Vezi mai mult" doar pe butoanele fara link sau video in jur (un reel a schimbat pagina, 2026-12-26)
          for (const b of document.querySelectorAll('[role="button"]')) {
            if (!/^(Vezi mai mult|See more)$/.test(b.innerText.trim())) continue;
            const art = b.closest('[role="article"], [aria-posinset]') || b.parentElement;
            if (b.closest('a[href]') || (art && art.querySelector('video'))) continue;
            try { b.click(); } catch (e) {}
          }
          const r = [];
          for (const a of document.querySelectorAll('[role="article"], [aria-posinset]')) {
            const txt = a.innerText.split('\n').map(s => s.trim()).filter(s => s && s !== 'Facebook').join('\n');
            if (txt.length < 80) continue;
            const l = [...a.querySelectorAll('a[href*="/posts/"], a[href*="/permalink/"], a[href*="multi_permalinks"]')].map(x => x.href.split('?')[0])[0] || null;
            r.push([txt, l]);
          }
          return r;
        });
        for (const [txt, l] of got) { const k = txt.slice(0, 300); if (!posts[k] || txt.length > posts[k].txt.length) posts[k] = { txt, l }; }
        const n = Object.keys(posts).length;
        // Gata doar cand sunt la capatul paginii: un lot de postari are si ~9.000 px, iar patru
        // derulari fara postari noi opreau lista la 20 din 107 (2026-12-30)
        const capat = await p.evaluate(() => window.scrollY + window.innerHeight > document.body.scrollHeight - 50);
        if (n === last && capat) same++; else same = 0;
        last = n;
        await p.evaluate(() => window.scrollBy(0, 2500));
        await p.waitForTimeout(1800);
      }
    } catch (e) {}
    await p.close().catch(() => {});
    await page.evaluate(([url, posts]) => { Object.assign(window.__fg.posts, posts); window.__fg.gata.push(url); window.__fg[url] = Object.keys(posts).length; }, [url, posts]);
  }
  return await page.evaluate(() => ({ gata: window.__fg.gata.length, posts: Object.keys(window.__fg.posts).length }));
}
