// Scanner pentru cautarea zilnica. Inlocuieste munca facuta pana acum cu
// browserul: Storia, Autovit si OLX servesc toate JSON structurat, iar
// verificarea linkurilor moarte se face cu un HEAD, fara browser.
//
//   node tools/scan.js linkuri     verifica ce anunturi au murit (410/404)
//   node tools/scan.js storia      scaneaza casele si apartamentele din oras
//   node tools/scan.js masini      scaneaza Autovit, fara browser
//   node tools/scan.js dubluri     gaseste anunturi diferite cu aceleasi poze
//   node tools/scan.js diff        compara ultimul snapshot cu cel dinainte
//   node tools/scan.js tot         toate, in ordinea de mai sus
//
// buildId-ul Storia se schimba la fiecare deploy. Cand scanarea da 404, se ia
// unul nou deschizand cu Playwright o pagina de cautare si citind
// JSON.parse(document.getElementById('__NEXT_DATA__').textContent).buildId
//
// Playwright a ramas necesar doar pentru OLX si Facebook. OLX da 403 la un GET
// simplu, deci bicicletele se iau tot din browser. Autovit raspunde la un GET
// obisnuit in aproximativ o secunda si are tot JSON-ul in pagina.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { avertisment: avertismentCurea } = require('./curea-ulei');
const { CLADIRE_COMUNA } = require('./cladire-comuna');
const { SERVITUTE } = require('./servitute');

const RADACINA = path.join(__dirname, '..');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'Accept': 'text/html' };
// Plafonul taie cautarea, nu doar afisarea: o casa peste prag nu mai e citita
// deloc, deci nici pretul ei nu se mai actualizeaza. Cea de pe Ogorului a stat
// asa cu 235.000 in lista dupa ce scazuse la 220.000. Pragul sta la bugetul
// total, ca sa prinda si casele de care se negociaza in jos.
const PRAG_PRET = { casa: 250000, apartament: 110000 };
const DOSAR_SNAPSHOT = path.join(__dirname, 'snapshots');

// Localitati din judet care nu sunt orasul Sibiu. Anuntul poate avea pinul in
// oras si proprietatea in alta parte, asa ca se verifica si textul.
const IN_AFARA = /r[aă][sș]inari|al[tț][aâ]na|tili[sș]ca|p[aă]ltini[sș]|[sș]ura mic[aă]|[sș]ura mare|bavaria|cisn[aă]die|nucet|dealul sibiului|tropini|sibiel|t[aă]lmaciu|poplaca|ocna sibiului|sadu|ro[sș]ia|cristian|chirp[aă]r|ludo[sș]|(?<!locuin[tț][aă] )de vacan[tț][aă]|viile sibiului/i;

// Lista de localitati de mai sus nu se termina niciodata: judetul are 64 de
// comune. Semnul care nu cere lista e ca titlul numeste o localitate si apoi
// judetul - o casa din oras nu are nevoie sa scrie "jud. Sibiu". Asa a intrat
// casa din Chirpar pe 2026-12-12: pinul agentiei cadea in "Zona Industriala
// Est", deci inOras() o trecea, iar titlul scria "Chirpar, jud. Sibiu".
const ALTA_LOCALITATE = /\b(?!sibiu\b)([a-zăâîșț][a-zăâîșț-]{2,})\s*,?\s*(?:jud\.?|jude[tț]ul)\s*sibiu/i;

// Motive de excludere scrise in descriere, nu in titlu. Fiecare a costat o
// recomandare data si apoi retrasa.
const EXCLUDERI = [
  { cheie: 'curte comuna', re: /curt[eiă][^.!?]{0,40}comun|comun[ăa][^.!?]{0,40}curt|cot[aă][\s-]+parte|indiviz[aă]|\bcot[aă]\s+(de\s+)?\d+\s*\/\s*\d+|p[aă]r[tț]i\s+comune|[iî]n\s+indiviziune/i },
  { cheie: 'doua corpuri', re: /dou[aă]\s+corpuri|2\s+corpuri|dou[aă]\s+locuin[tț]e/i },
  // Doar la case: apartamentul la casa e cautat (regula e in cladire-comuna.js)
  { cheie: 'cladire comuna', re: CLADIRE_COMUNA, doar: 'casa' },
  { cheie: 'servitute', re: SERVITUTE, doar: 'casa' },
  { cheie: 'nefinisata', re: /la\s+alb|la\s+ro[sș]u|stadiul\s+de\s+gri|semifinisat/i },
  // Igrasia e blocker (2026-10-26). Anunturile scriu mai des "fara infiltratii",
  // de aceea negatia din fata nu declanseaza. Aceeasi regula in surse-case.js si azi.js.
  { cheie: 'igrasie', re: /(?<!(f[aă]r[aă]|nu\s+(are|prezint[aă]|exist[aă])|lips[aă]|anti|zero)[\s\w&;-]{0,25})(igrasi|umezeal|mucegai|infiltra[tț]i)/i },
];

function citesteJson(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }

let BUILD_ID = null;

function buildId() {
  if (BUILD_ID) return BUILD_ID;
  BUILD_ID = citesteJson(path.join(__dirname, 'storia-build.json')).buildId;
  return BUILD_ID;
}

// Se ia din pagina normala de cautare, care nu depinde de buildId. Asa scanarea
// nu mai trebuie oprita si repornita de mana la fiecare deploy Storia.
async function reimprospateazaBuildId() {
  const r = await fetch('https://www.storia.ro/ro/rezultate/vanzare/apartament/sibiu/sibiu', { headers: UA });
  const m = (await r.text()).match(/"buildId":"([^"]+)"/);
  if (!m) throw new Error('nu am gasit buildId in pagina Storia');
  BUILD_ID = m[1];
  fs.writeFileSync(path.join(__dirname, 'storia-build.json'),
    JSON.stringify({ buildId: BUILD_ID, actualizat: new Date().toISOString().slice(0, 10) }) + '\n');
  console.log('buildId nou:', BUILD_ID);
  return BUILD_ID;
}

function numar(s) {
  if (s === null || s === undefined) return null;
  const m = String(s).replace(/[^0-9]/g, '');
  return m ? parseInt(m, 10) : null;
}

// Ruleaza fn peste lista cu cel mult n cereri in zbor. Secvential, cele 53 de
// linkuri durau aproape un minut; cu 12 in paralel, cateva secunde.
async function paralel(lista, n, fn) {
  const rezultat = new Array(lista.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, lista.length) }, async () => {
    while (true) {
      const k = i++;
      if (k >= lista.length) return;
      rezultat[k] = await fn(lista[k], k);
    }
  }));
  return rezultat;
}

// ---------------------------------------------------------------- linkuri

async function stare(url) {
  try {
    const r = await fetch(url, { method: 'HEAD', redirect: 'manual', headers: UA, signal: AbortSignal.timeout(15000) });
    // publi24 raspunde 404 la HEAD si 200 la GET pentru acelasi anunt viu;
    // un "mort" se confirma cu GET inainte sa fie scos.
    if (r.status === 404 || r.status === 410) {
      const g = await fetch(url, { redirect: 'manual', headers: UA, signal: AbortSignal.timeout(15000) });
      return g.status;
    }
    // Autovit refoloseste id-ul unui anunt sters: linkul vechi redirecteaza la alt anunt
    // (Suzuki Vitara ID7HR6YK -> Ford Ranger). Alt text in link inseamna anunt mort.
    if (r.status >= 301 && r.status <= 308) {
      // Doar marca si modelul: la un titlu editat se schimba tot slugul, dar anuntul e viu.
      const slug = x => ((x.match(/\/anunt\/(.+)-ID\w+\.html/) || [])[1] || '').split('-').slice(0, 2).join('-');
      const l = r.headers.get('location') || '';
      if (slug(l) && slug(url) && slug(l) !== slug(url)) return 410;
      // lajumate trimite un anunt sters la /anunt-dezactivat/<slug> cu 307. 2026-12-23:
      // o casa din Veterani (16608999) dezactivata urcase pe locul 3 in top.
      if (/\/anunt-dezactivat\//.test(l)) return 410;
    }
    // MAAC lasa pagina unui anunt vandut sau retras cu 200 si scrie doar in text
    // "Această proprietate nu mai este activă". 2026-12-23: 5 din 29 de case MAAC
    // erau asa, iar una (Gusterita, 205.000 EUR) urcase pe locul 2 in top.
    if (r.status === 200 && /maac\.ro\//.test(url)) {
      const g = await fetch(url, { headers: UA, signal: AbortSignal.timeout(15000) });
      if (/nu mai este activ/i.test(await g.text())) return 410;
    }
    return r.status;
  } catch (e) { return 0; }
}

const SCRIE_MORTI = process.argv.includes('--scrie');

async function verificaLinkuri() {
  const surse = [
    ['date.json', 'anunturi'],
    ['masini.json', 'masini'],
    ['biciclete.json', 'biciclete'],
  ];
  const raport = [];
  for (const [fisier, camp] of surse) {
    const cale = path.join(RADACINA, fisier);
    if (!fs.existsSync(cale)) continue;
    const j = citesteJson(cale);
    const lista = (j[camp] || []).filter(o => o.u);
    const t0 = Date.now();
    const stari = await paralel(lista, 12, o => stare(o.u));

    // Storia limiteaza cererile paralele si intoarce 403 sau 429 pentru o parte
    // din ele. Ce nu a raspuns clar se reia incet, altfel anunturi vii ajung
    // numarate ca incerte si ai crede ca lista e mai moarta decat e.
    const deReluat = [];
    stari.forEach((s, k) => { if (s !== 200 && s !== 410 && s !== 404) deReluat.push(k); });
    // Cand Storia blocheaza aproape tot, reluarea lenta nu mai scoate nimic:
    // pe 2026-10-16 au ramas 965 din 985 incerte dupa 5 minute. Anunturile
    // ramase incerte nu se sterg, deci sarind reluarea nu se pierde nimic.
    if (deReluat.length > lista.length / 2) {
      console.log(`  ${deReluat.length} din ${lista.length} blocate, nu le reiau`);
    } else if (deReluat.length) {
      process.stdout.write(`  ${deReluat.length} raspunsuri neclare, le reiau incet`);
      for (const k of deReluat) {
        await new Promise(r => setTimeout(r, 250));
        stari[k] = await stare(lista[k].u);
        process.stdout.write('.');
      }
      console.log();
    }

    const morti = [];
    let vii = 0, incerte = 0;
    stari.forEach((s, k) => {
      const o = lista[k];
      if (s === 410 || s === 404) morti.push({ u: o.u, p: o.p, t: o.t || o.titlu || '' });
      else if (s === 200) vii++;
      else incerte++;
    });
    const secunde = ((Date.now() - t0) / 1000).toFixed(1);
    raport.push({ fisier, total: lista.length, vii, morti, incerte, secunde });
    console.log(`${fisier}: ${vii} vii, ${morti.length} moarte, ${incerte} incerte (${secunde}s)`);
    morti.forEach(m => console.log(`   410 ${String(m.p).padStart(6)} ${String(m.t).slice(0, 56)}`));

    // Pana acum verificarea doar raporta, si nimeni nu o chema din update.js.
    // Asa a ajuns in clasamentul de dimineata un Peugeot sters de pe Autovit.
    // Nu le sterg, le marchez: la fel ca la garda joasa, un anunt sters din
    // fisier dispare si de la favorite si nu mai stiu ca l-am vazut.
    if (SCRIE_MORTI && morti.length) {
      const moarte = new Set(morti.map(m => m.u));
      (j[camp] || []).forEach(o => {
        if (moarte.has(o.u)) { o.mort = true; o.mort_din = new Date().toISOString().slice(0, 10); }
        else if (o.mort) { delete o.mort; delete o.mort_din; }   // a reaparut
      });
      fs.writeFileSync(cale, JSON.stringify(j, null, 1));
      console.log(`   marcate ${morti.length} ca moarte in ${fisier}`);
    }
  }
  return raport;
}

// ----------------------------------------------------------------- storia

async function cautare(tip, pagina, aDouaIncercare) {
  const b = buildId();
  const u = `https://www.storia.ro/_next/data/${b}/ro/rezultate/vanzare/${tip}/sibiu/sibiu.json`
    + `?priceMax=${PRAG_PRET[tip]}&limit=72&page=${pagina}`
    + `&searchingCriteria=vanzare&searchingCriteria=${tip}&searchingCriteria=sibiu&searchingCriteria=sibiu`;
  const r = await fetch(u, { headers: UA });
  if (r.status === 404) {
    if (aDouaIncercare) throw new Error('cautare 404 si dupa buildId nou');
    await reimprospateazaBuildId();
    return cautare(tip, pagina, true);
  }
  if (!r.ok) throw new Error('cautare status ' + r.status);
  const j = await r.json();
  const sa = (((j.pageProps || {}).data || {}).searchAds) || {};
  return { items: sa.items || [], pagini: (sa.pagination || {}).totalPages || 1 };
}

async function fisaTehnica(slug) {
  const b = buildId();
  const u = `https://www.storia.ro/_next/data/${b}/ro/oferta/${slug}.json?id=${slug}`;
  const r = await fetch(u, { headers: UA });
  if (!r.ok) return null;
  const j = await r.json();
  const a = (j.pageProps || {}).ad;
  if (!a) return null;
  const ch = {};
  (a.characteristics || []).forEach(c => { ch[c.key] = c.localizedValue || c.value; });
  return {
    ch,
    creat: (a.createdAt || '').slice(0, 10),
    modificat: (a.modifiedAt || '').slice(0, 10),
    imagini: (a.images || []).map(i => i.medium || i.large || i.url).filter(Boolean),
    descriere: (a.description || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
  };
}

// Orasul e marcat cu locationLevel 'county_capital'. Comunele si orasele mici
// din judet nu il au, oricat de aproape ar fi de Sibiu.
function inOras(x) {
  const locs = (((x.location || {}).reverseGeocoding || {}).locations) || [];
  return locs.some(l => l.locationLevel === 'county_capital' && /^sibiu$/i.test(l.name));
}

function fiseDinSnapshot() {
  const m = new Map();
  if (!fs.existsSync(DOSAR_SNAPSHOT)) return m;
  const ult = fs.readdirSync(DOSAR_SNAPSHOT).filter(f => /^storia-\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort().pop();
  if (!ult) return m;
  JSON.parse(fs.readFileSync(path.join(DOSAR_SNAPSHOT, ult), 'utf8')).forEach(r => m.set(r.id, {
    pret: r.pret, descriere: r.descriere,
    fisa: {
      creat: r.creat, descriere: r.descriere, imagini: new Array(r.nrImagini || 0),
      ch: {
        construction_status: r.stare, terrain_area: r.teren == null ? null : String(r.teren), build_year: r.an,
        building_material: r.material, windows_type: r.ferestre, garret_type: r.pod, building_type: r.formaCladire,
      },
    },
  }));
  return m;
}

async function scaneazaStoria() {
  const rezultat = [];
  for (const tip of ['casa', 'apartament']) {
    // Numarul de pagini vine de la Storia, nu dintr-o limita fixa. Cu 4 pagini
    // hardcodate pierdeam ultima: cautarea de case dadea 290 de rezultate in
    // 5 pagini, iar eu citeam 288.
    let brute = [];
    let pagini = 1;
    for (let p = 1; p <= pagini && p <= 20; p++) {
      const { items, pagini: n } = await cautare(tip, p);
      pagini = n;
      if (!items.length) break;
      brute = brute.concat(items);
    }
    const oras = brute.filter(inOras);
    console.log(`${tip}: ${brute.length} in judet, ${oras.length} in oras`);

    // Din 2026-10-23 Storia (CloudFront) da 403 pe IP-ul Visma (91.123.49.215,
    // Oslo), pe unde iese laptopul cand VPN-ul Cisco e pornit; fara VPN, pe Digi,
    // merge (2026-10-26). Recitesc doar anunturile noi sau cu pretul schimbat,
    // cate 2, cu pauza intre cereri, ca sa nu ajunga blocat si IP-ul de acasa.
    const vechi = fiseDinSnapshot();
    const t0 = Date.now();
    let citite = 0;
    const fise = await paralel(oras, 2, async x => {
      const v = vechi.get(x.id);
      if (v && v.pret === (x.totalPrice ? x.totalPrice.value : null) && v.descriere) return v.fisa;
      citite++;
      await new Promise(r => setTimeout(r, 400));
      return fisaTehnica(x.slug);
    });
    console.log(`  ${citite} fise tehnice citite, ${oras.length - citite} luate din snapshotul anterior, in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

    oras.forEach((x, idx) => {
      const d = fise[idx];
      const text = x.title + ' ' + ((d && d.descriere) || '');
      const motive = [];
      if (IN_AFARA.test(text) || ALTA_LOCALITATE.test(x.title)) motive.push('in afara orasului');
      EXCLUDERI.forEach(e => { if ((!e.doar || e.doar === tip) && e.re.test(text)) motive.push(e.cheie); });

      const locs = (((x.location || {}).reverseGeocoding || {}).locations) || [];
      rezultat.push({
        tip, id: x.id, titlu: x.title,
        pret: x.totalPrice ? x.totalPrice.value : null,
        mpu: x.areaInSquareMeters || null,
        camere: x.roomsNumber,
        // Din cautare, fara cereri in plus. Textul minte la etaj: IDIXZT pomenea
        // "parter" si e la etajul 4 (2026-10-26)
        etaj: x.floorNumber || null,
        privat: x.isPrivateOwner === true,
        agentie: (x.agency && x.agency.name) || null,
        zona: ((locs[locs.length - 1] || {}).fullName || '').replace(', Sibiu', ''),
        url: 'https://www.storia.ro/ro/oferta/' + x.slug,
        creat: d ? d.creat : null,
        stare: d ? d.ch.construction_status : null,
        teren: d ? numar(d.ch.terrain_area) : null,
        an: d ? d.ch.build_year : null,
        material: d ? d.ch.building_material : null,
        ferestre: d ? d.ch.windows_type : null,
        pod: d ? d.ch.garret_type : null,
        formaCladire: d ? d.ch.building_type : null,
        nrImagini: d ? d.imagini.length : 0,
        exclus: motive.length ? motive : null,
        descriere: d ? d.descriere : '',
      });
    });
  }

  fs.mkdirSync(DOSAR_SNAPSHOT, { recursive: true });
  const azi = new Date().toISOString().slice(0, 10);
  const cale = path.join(DOSAR_SNAPSHOT, `storia-${azi}.json`);
  fs.writeFileSync(cale, JSON.stringify(rezultat, null, 1));
  const excluse = rezultat.filter(r => r.exclus).length;
  console.log(`salvat ${rezultat.length} anunturi (${excluse} excluse automat) -> ${path.relative(RADACINA, cale)}`);
  noteazaCautare('Storia', `case și apartamente în orașul Sibiu, sub ${PRAG_PRET.casa.toLocaleString('ro-RO')} €`, {
    gasite: rezultat.length,
    case: rezultat.filter(r => r.tip === 'casa').length,
    excluse,
  });
  return rezultat;
}

// ---------------------------------------------------------------- dubluri

async function gasesteDubluri(nrPoze = 4) {
  const snap = ultimulSnapshot();
  if (!snap) return console.log('nu exista snapshot; ruleaza intai: node tools/scan.js storia');
  const lista = citesteJson(snap.cale).filter(x => !x.exclus && x.nrImagini);
  console.log(`compar pozele a ${lista.length} anunturi`);

  const t0 = Date.now();
  const dupaHash = new Map();
  await paralel(lista, 6, async a => {
    const slug = a.url.replace('https://www.storia.ro/ro/oferta/', '');
    const d = await fisaTehnica(slug);
    if (!d) return;
    const hashuri = await paralel(d.imagini.slice(0, nrPoze), 4, async u => {
      const r = await fetch(u, { headers: UA });
      if (!r.ok) return null;
      return crypto.createHash('sha256').update(Buffer.from(await r.arrayBuffer())).digest('hex').slice(0, 16);
    });
    hashuri.filter(Boolean).forEach(h => {
      if (!dupaHash.has(h)) dupaHash.set(h, new Set());
      dupaHash.get(h).add(a.url);
    });
  });
  console.log(`poze comparate in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

  const perechi = new Map();
  for (const [, urls] of dupaHash) {
    if (urls.size < 2) continue;
    const l = [...urls].sort();
    for (let i = 0; i < l.length; i++)
      for (let k = i + 1; k < l.length; k++) {
        const key = l[i] + '||' + l[k];
        perechi.set(key, (perechi.get(key) || 0) + 1);
      }
  }
  const info = new Map(lista.map(a => [a.url, a]));
  const rez = [...perechi.entries()].map(([k, n]) => { const [a, b] = k.split('||'); return { a, b, n }; })
    .sort((x, y) => y.n - x.n);
  console.log(`perechi cu poze identice: ${rez.length}`);
  rez.forEach(p => {
    const A = info.get(p.a) || {}, B = info.get(p.b) || {};
    console.log(`  ${p.n} poze identice`);
    console.log(`    ${A.pret} | ${A.mpu} mpu | ${String(A.titlu).slice(0, 56)}`);
    console.log(`    ${B.pret} | ${B.mpu} mpu | ${String(B.titlu).slice(0, 56)}`);
  });
  return rez;
}

// ----------------------------------------------------------------- masini

// Garda joasa e motiv de excludere, nu o preferinta: doar SUV si crossover.
const GARDA_INALTA = new RegExp([
  'duster', 'stepway', 'tivoli', 'compass', 'renegade',
  '2008', '3008', '5008', 'aircross', 'crossland', 'grandland', 'captur', 'juke',
  'tucson', 'kona', 'santa fe', 'sportage', 'sorento', 'niro',
  'cx-?[35]', 'rav4', 'x-?trail', 'qashqai', 'koleos', 'arkana',
  'vitara', 'jimny', 's-?cross', 'ignis',
  'tiguan', 't-?cross', 't-?roc', 'taigo', 'kamiq', 'karoq', 'kodiaq', 'q[2358]\\b',
  'ecosport', 'kuga', 'puma', 'bronco',
  'xc[46]0', 'x[1356]\\b', 'gla', 'glb', 'glc',
  // Mihai, 2026-12-01: MG lipsea cu totul din lista, deci nu aparea nimic. Aceleasi cu 17.500 in plus.
  '\\bmg\\s?(zs|hs|ehs|marvel)', 'ateca', 'arona', 'formentor', 'mokka', 'cx-?30', 'c-hr', 'yaris cross', 'hr-v', 'cr-v',
  'c[345] aircross', '500x', 'eclipse cross', '\\basx\\b',
  'dokker', 'caddy', 'berlingo', 'partner', 'rifter', 'combo', 'doblo', 'express\\b',
].join('|'), 'i');

// Cvadricicluri: se vand pe Autovit, dar nu sunt masini.
const CVADRICICLU = /aixam|ligier|chatenet|aigo|elaris|suda|allview|microcar/i;

// Autovit pune raspunsul GraphQL in __NEXT_DATA__, sub pageProps.urqlState.
// Un GET obisnuit il aduce in ~1 secunda, deci nu e nevoie de browser.
function dinNextData(html) {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) throw new Error('pagina nu contine __NEXT_DATA__');
  const j = JSON.parse(m[1]);
  const urql = ((j.props || {}).pageProps || {}).urqlState || {};
  for (const k of Object.keys(urql)) {
    let d = urql[k] && urql[k].data;
    if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { continue; } }
    if (d && d.advertSearch && d.advertSearch.edges) return d.advertSearch;
  }
  throw new Error('nu am gasit advertSearch in urqlState');
}

// Jurnalul cautarilor. Fara el, "am cautat" e pe cuvantul meu: cautarea de
// masini rula si nu salva nimic, iar masini.json a ramas cinci zile in urma
// fara ca nimic sa arate asta. Fiecare scanare isi scrie aici ora si cifrele,
// si tools/azi.js le pune pe pagina.
function noteazaCautare(sursa, ce, date) {
  const cale = path.join(__dirname, 'cautari.json');
  let j = {};
  try { j = JSON.parse(fs.readFileSync(cale, 'utf8')); } catch (e) { /* prima rulare */ }
  // Ora locala, nu UTC: o citeste de pe pagina si compara cu ceasul lui.
  const t = new Date(Date.now() - new Date().getTimezoneOffset() * 60000);
  j[sursa] = { ce, cand: t.toISOString().slice(0, 16).replace('T', ' '), ...date };
  fs.writeFileSync(cale, JSON.stringify(j, null, 1) + '\n');
}

// Toata tara, nu doar in jurul Sibiului: lista de pe site e construita din
// anunturi din Bucuresti, Pitesti, Cluj, iar in jurul Sibiului cautarea dadea
// 14 rezultate si saptamani intregi fara nimic nou.
// Pretul maxim e 17.500 (Mihai, 2026-12-01; inainte 15.000, bugetul era 10.000). Se citeste tot pana la el
// ca sa nu se piarda ofertele bune.
async function scaneazaMasini({ anMinim = 2020, pretMax = 17500, kmMax = 100000, paginiMax = 40 } = {}) {
  const t0 = Date.now();
  let edges = [], totalCount = 0;
  for (let pagina = 1; pagina <= paginiMax; pagina++) {
    const u = `https://www.autovit.ro/autoturisme/de-la-${anMinim}`
      + `?search%5Bfilter_float_price%3Ato%5D=${pretMax}`
      + `&search%5Bfilter_float_mileage%3Ato%5D=${kmMax}`
      + `&search%5Border%5D=created_at_first%3Adesc&page=${pagina}`;
    // Din cand in cand o pagina vine fara advertSearch, iar urmatoarea cerere
    // e buna; fara reluare cadea toata cautarea de masini pe ziua aia.
    let cautare;
    for (let incercare = 1; ; incercare++) {
      try {
        const r = await fetch(u, { headers: UA });
        if (!r.ok) throw new Error('autovit status ' + r.status);
        cautare = dinNextData(await r.text());
        break;
      } catch (e) {
        if (incercare >= 3) throw e;
        await new Promise(res => setTimeout(res, 2000));
      }
    }
    totalCount = cautare.totalCount;
    edges = edges.concat(cautare.edges);
    if (cautare.edges.length < 32 || edges.length >= totalCount) break;
  }
  console.log(`autovit: ${totalCount} rezultate, citite ${edges.length} in ${((Date.now() - t0) / 1000).toFixed(1)}s`);

  const toate = edges.map(e => {
    const n = e.node || {};
    const p = {};
    (n.parameters || []).forEach(x => { p[x.key] = x.displayValue || x.value; });
    return {
      m: n.title || '',
      an: parseInt(p.year, 10) || null,
      km: numar(p.mileage),
      cp: numar(p.engine_power),
      f: (p.fuel_type || '').toLowerCase(),
      cl: p.color || null, // lista Autovit nu da culoarea; se completeaza mai jos prin filtrul de culoare
      p: (n.price && n.price.amount && n.price.amount.units) || null,
      z: (n.location && n.location.city && n.location.city.name) || '',
      src: 'autovit',
      u: n.url,
      // PureTech si 1.0 EcoBoost: regula e in curea-ulei.js
      warn: avertismentCurea(n.title, { f: p.fuel_type, cp: numar(p.engine_power), an: parseInt(p.year, 10) }),
      // Data postarii pe Autovit, ca azi.js sa arate doar ce e postat de ieri,
      // nu tot ce a intrat azi in lista.
      d: (n.createdAt || new Date().toISOString()).slice(0, 10),
    };
  });

  // Culoarea nu e in parameters din lista de rezultate (verificat 2026-12-01: dupa scanul de
  // dimineata 0 din 1177 masini aveau culoare). Autovit o da doar ca filtru, asa ca se
  // citeste cate o cautare pe culoare, cu aceleasi filtre, si se eticheteaza dupa url.
  // Cautarea cu o culoare necunoscuta poate ignora filtrul si returna tot: se sare daca
  // numarul de rezultate e aproape cel total.
  const CULORI = { white: 'Alb', black: 'Negru', grey: 'Gri', silver: 'Argintiu', blue: 'Albastru', red: 'Rosu', green: 'Verde',
    brown: 'Maro', beige: 'Bej', yellow: 'Galben', orange: 'Portocaliu', gold: 'Auriu', burgundy: 'Visiniu', violet: 'Violet' };
  const culoarePeUrl = new Map();
  for (const [cod, nume] of Object.entries(CULORI)) {
    try {
      let n = 0, total = 0;
      const gasite = [];
      for (let pagina = 1; pagina <= paginiMax; pagina++) {
        const u = `https://www.autovit.ro/autoturisme/de-la-${anMinim}`
          + `?search%5Bfilter_float_price%3Ato%5D=${pretMax}`
          + `&search%5Bfilter_float_mileage%3Ato%5D=${kmMax}`
          + `&search%5Bfilter_enum_color%5D=${cod}`
          + `&search%5Border%5D=created_at_first%3Adesc&page=${pagina}`;
        const r = await fetch(u, { headers: UA });
        if (!r.ok) throw new Error('autovit status ' + r.status);
        const c = dinNextData(await r.text());
        total = c.totalCount;
        c.edges.forEach(e => gasite.push(e.node && e.node.url));
        n += c.edges.length;
        if (c.edges.length < 32 || n >= total) break;
      }
      if (total >= totalCount * 0.9) { console.log(`  culoare ${cod}: filtru ignorat (${total}), sar`); continue; }
      gasite.forEach(u => { if (u && !culoarePeUrl.has(u)) culoarePeUrl.set(u, nume); });
      console.log(`  culoare ${nume}: ${total}`);
    } catch (e) { console.log(`  culoare ${cod}: nu am putut citi (${e.message})`); }
  }
  toate.forEach(x => { if (!x.cl) x.cl = culoarePeUrl.get(x.u) || null; });

  const masini = toate.filter(x => !CVADRICICLU.test(x.m));
  const potrivite = masini.filter(x => GARDA_INALTA.test(x.m));
  const joase = masini.filter(x => !GARDA_INALTA.test(x.m));

  console.log(`  ${toate.length - masini.length} cvadricicluri sarite`);
  console.log(`  ${joase.length} cu garda joasa, sarite`);
  console.log(`  ${potrivite.length} potrivite:`);
  potrivite.sort((a, b) => (a.p || 0) - (b.p || 0)).forEach(x =>
    console.log(`    ${String(x.p).padStart(6)} ${x.an} ${String(x.km).padStart(6)}km ${String(x.z).padEnd(14)} ${x.m}`));

  // Pana acum scanarea doar afisa potrivirile; nimic nu ajungea in masini.json
  // si lista de pe site statea pe loc.
  const cale = path.join(RADACINA, 'masini.json');
  const j = citesteJson(cale);
  const existente = new Set(j.masini.map(m => m.u));
  // Culoarea n-a fost salvata pana acum: se completeaza la masinile deja in lista
  const dupaUrl = new Map(potrivite.map(x => [x.u, x]));
  let colorate = 0;
  j.masini.forEach(m => { const x = dupaUrl.get(m.u); if (x && x.cl && !m.cl) { m.cl = x.cl; colorate++; } });
  if (colorate) fs.writeFileSync(cale, JSON.stringify(j, null, 1));
  console.log(`  ${colorate} masini existente au primit culoarea`);
  const adaugate = potrivite.filter(x => !existente.has(x.u));
  if (adaugate.length) {
    j.masini = j.masini.concat(adaugate).sort((a, b) => (a.p || 0) - (b.p || 0));
    j.actualizat = new Date().toISOString().slice(0, 10);
    fs.writeFileSync(cale, JSON.stringify(j, null, 1));
  }
  console.log(`  ${adaugate.length} adaugate in masini.json, lista are acum ${j.masini.length}`);

  noteazaCautare('Autovit', `${anMinim}+, sub ${pretMax} €, sub ${kmMax} km, toată țara`,
    { gasite: totalCount, potrivite: potrivite.length, adaugate: adaugate.length });
  return potrivite;
}

// ---------------------------------------------------------------- publi24

// publi24 raspunde la un GET obisnuit si isi tine anunturile in HTML, deci se
// citesc cu expresii regulate. Nu are JSON in pagina si nici API public.
function parsePubli24(html) {
  const out = [];
  for (const bloc of html.split('class="article-item').slice(1)) {
    const url = (bloc.match(/href='([^']+\.html)'/) || [])[1];
    if (!url) continue;
    const titlu = (bloc.match(/<p class="article-title[^"]*"[^>]*>\s*([^<]+)/)
      || bloc.match(/alt="([^"]{8,140})"/) || [])[1] || '';
    const pretTxt = (bloc.match(/class="article-price"[^>]*>\s*([^<]+)/) || [])[1] || '';
    const pret = numar(pretTxt.replace(/\s/g, ''));
    out.push({
      titlu: titlu.replace(/\s+/g, ' ').replace(/&#(\d+);/g, (m, c) => String.fromCharCode(c)).trim(),
      pret: /EUR|€/i.test(pretTxt) ? pret : null,
      url,
    });
  }
  return out;
}

async function scaneazaPubli24(pagini = 3) {
  const antet = { ...UA, 'Accept-Language': 'ro-RO,ro;q=0.9' };
  let toate = [];
  let total = null;
  for (let p = 1; p <= pagini; p++) {
    const u = `https://www.publi24.ro/anunturi/imobiliare/de-vanzare/sibiu/${p > 1 ? '?pag=' + p : ''}`;
    const r = await fetch(u, { headers: antet });
    if (!r.ok) { console.log(`publi24 pagina ${p}: status ${r.status}`); break; }
    const html = await r.text();
    if (total === null) total = numar((html.match(/search-result-total-items" content="(\d+)"/) || [])[1]);
    const a = parsePubli24(html);
    if (!a.length) break;
    toate = toate.concat(a);
  }
  const vazute = new Set();
  toate = toate.filter(x => !vazute.has(x.url) && vazute.add(x.url));

  // pe publi24 apar si terenuri si garsoniere in aceeasi lista
  const NU = /\bteren\b|garsonier|spatiu comercial|hala|depozit/i;
  const case_ = toate.filter(x => /\bcas[aă]\b|vil[aă]/i.test(x.titlu) && !NU.test(x.titlu));
  console.log(`publi24: ${total} anunturi in total, ${toate.length} citite, ${case_.length} case`);
  case_.filter(x => x.pret && x.pret <= 190000).sort((a, b) => a.pret - b.pret).forEach(x =>
    console.log(`  ${String(x.pret).padStart(7)} ${x.titlu.slice(0, 64)}\n          ${x.url}`));
  return case_;
}

// ------------------------------------------------------------------- diff

function snapshoturi() {
  if (!fs.existsSync(DOSAR_SNAPSHOT)) return [];
  return fs.readdirSync(DOSAR_SNAPSHOT).filter(f => f.startsWith('storia-')).sort()
    .map(f => ({ nume: f, cale: path.join(DOSAR_SNAPSHOT, f) }));
}
function ultimulSnapshot() { const s = snapshoturi(); return s[s.length - 1] || null; }

function diferente() {
  const s = snapshoturi();
  if (s.length < 2) return console.log('am nevoie de doua snapshoturi ca sa compar');
  const vechi = citesteJson(s[s.length - 2].cale), nou = citesteJson(s[s.length - 1].cale);
  console.log(`${s[s.length - 2].nume} -> ${s[s.length - 1].nume}`);
  const mv = new Map(vechi.map(x => [x.url, x])), mn = new Map(nou.map(x => [x.url, x]));

  const noi = nou.filter(x => !mv.has(x.url) && !x.exclus);
  const disparute = vechi.filter(x => !mn.has(x.url));
  const scumpiri = [];
  nou.forEach(x => { const v = mv.get(x.url); if (v && v.pret !== x.pret) scumpiri.push({ x, vechi: v.pret }); });

  console.log(`\nANUNTURI NOI (${noi.length})`);
  noi.forEach(x => {
    const curte = x.teren ? x.teren - Math.round(x.mpu * 0.75) : null;
    console.log(`  ${String(x.pret).padStart(7)} ${String(x.mpu || '?').padStart(4)}mpu curte~${curte || '?'} ${(x.stare || '?').padEnd(14)} ${x.zona}`);
    console.log(`          ${String(x.titlu).slice(0, 78)}`);
    console.log(`          ${x.url}`);
  });
  console.log(`\nDISPARUTE (${disparute.length})`);
  disparute.forEach(x => console.log(`  ${String(x.pret).padStart(7)} ${String(x.titlu).slice(0, 62)}`));
  console.log(`\nPRET SCHIMBAT (${scumpiri.length})`);
  scumpiri.forEach(p => {
    const d = p.x.pret - p.vechi;
    console.log(`  ${String(p.vechi).padStart(7)} -> ${String(p.x.pret).padStart(7)} (${d > 0 ? '+' : ''}${d}) ${String(p.x.titlu).slice(0, 56)}`);
  });
  return { noi, disparute, scumpiri };
}

// ------------------------------------------------------------------- main

(async () => {
  const cmd = process.argv[2] || 'tot';
  if (cmd === 'linkuri') await verificaLinkuri();
  else if (cmd === 'storia') await scaneazaStoria();
  else if (cmd === 'masini') await scaneazaMasini();
  else if (cmd === 'publi24') await scaneazaPubli24();
  else if (cmd === 'dubluri') await gasesteDubluri();
  else if (cmd === 'diff') diferente();
  else if (cmd === 'tot') {
    console.log('--- linkuri moarte ---'); await verificaLinkuri();
    console.log('\n--- scanare storia ---'); await scaneazaStoria();
    console.log('\n--- masini pe autovit ---'); await scaneazaMasini();
    console.log('\n--- diferente fata de ieri ---'); diferente();
    console.log('\n--- dubluri dupa poze ---'); await gasesteDubluri();
  } else {
    console.log('comenzi: linkuri | storia | masini | publi24 | dubluri | diff | tot');
  }
  // Conexiunile ramase deschise tineau procesul in viata inca ~2,5 minute
  // dupa ce terminase treaba (linkuri: 70s de lucru, 218s pana la iesire).
  process.exit(0);
})().catch(e => { console.error('EROARE:', e.message); process.exit(1); });
