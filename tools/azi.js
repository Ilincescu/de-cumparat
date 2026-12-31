// Ce a mai aparut de ieri. Trei case, trei apartamente, trei masini, atat.
//
//   node tools/azi.js              fata de rularea anterioara
//   node tools/azi.js --zile 7     ce a aparut in ultimele 7 zile
//   node tools/azi.js --scrie      scrie si azi.json, pentru pagina
//   node tools/azi.js --tot        arata si ce a picat, si de ce
//
// Ruleaza dupa tools/update.js, care face scanarea. Aici nu se scaneaza nimic,
// doar se compara snapshotul de azi cu cel anterior si se alege.
//
// Filtrele tari exclud, punctajul doar ordoneaza ce a trecut de ele. Ce a
// respins deja e in tools/respinse.json, nu in cod.

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..');
const DOSAR = path.join(__dirname, 'snapshots');

const { grupeaza } = require('./dubluri.js');
const { preaMica } = require('../lungimi.js');

const respinse = JSON.parse(fs.readFileSync(path.join(__dirname, 'respinse.json'), 'utf8'));
const ID_RESPINSE = new Set(respinse.case.map(x => x.id));
// Fara zona si mpu, casa respinsa nu e recunoscuta cand revine cu alt anunt: casa de
// 129.000 € din Gusterita, respinsa ca IDJguC pe 2026-12-01, a revenit ca IDJgsz pe
// locul 3 (Mihai, 2026-12-11: "ti-am mai tot zis si tot nu salvezi").
const RESPINSE_FARA_DATE = respinse.case.filter(c => !c.zona || !c.mpu);
if (RESPINSE_FARA_DATE.length) console.error(`ATENTIE tools/respinse.json: ${RESPINSE_FARA_DATE.length} case fara zona sau mpu, nu le recunosc cand revin cu alt anunt: ${RESPINSE_FARA_DATE.map(c => c.id).join(', ')}`);
// Ce stim din acte sau de la agent bate fisa anuntului. Casa de 77 mp din
// Gusterita a stat pe locul 1 cu "curte 200 mp" si "77 mp utili" din fisa, desi
// contractul si agentul dadeau ~100 mp de curte si mai putini mp utili (2026-12-11).
const CORECTII = new Map(JSON.parse(fs.readFileSync(path.join(__dirname, 'corectii.json'), 'utf8')).case.map(c => [c.id, c]));
// Un anunt dovedit pe poze ca fiind o casa anume (tools/aceeasi-casa.json) e acea casa,
// nu o casa respinsa revenita cu alt ID. Dupa corectia la 117 mp, anuntul Virtual
// Imobiliare al casei de pe Celibidache, pus de Storia la Terezian, semana cu casa
// respinsa IDHeWV (Terezian, 117 mp, pret in 15%) si scotea toata casa din top (2026-12-11).
const DOVEDITE = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, 'aceeasi-casa.json'), 'utf8')).case.flatMap(c => c.anunturi || []));
const ID_AP_RESPINSE = new Set((respinse.apartamente || []).map(x => x.id));
const MASINI_RESPINSE = new RegExp(
  respinse.masini.map(x => x.model).concat(respinse.modele_prea_mici)
    .map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'i');

const fara = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const idAnunt = u => ((String(u).match(/-(ID[A-Za-z0-9]+)(?:\.html)?$/) || [])[1]) || String(u);

// ---------- criteriile lui, ca filtre tari ----------

const AFARA = /r[aă][sș]inari|al[tț][aâ]na|tili[sș]ca|p[aă]ltini[sș]|[sș]ura mic|[sș]ura mare|bavaria|cisn[aă]die|nucet|dealul sibiului|dealul daii|tropini|sibiel|t[aă]lmaciu|poplaca|ocna sibiului|sadu|tocile|ro[sș]ia|cristian|vurp[aă]r|daia|corn[aă][tț]el|hosman|cop[sș]a|ru[sș]ciori|ru[sș]i|slimnic|chirp[aă]r|ludo[sș]|(?<!locuin[tț][aă] )de vacan[tț]/i;
// Titlul care numeste localitatea si apoi judetul o scoate din oras, oricat de
// bine ar cadea pinul agentiei (Mihai, 2026-12-12: "e din chirpar nu din sibiu").
const ALTA_LOCALITATE = /\b(?!sibiu\b)([a-zăâîșț][a-zăâîșț-]{2,})\s*,?\s*(?:jud\.?|jude[tț]ul)\s*sibiu/i;
const COMUNA = /curt[eiă][^.!?]{0,40}comun|comun[ăa][^.!?]{0,40}curt|cot[aă][\s-]+parte|indiviz[aă]|\bcot[aă]\s+(de\s+)?\d+\s*\/\s*\d+|p[aă]r[tț]i\s+comune|[iî]n\s+indiviziune/i;
// "Compartimentata in doua apartamente a cate 2 camere" e acelasi lucru cu
// doua corpuri, scris altfel - asa a trecut casa din Moara de Scoarta.
// "140 mp utili (2 case - una principala...)" a trecut pe locul 3 (Lazaret, IDI0rp, 2026-12-11),
// iar "quadruplex" scapa langa "cvadruplex".
const CORPURI = /2 corpuri|dou[aă] corpuri|duplex|triplex|cvadruplex|quadruplex|garsonier|[iî]n[sș]iruit|dou[aă]\s+apartamente|2\s+apartamente|multifamilial|dou[aă]\s+locuin[tț]e|2\s+locuin[tț]e|dou[aă]\s+unit[aă][tț]i|\b(2|dou[aă])\s+case\b/i;
const { SERVITUTE } = require('./servitute');
// Apartament la casa, etaj sau parter de vila: regula e in cladire-comuna.js
const { CLADIRE_COMUNA } = require('./cladire-comuna');
// Igrasia e blocker. Snapshotul are si excluderea din scan.js, dar doar din ziua
// in care a fost scanat; aici prinde si snapshoturile mai vechi.
const IGRASIE = /(?<!(f[aă]r[aă]|nu\s+(are|prezint[aă]|exist[aă])|lips[aă]|anti|zero)[\s\w&;-]{0,25})(igrasi|umezeal|mucegai|infiltra[tț]i)/i;
// Curtea pavata NU mai scoate casa din top (Mihai, 2026-12-11: "daca e doar o curte
// pavata nu iese din top dar as prefera si cu pavata si cu gradina mica, cat de cat
// cu iarba un pic"). Pana atunci era criteriu de respingere: a refuzat casa din
// Petru Maior pentru asta (ramane respinsa prin respinse.json). Acum casa pierde doar
// punctele de gradina, daca anuntul nu pomeneste si iarba. Prima varianta cerea cuvintele lipite,
// "curte pavata", si scapa formularea agentiei: "curte individuala, amenajata
// cu pavaj". Casa din Lupeni a ajuns asa pe locul 2, cu curtea betonata toata.
const BETON = /(curte|gr[aă]din[aă]|teren)[^.!?]{0,60}(pavaj|pavat|betonat|dale de beton)|(pavaj|pavat|betonat)[^.!?]{0,40}(curte|gr[aă]din[aă])/i;
const VERDE = /gr[aă]din[aă]|curte verde|spa[tț]iu verde|pomi fructiferi|iarb[aă]|livad[aă] [iî]n curte/i;
// Mihai, 2026-11-22: demisolul e de evitat - "friguros, fara lumina, risc de
// mucegai". Casa ramane in liste, dar intra in top doar la un pret exceptional.
// Casa de pe locul 1 din 21 nov (Lupeni, IDJiCe) avea intrarea si un dormitor la
// demisol. Pragul: din cele 41 de case care au trecut de filtre intre 25 sep si
// 21 nov (mediana 180.000), doar 8 au fost la 150.000 sau mai putin.
const DEMISOL = /(?<!(f[aă]r[aă]|nu\s+are)\s+)demisol|\bD\s*\+\s*P\b/i;
// Mihai, 2026-12-09: "scoate demisol" - nicio casa cu demisol in top, la niciun pret.
// Mansarda la casa e ok; nu vrea doar apartament la mansarda (filtrul de la apartamente).
const PRET_DEMISOL = 0;
// Urlurile caselor cu demisol, ca pagina sa le scoata si din topul ei, care se
// calculeaza in browser din date.json (acolo nu e descrierea).
const CASE_DEMISOL = new Set();
// Mihai, 2026-12-09: plafonul casei urca de la 200.000 la 230.000.
const BUGET_CASA = 230000;
// Reper pentru pretul pe metru: peste 2.600 €/mp nu mai primeste puncte (mediana pe oras ~1.800).
const PRET_MP_REPER = 2600;

// Curea de distributie in baie de ulei: regula e in curea-ulei.js, comuna cu scan.js.
const { CUREA_IN_ULEI } = require('./curea-ulei');

const snapshots = () => fs.readdirSync(DOSAR)
  .filter(x => /^storia-\d{4}-\d{2}-\d{2}\.json$/.test(x)).sort()
  .map(x => ({ data: x.slice(7, 17), cale: path.join(DOSAR, x) }));

// ---------- case ----------

// Cat teren ramane liber dupa ce scazi amprenta casei. Daca anuntul o spune, o
// iau de acolo; altfel scad suprafata construita la sol. Cand casa are etaj,
// mp utili supraestimeaza amprenta, deci cifra e prudenta.
const NR = '(?:aproximativ|aprox\\.?|cca\\.?|~)?\\s*(\\d{2,4})\\s*(?:mp|m2|m²)';
// Doar curtea si gradina, niciodata "teren". "Suprafata teren: 133 mp" e tot
// lotul, cu casa pe el: la Moara de Scoarta amprenta ocupa 70 din cei 133, si
// eu raportam 133 mp de curte pentru o alee betonata de trei metri latime.
const GRADINA = new RegExp(`(?:curte|gr[aă]din[aă])\\s*(?:proprie|individual[aă]|liber[aă])?\\s*(?:de|:|,)?\\s*${NR}(?!\\s*(?:de\\s+)?teren)`, 'i');
// "o curte de 133 mp din care aproximativ 90 mp reprezinta curtea libera": GRADINA
// ia 133, adica lotul cu casa pe el, si casa trecea de minimul de 100 mp de curte
// cu 90 mp reali. Casa din Arhitectilor a stat asa pe locul 1 (Mihai, 2026-12-12:
// "nu are gradina"). Cifra de dupa "din care" bate cifra dinainte.
const CURTE_DIN_CARE = new RegExp(`din\\s+care\\s*(?:${NR}\\s*(?:reprezint[aă]|sunt|este|e|ocup[aă])?\\s*(?:o\\s+|a\\s+)?(?:curte[a]?|gr[aă]din[aă])\\s*(?:liber|verde)|(?:curte[a]?|gr[aă]din[aă])\\s*(?:liber[aă]?|verde)\\s*(?:de|:|,)?\\s*${NR})`, 'i');
const AMPRENTA = new RegExp(`amprent[aă](?:\\s*la\\s*sol)?\\s*(?:de|:|,)?\\s*${NR}`, 'i');
const TEREN_TEXT = new RegExp(`suprafa[tț][aă]\\s*(?:de\\s*)?teren\\s*(?:de|:|,)?\\s*${NR}`, 'i');

function curteLibera(x) {
  if (x.curteCorectata != null) return { mp: x.curteCorectata, sigur: true };
  const t = (x.titlu || '') + ' ' + (x.descriere || '');
  const dc = t.match(CURTE_DIN_CARE);
  if (dc) return { mp: Number(dc[1] || dc[2]), sigur: true };
  const g = t.match(GRADINA);
  if (g) return { mp: Number(g[1]), sigur: true };

  // Fisa si descrierea nu sunt mereu de acord - 150 mp in fisa, 133 in text la
  // aceeasi casa. Iau cifra mica: daca ma insel, ma insel in defavoarea casei.
  const dinText = t.match(TEREN_TEXT);
  // Fara teren in fisa si in text, Math.min() da Infinity si curtea iesea "infinita".
  const cifre = [x.teren, dinText && Number(dinText[1])].filter(Boolean);
  const teren = cifre.length ? Math.min(...cifre) : null;

  const a = t.match(AMPRENTA);
  if (teren && a) return { mp: Math.max(0, teren - Number(a[1])), sigur: true };
  if (teren && x.mpu) return { mp: Math.max(0, teren - Math.round(x.mpu * 0.7)), sigur: false };
  return { mp: null, sigur: false };
}

// Toate motivele pentru care o casa iese din top, in ordinea filtrelor. Pagina
// arata primele 3 pe fiecare casa din lista (Mihai, 2026-12-11: "sa pui motivele
// pe scurt, top 3 motive de ce nu sunt in top"). filtreazaCasa ia primul.
function motivePicareCasa(x) {
  const m = [];
  const t = (x.titlu || '') + ' ' + (x.descriere || '');
  if (ID_RESPINSE.has(idAnunt(x.url))) m.push('respinsa deja');
  // Aceeasi casa republicata de alta agentie are alt ID: Turnisor IDHgc3 a revenit
  // ca IDIVfX pe locul 1, fara casa din spate pomenita in text. Potrivesc si pe
  // proprietate: cartier + mp utili + pret in 15%.
  const z = fara(x.zona || '');
  // Zona poate avea mai multe nume, cu "/" ("Marmelada / Terezian"): agentiile pun
  // aceeasi casa in cartiere diferite. Dintre potriviri iau pretul cel mai apropiat:
  // casa de 180.000 € din Terezian era legata de Petru Maior (210.000 €), nu de
  // casa de pe Drumul Ocnei (180.000 €), care e ea (2026-12-11).
  const r = !DOVEDITE.has(idAnunt(x.url)) && respinse.case.filter(c => c.zona && c.mpu && c.mpu === x.mpu && x.pret
    && Math.abs(x.pret - c.pret) <= c.pret * 0.15
    && fara(c.zona).split('/').map(p => p.trim()).some(p => p && z.includes(p)))
    .sort((a, b) => Math.abs(x.pret - a.pret) - Math.abs(x.pret - b.pret))[0];
  if (r && !m.length) m.push(`respinsa deja, aceeasi proprietate ca ${r.id}`);
  if (x.exclus && x.exclus.length) m.push('exclusa automat: ' + [].concat(x.exclus).join(', '));
  // Zona din tools/corectii.json conteaza si ea: casa din ansamblul Bavaria (Daia) a stat
  // pe locul 3 ca "Est Sibiu", fiindca anuntul imobiliare.ro nu numeste localitatea (2026-12-29).
  if (AFARA.test(t + ' ' + ((CORECTII.get(idAnunt(x.url)) || {}).zona || '')) || ALTA_LOCALITATE.test(x.titlu || '')) m.push('in afara orasului');
  if (COMUNA.test(t)) m.push('curte comuna');
  // Si in link: titlul duplexului din Gusterita scria doar "Casa cu etaj", linkul scria "duplex".
  if (CORPURI.test(t + ' ' + (x.url || ''))) m.push('doua corpuri sau garsoniera');
  if (CLADIRE_COMUNA.test(t)) m.push('cladire comuna (apartament la casa, etaj sau parter de vila)');
  if (SERVITUTE.test(t)) m.push('acces prin curtea altuia');
  if (IGRASIE.test(t)) m.push('igrasie');
  // 250.000 e pentru casa SI apartament; ~50.000 raman pentru apartament.
  if (!x.pret || x.pret > BUGET_CASA) m.push('peste buget');
  // Sub 20.000 nu e o casa intreaga: cota, avans sau chirie (ca PRET_MINIM din surse-case.js)
  if (x.pret < 20000) m.push('pret nerealist pentru o casa');
  // Fara mp in anunt nu e 'sub 50': pe pagina ar parea o casa mica (2026-12-11).
  if (!x.mpu) m.push('anuntul nu scrie mp utili');
  else if (x.mpu < 50) m.push('sub 50 mp utili');
  const c = curteLibera(x);
  if (c.mp != null && c.mp < 100) m.push(`curte ~${c.mp} mp, sub 100`);
  if (c.mp == null) m.push('nu scrie terenul');
  return m;
}

function filtreazaCasa(x) {
  return motivePicareCasa(x)[0] || null;
}
// Motive care tin de un anunt, nu de casa: nu trec la celelalte anunturi ale ei.
const DOAR_ANUNTUL = /^(peste buget|pret nerealist|anuntul nu scrie mp utili|nu scrie terenul)/;

// Punctajul pe bucati, ca pagina sa poata spune unde pierde o casa fata de top.
// e = ce scrie pe pagina cand casa pierde puncte la bucata aia.
const ARHITECTILOR = /arhitec/i;
function componenteCasa(x) {
  const c = curteLibera(x);
  const t = (x.titlu || '') + ' ' + (x.descriere || '');
  // Pretul cu comision, pe drumul cel mai ieftin dintre anunturile casei (vezi pretCuComision).
  const pc = x.pretCumparare || (x.pret && pretCuComision(x));
  const pmp = pc && x.mpu ? Math.round(pc / x.mpu) : null;
  return [
    // gradina, dar nu de intretinut cu tractorul
    { p: c.mp >= 150 && c.mp <= 450 ? 30 : c.mp > 450 ? 18 : 12,
      e: c.mp == null ? 'curtea nu e scrisă' : c.mp > 450 ? `curte ~${c.mp} mp, peste 450` : `curte ~${c.mp} mp, sub 150` },
    // Mihai, 2026-12-10: casele de 110-160 mp nu mai sunt depunctate ("are multi
    // metri utili si pretul pe metru e mai ieftin"); conteaza pretul pe metru.
    // Peste 160 mp = mult de incalzit.
    { p: x.mpu >= 70 && x.mpu <= 160 ? 25 : x.mpu < 70 ? 14 : 10,
      e: x.mpu < 70 ? `${x.mpu} mp utili, sub 70` : `${x.mpu} mp utili, peste 160` },
    { p: x.stare === 'ready_to_use' ? 12 : 0, e: 'nu e dată gata de locuit' },
    { p: Math.max(0, Math.round((PRET_MP_REPER - pc / x.mpu) / PRET_MP_REPER * 30)),
      e: `preț pe metru, cu comision, mai mare: ${pmp == null ? '?' : pmp.toLocaleString('ro-RO')} €/mp` },
    { p: Math.round((BUGET_CASA - pc) / BUGET_CASA * 8), e: 'preț cu comision mai mare' },
    { p: VERDE.test(t) ? 10 : 0, e: BETON.test(t) ? 'curte pavată, fără grădină sau iarbă în anunț' : 'anunțul nu pomenește grădină sau iarbă' },
    // Mihai, 2026-12-20: "sau sa reduci sa pui ceva minus la cele din arhitectilor pentru trafic, aglomeratie"
    { p: ARHITECTILOR.test((x.zona || "") + " " + (x.titlu || "")) ? -15 : 0, e: "Cartierul Arhitecților: trafic și aglomerație" },
  ];
}

function punctajCasa(x) {
  return componenteCasa(x).reduce((s, c) => s + c.p, 0);
}

// ---------- apartamente ----------

// Apartamentul e investitie de inchiriat, din ce ramane dupa casa: 2 camere,
// fara mansarda, fara dezvoltator, fara garsoniere, fara igrasie.
const MANSARDA = /mansard|pe\s+(2|dou[aă])\s+niveluri/i;
const DEZVOLTATOR = /dezvoltator|ansamblu\s+reziden|direct\s+de\s+la\s+constructor|bloc\s+nou|finalizare\s+[iî]n|predare\s+[iî]n/i;
// Apartamentul insusi e la subsol/demisol - nu pivnita sau boxa de la subsol, pe care o au multe blocuri
const SUBSOL = /(?<!(pivni\w*|box[aăe]\w*|beci\w*|garaj\w*|parcare\w*|camar\w*|camer\w*|spa[tț]i\w*|depozit\w*)[^.]{0,25})((?<!\bde\s)(la|[iî]n)\s+(subsol|demisol|suteran)|\betaj(ul)?\s*:?\s*(subsol|demisol)|apartament\w*\s+(de\s+|la\s+)?(subsol|demisol)|\b(subsol|demisol)\s*(\/|din)\s*\d)/i;
const ETAJ_SUS = new Set(['FOURTH', 'FIFTH', 'SIXTH', 'SEVENTH', 'EIGHTH', 'NINTH', 'TENTH', 'ABOVE_TENTH']);
const LA_CASA = /(apartament|locuin[tț][aă])\s+(la|[iî]n)\s+cas[aă]|\bla\s+cas[aă]\b/i;

function filtreazaAp(x, marcate) {
  const t = (x.titlu || '') + ' ' + (x.descriere || '');
  if (marcate.has(x.url)) return 'sters sau dublura (date.json)';
  if (ID_AP_RESPINSE.has(idAnunt(x.url))) return 'respins deja';
  if (IGRASIE.test(t)) return 'igrasie';
  if (RISC_SEISMIC.test(t)) return 'risc seismic, nu se poate inchiria';
  if (x.exclus && x.exclus.length) return 'exclus automat: ' + [].concat(x.exclus).join(', ');
  if (AFARA.test(t) || ALTA_LOCALITATE.test(x.titlu || '')) return 'in afara orasului';
  if (x.camere !== 'TWO') return 'nu are 2 camere';
  if (!x.mpu || x.mpu < 30) return 'sub 30 mp, practic garsoniera';
  if (MANSARDA.test(t)) return 'mansarda';
  // Mihai, 2026-10-26, la IDF6SF ("la subsolul unui imobil"): "beci, demisol, nu e ceva okay"
  if (x.etaj === 'CELLAR' || (!x.etaj && SUBSOL.test(t))) return 'subsol/demisol';
  if (x.etaj === 'GARRET') return 'mansarda';
  // Mihai, 2026-10-26: "sotia mea nu vrea la etajul 4". Il iau ca "4 si mai sus":
  // 5 e mai rau din aceleasi motive. Etajul vine din fisa Storia (scan.js)
  if (ETAJ_SUS.has(x.etaj)) return 'etajul 4 sau mai sus';
  if (DEZVOLTATOR.test(t) || Number(x.an) >= 2025) return 'de la dezvoltator';
  // "300 EUR" pe Storia la vanzare e o chirie pusa la categoria gresita
  if (!x.pret || x.pret < 20000) return 'fara pret de vanzare';
  // Mihai, 2026-10-26, la IDIDTY (3 poze, una e schita): "dubios rau, nu vad poze".
  // Fara poze nu se poate face verificarea obligatorie (igrasie, scara, subsol).
  if (x.nrImagini != null && x.nrImagini < POZE_MIN) return `doar ${x.nrImagini} poze, nu se poate verifica`;
  return null;
}
// 4 inca trece: IDIpLK (39 mp) are 4 poze si arata camerele, baia si bucataria
const POZE_MIN = 4;

// Apartamentul e investitie de inchiriat: vrea banii inapoi cat mai repede.
// Clasez pe ani de recuperare = pret / (chiria mediana a cartierului x 12),
// din ultimul snapshot al tools/chirii.js (chirii cerute pe Storia, 2 camere).
// Primul top era pe pret si a pus sus apartamente din cartiere cu chirie mica.
const CHIRII = (() => {
  const f = fs.readdirSync(DOSAR).filter(x => /^chirii-\d{4}-\d{2}-\d{2}\.json$/.test(x)).sort().pop();
  if (!f) return { data: null, zone: [], oras: null };
  const zone = JSON.parse(fs.readFileSync(path.join(DOSAR, f), 'utf8')).filter(z => z.cartier !== 'Fara cartier' && z.chirie);
  const v = zone.map(z => z.chirie).sort((a, b) => a - b);
  return { data: f.slice(7, 17), zone, oras: v[Math.floor(v.length / 2)] };
})();

// Mediana cartierului e pentru 2 camere de orice marime. Un 30 mp nu ia 450 €
// in Tiglari doar pentru ca mediana e 450 (2026-10-26, pe OLX 7,45 €/mp => ~225 €).
// Chiria estimata = €/mp din oras x factorul cartierului (mediana lui / mediana
// orasului) x mp, plafonata la mediana cartierului.
const CHIRIE_MP = (() => { try { return JSON.parse(fs.readFileSync(path.join(__dirname, 'chirii-mp.json'), 'utf8')); } catch (e) { return null; } })();

// Chiriile una cate una (tools/chirii.js, din 2026-10-26). Cand exista, chiria
// unui apartament = mediana chiriilor din acelasi cartier cu mp apropiati, ca la
// PropGenius; cartierul se largeste la oras doar daca are sub 3 asemanatoare.
// Plus celelalte site-uri (tools/chirii-externe.js): cu Storia singur, in Tiglari
// erau doar chirii din blocuri noi (2026-10-26). Aceeasi chirie pusa pe mai multe
// site-uri (lajumate copiaza homezz, agentiile pun peste tot) se numara o data:
// aceeasi suma, mp la ±1, acelasi cartier. Storia e citit primul, deci ramane el.
const CHIRII_ANUNTURI = (() => {
  const ultim = re => fs.readdirSync(DOSAR).filter(x => re.test(x)).sort().pop();
  const citeste = f => f ? JSON.parse(fs.readFileSync(path.join(DOSAR, f), 'utf8')).filter(a => a.mp && a.chirie) : [];
  const toate = citeste(ultim(/^chirii-anunturi-\d{4}-\d{2}-\d{2}\.json$/)).map(a => ({ ...a, sursa: 'storia' }))
    .concat(citeste(ultim(/^chirii-externe-\d{4}-\d{2}-\d{2}\.json$/)));
  const pastrate = [];
  for (const a of toate) {
    if (!pastrate.some(b => b.chirie === a.chirie && Math.abs(b.mp - a.mp) <= 1 && b.cartier === a.cartier)) pastrate.push(a);
  }
  return pastrate;
})();
const textChirie = a => a.url + ' ' + (a.titlu || '');

// Chiria din bloc nou nu e chiria unui bloc din 1980: in Tiglari toate cele 4
// chirii de ~40 mp erau "The Lake Home", "bloc nou", "prima inchiriere" (420 €),
// iar un 39 mp din 1980 iesea la 420 € (2026-10-26). Cautarea nu da anul, dar
// slug-ul are titlul.
// "lux", "premium", "finisaje moderne" spun finisajul, nu anul blocului: cu ele, un
// bloc din 2010 din Tilisca lua chiria penthouse-urilor din Terezian si Hipodrom
// (550 €), cand in Tilisca 72 mp se cer 460-470 € (2026-10-26).
// "the-lake": imobiliare.ro scrie "The Lake | Str. Tractorului", fara "home"
const CHIRIE_NOUA = /bloc-nou|prima-i?nchiriere|lake-home|the-lake|lake-city|ansamblu|rezidential|green-hill|constructie-noua|nou-|-nou\b|lift/i;
// Chiriile "noi" de mai sus sunt ansambluri de acum cativa ani ("bloc nou",
// "prima inchiriere", The Lake). Cu pragul la 2010, acelasi bloc din 2010 din
// Tilisca (IDI0sk, 64 mp) lua iar mediana lor din tot orasul, 600 €, cand in
// Tilisca 64 mp se cer 350-470 € (Mihai, 2026-11-22: "nu cred ca chiria in
// Tilisca e de 600"). 2018 e o presupunere: chiriile n-au anul blocului.
const apNou = x => Number(x.an) >= 2018;

// Cartierul intreg, nu inceputul lui: "hipodrom iii, sibiu" incepe cu "hipodrom ii"
const eCartier = (z, c) => z === fara(c) || z.startsWith(fara(c) + ',');

function chirieComparabile(zona, mpu, nou) {
  const z = fara(zona || '');
  const inCartier = a => a.cartier !== 'Fara cartier' && eCartier(z, a.cartier);
  // CHIRIE_NOUA e scris pe slug ("bloc-nou"); titlul de pe alte site-uri il aduc la aceeasi forma
  const potrivite = CHIRII_ANUNTURI.filter(a => CHIRIE_NOUA.test(fara(textChirie(a)).replace(/[^a-z0-9]+/g, '-') + '-') === nou);
  const dinCartier = potrivite.filter(inCartier);
  // ±20% mp in cartier, apoi ±15% in oras; o plaja mai larga punea 47 mp langa 36 mp.
  // Un bloc nou ia si chiriile vechi din cartier inainte de oras: iese mai mica, nu
  // mai mare. Invers nu - un bloc vechi langa chirii noi iese prea scump.
  const incercari = [[dinCartier, 0.2, null]];
  if (nou) incercari.push([CHIRII_ANUNTURI.filter(inCartier), 0.2, null]);
  incercari.push([potrivite, 0.15, 'oras']);
  for (const [lista, abatere, unde] of incercari) {
    const g = lista.filter(a => Math.abs(a.mp - mpu) <= mpu * abatere);
    // Minim 5: la 30 mp mediana a 3 chirii (una "pe termen scurt") dadea 390 € (2026-10-26)
    if (g.length < 5) continue;
    const v = g.map(a => a.chirie).sort((a, b) => a - b);
    const din = unde || g[0].cartier;
    return { chirie: Math.round(v[Math.floor(v.length / 2)] / 5) * 5, din, n: g.length, mp: [Math.round(mpu * (1 - abatere)), Math.round(mpu * (1 + abatere))] };
  }
  return null;
}

function chirieZona(zona, mpu, nou = false) {
  if (CHIRII_ANUNTURI.length && mpu) { const c = chirieComparabile(zona, mpu, nou); if (c) return c; }
  const z = fara(zona || '');
  const g = CHIRII.zone.find(c => eCartier(z, c.cartier));
  // Sub 5 anunturi de inchiriat, mediana cartierului e doua-trei apartamente
  const baza = g && g.nc >= 5 ? { chirie: g.chirie, din: g.cartier, n: g.nc } : { chirie: CHIRII.oras, din: 'oras', n: null };
  if (!CHIRIE_MP || !mpu || !CHIRII.oras) return baza;
  const pePm = CHIRIE_MP.eur_mp * baza.chirie / CHIRII.oras;
  return { ...baza, mediana: baza.chirie, chirie: Math.round(Math.min(baza.chirie, pePm * mpu) / 5) * 5, pe_mp: Math.round(pePm * 100) / 100 };
}

// Ani de recuperare NETI, cu riscurile care au o cifra cu sursa (REGULI.md §7,
// piata-chirii-sibiu.md):
//   luni goale  1/an la toate - Rightmove: "o luna pe an goala", chiria x 11
//               +1 sub 40 mp - PRESUPUNERE: nu exista date despre cat stau goale
//               apartamentele mici; Mihai: "acest risc trebuie sa intre in calcul"
//   impozit     8% din chirie - 10% dupa deducerea forfetara de 20% (ANAF)
//   intretinere 1% din pret pe an - regula uzuala pentru reparatii (Howsy)
const RISC = { luniGoale: 1, luniGoaleMic: 1, sub: 40, impozit: 0.08, intretinere: 0.01 };
// Banii dati la cumparare, peste pret (2026-10-26, Mihai: "comision de 2% ptr
// MAAC, plus altele la notar"):
//   comision  2% - cat cer agentiile; 0 doar la anunt direct de la proprietar
//             (x.privat). Storia nu ne spune inca cine a pus anuntul, deci
//             presupun agentie
//   notar     1,6% - onorariu + TVA + intabulare 0,15% + extras CF. Exemplu:
//             350.000 lei -> ~5.072 lei onorariu cu TVA, 1,45% (notari.pro/calculator-taxe-notariale),
//             plus 0,15% intabulare (capital.ro). Plateste cumparatorul (Codul civil)
// Mihai, 2026-10-26: "sunt unele agentii care au comision 0". Pe 2026-10-26: 113 din
// 1.228 de apartamente Storia scriu asa. Plus proprietarii care refuza agentiile.
// "0% pentru vanzator" nu ajuta cumparatorul. Regula e in achizitie.js (comuna cu
// piata-case.js, care o aplica si la case).
const { ACHIZITIE, FARA_COMISION } = require('./achizitie');
// x.fc: anunturile din alte surse n-au aici textul intreg; "comision 0" l-a citit
// surse-case.js la intrarea lor in date.json.
const faraComision = x => !!x.privat || !!x.fc || FARA_COMISION.test((x.titlu || '') + ' ' + (x.descriere || ''));
const costTotal = x => Math.round(x.pret * (1 + ACHIZITIE.notar + (faraComision(x) ? 0 : ACHIZITIE.comision)));
// Mihai, 2026-12-11: "pune comisionul în punctaj, sau calculează prețul ținând cont și
// de asta". Pretul din punctajul caselor e pretul plus comisionul de 2%, fara comision
// cand vinde proprietarul sau anuntul scrie "comision 0". Casa ia cel mai mic pret cu
// comision dintre anunturile ei (pretCumparare, pus dupa grupare). Notarul nu intra:
// e acelasi ~1,6% la toate casele, deci nu schimba ordinea.
const pretCuComision = x => Math.round(x.pret * (1 + (faraComision(x) ? 0 : ACHIZITIE.comision)));
// Rs I / bulina rosie: legea 212/2022 modificata de 426/2023 interzice inchirierea
// pana la consolidare (cotidianul.ro; textul legii neverificat) - deci blocker.
const RISC_SEISMIC = /bulin[aă]\s+ro[sș]ie|clasa\s+(i|1)\s+de\s+risc|\brs\s*i\b|risc\s+seismic\s+(ridicat|clasa)|\bu[123]\b.*seismic/i;
const PARTER = /\bparter\b(?!\s+[iî]nalt)|\bdemisol\b|\bsuteran/i;
const ULTIMUL = /etaj(?:ul)?\s*(\d+)\s*(?:din|\/)\s*(\d+)/i;
const CENTRALA = /central[aă]\s+(termic[aă]\s+)?(proprie|pe\s+gaz|individual)/i;

// Cartierul vine din pinul pus de agent pe harta Storia, si pinul poate fi gresit:
// IDEAhs scrie "Tiglari" in titlu si "zona Tiglari" in descriere, pinul e pe str.
// Rennes, deci Strand I (2026-10-26). Cand titlul sau "zona/cartierul X" din
// descriere numeste alt cartier cunoscut, acela castiga.
const fara2 = s => fara(s).replace(/(.)\1+/g, '$1');
const CARTIERE = [...new Set(CHIRII_ANUNTURI.map(a => a.cartier).concat((CHIRII.zone || []).map(c => c.cartier)))]
  .filter(c => c && c !== 'Fara cartier').sort((a, b) => b.length - a.length);
const scapa = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function cartierDinText(x) {
  const zonaD = ((x.descriere || '').match(/(?:zona|cartier(?:ul)?)\s+([^.,;:!\n]{3,30})/gi) || []).join(' ');
  const t = fara2((x.titlu || '') + ' ' + zonaD);
  return CARTIERE.find(c => new RegExp('\\b' + scapa(fara2(c)) + '\\b').test(t)) || null;
}
function zonaAp(x) {
  const c = cartierDinText(x);
  if (!c || fara2(x.zona || '').startsWith(fara2(c))) return { zona: x.zona, pin: null };
  return { zona: c + ', Sibiu', pin: x.zona };
}

function calculAp(x) {
  const c = chirieZona(zonaAp(x).zona, x.mpu, apNou(x));
  const goale = RISC.luniGoale + (x.mpu < RISC.sub ? RISC.luniGoaleMic : 0);
  const net = c.chirie * (12 - goale) * (1 - RISC.impozit) - x.pret * RISC.intretinere;
  const cost = costTotal(x);
  return { c, goale, cost, net: Math.round(net), ani: net > 0 ? cost / net : Infinity };
}

// Riscuri fara cifra: nu schimba ordinea, dar se vad langa apartament.
function avertismenteAp(x) {
  const t = (x.titlu || '') + ' ' + (x.descriere || '');
  const a = [];
  const za = zonaAp(x);
  if (za.pin) a.push(`zona din anunț ${za.zona.replace(', Sibiu', '')}, pinul Storia ${za.pin.replace(', Sibiu', '')}`);
  // Etajul din fisa Storia bate textul, care pomeneste "parter" si la etajul 4 (IDIXZT)
  if (x.etaj ? x.etaj === 'GROUND' : PARTER.test(t)) a.push('parter');
  const e = t.match(ULTIMUL);
  if (e && e[1] === e[2] && Number(e[1]) > 0) a.push('ultimul etaj');
  if (x.an && Number(x.an) < 1978) a.push(`bloc din ${x.an}`);
  if (!CENTRALA.test(t)) a.push('nu scrie de centrală proprie');
  // Chiria vine din apartamente locuibile; aici renovarea se plateste inainte
  if (/necesit[aă]\s+renov|de\s+renovat|trebuie\s+renovat/i.test(t)) a.push('necesită renovare: chiria estimată e pentru renovat');
  return a;
}

function punctajAp(x) {
  return calculAp(x).ani;
}

function alegeAp(lista, marcate) {
  // Acelasi apartament la doua agentii: acelasi pret si aceiasi mp. Cartierul nu
  // intra in cheie - doua agentii l-au pus pe acelasi in Hipodrom II si III.
  // Pretul nu trebuie sa fie identic: IDEAhs (51.000) si IDECHg la I-Imob (52.000)
  // au aceleasi poze si erau locurile 1 si 3 (2026-10-26). Anul nu intra: unul
  // scrie 1997, celalalt 1980. Deci: aceiasi mp, acelasi etaj (cand il stim la
  // amandoua), acelasi cartier din anunt, pret la ±5%. Mp la ±1: Blitz il are pe
  // acelasi cu 36 mp (IDECg4, 49.900).
  const acelasi = (a, b) => Math.abs(a.mpu - b.mpu) <= 1
    && (!a.etaj || !b.etaj || a.etaj === b.etaj)
    && Math.abs(a.pret - b.pret) <= 0.05 * Math.min(a.pret, b.pret)
    && (a.pret === b.pret || fara2(zonaAp(a).zona) === fara2(zonaAp(b).zona));
  const pastrate = [];
  lista.filter(x => !filtreazaAp(x, marcate))
    .map(x => ({ x, p: punctajAp(x), alte: [] })).sort((a, b) => a.p - b.p)
    .forEach(g => { const s = pastrate.find(k => acelasi(k.x, g.x)); if (s) { if (s.x.url !== g.x.url && !s.alte.some(a => a.url === g.x.url)) s.alte.push(g.x); } else pastrate.push(g); });
  return pastrate;
}

// ---------- masini ----------

// La preluarea de leasing pretul afisat e doar avansul. Regula e in leasing.js;
// cand o scrie doar descrierea, masini-avariate.js pune m.leasing.
const { LEASING } = require('./leasing');

// Dube de marfa (Mihai, 2026-10-28: Opel Combo 1.5 L1H1 Selection) si utilitarele
// cu aceeasi caroserie (Mihai, 2026-11-04: Dacia Dokker "e de transport"). Aceeasi
// lista ca DE_MARFA din index.html.
const DE_MARFA = /\bL\dH\d\b|cargo|\bvan\b|furgon|marf[aă]|\bN1\b|renault express|peugeot partner|combo(?!\s+life)|dokker|kangoo|doblo|caddy|berlingo|citan|townstar/i;

function filtreazaMasina(m) {
  if (m.mort) return `anunt sters de pe site (${m.mort_din})`;
  if (m.gj) return 'garda joasa';
  if (DE_MARFA.test(m.m || '')) return 'duba de marfa';
  if (m.av) return 'avariata: ' + (m.av_motiv || '');
  if (m.leasing || LEASING.test((m.m || '') + ' ' + (m.warn || ''))) return 'preluare leasing, pretul e doar avansul';
  if (MASINI_RESPINSE.test(m.m || '')) return 'respinsa sau mai mica decat C3';
  if (preaMica(m)) return 'mai scurta de 4,30 m (cam cat un Duster, REGULI.md 2026-12-11)';
  if (!m.an || m.an < 2020) return 'mai veche de 2020';
  if (!m.km || m.km >= 100000) return 'peste 100.000 km';
  // Bugetul e 10.000; pana la 15.000 doar pentru o oferta rara (tare, din
  // oferte-tari.js). Il urcasem pe nesimtite la 11.500 si toate recomandarile
  // ajunsesera peste buget.
  if (!m.p || m.p > 17500) return 'peste buget'; // Mihai, 2026-12-01: buget 17.500
  // Un SUV din 2020+ nu se vinde sub 3.000: e pret de momeala ("1 €", rata,
  // avans). 2026-11-20: un BMW X5 din 2026 la 1 € a iesit pe locul 1.
  if (m.p < 3000) return 'pret nerealist (momeala sau avans)';
  return null;
}

function punctajMasina(m) {
  let p = (m.an - 2019) * 8;
  p += Math.round((100000 - m.km) / 100000 * 30);
  p += Math.round((17500 - m.p) / 17500 * 25);
  if (/sibiu|[sș]elimb[aă]r|cristian|cisn[aă]die/i.test(m.z || '')) p += 15;
  if (CUREA_IN_ULEI.test((m.m || '') + ' ' + (m.warn || ''))) p -= 25;
  else if (m.warn) p -= 8;
  return p;
}

// Unde am cautat si cand, citit din jurnalul scris de scan.js. Daca o sursa
// lipseste din jurnal sau e veche, se spune - altfel "am cautat peste tot" e
// doar pe cuvantul meu.
function surse() {
  let jurnal = {};
  try { jurnal = JSON.parse(fs.readFileSync(path.join(__dirname, 'cautari.json'), 'utf8')); } catch (e) { /* inca nimic */ }
  const AZI = new Date().toISOString().slice(0, 10);
  return [
    { nume: 'Storia', pentru: 'case' }, // case si apartamente
    { nume: 'Autovit', pentru: 'mașini' },
  ].map(s => {
    const j = jurnal[s.nume];
    if (!j) return { ...s, stare: 'nu am rulat-o niciodată' };
    const zi = j.cand.slice(0, 10);
    const zile = Math.round((Date.parse(AZI) - Date.parse(zi)) / 86400000);
    return {
      ...s, cand: j.cand, ce: j.ce,
      gasite: j.gasite, potrivite: j.potrivite != null ? j.potrivite : j.case,
      stare: zile === 0 ? 'azi' : zile === 1 ? 'ieri' : `acum ${zile} zile`,
      veche: zile > 1,
    };
  });
}

// Surse care n-au rulat azi: scanurile cu internet (Storia, Autovit) si
// cele din browser (OLX, imobiliare.ro, Facebook; fisierele din tools/externe,
// aceeasi regula ca DIN_BROWSER din update.js). Daca lipseste ceva, pagina
// scrie cu rosu ca lista nu e completa.
function nuAmCautat() {
  const AZI = new Date().toISOString().slice(0, 10);
  const out = [];
  surse().forEach(s => { if (!s.cand || s.cand.slice(0, 10) !== AZI) out.push({ nume: s.nume, pentru: s.pentru === 'mașini' ? 'masini' : 'case', motiv: s.cand ? `ultima căutare: ${s.stare}` : 'n-a rulat niciodată' }); });
  const dir = path.join(__dirname, 'externe');
  const azi = f => { try { return fs.statSync(path.join(dir, f)).mtime.toISOString().slice(0, 10) === AZI; } catch (e) { return false; } };
  // Fisierele din tools/externe nu sunt in git: ce a citit cloud-ul dimineata nu
  // exista pe laptop. Jurnalul cautari.json e in git, deci o citire de azi e
  // dovedita si de el (2026-12-01: OLX citit in cloud la 06:10 aparea "necitit").
  let jurnal = {};
  try { jurnal = JSON.parse(fs.readFileSync(path.join(__dirname, 'cautari.json'), 'utf8')); } catch (e) { /* inca nimic */ }
  const jurnalAzi = k => !!(jurnal[k] && String(jurnal[k].cand).slice(0, 10) === AZI);
  [['OLX', 'olx', ['olx-raw.json', 'olx-chirii.json']],
   ['imobiliare.ro', 'imobiliare', ['imobiliare-raw.json', 'imobiliare-chirii.json']],
   ['Facebook', 'facebook', ['facebook-raw.json', 'facebook-chirii.json']],
   // Grupul de case de pe Facebook, pasul g din prompt-zilnic.txt (Mihai,
   // 2026-12-26: "salveaza si locul asta de cautat"). Separat de Marketplace,
   // ca sa se vada cand grupul n-a fost citit desi Marketplace a fost.
   ['Grupul Facebook de case', 'facebook-grup', ['facebook-grup-raw.json']]]
    .forEach(([nume, cheie, fis]) => { if (!fis.every(azi) && !jurnalAzi(cheie)) out.push({ nume, pentru: 'case', motiv: 'nu le-am citit azi' }); });
  return out;
}

// ---------- rulare ----------

const arg = process.argv.slice(2);
const zile = arg.includes('--zile') ? Number(arg[arg.indexOf('--zile') + 1]) : null;
const scrie = arg.includes('--scrie');
const tot = arg.includes('--tot');

const snaps = snapshots();
if (snaps.length < 2) { console.log('am nevoie de cel putin doua snapshoturi'); process.exit(0); }

const acum = snaps[snaps.length - 1];
let referinta;
if (zile) {
  const prag = new Date(Date.now() - zile * 86400000).toISOString().slice(0, 10);
  const vechile = snaps.filter(s => s.data <= prag);
  referinta = vechile.length ? vechile[vechile.length - 1] : snaps[0];
} else {
  referinta = snaps[snaps.length - 2];
}

const azi = JSON.parse(fs.readFileSync(acum.cale, 'utf8'));
const vazute = new Set(JSON.parse(fs.readFileSync(referinta.cale, 'utf8')).map(x => idAnunt(x.url)));

// "Nou" inseamna postat pe Storia dupa data de referinta, nu "lipsea din
// snapshotul meu anterior". Pe 30 septembrie am inceput sa scanez mai multe
// pagini, si diferenta intre snapshoturi a scos deodata 143 de case "noi",
// dintre care unele erau pe piata din ianuarie. Data de postare nu minte.
const esteNou = x => x.creat && x.creat > referinta.data;

// Grupez pe proprietate inainte de clasament, altfel aceeasi casa ocupa doua
// locuri din trei: in Lupeni erau patru anunturi pentru un singur imobil, la
// 204.990 si 205.000 EUR. Pastrez anuntul cel mai ieftin si car dupa el
// celelalte preturi - ecartul e un argument de negociere, nu alta casa.
//
// Grupez pe toata piata, nu doar pe anunturile din fereastra: daca azi apare
// al patrulea anunt al unei case, vreau sa vad toate cele patru preturi, nu
// doar pe cele postate in aceeasi saptamana.
// Grupez pe TOATE casele, inclusiv pe cele care pica filtrele. Altfel anuntul
// care spune defectul e scos inainte de grupare si grupul nu mai afla de el.
//
// Legaturile scrise de mana in date.json ("Acelasi imobil ca IDJiCe", puse dupa
// ce am comparat pozele) trec peste gruparea automata, ca in marcheaza-dubluri.js.
// 2026-11-20: casa din Lupeni a stat de doua ori in top (IDJiCe si IDIyH3) -
// o agentie a pus pinul in Gusterita si terenul 122 in loc de 237, deci
// grupeaza() n-avea cum s-o prinda.
function indexeazaGrupuri(toate) {
  const dupaUrl = new Map();
  grupeaza(toate).forEach(g => g.anunturi.forEach(a => dupaUrl.set(a.url, g)));
  const dupaId = new Map(toate.map(x => [idAnunt(x.url), x]));
  JSON.parse(fs.readFileSync(path.join(RADACINA, 'date.json'), 'utf8')).anunturi.forEach(o => {
    const m = String(o.warn || '').match(/Acelasi imobil ca (ID[A-Za-z0-9]+)/);
    const a = m && dupaId.get(idAnunt(o.u)), b = m && dupaId.get(m[1]);
    const ga = a && dupaUrl.get(a.url), gb = b && dupaUrl.get(b.url);
    uneste(ga, gb, dupaUrl);
  });
  // Legaturile dovedite pe poze, din tools/aceeasi-casa.json. Casa de pe Celibidache
  // a stat pe locurile 1, 2 si 9 (2026-12-11): agentiile ii dau trei cartiere si trei terenuri.
  // "nu" = anunturi care sunt alta casa, desi gruparea automata le lipeste de ea. Ies din
  // grup inainte de unire: un "apartament la casa" din Terezian (249.000 €, 159 mp) se lega
  // de casa de pe Celibidache doar prin teren 300 si 4 camere, iar filtrele lui scoteau
  // casa din top (2026-12-11).
  const aceeasi = JSON.parse(fs.readFileSync(path.join(__dirname, 'aceeasi-casa.json'), 'utf8')).case;
  aceeasi.forEach(c => (c.nu || []).map(id => dupaId.get(idAnunt(id))).filter(Boolean).forEach(y => separa(y, dupaUrl)));
  aceeasi.forEach(c => {
    const xs = c.anunturi.map(id => dupaId.get(idAnunt(id))).filter(Boolean);
    xs.slice(1).forEach(x => uneste(dupaUrl.get(xs[0].url), dupaUrl.get(x.url), dupaUrl));
  });
  // O casa dovedita pe poze nu trebuie sa ia de la gruparea automata un anunt care pica
  // pe un filtru tare: o scoate din top pentru defectul altei case.
  aceeasi.forEach(c => {
    const ale = new Set(c.anunturi.map(idAnunt));
    const x = c.anunturi.map(id => dupaId.get(idAnunt(id))).find(Boolean);
    (x ? dupaUrl.get(x.url).anunturi : []).filter(a => !ale.has(idAnunt(a.url)))
      .forEach(a => {
        const m = motivePicareCasa(a).filter(e => !DOAR_ANUNTUL.test(e));
        if (m.length) console.error(`ATENTIE: ${c.ce} a primit din gruparea automata ${a.url}, care pica pe "${m[0]}". Daca e alta casa, pune-l la "nu" in tools/aceeasi-casa.json.`);
      });
  });
  // Aceeasi descriere, cuvant cu cuvant, e aceeasi casa, chiar daca fisa anuntului
  // greseste cartierul sau terenul. Al doilea anunt TABOO al casei de pe Celibidache
  // (IDJpRA: zona "Sibiu", teren 117) a stat separat pe locul 9 (2026-12-11).
  const dupaText = new Map();
  toate.forEach(x => {
    const t = String(x.descriere || '').toLowerCase().replace(/\s+/g, ' ').trim();
    if (t.length < 400) return;
    // Tin minte anuntul, nu grupul: grupul poate fi inghitit intre timp de altul.
    // Cer si acelasi pret sau aceiasi mp: un dezvoltator poate pune acelasi text la
    // doua case din acelasi ansamblu, iar o unire gresita ascunde o casa adevarata.
    const primul = dupaText.get(t);
    if (!primul) dupaText.set(t, x);
    else if (primul.pret === x.pret || (primul.mpu && primul.mpu === x.mpu)) uneste(dupaUrl.get(primul.url), dupaUrl.get(x.url), dupaUrl);
  });
  // Un anunt din alta sursa n-are descriere, deci nu poate fi prins dupa text. Acelasi pret,
  // aceiasi mp utili si acelasi teren, la metru, ca un anunt Storia e aceeasi casa, orice
  // cartier ar scrie. Casa de langa Sub Arini (225.000 €, 104 mp, teren 291) a urcat pe
  // locul 3 de pe imobiliare.ro ("Centrul Istoric"), desi cele trei anunturi Storia ale ei
  // ("Centrul Civic") scriu demisol (2026-12-30). Terenurile rotunde (300, 350) le sar:
  // acolo cele trei cifre se pot potrivi si la doua case diferite.
  const cifre = x => {
    const mpu = x.mpuAnunt || x.mpu, teren = x.terenAnunt || x.teren;
    return x.pret && mpu && teren && teren !== mpu && teren % 50 ? [x.pret, Math.round(mpu), teren].join('|') : null;
  };
  const storiaDupaCifre = new Map();
  toate.filter(x => !x.sursa && cifre(x)).forEach(x => { if (!storiaDupaCifre.has(cifre(x))) storiaDupaCifre.set(cifre(x), x); });
  toate.filter(x => x.sursa).forEach(x => {
    const s = storiaDupaCifre.get(cifre(x));
    if (s) uneste(dupaUrl.get(s.url), dupaUrl.get(x.url), dupaUrl);
  });
  return dupaUrl;
}

function separa(y, dupaUrl) {
  const g = dupaUrl.get(y.url);
  if (!g || g.anunturi.length < 2) return;
  // Dupa link, nu dupa obiect: acelasi anunt poate fi de doua ori in lista, iar copia
  // ramasa tinea casa insiruita IDJAXF lipita de Celibidache 4, desi era la "nu" (2026-12-28).
  const rest = g.anunturi.filter(a => a.url !== y.url);
  if (!rest.length) return;
  g.anunturi = rest;
  g.sef = g.anunturi.reduce((s, x) => ((x.pret || 1e9) < (s.pret || 1e9) ? x : s));
  dupaUrl.set(y.url, { anunturi: [y], motive: [], sef: y });
}

function uneste(ga, gb, dupaUrl) {
  if (!ga || !gb || ga === gb) return;
  gb.anunturi.forEach(x => { if (!ga.anunturi.includes(x)) ga.anunturi.push(x); });
  ga.sef = ga.anunturi.reduce((s, x) => ((x.pret || 1e9) < (s.pret || 1e9) ? x : s));
  ga.anunturi.forEach(x => dupaUrl.set(x.url, ga));
}

// Anunturile gasite sterse de primeleVii. alege() ruleaza o data inainte de verificare,
// pentru top, si a doua oara dupa ea, pentru punctajele de pe pagina - a doua oara nu mai
// alege un anunt mort ca reprezentant al casei si nu-l mai trece in lista de alte preturi,
// ca pagina sa nu arate "aceeasi casa ca" spre un link care da 410 (2026-12-24).
const STERSE = new Set();

function alege(lista, index) {
  const picate = [];
  const vazut = new Set();
  const grupuri = [];
  lista.forEach(x => {
    const motiv = filtreazaCasa(x);
    if (motiv) { picate.push({ x, motiv }); return; }
    const g = index.get(x.url);
    if (!g || vazut.has(g.sef.url)) return;
    vazut.add(g.sef.url);
    // Curtea e a casei, nu a anuntului. BLITZ nu pomeneste pavajul, GRN scrie
    // "curte individuala, amenajata cu pavaj" - aceeasi casa din Lupeni. Daca
    // un singur anunt al proprietatii cade pe un filtru tare, cade toata. Nu si cand
    // anuntului ii lipseste doar o cifra sau alta agentie cere mai mult: casa de pe
    // Celibidache, cu toate anunturile unite, cadea pe "nu scrie terenul" si "peste
    // buget" din anunturile altora (2026-12-11).
    const caderi = g.anunturi.map(a => motivePicareCasa(a).filter(m => !DOAR_ANUNTUL.test(m))[0]).filter(Boolean);
    if (caderi.length) { picate.push({ x: g.sef, motiv: caderi[0] + ' (din alt anunț al aceleiași case)' }); return; }
    // Casa ia punctajul anuntului care o descrie cel mai bine, dintre cele care trec ele
    // insele de filtre; la egalitate, al celui mai ieftin. Cel mai ieftin anunt al casei
    // de pe Celibidache (TABOO, 222.900 €) nu scrie nici "gata de locuit", nici "gradina",
    // si casa cadea de pe locul 1 pe 7 (2026-12-11). Celelalte preturi raman in "alte".
    const vii = g.anunturi.filter(a => !STERSE.has(a.url));
    const candidati = vii.filter(a => !filtreazaCasa(a)).map(a => ({ a, p: punctajCasa(a) }))
      .sort((A, B) => B.p - A.p || (A.a.pret || 1e9) - (B.a.pret || 1e9));
    const sef = candidati.reduce((s, c) => (c.p > s.p || (c.p === s.p && (c.a.pret || 1e9) < (s.a.pret || 1e9)) ? c : s),
        { a: x, p: punctajCasa(x) }).a;
    // Si demisolul e al casei: ajunge sa-l scrie un singur agent. Pretul e al
    // celui mai ieftin anunt, ca in clasament.
    const demisol = g.anunturi.some(a => DEMISOL.test((a.titlu || '') + ' ' + (a.descriere || '')));
    if (demisol) g.anunturi.forEach(a => CASE_DEMISOL.add(a.url));
    if (demisol && sef.pret > PRET_DEMISOL) { picate.push({ x: sef, motiv: `demisol, peste ${PRET_DEMISOL} €` }); return; }
    // Casa, vazuta prin fiecare dintre anunturile ei. Cand anuntul ales e sters de pe
    // site, primeleVii trece la urmatorul de aici, in loc sa scoata toata casa din top.
    const intrare = a => ({
      x: a,
      demisol,
      p: punctajCasa(a),
      alte: vii.filter(b => b.url !== a.url)
        .map(b => ({ pret: b.pret, url: b.url, creat: b.creat }))
        .sort((b, c) => b.pret - c.pret),
    });
    grupuri.push({
      ...intrare(sef),
      rezerve: candidati.map(c => c.a).filter(a => a.url !== sef.url).map(intrare),
    });
  });
  grupuri.sort((a, b) => b.p - a.p);
  return { trec: grupuri, picate };
}

// Punctajul topului si motivele, pentru fiecare casa, ca lista de pe pagina sa fie
// ordonata dupa el si sa spuna de ce o casa nu e in top. Mihai, 2026-12-11: "vreau la
// fiecare patratel din lista sa pui si punctajul legat de top, si sa fie ordonate in
// lista care nu a prins top 3 dupa acel punctaj ca sa vad de ce nu au intrat in top".
// Cheia e ID-ul anuntului, ca pagina sa-l gaseasca din linkul din date.json.
// Motivele unei case care trece sunt bucatile de punctaj la care pierde fata de
// ultima casa din top; ale unei case scoase, filtrele la care pica.
const MOTIVE_FRUMOASE = [
  [/^respinsa deja.*/, 'e în lista ta de respinse'],
  [/^in afara orasului$/, 'în afara orașului'], [/^curte comuna$/, 'curte comună'],
  [/^doua corpuri( sau garsoniera)?$/, 'două corpuri, duplex sau garsonieră'],
  [/^cladire comuna.*/, 'clădire comună (apartament la casă sau etaj de vilă)'],
  [/^servitute$|^acces prin curtea altuia$/, 'acces prin curtea altuia'], [/^nefinisata$/, 'nefinisată'],
  [/^peste buget$/, 'peste 230.000 €'], [/^pret nerealist pentru o casa$/, 'preț sub 20.000 €, nu e o casă întreagă'],
[/^nu scrie terenul$/, 'anunțul nu scrie terenul'], [/^anuntul nu scrie mp utili$/, 'anunțul nu scrie mp utili'],
  [/^igrasie$/, 'anunțul pomenește igrasie sau umezeală'],
];
// "exclusa automat: curte comuna, nefinisata" sunt doua motive, nu unul.
const frumoase = lista => [...new Set(lista
  .flatMap(e => e.startsWith('exclusa automat: ') ? e.slice('exclusa automat: '.length).split(', ') : [e])
  .map(e => MOTIVE_FRUMOASE.reduce((s, [re, nou]) => s.replace(re, nou), e)))];

function punctajePagina(toate, index, top) {
  const { trec } = alege(toate, index);
  const loc = new Map(top.map((g, i) => [g.x.url, i + 1]));
  const ultim = top[top.length - 1];
  const ref = ultim ? componenteCasa(ultim.x) : null;
  const out = {};
  trec.forEach((g, i) => {
    const l = loc.get(g.x.url) || null;
    let m = [];
    if (!l && ref) {
      m = g.p >= ultim.p
        ? ['punctaj cât locul 3, dar topul ia întâi casele postate de curând']
        : componenteCasa(g.x).map((c, j) => ({ e: c.e, d: c.p - ref[j].p }))
          .filter(c => c.d < 0).sort((a, b) => a.d - b.d).slice(0, 3).map(c => `${c.e} (−${-c.d} ${c.d === -1 ? 'punct' : 'puncte'})`);
    }
    out[idAnunt(g.x.url)] = { s: g.p, loc: i + 1, top: l, m };
    g.alte.forEach(a => { out[idAnunt(a.url)] = { s: g.p, loc: i + 1, top: l, m, aceeasi: g.x.url }; });
  });
  toate.forEach(x => {
    if (out[idAnunt(x.url)] || STERSE.has(x.url)) return;
    const g = index.get(x.url);
    let m = frumoase(motivePicareCasa(x));
    if (!m.length && g) m = frumoase(g.anunturi.flatMap(motivePicareCasa)).map(e => e + ' (în alt anunț al aceleiași case)');
    if (!m.length && g && g.anunturi.some(a => DEMISOL.test((a.titlu || '') + ' ' + (a.descriere || '')))) m = ['are demisol'];
    const s = punctajCasa(x);
    out[idAnunt(x.url)] = { s: Number.isFinite(s) ? s : null, scoasa: true, m: m.slice(0, 3) };
  });
  return { din: trec.length, case: out };
}

// Ultima plasa, inainte de orice afisare. Marcarea link-urilor moarte se face
// la scanare, dar un anunt poate fi sters intre timp - un Peugeot deja sters a
// ajuns asa in clasament. Merg pe lista in jos si opresc cand am trei vii,
// deci un anunt mort nu lasa loc gol, ci il ia urmatorul.
//
// O casa are insa mai multe anunturi, la agentii diferite, si cand cel ales moare
// casa e tot de vanzare sub celelalte. Pe 2026-12-24 Azura si-a sters anuntul casei
// de pe Celibidache, iar topul a scos toata casa, desi IPRESTIGE o avea in continuare
// pe site. Asa ca inainte s-o scot incerc celelalte anunturi ale ei (x.rezerve, puse
// de alege() in ordinea in care ar fi fost alese) si raman cu primul viu. Link-urile
// moarte ies si din lista de alte preturi a casei.
async function esteViu(u) {
  let s = 0;
  try { s = (await fetch(u, { method: 'HEAD', headers: UA_SIMPLU })).status; } catch (e) { s = 0; }
  // publi24 da 404 la HEAD pentru anunturi vii; confirm cu GET.
  if (s === 404 || s === 410) { try { s = (await fetch(u, { headers: UA_SIMPLU })).status; } catch (e) { s = 0; } }
  return s !== 410 && s !== 404;
}

async function primeleVii(lista, n, urlDin) {
  const ok = [];
  const morti = new Set();
  for (const x of lista) {
    if (ok.length === n) break;
    if (await esteViu(urlDin(x))) { ok.push(x); continue; }
    console.log(`  sarit, anunt sters de pe site: ${urlDin(x)}`);
    morti.add(urlDin(x));
    STERSE.add(urlDin(x));
    let viu = null;
    for (const r of x.rezerve || []) {
      if (morti.has(urlDin(r))) continue;
      if (await esteViu(urlDin(r))) { viu = r; break; }
      morti.add(urlDin(r));
      STERSE.add(urlDin(r));
      console.log(`  sarit, anunt sters de pe site: ${urlDin(r)}`);
    }
    if (!viu) continue;
    console.log(`  ...dar casa mai are un anunt viu, raman cu el: ${urlDin(viu)}`);
    ok.push({
      ...viu,
      alte: (viu.alte || []).filter(a => !morti.has(a.url)),
      rezerve: (x.rezerve || []).filter(r => urlDin(r) !== urlDin(viu)),
    });
  }
  return ok;
}
const UA_SIMPLU = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' };

(async () => {

// Casele din celelalte surse (imobiliare.ro, Facebook, OLX, publi24, lajumate,
// agentii) stau in date.json, nu in snapshotul Storia, si pana la 2026-12-01
// n-au intrat niciodata in top (Mihai: "nu stiam ca nu pui in top casele din
// toate sursele"). Le aduc in forma anuntului Storia, ca sa treaca prin aceleasi
// filtre si prin aceeasi grupare pe proprietate. Au doar titlu, zona, mp utili si
// teren - fara descriere intreaga; excluderile de text s-au aplicat la intrarea
// lor in date.json (surse-case.js).
function caseExterne() {
  const nr = (re, s) => { const m = String(s || '').match(re); return m ? Number(m[1]) : null; };
  const lista = JSON.parse(fs.readFileSync(path.join(RADACINA, 'date.json'), 'utf8')).anunturi;
  // Dublura (dup) iese din lista, dar demisolul sau duplexul citit in textul ei e al
  // casei: il trec pe anuntul la care trimite. Casa din Tiglari cu 29 mp la demisol
  // (imobiliare 275859785, cardul fara text) a urcat pe locul 3, desi dublura ei
  // 275767795 avea dm (2026-12-29).
  const dupaU = new Map(lista.map(o => [o.u, o]));
  lista.filter(o => o.dup && (o.dm || o.d2)).forEach(o => {
    let t = dupaU.get(o.dup);
    for (let i = 0; t && t.dup && i < 5; i++) t = dupaU.get(t.dup);
    if (!t) return;
    // toate intrarile cu acelasi link: o dublura poate trimite la propriul link (2026-12-30)
    lista.filter(a => a.u === t.u && a.p === t.p).forEach(a => { if (o.dm) a.dm = true; if (o.d2) a.d2 = true; });
  });
  // Copia de pe Storia, chiar stearsa, a ramas in arhiva.json cu descrierea intreaga. Casa din
  // Turnisor (85.000 €, 80 mp, teren 160) a ajuns pe locul 3 de pe imobiliare.ro, fara text, la
  // doua zile dupa ce anuntul Storia care scria "curte comuna cu inca 2 proprietari" disparuse
  // (2026-12-30). Potrivire la metru pe pret, mp si teren; terenurile rotunde le sar.
  const textArhiva = new Map();
  try {
    const a = JSON.parse(fs.readFileSync(path.join(RADACINA, 'arhiva.json'), 'utf8')).anunturi;
    (Array.isArray(a) ? a : Object.values(a)).filter(o => o.tip === 'casa' && o.sursa === 'storia' && o.descriere && o.mp && o.teren % 50 && o.teren !== o.mp)
      .forEach(o => (o.preturi || []).forEach(p => textArhiva.set([p.p, Math.round(o.mp), o.teren].join('|'), o.descriere)));
  } catch (e) { console.error('ATENTIE: arhiva.json nu se poate citi, casele din alte surse raman fara text: ' + e.message); }
  const dinArhiva = o => textArhiva.get([o.p, Math.round(o.a || 0), nr(/teren\s*(\d+)/i, o.g)].join('|')) || '';
  return lista
    .filter(o => o.k === 'casa' && o.src && o.src !== 'storia' && !o.mort && !o.dup && !o.af && o.p && o.u)
    .map(o => ({
      // dm = demisol in textul intreg, citit de surse-case.js (Selimbar, Bujorului, 2026-12-16)
      tip: 'casa', sursa: o.src, titlu: o.t, descriere: ((o.g || '') + (o.dm ? ' demisol' : '') + ' ' + dinArhiva(o)).trim(), pret: o.p, mpu: o.a || null,
      camere: o.r || null, zona: o.z, url: o.u, creat: o.d,
      // d2 = duplex sau case insiruite, din textul intreg citit de surse-case.js. Fara el,
      // duplexul din Gusterita (imobiliare 275785753) a stat pe locul 5 (2026-12-11).
      teren: nr(/teren\s*(\d+)/i, o.g), exclus: o.d2 ? ['doua corpuri'] : null,
      fc: !!o.fc,
    }));
}
const toateCasele = azi.filter(x => x.tip === 'casa').concat(caseExterne());
toateCasele.forEach(x => {
  const c = CORECTII.get(idAnunt(x.url));
  if (!c) return;
  x.mpuAnunt = x.mpu; x.terenAnunt = x.teren; // cifrele din anunt, pentru potrivirea dintre surse
  if (c.mpu) x.mpu = c.mpu;
  if (c.teren) x.teren = c.teren;
  if (c.zona) x.zona = c.zona;
  if (c.curte != null) x.curteCorectata = c.curte;
  // c.fc: comisionul aflat de la agent prin viu grai, nescris in anunt, deci
  // FARA_COMISION n-are ce prinde in text (Mihai, 2026-12-11, Celibidache 4:
  // "este 0 comision la sergiu celibidache la aceea casa asa a zis").
  if (c.fc != null) x.fc = c.fc;
});
const index = indexeazaGrupuri(toateCasele);
// TABOO isi repune anunturile pe Storia cu terenul egal cu mp utili. Casa din Terezian
// de 219.000 € are 428 mp teren in doua anunturi si 96 (cat mp utili) in al treilea;
// cu 96, curtea iesea 16 mp si toata casa era scoasa din top (2026-12-11). Anuntul cu
// terenul egal cu mp utili ia terenul celorlalte anunturi ale aceleiasi case.
// Cand anunturile aceleiasi case se contrazic, iau terenul scris de cele mai multe:
// agentiile il copiaza din cartea funciara. La Celibidache, 10 anunturi scriu 300 mp,
// 3 scriu 325 si TABOO 103; cu 103, casa cadea de pe locul 1 pe 7 (2026-12-11).
new Set(index.values()).forEach(g => {
  const cate = new Map();
  g.anunturi.forEach(a => { if (a.teren && a.teren !== a.mpu) cate.set(a.teren, (cate.get(a.teren) || 0) + 1); });
  const [primul, alDoilea] = [...cate].sort((a, b) => b[1] - a[1]);
  const majoritar = primul && primul[1] >= 2 && (!alDoilea || primul[1] > alDoilea[1]) ? primul[0] : null;
  const bun = majoritar || Math.max(0, ...cate.keys());
  g.anunturi.forEach(a => {
    if (!a.teren || !bun) return;
    if (majoritar && a.teren !== majoritar) a.teren = majoritar;
    else if (a.teren === a.mpu && a.teren < bun) a.teren = bun;
  });
  // Cat dai pe casa, cu tot cu comision, pe drumul cel mai ieftin dintre anunturile ei.
  // Sub 20.000 € nu e pretul casei intregi (vezi "pret nerealist").
  const preturi = g.anunturi.filter(a => a.pret >= 20000).map(pretCuComision);
  if (preturi.length) g.anunturi.forEach(a => { a.pretCumparare = Math.min(...preturi); });
});
const caseNoi = toateCasele.filter(esteNou);
let { trec, picate } = alege(caseNoi, index);
let dinRezerva = false;

// Multe dimineti nu aduc nimic. In loc de o pagina goala, arat cele mai bune
// din ultima saptamana - dar spun pe fata ca nu sunt de azi.
const SAPT = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
// Mihai, 2026-12-20: "Da, schimb regula" - casele postate de curand intra inainte de celelalte
// doar cu punctaj bun. Casa de 210.000 € din Cartierul Arhitectilor avea 32 de puncte si ramanea
// pe locul 1 pentru ca era singura noua. Sub prag, ea cade in lista intreaga, la locul ei dupa punctaj.
const PRAG_NOU = 60;
let topCase = await primeleVii(trec.filter(g => g.p >= PRAG_NOU), 3, g => g.x.url);
if (!topCase.length) {
  const r = alege(toateCasele.filter(x => x.creat > SAPT && !caseNoi.includes(x)), index);
  topCase = await primeleVii(r.trec.filter(g => g.p >= PRAG_NOU), 3, g => g.x.url);
  dinRezerva = topCase.length > 0;
}
// Vrea mereu trei optiuni in top, nu o caseta goala: completez din toata lista,
// nu doar din ultima saptamana.
let dinTotLista = false;
if (topCase.length < 3) {
  const deja = new Set(topCase.map(g => g.x.url));
  const r = alege(toateCasele.filter(x => !deja.has(x.url)), index);
  const rest = await primeleVii(r.trec.filter(g => !deja.has(g.x.url)), 3 - topCase.length, g => g.x.url);
  if (rest.length) { topCase = topCase.concat(rest); dinRezerva = true; dinTotLista = true; }
}

const marcate = new Set(JSON.parse(fs.readFileSync(path.join(RADACINA, 'date.json'), 'utf8')).anunturi
  .filter(o => o.mort || o.dup).map(o => o.u));
const toateAp = azi.filter(x => x.tip === 'apartament');
const apNoi = toateAp.filter(esteNou);
// Spre deosebire de case, la apartament nu conteaza ce e nou, ci ce e ieftin:
// primele trei "postate azi" ieseau la 90.000, cand bugetul e ~50.000. Aleg din
// toata lista si marchez ce e nou.
const apOk = alegeAp(apNoi, marcate);
const topAp = await primeleVii(alegeAp(toateAp, marcate), 3, g => g.x.url);
const apDinRezerva = false;

let topMasini = [], masiniDinRezerva = false, masiniNoi = 0, masiniOk = 0, pragMasini = null;
const mCale = path.join(RADACINA, 'masini.json');
if (fs.existsSync(mCale)) {
  const masini = JSON.parse(fs.readFileSync(mCale, 'utf8')).masini || [];
  pragMasini = zile
    ? new Date(Date.now() - zile * 86400000).toISOString().slice(0, 10)
    : referinta.data;
  const noi = masini.filter(m => m.d && m.d > pragMasini);
  const alese = l => l.filter(m => !filtreazaMasina(m))
    .map(m => ({ m, p: punctajMasina(m) })).sort((a, b) => b.p - a.p);
  const ok = alese(noi);
  masiniNoi = noi.length; masiniOk = ok.length;
  topMasini = await primeleVii(ok, 3, g => g.m.u);
  // Criteriile de masina sunt stranse si multe zile nu aduc nimic. Ca la case,
  // arat atunci cele mai bune de pe toata lista, spunand ca nu sunt noi.
  // Mereu trei, ca la case: cu o singura masina noua, topul avea un rand
  // (Mihai, 2026-11-03: "au disparut masinile din top 3").
  if (topMasini.length < 3) {
    const rest = await primeleVii(alese(masini.filter(m => !noi.includes(m))), 3 - topMasini.length, g => g.m.u);
    masiniDinRezerva = rest.length > 0;
    topMasini = topMasini.concat(rest);
  }
}

console.log(`\nCE A MAI APĂRUT   ${referinta.data} → ${acum.data}`);
console.log('='.repeat(62));
// Data rularii, nu "azi"/"ieri" (Mihai, 2026-11-29: sa fie sigur ce inseamna azi). Ora din jurnal e in UTC
// (cloud-ul scrie UTC), deci cu doua ore in urma fata de Romania: o las doar ca data.
surse().forEach(s => console.log(`  ${s.nume.padEnd(8)} ${s.cand ? s.cand.slice(0, 10) : s.stare}${s.veche ? '  ! veche' : ''}`
  + (s.gasite != null ? `  ${s.gasite} găsite, ${s.potrivite} potrivite` : '')));

console.log(`\nCASE — ${caseNoi.length} postate în interval, ${trec.length} trec de criterii\n`);
if (!topCase.length) console.log('  nimic nou care să bifeze criteriile.\n');
else if (dinTotLista) console.log('  Prea puține noi. Completat cu cele mai bune de pe toată lista:\n');
else if (dinRezerva) console.log(`  Nimic postat în interval. Cele mai bune 3 de după ${SAPT}:\n`);
topCase.forEach(({ x, alte, demisol }, i) => {
  const c = curteLibera(x);
  console.log(`${i + 1}. ${x.pret.toLocaleString('ro-RO')} € · ${x.mpu} mp utili · curte ${c.sigur ? '' : '~'}${c.mp} mp · ${x.zona}`);
  if (demisol) console.log(`   ! are demisol - intră doar pentru că e sub ${PRET_DEMISOL.toLocaleString('ro-RO')} €`);
  console.log(`   ${String(x.titlu).slice(0, 66)}`);
  const repus = !dinRezerva && vazute.has(idAnunt(x.url)) ? ' · repostat, îl aveam deja' : '';
  if (x.sursa) console.log(`   din ${x.sursa}; fără descriere întreagă, verifică în anunț`);
  console.log(`   postat ${x.creat}${x.stare === 'ready_to_use' ? ' · dat ca gata de locuit' : ''}${repus}`);
  console.log(`   ${x.url}`);
  // De unde vine pretul cu comision din punctaj. Cand vine din alt anunt, se vede aici daca
  // anuntul ala e alta casa unita gresit: anuntul imobiliare.ro al casei din Terezian ii dadea
  // casei de pe Celibidache pretul lui de 219.000 € (2026-12-11).
  const ieftin = (index.get(x.url) || { anunturi: [] }).anunturi.find(a => a.pret >= 20000 && pretCuComision(a) === x.pretCumparare);
  console.log(`   preț cu comision în punctaj: ${(x.pretCumparare || 0).toLocaleString('ro-RO')} €`
    + (ieftin && ieftin.url !== x.url ? `, din ${ieftin.url}` : ''));
  if (alte.length) {
    const max = alte[alte.length - 1].pret;
    console.log(`   aceeași casă la încă ${alte.length} ${alte.length === 1 ? 'agent' : 'agenți'}, până la ${max.toLocaleString('ro-RO')} €`
      + (max > x.pret ? ` — cere ${(max - x.pret).toLocaleString('ro-RO')} € mai mult` : ''));
    alte.forEach(a => console.log(`     ${a.pret.toLocaleString('ro-RO')} € · ${a.creat} · ${a.url}`));
  }
  console.log();
});

console.log(`APARTAMENTE — ${apNoi.length} postate în interval, ${apOk.length} trec de criterii\n`);
if (!topAp.length) console.log('  nimic care să bifeze criteriile.\n');
else console.log('  Cele mai bune de pe toată lista Storia, nu doar cele noi:\n');
topAp.forEach(({ x, alte }, i) => {
  const t = (x.titlu || '') + ' ' + (x.descriere || '');
  const { c, goale, net, ani } = calculAp(x);
  const av = avertismenteAp(x);
  console.log(`${i + 1}. ${x.pret.toLocaleString('ro-RO')} € · ${x.mpu} mp utili · ${zonaAp(x).zona}${LA_CASA.test(t) ? ' · la casă' : ''}${esteNou(x) ? ' · NOU' : ''}`);
  console.log(`   chirie estimată ~${c.chirie} €/lună (${c.pe_mp ? `${c.pe_mp} €/mp × ${x.mpu} mp; ` : ''}${c.din === 'oras' ? 'cartier fără date' : `mediana ${c.din} ${c.mediana || c.chirie} €`})`);
  console.log(`   net ~${net.toLocaleString('ro-RO')} €/an (${goale} ${goale === 1 ? 'lună goală' : 'luni goale'}, impozit, reparații) · se recuperează în ${ani.toFixed(1)} ani`);
  if (av.length) console.log(`   ! ${av.join(' · ')}`);
  (alte || []).forEach(a => console.log(`   același apartament: ${a.pret.toLocaleString('ro-RO')} € · ${a.url}`));
  console.log(`   ${String(x.titlu).slice(0, 66)}`);
  console.log(`   postat ${x.creat} · ${x.url}\n`);
});

if (pragMasini) {
  console.log(`MAȘINI — ${masiniNoi} apărute după ${pragMasini}, ${masiniOk} trec de criterii\n`);
  if (!topMasini.length) console.log('  nimic nou care să bifeze criteriile.\n');
  else if (masiniDinRezerva) console.log(masiniOk ? '  Prea puține noi. Completat cu cele mai bune de pe toată lista:\n' : '  Nimic nou. Cele mai bune de pe toată lista:\n');
  topMasini.forEach(({ m }, i) => {
    console.log(`${i + 1}. ${m.p.toLocaleString('ro-RO')} € · ${m.m} · ${m.an} · ${m.km.toLocaleString('ro-RO')} km · ${m.z}`);
    if (CUREA_IN_ULEI.test(m.m + ' ' + (m.warn || ''))) console.log('   ! curea de distribuție în ulei');
    else if (m.warn) console.log(`   ! ${String(m.warn).slice(0, 66)}`);
    console.log(`   ${m.u}\n`);
  });
}

if (tot && picate.length) {
  console.log(`--- ce a picat (${picate.length}) ---`);
  const pe = {};
  picate.forEach(({ motiv }) => { const k = motiv.replace(/~?\d+/g, 'N'); pe[k] = (pe[k] || 0) + 1; });
  Object.entries(pe).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log(`  ${String(n).padStart(3)}  ${k}`));
}

if (scrie) {
  fs.writeFileSync(path.join(RADACINA, 'azi.json'), JSON.stringify({
    generat: new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString().slice(0, 16).replace('T', ' '),
    de_la: referinta.data, pana_la: acum.data,
    case_noi: caseNoi.length, case_trec: trec.length, din_rezerva: dinRezerva, din_tot_lista: dinTotLista,
    masini_din_rezerva: masiniDinRezerva,
    ap_noi: apNoi.length, ap_trec: apOk.length, ap_din_rezerva: apDinRezerva,
    chirii_din: CHIRII.data,
    apartamente: topAp.map(({ x, p, alte }) => ({
      alte: (alte || []).map(a => ({ pret: a.pret, url: a.url })),
      pret: x.pret, mpu: x.mpu, zona: zonaAp(x).zona, creat: x.creat, stare: x.stare,
      chirie: calculAp(x).c.chirie, chirie_din: calculAp(x).c.din, chirie_n: calculAp(x).c.n, chirie_mp: calculAp(x).c.mp, ani: Math.round(p * 10) / 10,
      net: calculAp(x).net, luni_goale: calculAp(x).goale, cost_total: calculAp(x).cost, fara_comision: faraComision(x), riscuri: avertismenteAp(x),
      la_casa: LA_CASA.test((x.titlu || '') + ' ' + (x.descriere || '')), nou: esteNou(x),
      titlu: x.titlu, url: x.url, scor: p,
    })),
    surse: surse(),
    // Mihai, 2026-12-01: ce n-am reusit sa caut. Pagina il arata cu rosu.
    nu_am_cautat: nuAmCautat(),
    case_demisol: [...CASE_DEMISOL],
    punctaje: punctajePagina(toateCasele, index, topCase),
    case: topCase.map(({ x, p, alte, demisol }) => {
      const c = curteLibera(x);
      return {
        pret: x.pret, mpu: x.mpu, curte: c.mp, curte_sigura: c.sigur, teren: x.teren, demisol,
        zona: x.zona, an: x.an, stare: x.stare, creat: x.creat, sursa: x.sursa || 'storia',
        repostat: vazute.has(idAnunt(x.url)), alte,
        titlu: x.titlu, url: x.url, scor: p,
      };
    }),
    masini: topMasini.map(({ m, p }) => ({
      pret: m.p, model: m.m, an: m.an, km: m.km, zona: m.z,
      warn: m.warn || null, url: m.u, scor: p, nou: m.d > pragMasini,
    })),
  }, null, 1));
  console.log('scris în azi.json');
}

})().catch(e => { console.error('EROARE:', e.message); process.exit(1); });
