// Pune in date.json ce stim din acte sau de la agent, peste cifrele din anunt.
//
//   node tools/aplica-corectii.js            proba
//   node tools/aplica-corectii.js --scrie    scrie in date.json
//
// De ce exista. tools/corectii.json corecta topul (azi.js), dar cardul din lista
// de pe pagina citea date.json si arata mai departe "77 mp, curte libera 200 mp"
// la casa din Gusterita, dupa ce aflasem ~66 mp si ~100 mp curte (2026-12-11).
// Ruleaza in update.js dupa publica/curata/dubluri, inainte de piata-case.js,
// ca pretul pe mp sa se calculeze pe mp corectati.

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..');
const SCRIE = process.argv.includes('--scrie');
const idAnunt = u => ((String(u).match(/-(ID[A-Za-z0-9]+)(?:\.html)?(?:[?#].*)?$/) || [])[1]) || String(u);

const corectii = new Map(JSON.parse(fs.readFileSync(path.join(__dirname, 'corectii.json'), 'utf8')).case.map(c => [c.id, c]));
const cale = path.join(RADACINA, 'date.json');
const date = JSON.parse(fs.readFileSync(cale, 'utf8'));

let n = 0;
date.anunturi.forEach(o => {
  const c = corectii.get(idAnunt(o.u));
  if (!c) return;
  if (!c.mpu && c.curte == null && !c.teren) return;
  const ce = [];
  // O corectie se poate schimba a doua oara (casa de pe Celibidache: mpu 117 din tabelul
  // agentului, apoi 104 din certificatul energetic, apoi curtea din extrasul de carte
  // funciara, 2026-12-11). Cifra din anunt se citeste din textul scris prima data, iar
  // textul se rescrie cu toate corectiile de acum; la a doua rulare iese identic.
  const vechi = String(o.warn || '');
  const dinText = re => (vechi.match(re) || [])[1];
  const anuntA = dinText(/mp utili \(anunțul: ([^)]+)\)/);
  const anuntG = dinText(/curte liberă ~\d+ mp \(anunțul: ([^)]+)\)/);
  if (c.mpu && (o.a !== c.mpu || anuntA !== undefined)) { ce.push(`${c.mpu} mp utili (anunțul: ${anuntA ?? o.a ?? '-'})`); o.a = c.mpu; }
  if (c.curte != null && (o.gm !== c.curte || anuntG !== undefined)) { ce.push(`curte liberă ~${c.curte} mp (anunțul: ${anuntG ?? o.gm ?? '-'})`); o.gm = c.curte; o.g = `curte libera ~${c.curte} mp`; }
  if (c.teren) ce.push(`teren ${c.teren} mp`);
  const warn = `Corectat din acte și de la agent: ${ce.length ? ce.join(', ') : 'vezi tools/corectii.json'}.`;
  if ((ce.length > (c.teren ? 1 : 0) || !vechi.startsWith('Corectat')) && o.warn !== warn) {
    o.warn = warn;
    n++;
    console.log(idAnunt(o.u), '-', o.warn);
  }
});

if (SCRIE && n) fs.writeFileSync(cale, JSON.stringify(date, null, 1));
console.log(`${n} anunturi corectate${SCRIE ? '' : ' (proba; --scrie ca sa salvez)'}`);
