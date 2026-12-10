// Citește din Google Flights prețurile pentru sarcina „Prețuri zboruri Asia 2027”.
// S-a născut din rulările de pe 22–25 noiembrie 2026, când aceeași secvență Playwright
// a fost rescrisă de mână în fiecare sesiune. Lecțiile sunt în tools/zboruri-asia-note.md.
//
// Folosire: node tools/zboruri-asia.js <fisier-iesire.json> [ORIG-DEST-data ...]
// Citește tools/zboruri-asia-config.json, caută câte o căutare odată (fără paralel, cu pauze),
// și scrie după fiecare căutare, ca o rulare întreruptă să poată fi reluată: cheile deja
// citite fără eroare sunt sărite.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'zboruri-asia-config.json'), 'utf8'));
const out = process.argv[2] || 'zboruri-asia-rezultat.json';
const only = process.argv.slice(3);
const C = cfg.conditii;
const ESCALA_SCURTA_MIN = 6 * 60; // REGULI.md: arată și cel mai ieftin zbor cu escală ≤ 6 h
const PARTIAL_SUB = 30;           // sub atâtea rezultate citite, lista e probabil parțială

// Orașe din Golf / Orientul Mijlociu, pe lângă codurile din config (Google scrie orașul, nu codul).
const ME = ['Doha', 'Dubai', 'Abu Dhabi', 'Sharjah', 'Bahrain', 'Manama', 'Kuwait', 'Riyadh', 'Jeddah',
  'Muscat', 'Amman', 'Dammam', 'Medina', 'Salalah', 'Ras Al Khaimah', 'Al Ain', 'Cairo', 'Tel Aviv',
  'Beirut', 'Baghdad', 'Tehran', 'Erbil', 'Zayed', 'Hamad', 'King Khalid', 'King Abdulaziz', 'Queen Alia'];

function minute(s) {
  const h = /(\d+) hr/.exec(s), m = /(\d+) min/.exec(s);
  return (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0);
}

function cautari() {
  // Pe traseu, în ordinea din config: întâi dusurile, apoi întoarcerile lui. Așa, o rulare oprită
  // de captcha (25 noiembrie: după 8 căutări) lasă măcar primele trasee complete, nu doar dusuri.
  const L = [], vazut = new Set();
  const add = (f, t, z) => { const k = `${f}-${t}-${z}`; if (!vazut.has(k)) { vazut.add(k); L.push([f, t, z]); } };
  for (const [d, o] of cfg.trasee) {
    for (const z of cfg.date_dus) add(cfg.plecare_din, d, z);
    for (const z of cfg.date_intors) add(o, cfg.plecare_din, z);
  }
  // 27 noiembrie: Google cere captcha după 6–8 căutări pe rulare, din 63. Ca rulările să se completeze
  // una pe alta, și nu să citească mereu aceleași dusuri spre Bangkok, merg întâi cheile necitite, apoi
  // cele citite cel mai demult (după zboruri-asia.json); la egalitate, ordinea pe traseu de mai sus.
  // 7 decembrie: OTP-HAN-2027-03-06 a picat („Oops”) în 3 rulări la rând și, fiind prima în coadă, a
  // blocat fiecare rulare. O cheie picată în cel puțin 2 rulări de la ultima citire reușită merge la coadă.
  const ultima = {}, picate = {};
  try {
    const ist = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'zboruri-asia.json'), 'utf8'));
    for (const r of ist.rulari || []) for (const [k, v] of Object.entries(r.sensuri || {})) {
      if (!v.fail && v.pret != null) { if (!ultima[k] || ultima[k] < r.data) ultima[k] = r.data; picate[k] = 0; }
      else if (v.fail) picate[k] = (picate[k] || 0) + 1;
    }
  } catch {}
  const ord = L.map((x, i) => [x, i]);
  const rau = x => ((picate[x.join('-')] || 0) >= 2 ? 1 : 0);
  // 9 decembrie: cu 1–8 căutări pe rulare, „întâi necititele” lua Ho Chi Minh (cel mai scump traseu) și
  // lăsa să expire citirile traseului cel mai ieftin. Acum: întâi tot ce e necitit sau mai vechi de 3 zile,
  // în ordinea traseelor din config (cel mai interesant primul), apoi restul.
  const prag = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10);
  const proaspat = x => ((ultima[x.join('-')] || '') >= prag ? 1 : 0);
  ord.sort((a, b) => rau(a[0]) - rau(b[0]) || proaspat(a[0]) - proaspat(b[0]) || a[1] - b[1]);
  return ord.map(x => x[0]).filter(([f, t, z]) => !only.length || only.includes(`${f}-${t}-${z}`));
}

function zboruri(labels) {
  const ok = [];
  for (const a of labels) {
    const m = /([\d,]+) euros\. (\d+) stops? flight with (.+?)\. Leaves/.exec(a);
    if (!m || +m[2] !== C.escale_max) continue;
    const companii = m[3];
    if (C.exclus_companii.some(x => companii.includes(x))) continue;
    const lay = [...a.matchAll(/is a (.+?) layover at (.+?) in ([^.]+)\./g)];
    if (lay.length !== 1) continue;
    const [, escDur, aeroport, oras] = lay[0];
    const txt = (aeroport + ' ' + oras).toLowerCase();
    if (ME.some(x => txt.includes(x.toLowerCase()))) continue;
    if (C.exclus_escale.some(c => a.includes(`(${c})`))) continue;
    const d = /Total duration ([^.]+)\./.exec(a);
    ok.push({
      pret: +m[1].replace(/,/g, ''), companii, escala: oras.trim(), aeroport,
      durata: d ? d[1].trim() : null, escala_durata: escDur,
      durata_min: d ? minute(d[1]) : null, escala_min: minute(escDur),
    });
  }
  // cel mai ieftin; la preț egal, durata totală cea mai scurtă (nota din 24 noiembrie)
  ok.sort((x, y) => x.pret - y.pret || (x.durata_min ?? 1e9) - (y.durata_min ?? 1e9));
  return ok;
}

async function citeste(page, url) {
  let ultim = 'necunoscut';
  // 29 noiembrie: fiecare reîncărcare consumă din cele ~7 pagini pe care le dă Google înainte de captcha;
  // 3 încercări pe o căutare „Oops” au ars aproape jumătate. Acum: cel mult 2.
  const MAX = 2;
  for (let incercare = 1; incercare <= MAX; incercare++) {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const rej = page.locator('button:has-text("Reject all")');
    if (await rej.count()) { await rej.first().click(); await page.waitForTimeout(3000); }
    // „Loading results”: așteaptă până dispare, cel mult ~25 s
    for (let i = 0; i < 25; i++) {
      await page.waitForTimeout(1000);
      const t = await page.evaluate(() => document.body.innerText);
      if (!t.includes('Loading results') && /€\s?\d/.test(t)) break;
    }
    if (page.url().includes('/sorry/')) return { fail: 'captcha Google (pagina „unusual traffic”)', incercari: incercare };
    const txt = await page.evaluate(() => document.body.innerText);
    if (txt.includes('Oops, something went wrong')) { ultim = 'Google Flights: „Oops, something went wrong”'; await page.waitForTimeout(8000); continue; }
    if (!/€\s?\d/.test(txt)) { ultim = 'niciun preț pe pagină'; await page.waitForTimeout(8000); continue; }
    const more = page.locator('button[aria-label*="more flights"]');
    if (await more.count()) { try { await more.first().click(); await page.waitForTimeout(5000); } catch {} }
    const labels = [...new Set(await page.evaluate(() => [...document.querySelectorAll('[aria-label]')]
      .map(e => e.getAttribute('aria-label')).filter(a => /euros\./.test(a) && /flight with/.test(a))))];
    if (!labels.length) { ultim = 'pagina s-a încărcat, dar rezultatele nu s-au putut citi'; await page.waitForTimeout(8000); continue; }
    if (labels.length < PARTIAL_SUB && incercare < MAX) { ultim = `listă parțială (${labels.length})`; await page.waitForTimeout(10000); continue; }
    return { labels, incercari: incercare };
  }
  return { fail: ultim + ` (${MAX} încercări)`, incercari: MAX };
}

(async () => {
  const rez = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
  const L = cautari();
  if (process.env.DRY) { console.log(L.map(x => x.join('-')).join('\n')); return; } // DRY=1: doar ordinea
  const b = await chromium.launch();
  const t0 = Date.now();
  let picateLaRand = 0;
  for (const [f, t, z] of L) {
    const key = `${f}-${t}-${z}`;
    if (rez[key] && !rez[key].fail) continue;
    const url = `https://www.google.com/travel/flights?q=One%20way%20flights%20to%20${t}%20from%20${f}%20on%20${z}&hl=en&curr=EUR&gl=RO`;
    const page = await b.newPage({ locale: 'en-US' });
    let r;
    try { r = await citeste(page, url); } catch (e) { r = { fail: 'eroare: ' + e.message.split('\n')[0], incercari: 1 }; }
    await page.close();
    const e = { url, incercari: r.incercari };
    if (r.fail) { e.fail = r.fail; if (r.fail.startsWith('captcha')) { rez[key] = e; fs.writeFileSync(out, JSON.stringify(rez, null, 1)); console.log(key, e.fail, '— opresc, fără ocolire'); break; } }
    else {
      const ok = zboruri(r.labels);
      e.rezultate_citite = r.labels.length;
      if (r.labels.length < PARTIAL_SUB) e.nota = `listă parțială: ${r.labels.length} rezultate citite`;
      if (!ok.length) e.fail = 'niciun zbor cu o escală, fără Qatar și fără escală în Orientul Mijlociu';
      else {
        Object.assign(e, ok[0]);
        if (ok[0].escala_min > ESCALA_SCURTA_MIN) {
          const s = ok.find(x => x.escala_min <= ESCALA_SCURTA_MIN);
          if (s) e.escala_scurta = s;
        }
      }
    }
    rez[key] = e;
    fs.writeFileSync(out, JSON.stringify(rez, null, 1));
    console.log(key, e.fail || `${e.pret} € ${e.companii} prin ${e.escala} (${e.rezultate_citite} rez., ${e.incercari} înc.)`);
    // 5 decembrie: 6 „Oops” au venit înaintea captcha-ului. După o căutare picată, pauză lungă;
    // după 3 picate la rând, oprire (restul rămâne necitit, deci primul la rularea următoare).
    picateLaRand = e.fail ? picateLaRand + 1 : 0;
    if (picateLaRand >= 3) { console.log('3 căutări picate la rând — opresc'); break; }
    await new Promise(res => setTimeout(res, e.fail ? 60000 : 4000 + Math.random() * 4000));
  }
  console.log('durata', Math.round((Date.now() - t0) / 60000), 'min');
  await b.close();
})();
