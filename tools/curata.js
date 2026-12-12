// Scoate din date.json ce nu vrea sa vada deloc: anunturi din afara orasului
// Sibiu si anunturi cu curte comuna. Filtrele paginii le ascundeau doar cand
// erau bifate, iar listele scoase din date - istoricul de preturi, tabelele -
// le aratau oricum.
//
//   node tools/curata.js            proba
//   node tools/curata.js --scrie    scrie in date.json

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..');
const SCRIE = process.argv.includes('--scrie');

// Localitati din judetul Sibiu care nu sunt orasul. Se verifica in titlu si in
// zona, fiindca anuntul poate avea pinul pe oras si casa in alta comuna.
const IN_AFARA = /r[aă][sș]inari|al[tț][aâ]na|tili[sș]ca|p[aă]ltini[sș]|[sș]ura mic|[sș]ura mare|bavaria|cisn[aă]die|[sș]elimb[aă]r|nucet|dealul sibiului|tropini|sibiel|t[aă]lmaciu|poplaca|ocna sibiului|sadu|ro[sș]ia|cristian|vurp[aă]r|daia|corn[aă][tț]el|hosman|cop[sș]a|ru[sș]i|slimnic|chirp[aă]r|ludo[sș]|(?<!locuin[tț][aă] )de vacan[tț]/i;

// Titlul care numeste o localitate si apoi judetul spune ca nu e in oras, oricat
// de bine ar cadea pinul: casa din Chirpar avea zona "Zona Industriala Est,
// Sibiu" si titlul "Chirpar, jud. Sibiu" (Mihai, 2026-12-12).
const ALTA_LOCALITATE = /\b(?!sibiu\b)([a-zăâîșț][a-zăâîșț-]{2,})\s*,?\s*(?:jud\.?|jude[tț]ul)\s*sibiu/i;

// „Curtea este comună" nu se prinde cu /curte\s+comun/ - intre cele doua cuvinte
// incap altele. Asa a trecut de filtru casa de pe Eschil, care o scrie explicit.
// Acum se cauta cele doua cuvinte in aceeasi propozitie, in orice ordine.
const CURTE_COMUNA = /curt[eiă][^.!?]{0,40}comun|comun[ăa][^.!?]{0,40}curt|cot[aă]\s+parte|p[aă]r[tț]i\s+comune|[iî]n\s+indiviziune/i;

const cale = path.join(RADACINA, 'date.json');
const j = JSON.parse(fs.readFileSync(cale, 'utf8'));
const inainte = j.anunturi.length;

// Apartament la mansarda nu vrea deloc. Titlul nu o spune mereu, asa ca se
// citeste si descrierea din ultimul snapshot Storia. In descriere "mansarda"
// apare des despre bloc ("P+4+mansarda", "deasupra are mansarda"), deci acolo
// conteaza doar formulele care spun ca apartamentul E la mansarda.
const MANSARDA_TITLU = /mansard/i;
const MANSARDA_DESCRIERE = /\b(tip|la|o|ca|etajul)\s+mansard|mansard[aă]\s+(intabulat|din\s+construc|[iî]ntr-un|situat)/i;
const dosar = path.join(__dirname, 'snapshots');
const ultim = fs.readdirSync(dosar).filter(x => /^storia-\d{4}-\d{2}-\d{2}\.json$/.test(x)).sort().pop();
const descriere = new Map();
if (ultim) JSON.parse(fs.readFileSync(path.join(dosar, ultim), 'utf8'))
  .forEach(x => descriere.set(x.url, x.descriere || ''));

// Mihai, 2026-11-22: la casa vrea sa fie singur in cladire si in curte. Regula e
// in cladire-comuna.js; descrierea vine din snapshot, ca la mansarda.
const { CLADIRE_COMUNA } = require('./cladire-comuna');
const { SERVITUTE } = require('./servitute');
const scoase = { afara: [], comuna: [], cladire: [], servitute: [], mansarda: [] };
j.anunturi = j.anunturi.filter(o => {
  const text = `${o.t || ''} ${o.z || ''} ${o.g || ''}`;
  // Descrierea conteaza: IDFIRm era "Sibiu" in titlu si zona, dar descrierea scria
  // "situata in Daia, la mai putin de 10 minute de Sibiu" - a intrat in top (2026-12-01).
  if (o.af || IN_AFARA.test(text) || ALTA_LOCALITATE.test(o.t || '') || (o.k === 'casa' && IN_AFARA.test(descriere.get(o.u) || ''))) { scoase.afara.push(o); return false; }
  if (o.c === 'comuna' || CURTE_COMUNA.test(text)) { scoase.comuna.push(o); return false; }
  if (o.k === 'casa' && CLADIRE_COMUNA.test(`${o.t || ''} ${descriere.get(o.u) || ''}`)) { scoase.cladire.push(o); return false; }
  if (o.k === 'casa' && SERVITUTE.test(`${o.t || ''} ${o.warn || ''} ${descriere.get(o.u) || ''}`)) { scoase.servitute.push(o); return false; }
  if (o.k === 'ap' && (MANSARDA_TITLU.test(o.t || '') || MANSARDA_DESCRIERE.test(descriere.get(o.u) || ''))) {
    scoase.mansarda.push(o); return false;
  }
  return true;
});

console.log(`date.json: ${inainte} -> ${j.anunturi.length}`);
console.log(`  ${scoase.afara.length} in afara orasului Sibiu`);
console.log(`  ${scoase.comuna.length} cu curte comuna`);
console.log(`  ${scoase.cladire.length} case care sunt doar o parte dintr-o cladire`);
console.log(`  ${scoase.servitute.length} case cu servitute / acces prin curtea altuia`);
console.log(`  ${scoase.mansarda.length} apartamente la mansarda`);

// Casele respinse de Mihai (tools/respinse.json) ramana in lista, dar topul paginii
// - care se calculeaza in browser din date.json, nu din azi.json - nu trebuie sa le
// arate (2026-12-01: casa din Lupeni cu demisol, respinsa, era a treia in top).
// Campul `resp` il citeste index.html. Potrivire pe ID-ul Storia sau pe URL intreg.
const respinseCase = JSON.parse(fs.readFileSync(path.join(__dirname, 'respinse.json'), 'utf8')).case;
const respinse = respinseCase.map(x => x.id);
const idAnunt = u => ((String(u).match(/-(ID[A-Za-z0-9]+)(?:\.html)?$/) || [])[1]) || String(u);
// Aceeasi casa pe alt portal are alt ID (MAAC, imobiliare.ro): pret identic si
// aceiasi mp (utili sau teren) ca in descrierea din respinse.json (2026-12-01: casa din
// Gusterita 170.000, igrasie, respinsa pe Storia, reaparea in top dupa MAAC).
const aceeasiProprietate = o => respinseCase.some(r => {
  if (!o.p || o.p !== r.pret) return false;
  const teren = (String(o.g || '').match(/teren[^,;]*?(\d+)\s*mp/i) || [])[1];
  return (o.a && new RegExp('\\b' + o.a + ' mp').test(r.ce)) || (teren && new RegExp('teren ' + teren + ' mp').test(r.ce));
});
let marcateResp = 0;
j.anunturi.forEach(o => {
  if (o.k !== 'casa') return;
  const respinsa = respinse.includes(idAnunt(o.u)) || aceeasiProprietate(o);
  if (respinsa && !o.resp) { o.resp = true; marcateResp++; }
  if (!respinsa && o.resp) delete o.resp;
});
console.log(`  ${marcateResp} case marcate ca respinse (nu intra in topul paginii)`);

if (!SCRIE) { console.log('\n(proba; ruleaza cu --scrie ca sa salvez)'); process.exit(0); }
fs.writeFileSync(cale, JSON.stringify(j, null, 1));
console.log('\nscris in date.json');
