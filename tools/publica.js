// Duce rezultatul scanarii in date.json, adica veriga care lipsea intre
// "scan.js storia" si site: scanarea scria doar un snapshot, iar anunturile
// noi nu ajungeau niciodata pe pagina.
//
//   node tools/publica.js            arata ce s-ar schimba, fara sa scrie
//   node tools/publica.js --scrie    scrie efectiv in date.json
//   node tools/publica.js --doar-curte --scrie   doar curtea calculata, lista neatinsa
//
// Scoate anunturile moarte (410/404, cu reluare pentru raspunsurile neclare)
// si adauga din ultimul snapshot ce nu e deja in lista si nu a fost exclus
// automat. Compara dupa ID-ul de la capatul linkului, nu dupa tot linkul:
// Storia redenumeste uneori linkul pastrand acelasi ID.

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..');
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 'Accept': 'text/html' };
const AZI = new Date().toISOString().slice(0, 10);
const SCRIE = process.argv.includes('--scrie');
// Doar curtea calculata, fara sa umble la lista: nu verifica anunturile moarte si
// nu adauga nimic din snapshot. Pentru cand vreau doar sa completez gmd pe ce e
// deja publicat, fara sa bag 138 de anunturi noi in acelasi pas (2026-12-24).
const DOAR_CURTE = process.argv.includes('--doar-curte');

const idAnunt = u => ((String(u).match(/-(ID[A-Za-z0-9]+)(?:\.html)?$/) || [])[1]) || u;

// Pagina filtreaza implicit pe curte proprie confirmata si pe minim 100 mp de
// curte, iar un anunt cu gm sau c pe null nu trece niciunul din filtre - adica
// e pe site dar nu se vede. De aceea suprafata curtii si tipul ei se scot din
// descriere, nu se lasa necompletate.
function curteDinDescriere(text) {
  if (!text) return null;
  const tipare = [
    // Prima: cifra de dupa "din care" bate cifra dinainte. "o curte de 133 mp din
    // care aproximativ 90 mp reprezinta curtea libera" intra in date.json ca
    // "curte libera 133 mp" si casa trecea de minimul de 100 mp cu 90 mp reali
    // (Mihai, 2026-12-12, casa din Arhitectilor: "nu are gradina").
    /din\s+care\s*(?:(?:aproximativ|aprox\.?|cca\.?|circa|~)?\s*(\d{2,4})\s*(?:mp|m2|m²)\s*(?:reprezint[aă]|sunt|este|e|ocup[aă])?\s*(?:o\s+|a\s+)?(?:curte[a]?|gr[aă]din[aă])\s*(?:liber|verde)|(?:curte[a]?|gr[aă]din[aă])\s*(?:liber[aă]?|verde)\s*(?:de|:|,)?\s*(?:aproximativ|aprox\.?|cca\.?|circa|~)?\s*(\d{2,4})\s*(?:mp|m2|m²))/i,
    /(?:teren|curte|gr[aă]din[aă])\s+liber[aă]?\s*(?:de|:)?\s*(\d{2,4})\s*(?:mp|m2|m²)/i,
    /(?:curte|gr[aă]din[aă])\s+(?:proprie\s+)?(?:de|cu)\s*(\d{2,4})\s*(?:mp|m2|m²)/i,
    /(\d{2,4})\s*(?:mp|m2|m²)\s+(?:de\s+)?(?:teren\s+liber|curte|gr[aă]din[aă])/i,
  ];
  for (const re of tipare) {
    const m = text.match(re);
    if (m) {
      // Primul tipar are cifra in grupul 1 sau 2, dupa cum e scrisa fraza
      const v = parseInt(m[1] || m[2], 10);
      if (v >= 20 && v <= 5000) return v;
    }
  }
  return null;
}

// Cand anuntul nu scrie curtea, pagina o ascundea de tot: filtrul ei porneste pe
// minim 100 mp de curte, iar o casa fara cifra nu trece. Raportul de dimineata o
// socotea totusi (casa de 212.000 € din Est statea pe locul 3 cu "curte ~280 mp"
// si nu se vedea nicaieri pe site, 2026-12-24). Deci scriu aici aceeasi cifra pe
// care o calculeaza raportul, in campul gmd, pe care pagina il arata ca "cel
// putin N mp, teren minus casa". Regula e cea din tools/azi.js, curteLibera():
// terenul din anunt minus mp utili x 0,7 (amprenta estimata). Nu inlocuieste gm,
// care vine din anunt; se pune doar unde gm lipseste.
function curteCalculata(o) {
  if (o.k !== 'casa' || o.gm || !o.a) return null;
  const m = String(o.g || '').match(/teren\s+(\d{2,5})\s*mp/i);
  if (!m) return null;
  return Math.max(0, Number(m[1]) - Math.round(o.a * 0.7));
}

// Tipul curtii NU se deduce din titlu sau din categoria anuntului, oricat ar parea
// ca se poate (2026-12-24). Pe imobiliare.ro categoria din link pare echivalenta cu
// 'Tip clădire: singur in curte' de pe Storia, dar nu e: ea spune cum e cladirea,
// nu curtea. Contraexemplu verificat pe 2026-12-24, oferta 275793214 (Lazaret,
// 106.999 €) - categoria e "Case individuale", iar descrierea scrie "Curte comună
// cu încă 2 vecini". Deci ar fi trecut drept curte proprie o casa cu curtea
// impartita cu doi vecini. Cu cuvintele care chiar spun ceva despre curte ("singur
// in curte", "curte proprie") nu se prinde nimic: niciunul din cele 246 de titluri
// fara tipul curtii nu le contine, fiindca stau in descriere, iar descrierile
// anunturilor din afara Storiei nu ajung in date.json (tools/imobiliare-extract.js
// citeste doar pagina de lista).
//
// Singura cale corecta e sa fie citit din pagina fiecarui anunt. Asta s-a facut pe
// 2026-12-24 pentru toate cele 133 de case de pe imobiliare.ro, iar ce scrie fiecare
// despre curte, cu propozitia ca dovada, e in snapshotul imobiliare-curte-<data>.json:
// 42 cu curte proprie, 21 cu curte comuna, 70 care nu spun nimic.
function curteCitita() {
  const dosar = path.join(__dirname, 'snapshots');
  const f = fs.readdirSync(dosar).filter(x => x.startsWith('imobiliare-curte-')).sort().pop();
  if (!f) return new Map();
  return new Map(JSON.parse(fs.readFileSync(path.join(dosar, f), 'utf8')).case.map(c => [String(c.id), c.c]));
}
// Ce scrie in pagina anuntului bate ce era in date.json: 21 de case aveau deja
// "proprie" pus pe alt drum, iar anuntul insusi e sursa mai buna. Cheia e numarul
// de la capatul linkului.
function tipCurteCitit(o, citite) {
  if (o.k !== 'casa' || o.src !== 'imobiliare') return null;
  const m = String(o.u || '').match(/-(\d+)$/);
  return m ? citite.get(m[1]) || null : null;
}

// building_type 'detached' se afiseaza pe Storia ca 'Tip clădire: singur in
// curte'. E un camp completat de vanzator, deci trece drept confirmare, nu
// absenta mentiunii - exact ce cere filtrul de curte proprie.
function tipCurte(text, formaCladire) {
  const t = text || '';
  if (/curte\s+comun|[iî]n\s+comun|cot[aă][\s-]+parte|indiviz[aă]/i.test(t)) return 'comuna';
  if (formaCladire === 'detached') return 'proprie';
  if (/curte\s+proprie|curte\s+privat|curte\s+individual|singur\s+[iî]n\s+curte|f[aă]r[aă]\s+p[aă]r[tț]i\s+comune/i.test(t)) return 'proprie';
  return null;
}

async function stare(u) {
  try {
    const s = (await fetch(u, { method: 'HEAD', redirect: 'manual', headers: UA })).status;
    // publi24 da 404 la HEAD pentru anunturi vii; confirm cu GET.
    if (s === 404 || s === 410) return (await fetch(u, { redirect: 'manual', headers: UA })).status;
    return s;
  } catch (e) { return 0; }
}

async function paralel(lista, n, fn) {
  const rez = new Array(lista.length); let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, lista.length) }, async () => {
    while (true) { const k = i++; if (k >= lista.length) return; rez[k] = await fn(lista[k]); }
  }));
  return rez;
}

function ultimulSnapshot() {
  const dosar = path.join(__dirname, 'snapshots');
  if (!fs.existsSync(dosar)) return null;
  const f = fs.readdirSync(dosar).filter(x => x.startsWith('storia-')).sort().pop();
  return f ? path.join(dosar, f) : null;
}

(async () => {
  const caleDate = path.join(RADACINA, 'date.json');
  const j = JSON.parse(fs.readFileSync(caleDate, 'utf8'));
  const inainte = j.anunturi.length;

  if (DOAR_CURTE) {
    const cu = j.anunturi.filter(o => curteCalculata(o) != null).length;
    const citite = curteCitita();
    const tip = j.anunturi.filter(o => { const c = tipCurteCitit(o, citite); return c && c !== o.c; });
    console.log(`date.json: ${inainte} anunturi, lista neatinsa`);
    console.log(`  ${cu} case fara curte in anunt primesc curtea calculata (teren minus casa)`);
    console.log(`  ${tip.length} case primesc tipul curtii citit din pagina anuntului`
      + ` (${tip.filter(o => tipCurteCitit(o, citite) === 'proprie').length} proprie,`
      + ` ${tip.filter(o => tipCurteCitit(o, citite) === 'comuna').length} comuna)`);
    if (!SCRIE) return console.log('\n(proba; ruleaza cu --scrie ca sa salvez)');
    j.anunturi.forEach(o => { const g = curteCalculata(o); if (g != null) o.gmd = g; else delete o.gmd; });
    j.anunturi.forEach(o => { const c = tipCurteCitit(o, citite); if (c) o.c = c; });
    j.actualizat = new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Bucharest' }).slice(0, 16);
    fs.writeFileSync(caleDate, JSON.stringify(j, null, 1));
    return console.log('\nscris in date.json');
  }

  // 1. anunturi moarte
  const stari = await paralel(j.anunturi, 12, o => o.u ? stare(o.u) : 200);
  const deReluat = [];
  stari.forEach((s, k) => { if (s !== 200 && s !== 410 && s !== 404) deReluat.push(k); });
  // Cand Storia blocheaza aproape tot, reluarea lenta nu scoate nimic si
  // costa ~5 minute (2026-10-16: 965 din 985). Incertele raman in lista.
  const blocate = deReluat.length > j.anunturi.length / 2;
  if (blocate) console.log(`  ${deReluat.length} din ${j.anunturi.length} blocate, nu le reiau`);
  for (const k of blocate ? [] : deReluat) {
    await new Promise(r => setTimeout(r, 250));
    stari[k] = await stare(j.anunturi[k].u);
  }
  const morti = [];
  const vii = j.anunturi.filter((o, k) => {
    if (stari[k] === 410 || stari[k] === 404) { morti.push(o); return false; }
    return true;
  });

  // 2. anunturi noi din ultimul snapshot, plus preturile schimbate la cele
  // existente - fara asta, o scadere de pret nu ajunge niciodata pe site
  const snap = ultimulSnapshot();
  const noi = [];
  const schimbate = [];
  if (snap) {
    const s = JSON.parse(fs.readFileSync(snap, 'utf8'));
    const dupaId = new Map(s.filter(x => x.pret).map(x => [idAnunt(x.url), x]));
    for (const o of vii) {
      const x = dupaId.get(idAnunt(o.u));
      if (x && x.pret !== o.p) {
        schimbate.push({ t: o.t, vechi: o.p, nou: x.pret });
        o.p = x.pret;
        o.d = AZI;
      }
    }
    const existente = new Set(vii.map(o => idAnunt(o.u)));
    for (const x of s) {
      if (x.exclus || !x.pret) continue;
      if (existente.has(idAnunt(x.url))) continue;
      if (x.tip === 'casa' && x.pret > 250000) continue;
      if (x.tip === 'apartament' && (x.camere !== 'TWO' || x.pret > 110000)) continue;
      existente.add(idAnunt(x.url));
      const text = `${x.titlu} ${x.descriere || ''}`;
      const gm = curteDinDescriere(text);
      noi.push({
        k: x.tip === 'casa' ? 'casa' : 'ap',
        p: x.pret, t: x.titlu, z: x.zona || 'Sibiu',
        r: { ONE: 1, TWO: 2, THREE: 3, FOUR: 4, FIVE: 5, SIX: 6 }[x.camere] || null,
        a: x.mpu || null,
        g: gm ? `curte libera ${gm} mp` : (x.teren ? `teren ${x.teren} mp` : null),
        gm, c: tipCurte(text, x.formaCladire),
        src: 'storia', u: x.url,
        warn: x.stare === 'to_renovation' ? 'Declarata de renovat in fisa tehnica.' : null,
        d: AZI,
      });
    }
  }

  console.log(`date.json: ${inainte} anunturi`);
  console.log(`  ${morti.length} moarte, de scos`);
  console.log(`  ${schimbate.length} cu pret schimbat`);
  schimbate.sort((a, b) => (a.nou - a.vechi) - (b.nou - b.vechi)).forEach(x => {
    const d = x.nou - x.vechi;
    console.log(`    ${String(x.vechi).padStart(7)} -> ${String(x.nou).padStart(7)} (${d > 0 ? '+' : ''}${d})  ${String(x.t).slice(0, 52)}`);
  });
  console.log(`  ${noi.length} noi, de adaugat`);
  noi.forEach(x => console.log(`    ${x.k === 'casa' ? 'casa' : 'ap  '} ${String(x.p).padStart(7)} ${String(x.a || '?').padStart(4)}mpu ${String(x.z).padEnd(18)} ${String(x.t).slice(0, 56)}`));
  console.log(`  rezultat: ${vii.length + noi.length} anunturi`);

  const toate = vii.concat(noi);
  const cuCurteCalculata = toate.filter(o => curteCalculata(o) != null).length;
  console.log(`  ${cuCurteCalculata} case fara curte in anunt primesc curtea calculata (teren minus casa)`);

  if (!SCRIE) { console.log('\n(proba; ruleaza cu --scrie ca sa salvez)'); return; }
  toate.forEach(o => { const g = curteCalculata(o); if (g != null) o.gmd = g; else delete o.gmd; });
  j.anunturi = toate;
  // Cu ora, ca pe site sa se vada cand a rulat (Mihai, 2026-10-28)
  j.actualizat = new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Bucharest' }).slice(0, 16);
  fs.writeFileSync(caleDate, JSON.stringify(j, null, 1));
  console.log('\nscris in date.json');
})().catch(e => { console.error('EROARE:', e.message); process.exit(1); });
