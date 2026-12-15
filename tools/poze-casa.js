// Descarca TOATE pozele unui anunt Storia intr-un dosar.
//
//   node tools/poze-casa.js <url-anunt-storia> <dosar-destinatie> [prefix]
//
// Nascut din: Mihai, 2026-12-15: "nu ai strans intr-un singur loc toate pozele de la
// anunturi?" arhiva.js pastreaza doar 8 poze pe anunt (ca sa nu umfle git-ul), iar casa
// de pe Olteului avea doar pozele interioare din anuntul MAAC. Dosarul asta e pentru
// luat poze si dat unui generator de imagini, nu pentru git.

const fs = require('fs');
const path = require('path');

const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' };

async function fisa(url) {
  const h = await fetch(url, { headers: UA });
  if (!h.ok) throw new Error('pagina ' + h.status);
  const m = (await h.text()).match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error('fara __NEXT_DATA__');
  return (JSON.parse(m[1]).props.pageProps || {}).ad || null;
}

(async () => {
  const [url, dest, prefix = 'poza'] = process.argv.slice(2);
  if (!url || !dest) { console.log('folosire: node tools/poze-casa.js <url> <dosar> [prefix]'); process.exit(1); }
  const ad = await fisa(url);
  if (!ad) throw new Error('anuntul nu are fisa');
  const imagini = (ad.images || []).map(i => i.large || i.medium || i.small || i.url).filter(Boolean);
  fs.mkdirSync(dest, { recursive: true });
  let ok = 0;
  for (let k = 0; k < imagini.length; k++) {
    const r = await fetch(imagini[k], { headers: UA }).catch(() => null);
    if (!r || !r.ok) { console.log('  esuat', k + 1); continue; }
    const f = path.join(dest, `${prefix}-${String(k + 1).padStart(2, '0')}.jpg`);
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
    ok++;
    await new Promise(z => setTimeout(z, 150));
  }
  console.log(`${ok} din ${imagini.length} poze in ${dest} (${ad.title || ''})`);
})().catch(e => { console.error('eroare:', e.message); process.exit(1); });
