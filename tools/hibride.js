// Masini electrice si hibride: cutia de viteze, tipul de hibrid, bateria si autonomia
// pe electric, ca cardurile sa le arate (Mihai, 2026-12-01: "nu mi-e clar care este
// autonomia daca merg doar cu electric si credeam ca au cutie automata").
//
//   node tools/hibride.js            proba (afiseaza, nu scrie)
//   node tools/hibride.js --scrie    scrie in masini.json
//   node tools/hibride.js --toate    reciteste si anunturile deja citite
//
// Campuri scrise pe masina: cv (cutie), tip (EV | PHEV | HEV | MHEV), bat (kWh),
// aut (km pe electric), abs (care dintre "bat","aut" vin din tabelul de mai jos, deci
// sunt aproximative, nu din anunt), hn (nota cand anuntul zice altceva decat e
// modelul), hb (data citirii).
//
// Ordinea surselor pentru baterie si autonomie: campurile Autovit ale anuntului,
// apoi textul vanzatorului, apoi tabelul MODEL (cifre WLTP ale constructorului).

const fs = require('fs');
const https = require('https');
const path = require('path');

const CALE = path.join(__dirname, '..', 'masini.json');

// Cifre WLTP pe model, doar pentru ce nu scrie in anunt. Surse (cautate 2026-12-01):
//  Ford Kuga PHEV 14,4 kWh, 56 km: Auto Express, fisa tehnica 2.5 PHEV Titanium
//  Renault Captur E-Tech Plug-in 9,8 kWh, 50 km: Renault Group, comunicat de lansare
//  Peugeot 3008 Hybrid 225, 13,2 kWh, 56 km: fisa tehnica din februarie 2020
//  MG HS Plug-in 16,6 kWh, 52 km: Autocar / Auto Express / RAC
//  Hyundai Kona Electric 136 CP: 39 kWh, 289-320 km dupa an, luat din anunturile aceluiasi model
const MODEL = [
  { re: /kuga/i, tip: 'PHEV', bat: 14.4, aut: 56 },
  { re: /captur/i, tip: 'PHEV', bat: 9.8, aut: 50 },
  { re: /3008/i, tip: 'PHEV', bat: 13.2, aut: 56 },
  { re: /\be?hs\b/i, tip: 'PHEV', bat: 16.6, aut: 52 },
  { re: /kona/i, tip: 'EV', bat: 39, aut: 305 },
];

const nr = s => parseFloat(String(s).replace(',', '.'));

function get(u, sari = 4) {
  return new Promise(r => https.get(u, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
    if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && sari > 0) {
      res.resume();
      return get(new URL(res.headers.location, u).href, sari - 1).then(r);
    }
    let b = '';
    res.on('data', d => b += d);
    res.on('end', () => r({ html: b, url: u }));
  }).on('error', () => r({ html: '', url: u })));
}

const slug = x => ((x.match(/\/anunt\/(.+)-ID\w+\.html/) || [])[1] || '').split('-').slice(0, 2).join('-');

function campuri(html) {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return null;
  const d = JSON.parse(m[1]);
  const f = {};
  (function walk(x) {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    if (x.key && x.value !== undefined && typeof x.value !== 'object') f[x.key] = x.value;
    for (const k in x) walk(x[k]);
  })(d);
  let desc = '';
  const dm = m[1].match(/"description":"((?:[^"\\]|\\.)*)"/);
  if (dm) { try { desc = JSON.parse('"' + dm[1] + '"'); } catch (e) { desc = dm[1]; } }
  desc = desc.replace(/<[^>]+>/g, ' ');
  return { f, desc };
}

function dinText(desc) {
  const o = {};
  const b = desc.match(/(?:baterie|baterii|capacitate)[^0-9\n]{0,30}(\d{1,3}(?:[.,]\d)?)\s*kwh/i)
    || desc.match(/(\d{1,3}(?:[.,]\d)?)\s*kwh/i);
  if (b) o.bat = nr(b[1]);
  const a = desc.match(/autonomi\w*[^0-9\n]{0,40}(\d{2,3})\s*km/i);
  if (a) o.aut = +a[1];
  return o;
}

function tipul(o, titlu) {
  const f = (o.f || '').toLowerCase();
  if (/ford puma|mazda cx-30/i.test(o.m) && /hibrid/.test(f)) return 'MHEV';
  if (/electric/.test(f) && !/hibrid/.test(f)) return 'EV';
  if (/plug-in/.test(f)) return 'PHEV';
  if (/mhev|mild|dualjet 12v|\b48v\b/i.test(titlu)) return 'MHEV';
  if (/fhev|e-tech full|e-tech 145|\bfull\b/i.test(titlu)) return 'HEV';
  return 'HIB';
}

function detalii(o, c) {
  const titlu = o.m + ' ' + decodeURIComponent((o.u.match(/\/anunt\/(.+)-ID/) || [, ''])[1]).replace(/-/g, ' ');
  const r = { tip: tipul(o, titlu) };
  let aut = null, bat = null;
  const abs = [];
  if (c) {
    const g = (c.f.gearbox || '').toLowerCase();
    if (/automat/.test(g)) r.cv = 'automata'; else if (/manual/.test(g)) r.cv = 'manuala';
    if (c.f.battery_capacity) bat = nr(c.f.battery_capacity);
    if (c.f.autonomy) aut = parseInt(c.f.autonomy.replace(/\s/g, ''), 10);
    if (r.tip === 'EV' || r.tip === 'PHEV') {
      const t = dinText(c.desc);
      if (bat == null && t.bat) bat = t.bat;
      if (aut == null && t.aut) aut = t.aut;
    } else if (r.tip === 'HEV') {
      const t = dinText(c.desc);
      if (bat == null && t.bat && t.bat < 3) bat = t.bat;
    }
  }
  if ((r.tip === 'EV' || r.tip === 'PHEV') && (bat == null || aut == null)) {
    const t = MODEL.find(x => x.re.test(o.m) && x.tip === r.tip);
    if (t) {
      if (bat == null) { bat = t.bat; abs.push('bat'); }
      if (aut == null) { aut = t.aut; abs.push('aut'); }
    }
  }
  if (bat != null) r.bat = bat;
  if (aut != null && (r.tip === 'EV' || r.tip === 'PHEV')) r.aut = aut;
  if (abs.length) r.abs = abs.join(',');
  if (/plug-in/.test((o.f || '').toLowerCase()) && r.tip === 'MHEV')
    r.hn = 'Anunțul scrie „hibrid plug-in", dar ' + o.m + ' e hibrid ușor, fără priză.';
  return r;
}

module.exports = { detalii, campuri };

if (require.main === module) (async () => {
  const scrie = process.argv.includes('--scrie');
  const toate = process.argv.includes('--toate');
  const azi = new Date().toISOString().slice(0, 10);
  const j = JSON.parse(fs.readFileSync(CALE, 'utf8'));
  const L = j.masini.filter(o => !o.mort && /hibrid|electric/.test(o.f || '') && (toate || !o.hb));
  let n = 0;
  for (const o of L) {
    let c = null;
    if (/autovit/.test(o.u)) {
      const { html, url } = await get(o.u);
      if (slug(url) && slug(o.u) && slug(url) !== slug(o.u)) { console.log('sar (alt anunt):', o.u); continue; }
      c = campuri(html);
      if (!c) { console.log('sar (fara date):', o.u); continue; }
    }
    ['cv', 'tip', 'bat', 'aut', 'abs', 'hn'].forEach(k => delete o[k]);
    Object.assign(o, detalii(o, c));
    o.hb = azi;
    n++;
    console.log([o.m, o.an, o.f, '|', o.tip, o.cv || '-', o.bat != null ? o.bat + ' kWh' : '-', o.aut != null ? o.aut + ' km' : '-', o.abs || ''].join(' '));
  }
  if (scrie) fs.writeFileSync(CALE, JSON.stringify(j, null, 1) + '\n');
  console.log(n + ' masini citite' + (scrie ? ', scrise in masini.json' : ' (proba, nu am scris)'));
})();
