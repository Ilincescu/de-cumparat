// Cauta case de vanzare in Selimbar (comuna de langa Sibiu) pe sursele care raspund
// fara browser: Storia, OLX si Lajumate.
//
//   node tools/selimbar.js                 arata ce trece de filtre
//   node tools/selimbar.js --scrie         salveaza si snapshotul brut in tools/snapshots/
//   node tools/selimbar.js --pret 250000   alt plafon (implicit 235.000 EUR)
//
// Mihai, 2026-12-14: "vreau sa continui sa cauti pentru selimbar din toate
// sursele". Selimbarul NU e in criterii (REGULI.md: "in orasul Sibiu"), iar
// tools/scan.js il scoate prin IN_AFARA. Scriptul asta e deci separat de top:
// nu scrie in date.json si nu schimba nimic pe pagina.
//
// Ce NU acopera: imobiliare.ro, Publi24 si Facebook dau 403 sau cer login la un
// GET si se citesc cu browserul (vezi tools/prompt-zilnic.txt); agentiile au
// site propriu. Un rezultat gol de aici nu inseamna ca nu exista nimic.
//
// Filtrele sunt aceleasi ca la restul proiectului (tools/azi.js, tools/cladire-comuna.js):
// duplex/triplex/insiruit, demisol, cladire comuna, 70-160 mp utili.
// Atentie: "zidarie dubla intre case" (case lipite, fara cuvantul duplex) nu e
// prinsa de regex; se citeste descrierea la fiecare candidat.

const fs = require('fs');
const path = require('path');
const { CLADIRE_COMUNA } = require('./cladire-comuna');

const R = path.join(__dirname, '..');
const SCRIE = process.argv.includes('--scrie');
const PRET = Number((process.argv[process.argv.indexOf('--pret') + 1]) || 235000) || 235000;
const AZI = new Date().toISOString().slice(0, 10);
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'Accept': 'text/html', 'Accept-Language': 'ro-RO,ro;q=0.9' };

const CORPURI = /2 corpuri|dou[aă] corpuri|duplex|triplex|cvadruplex|quadruplex|garsonier|[iî]n[sș]iruit|dou[aă]\s+apartamente|2\s+apartamente|multifamilial|dou[aă]\s+locuin[tț]e|2\s+locuin[tț]e|dou[aă]\s+unit[aă][tț]i|\b(2|dou[aă])\s+case\b/i;
const DEMISOL = /(?<!(f[aă]r[aă]|nu\s+are)\s+)demisol|\bD\s*\+\s*P\b/i;
const fara = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const curat = s => String(s || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

// --- Storia: cautarea pe tot judetul, filtrata pe Selimbar -------------------
async function storia() {
  const b = JSON.parse(fs.readFileSync(path.join(__dirname, 'storia-build.json'), 'utf8')).buildId;
  const out = [];
  for (let p = 1; p <= 10; p++) {
    const u = `https://www.storia.ro/_next/data/${b}/ro/rezultate/vanzare/casa/sibiu/sibiu.json?priceMax=${PRET + 65000}&by=LATEST&direction=DESC&page=${p}`
      + '&searchingCriteria=vanzare&searchingCriteria=casa&searchingCriteria=sibiu&searchingCriteria=sibiu';
    const r = await fetch(u, { headers: { 'User-Agent': UA['User-Agent'] } });
    if (r.status === 404) throw new Error('Storia: buildId expirat, vezi tools/storia-api.js');
    if (!r.ok) break;
    const j = await r.json();
    const it = (((j.pageProps || {}).data || {}).searchAds || {}).items || [];
    if (!it.length) break;
    for (const x of it) {
      const loc = (x.location && x.location.address) || {};
      const rev = ((x.location || {}).reverseGeocoding || {}).locations || [];
      if (!/selimbar/.test(fara(x.title) + ' ' + fara(loc.city && loc.city.name) + ' ' + rev.map(l => fara(l.name)).join(' '))) continue;
      out.push({
        sursa: 'storia', id: x.id, titlu: x.title, pret: x.totalPrice && x.totalPrice.value, moneda: 'EUR',
        mpu: x.areaInSquareMeters || null, agentie: x.agency && x.agency.name, creat: (x.dateCreated || '').slice(0, 10),
        url: 'https://www.storia.ro/ro/oferta/' + x.slug, desc: '',
      });
    }
  }
  return out;
}

// --- OLX: starea paginii e in HTML, fara browser ----------------------------
async function olx() {
  const toate = new Map();
  for (let p = 1; p <= 12; p++) {
    const r = await fetch('https://www.olx.ro/imobiliare/case-de-vanzare/selimbar/' + (p > 1 ? '?page=' + p : ''), { headers: UA });
    if (!r.ok) break;
    const h = await r.text();
    const m = h.match(/window\.__PRERENDERED_STATE__\s*=\s*"((?:\\.|[^"\\])*)"/);
    if (!m) break;
    const ads = JSON.parse(JSON.parse('"' + m[1] + '"')).listing.listing.ads || [];
    let noi = 0;
    ads.forEach(a => { if (!toate.has(a.id)) { toate.set(a.id, a); noi++; } });
    if (!noi) break;                   // dupa ultima pagina OLX repeta prima
  }
  return [...toate.values()].map(a => {
    const pr = a.price && a.price.regularPrice;
    const par = Object.fromEntries((a.params || []).map(x => [x.key, x.normalizedValue || x.value]));
    return {
      sursa: 'olx', id: String(a.id), titlu: a.title, pret: pr && pr.value, moneda: pr && pr.currencyCode,
      mpu: par.m ? Number(par.m) : null, agentie: a.isBusiness ? (a.user && a.user.name) : null, privat: !a.isBusiness,
      creat: (a.createdTime || '').slice(0, 10), reimprospatat: (a.lastRefreshTime || '').slice(0, 10),
      url: a.url, desc: curat(a.description),
    };
  });
}

// --- Lajumate: __NEXT_DATA__, filtrat pe Selimbar ----------------------------
async function lajumate() {
  const toate = new Map();
  for (let p = 1; p <= 40; p++) {
    const r = await fetch('https://lajumate.ro/anunturi/imobiliare/case-vile-de-vanzare/in/sibiu' + (p > 1 ? '?page=' + p : ''), { headers: UA });
    if (!r.ok) break;
    const nd = (await r.text()).match(/__NEXT_DATA__[^>]*>([^<]+)</);
    if (!nd) break;
    const ads = JSON.parse(nd[1]).props.pageProps.adsServer || [];
    let noi = 0;
    ads.forEach(a => { if (!toate.has(a.id)) { toate.set(a.id, a); noi++; } });
    if (!noi) break;
  }
  return [...toate.values()].filter(a => /selimbar/.test(fara(JSON.stringify(a)))).map(a => {
    const f = Object.fromEntries((a.ad_fields || []).map(x => [x.key || x.name, x.value]));
    return {
      sursa: 'lajumate', id: String(a.id), titlu: a.title, pret: Number(a.price), moneda: String(a.currency || '').toUpperCase(),
      mpu: Number(f.real_estate_dimensions) || null, an: Number(f.real_estate_year) || null,
      creat: String(a.listed_at || '').slice(0, 10), url: `https://lajumate.ro/ad/${a.slug}-${a.id}`,
      desc: curat(a.description),
    };
  });
}

(async () => {
  const [s, o, l] = await Promise.all([storia().catch(e => (console.log(e.message), [])), olx().catch(e => (console.log('olx:', e.message), [])), lajumate().catch(e => (console.log('lajumate:', e.message), []))]);
  const toate = [...s, ...o, ...l];
  console.log(`citite din Selimbar: Storia ${s.length}, OLX ${o.length}, Lajumate ${l.length}`);

  const motive = {};
  const ramase = [];
  toate.filter(x => x.moneda === 'EUR' && x.pret && x.pret <= PRET).forEach(x => {
    const t = (x.titlu || '') + ' ' + (x.desc || '');
    let m = null;
    if (CORPURI.test(t)) m = 'duplex / triplex / insiruit';
    else if (DEMISOL.test(t)) m = 'demisol';
    else if (CLADIRE_COMUNA.test(t)) m = 'cladire comuna';
    else if (x.mpu && x.mpu < 70) m = 'sub 70 mp utili';
    else if (x.mpu && x.mpu > 160) m = 'peste 160 mp utili';
    if (m) { motive[m] = (motive[m] || 0) + 1; return; }
    ramase.push(x);
  });
  // aceeasi casa postata de mai multe agentii: acelasi pret si aceiasi mp
  const grup = new Map();
  ramase.forEach(x => { const k = x.pret + '|' + (x.mpu || '?'); (grup.get(k) || grup.set(k, []).get(k)).push(x); });
  const candidati = [...grup.values()].map(g => ({ ...g[0], copii: g.length, surse: [...new Set(g.map(x => x.sursa))].join('+') })).sort((a, b) => a.pret - b.pret);

  console.log(`pana la ${PRET.toLocaleString('ro-RO')} EUR: ${toate.filter(x => x.moneda === 'EUR' && x.pret && x.pret <= PRET).length}; scoase: ${JSON.stringify(motive)}; ramase ${ramase.length}, ${candidati.length} dupa unirea copiilor`);
  candidati.forEach(x => console.log(`${String(x.pret).padStart(7)} EUR ${String(x.mpu || '?').padStart(4)} mp ${x.surse.padEnd(8)} ${x.creat} ${String(x.titlu).slice(0, 56)}\n          ${x.url}`));
  console.log('\nCitesc descrierea fiecaruia: regexul nu prinde "zidarie dubla intre case", curtea sau starea ("gri").');

  if (SCRIE) {
    const f = path.join(R, 'tools', 'snapshots', `selimbar-surse-${AZI}.json`);
    fs.writeFileSync(f, JSON.stringify({ strans: AZI, plafon: PRET, surse: { storia: s.length, olx: o.length, lajumate: l.length }, anunturi: toate }, null, 1));
    console.log('snapshot:', path.relative(R, f));
  }
})().catch(e => { console.error('EROARE:', e.message); process.exit(1); });
