// Cost pe mp utili si pretul fata de piata, pentru fiecare casa din date.json.
//
//   node tools/piata-case.js            proba
//   node tools/piata-case.js --scrie    scrie campurile in date.json
//
// Mihai, 2026-12-01: "la fiecare card din top sa fie cat e metrul patrat ca si
// cost, metrul util, cat e curtea libera, avantaje, dezavantaje, daca e sub
// pretul pietei sau nu, ca la masini". Cardul din pagina citeste campurile de aici.
//
// Pe fiecare casa scrie:
//   pmp   pretul cerut / mp utili (rotunjit)
//   pm    mediana €/mp utili a celorlalte case comparabile
//   pn    cate case au intrat in mediana
//   pmin, pmax   intervalul lor
//   ps    "cartier" daca au fost cel putin 5 in acelasi cartier, altfel "oras"
//
// Ce NU face: nu tine cont de teren si de stare. €/mp utili premiaza casa mica
// cu curte mare si pedepseste casa mare fara curte, de aceea cardul o spune si
// regulile (REGULI.md §3) interzic clasamentul dupa €/mp: aici doar se afiseaza.
// Prețul cerut nu e pretul pietei; mediana e a preturilor cerute.

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..');
const SCRIE = process.argv.includes('--scrie');
const MIN_CARTIER = 5;

const fara = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const cartier = o => fara(String(o.z || '').replace(/\s*\(.*?\)/g, '').replace(/,\s*Sibiu$/i, '').trim());
const mediana = v => { const s = v.slice().sort((a, b) => a - b); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };

const { FARA_COMISION, costTotal } = require('./achizitie');

const cale = path.join(RADACINA, 'date.json');
const j = JSON.parse(fs.readFileSync(cale, 'utf8'));

// Descrierile Storia din ultimul snapshot, ca sa aflu "comision 0". Anunturile din
// alte surse n-au descriere in date.json: ele pastreaza `fc` pus la intrare
// (surse-case.js) sau de mana, dupa ce am citit anuntul.
const dosar = path.join(__dirname, 'snapshots');
const ultim = fs.existsSync(dosar) ? fs.readdirSync(dosar).filter(x => /^storia-\d{4}-\d{2}-\d{2}\.json$/.test(x)).sort().pop() : null;
const text = new Map();
// Cand vinde proprietarul nu e nicio agentie care sa ia comision. Storia o spune
// in rezultatul cautarii (isPrivateOwner), iar scan.js o salveaza ca `privat`;
// azi.js o foloseste de mult in punctaj, dar in date.json nu ajungea, deci cardul
// de pe pagina adauga mai departe 2% la o casa vanduta de proprietar (Mihai,
// 2026-12-12, casa din Arhitectilor: "eu am vazut ca e direct proprietar deci
// fara comision si negociabil ... unde scrie ?" - nicaieri, era pus din oficiu).
const proprietar = new Set();
if (ultim) JSON.parse(fs.readFileSync(path.join(dosar, ultim), 'utf8')).forEach(x => {
  text.set(x.url, `${x.titlu || ''} ${x.descriere || ''}`);
  if (x.privat) proprietar.add(x.url);
});
// Comisionul aflat de la agent prin viu grai nu e scris in niciun anunt, deci
// FARA_COMISION n-are ce prinde in text: vine din corectii.json, acelasi fisier
// pe care il citeste si azi.js. Pana pe 2026-12-12 doar azi.js il citea, iar
// pagina publicata arata mai departe cost total cu 2% comision la o casa cu
// comision 0 (Mihai: "ca nu e comision am tot zis").
const idAnunt = u => ((String(u).match(/-(ID[A-Za-z0-9]+)(?:\.html)?$/) || [])[1]) || String(u);
const CORECTII = new Map(JSON.parse(fs.readFileSync(path.join(__dirname, 'corectii.json'), 'utf8'))
  .case.map(c => [c.id, c]));
const corectie = o => CORECTII.get(idAnunt(o.u)) || CORECTII.get(o.u);

// Costul real: pret + notar/intabulare + comision (0 cand anuntul scrie asa
// sau cand o corectie spune ca agentul nu ia comision)
const faraC = o => {
  const c = corectie(o);
  if (c && c.fc != null) return !!c.fc;
  return !!o.fc || proprietar.has(o.u) || FARA_COMISION.test(text.get(o.u) || o.t || '');
};

// Comparabile: case din oras, vii, nededublate, cu pret si mp utili credibili
const comp = j.anunturi.filter(o => o.k === 'casa' && !o.mort && !o.dup && !o.af && o.p >= 20000 && o.a >= 40 && o.a <= 300)
  .map(o => ({ o, c: cartier(o), pmp: costTotal(o.p, faraC(o)) / o.a }));

let puse = 0, pecartier = 0, faraComisionN = 0;
j.anunturi.forEach(o => {
  if (o.k !== 'casa') return;
  // `fc` ramane: la anunturile din alte surse il pune intrarea sau citirea de mana
  ['pmp', 'pm', 'pn', 'pmin', 'pmax', 'ps', 'ct', 'pv'].forEach(k => delete o[k]);
  if (!(o.p >= 20000 && o.a >= 40)) return;
  if (faraC(o)) { o.fc = true; faraComisionN++; }
  // `pv` doar ca pagina sa scrie de ce nu e comision: proprietarul, nu anuntul.
  if (proprietar.has(o.u)) o.pv = true;
  o.ct = costTotal(o.p, !!o.fc);
  const celelalte = comp.filter(x => x.o !== o);
  const acelasi = celelalte.filter(x => x.c && x.c === cartier(o));
  const baza = acelasi.length >= MIN_CARTIER ? acelasi : celelalte;
  const v = baza.map(x => x.pmp);
  o.pmp = Math.round(o.ct / o.a);
  o.pm = Math.round(mediana(v));
  o.pn = v.length;
  o.pmin = Math.round(Math.min(...v));
  o.pmax = Math.round(Math.max(...v));
  o.ps = baza === acelasi ? 'cartier' : 'oras';
  puse++; if (o.ps === 'cartier') pecartier++;
});

console.log(`case cu cost/mp calculat: ${puse} (${pecartier} fata de cartier, ${puse - pecartier} fata de oras)`);
const z = j.anunturi.find(o => (o.u || '').endsWith('IDFYSP'));
if (z && z.pmp) console.log(`  ex. Gusterita 145.000: ${z.pmp} €/mp, mediana ${z.pm} (n=${z.pn}, ${z.pmin}-${z.pmax}, ${z.ps})`);

if (!SCRIE) { console.log('\n(proba; ruleaza cu --scrie ca sa salvez)'); process.exit(0); }
fs.writeFileSync(cale, JSON.stringify(j, null, 1));
console.log('scris in date.json');
