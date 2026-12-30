// Parerile despre apa din Raja Ampat, stranse din toate sursele intr-un singur loc,
// si numarate pe zone.
//
// S-a nascut din intrebarea lui Mihai (30 decembrie 2026): "ai cautat la comentarii
// doar de pe site nu si de pe booking ?" si apoi "de peste tot". Pina atunci tot
// clasamentul statea pe parerile de pe site-ul asociatiei, care tine chiar pensiunile
// alea. O singura sursa, cu un interes.
//
// Cum se foloseste:
//   node tools/raja-ampat/pareri.js            - numara si scrie raportul pe zone
//   node tools/raja-ampat/pareri.js --adauga <fisier.json>  - baga pareri noi in corpus
//
// Corpusul: tools/snapshots/raja-ampat-pareri-toate.json
// Pasii din browser pentru Google si Booking: tools/browser/pareri-cazari.md

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..', '..');
const CORPUS = path.join(RADACINA, 'tools', 'snapshots', 'raja-ampat-pareri-toate.json');

// ---------------------------------------------------------------- zonele
// Fiecare pensiune pusa pe zona ei. Numele vin asa cum le scriu sursele, deci
// potrivirea e pe bucata de nume, nu pe egalitate.
const ZONE = [
  ['Gam est', ['Yenros', 'Yengkris', 'Diva Homestay', 'Yenwar', 'Aldejus', 'Famangkor', 'Aldy homestay']],
  ['Gam', ['Yenanas', 'Efenli Arnes', 'Yenbainus', 'Anno Homestay', 'Yendebabo', 'Nyanse']],
  ['Gam sud', ['Corepen', 'Mandarin Homestay', 'Kordiris', 'Beser Bay', 'Wainay', 'Binn Betew', 'Tapor Aikos', 'Coconut Homestay', 'Indos Dive', 'Methos']],
  ['Gam vest', ['Avinsea', 'Korbekwan']],
  ['Friwen', ['Korain', 'Nyandetor', 'Amfriwen']],
  ['Kri', ['Delvin', 'Byuk Beya', 'Nyandesner', 'Bin Meos', 'Junior Homestay', 'Brar Homestay', 'Lukson',
    'Yenbuba', 'Kri Guesthouse', 'Mangkur Kodon', 'Iko Homestay', 'Firdas', 'Warahnus', 'Yenkoranu',
    'Mambetron', 'Awom Brothers', 'Lumba Lumba', 'Turtle Homestay', 'Sorido']],
  ['Mansuar', ['Tanjung Mansuar', 'Ransiwor', 'Sawedi', 'Erens', 'Gibran', 'Napoleon Sawandarek', 'Ingkri', 'Sawandarek']],
  ['Arborek', ['Kayafyof', 'Kalabia', 'Mawar', 'Adefiro', 'Arborek Dive', 'Arborek Homestay', 'Worisun',
    'Par Fray', 'Sehati', 'Lalosi', 'Happy Homestay', 'Tambower']],
  ['Fam si Piaynemo', ['Fam Homestay', 'Mandarou', 'Saukabu', 'Tanjung Mefiyai', 'Raja Ampat Sunrise',
    'Mares Homestay', 'Fam Wall', 'Aibaf', 'Gloria', 'Yenmankankan', 'Sunrise Raja Ampat']],
  ['Birie', ['Biryei', 'Yenaduak', 'Kriss Iba']],
  ['Linga Waisai', ['Warimpurem', 'Yenkangkanes', 'Wapnansan', 'Sanara']],
  ['Dayan', ['Snonbepur', 'Dayan Dive']],
  ['Batanta', ['Dugong', 'Rissen', 'Marwes', 'Yenbeyar', 'Batanta Panorama']],
  ['Rufas', ['Rufas Homestay', 'Lagoon Homestay']],
  ['Alte insule', ['Jou Suba', 'Coco Huts', 'Saudori', 'Bon Wauw', 'Subdikar', 'Meos Ambower', 'Mandum', 'Manggara']],
];

function zonaLui(nume) {
  const n = String(nume || '').toLowerCase();
  for (const [zona, lista] of ZONE) for (const cheie of lista) if (n.includes(cheie.toLowerCase())) return zona;
  return 'necunoscuta';
}

// ---------------------------------------------------------------- ce cautam in text
// Fiecare masura are vorbele care o aprind. Le tinem aici, intr-un singur loc,
// ca sa se vada din ce iese fiecare numar.
// Numele pensiunii se scoate din text inainte de numaratoare.
// Nascuta din 2026-12-30: "Dugong Homestay" era numarat drept dugong vazut in apa,
// si scotea Batanta pe primul loc la animale mari (52,9%, din 85 de pareri ale ei).
function faraNume(p) {
  let t = p.text || '';
  for (const w of (p.cazare || '').split(/\s+/)) {
    if (w.length > 3) t = t.split(new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\const MASURI') + '\\b', 'gi')).join(' ');
  }
  return t;
}

const MASURI = {
  curentTare: /(strong current|stong current|powerful current|ripping current|current[s]? (?:is|was|are|were|can be|could be) (?:very )?(?:strong|powerful)|fight(?:ing)? (?:with |against )?the current|swept|carried away|be careful (?:of|with) the current|beware of (?:the )?(?:very )?(?:strong|powerful)|hard to swim|difficult to swim)/i,
  curentSlab: /(no current|without (?:strong )?current|little in the way of current|current[s]? (?:is|was|are|were) (?:not )?(?:very )?(?:mild|gentle|weak|calm|light|slight)|never very strong|hardly any current|current.{0,20}\(easy\))/i,
  apaLimpede: /(crystal clear|very clear water|water (?:is|was) (?:so |very |crystal )?clear|excellent visibility|visibility (?:is|was) (?:very |always )?(?:good|high|great|excellent))/i,
  apaTulbure: /(murky|turbid|poor visibility|visibility (?:is|was) (?:poor|bad|low)|cloudy water|bad visibility)/i,
  coralBun: /(healthy coral|beautiful coral|amazing (?:coral|reef)|coral.{0,25}(?:pristine|thriving|intact)|best reef|stunning reef|reef (?:is|was) (?:amazing|stunning|beautiful|incredible|fantastic|superb))/i,
  coralStricat: /(dead coral|bleached|coral.{0,25}(?:destroyed|damaged|broken|dying)|reef (?:is|was) (?:dead|destroyed|damaged|poor|not (?:very )?(?:good|nice))|rubble|mostly dead)/i,
  refluxGreu: /((?:at |during )?low tide.{0,90}(?:impossible|difficult|can.?t|cannot|too shallow|no water|walk out|not possible|hard to)|(?:impossible|difficult|too shallow).{0,60}(?:at |during )?low tide)/i,
  intriUsor: /(easy (?:access|entry)|enter the water (?:easily|anytime)|jetty|any tide|even at low tide|straight (?:in|into) the water|right from the beach|from the beach)/i,
};

function masoara(text) {
  const out = {};
  for (const [k, re] of Object.entries(MASURI)) out[k] = re.test(text) ? 1 : 0;
  return out;
}

// ---------------------------------------------------------------- corpusul
function citesteCorpus() {
  if (!fs.existsSync(CORPUS)) return { scris: null, pareri: [] };
  return JSON.parse(fs.readFileSync(CORPUS, 'utf8'));
}

function scrieCorpus(c) {
  c.scris = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(CORPUS, JSON.stringify(c, null, 1).replace(/\n/g, '\r\n'));
}

// O parere: {sursa, cazare, zona, data, nota, text}
// sursa: 'asociatie' | 'google' | 'booking' | 'tripadvisor'
function adauga(c, pareri) {
  const vazute = new Set(c.pareri.map(p => p.sursa + '|' + p.cazare + '|' + (p.text || '').slice(0, 120)));
  let noi = 0;
  for (const p of pareri) {
    const text = String(p.text || '').replace(/\s+/g, ' ').trim();
    if (text.length < 25) continue;
    const cheie = p.sursa + '|' + p.cazare + '|' + text.slice(0, 120);
    if (vazute.has(cheie)) continue;
    vazute.add(cheie);
    c.pareri.push({ sursa: p.sursa, cazare: p.cazare, zona: p.zona || zonaLui(p.cazare), data: p.data || null, nota: p.nota ?? null, text });
    noi++;
  }
  return noi;
}

// Parerile de pe site-ul asociatiei, din instantaneul care le are deja.
function dinAsociatie() {
  const f = path.join(RADACINA, 'tools', 'snapshots', 'raja-ampat-recif-2026-12-27.json');
  if (!fs.existsSync(f)) return [];
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const out = [];
  for (const c of j.cazari) for (const t of (c.texte || [])) {
    const s = typeof t === 'string' ? t : (t.text || '');
    const d = (s.match(/—\s*([A-Z][a-z]+ \d{1,2}, \d{4})/) || [])[1] || null;
    out.push({ sursa: 'asociatie', cazare: c.nume, data: d, nota: null, text: s });
  }
  return out;
}

// ---------------------------------------------------------------- raportul
function raport(c) {
  const peZona = {};
  for (const p of c.pareri) {
    const z = p.zona || 'necunoscuta';
    peZona[z] = peZona[z] || { pareri: 0, surse: {}, cazari: new Set() };
    const g = peZona[z];
    g.pareri++; g.surse[p.sursa] = (g.surse[p.sursa] || 0) + 1; g.cazari.add(p.cazare);
    const m = masoara(faraNume(p));
    for (const [k, v] of Object.entries(m)) g[k] = (g[k] || 0) + v;
  }
  const randuri = Object.entries(peZona).map(([zona, g]) => {
    const la100 = (x) => g.pareri ? +(100 * (g[x] || 0) / g.pareri).toFixed(1) : 0;
    return {
      zona, pareri: g.pareri, cazari: g.cazari.size, surse: g.surse,
      curentTare: la100('curentTare'), curentSlab: la100('curentSlab'),
      apaLimpede: la100('apaLimpede'), apaTulbure: la100('apaTulbure'),
      coralBun: la100('coralBun'), coralStricat: la100('coralStricat'),
      refluxGreu: la100('refluxGreu'), intriUsor: la100('intriUsor'),
      // apa buna = limpede si fara curent, fara reflux care te tine pe uscat
      scorApa: +(la100('apaLimpede') + la100('curentSlab') - la100('apaTulbure') - la100('curentTare') - la100('refluxGreu')).toFixed(1),
    };
  }).filter(r => r.pareri >= 20).sort((a, b) => b.scorApa - a.scorApa);
  return randuri;
}

// ---------------------------------------------------------------- pornirea
if (require.main === module) {
  const arg = process.argv.slice(2);
  const c = citesteCorpus();

  if (arg[0] === '--adauga') {
    const noi = JSON.parse(fs.readFileSync(arg[1], 'utf8'));
    const n = adauga(c, Array.isArray(noi) ? noi : noi.pareri);
    scrieCorpus(c);
    console.log('adaugate: ' + n + '   corpusul are acum ' + c.pareri.length + ' pareri');
    process.exit(0);
  }

  // la prima rulare, baga ce avem deja de la asociatie
  const n = adauga(c, dinAsociatie());
  if (n) { scrieCorpus(c); console.log('luate de la asociatie: ' + n); }

  const r = raport(c);
  console.log('\nCorpus: ' + c.pareri.length + ' pareri');
  const peSursa = {};
  for (const p of c.pareri) peSursa[p.sursa] = (peSursa[p.sursa] || 0) + 1;
  console.log('Pe surse: ' + Object.entries(peSursa).map(([k, v]) => k + ' ' + v).join(', '));
  console.log('\nZONA                 PARERI  LIMPEDE  TULBURE  FARA-CUR  CU-CURENT  REFLUX  SCOR');
  for (const x of r) {
    console.log(x.zona.padEnd(21).slice(0, 21)
      + String(x.pareri).padStart(6)
      + String(x.apaLimpede).padStart(9) + String(x.apaTulbure).padStart(9)
      + String(x.curentSlab).padStart(10) + String(x.curentTare).padStart(11)
      + String(x.refluxGreu).padStart(8) + String(x.scorApa).padStart(7));
  }
  console.log('\nCifrele sint la suta de pareri. Scorul: limpede + fara curent - tulbure - cu curent - reflux greu.');
}

module.exports = { ZONE, zonaLui, MASURI, masoara, citesteCorpus, scrieCorpus, adauga, raport, CORPUS };
