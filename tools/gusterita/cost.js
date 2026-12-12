// Coloana "Cost până te muți" din tabelul "Toate casele din Gusterita".
//
//   node tools/gusterita/cost.js            proba
//   node tools/gusterita/cost.js --scrie    rescrie tabelul din pagina
//
// Mihai, 2026-12-12: "sa pui si casele noi si tva-ul sau sa pui tot cat ar
// cosa cu mobila si alte sa compari tot nu e doar asa per metru util".
//
// Pretul cerut nu e cat dai. La o casa noua de la firma poate veni TVA peste,
// la una la gri vin finisajele, la una goala vine mobila. Coloana le aduna,
// ca sa se compare marul cu marul.
//
// Ce e masurat si ce e estimat:
//   masurat   pretul, notarul (1,6%), comisionul (2% sau 0 unde scrie in anunt),
//             TVA 21% doar unde anuntul spune ca pretul afisat NU-l include
//   estimat   finisarea 650 EUR/mp utili (banda 450-800, surse in REGULI.md)
//             mobilarea 10.000 EUR pe casa (banda 7.500-13.000)
// Estimarile sunt marcate pe pagina. Nu le pun unde anuntul spune ca lucrul
// e deja facut (finisat, mobilat).

const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..', '..');
const SCRIE = process.argv.includes('--scrie');

const NOTAR = 0.016, COMISION = 0.02, TVA = 0.21;
const FINISARE_MP = 650, MOBILARE = 10000;

const fara = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const nr = n => Math.round(n).toLocaleString('ro-RO');

const snap = JSON.parse(fs.readFileSync(path.join(R, 'tools/snapshots/gusterita-anunturi-2026-12-10.json'), 'utf8')).anunturi;
const CORECTII = new Map(JSON.parse(fs.readFileSync(path.join(R, 'tools/corectii.json'), 'utf8')).case.map(x => [x.id, x]));
const anuntul = u => {
  const id = (String(u).match(/-(ID[A-Za-z0-9]+)/) || [])[1];
  return snap.find(s => s.id === id) || null;
};

function stare(url) {
  const x = anuntul(url);
  if (!x) return { necunoscut: true };
  const t = fara(x.title + ' ' + x.description);
  return {
    // Comisionul spus de agent prin viu grai nu e in niciun anunt: vine din
    // corectii.json, ca si in azi.js si piata-case.js (Mihai, 2026-12-12).
    fc: (CORECTII.get(x.id) && CORECTII.get(x.id).fc != null) ? !!CORECTII.get(x.id).fc
      : /comision\s*0|0\s*%\s*comision|fara comision|comision zero/.test(t),
    // "+TVA" in text NU inseamna ca pretul afisat e fara TVA: de multe ori
    // afisatul e deja cu TVA, iar textul citeaza suma fara. Singurul lucru
    // sigur e aritmetica: daca afisat / citat ~ 1,21, TVA e deja inclus.
    // (IDJibY: 266.200 afisat, 220.000 citat -> inclus. IDGfGB: 225.000
    // afisat, 226.000 citat -> TVA vine peste.) Mihai, 2026-12-12.
    tvaPeste: (() => {
      if (/include tva|tva inclus/.test(t)) return false;
      const m = t.match(/([\d][\d. ]{4,})\s*(?:euro|eur|€)\s*\+\s*tva/);
      if (!m) return false;
      const citat = Number(m[1].replace(/[^\d]/g, ''));
      if (!citat || !x.price) return false;
      return Math.abs(x.price / citat - 1) < 0.03;   // afisatul e suma fara TVA
    })(),
    gri: /la gri|la rosu|semifinisat|nefinisat/.test(t),
    mobilat: /mobilat|mobilier inclus|complet utilat/.test(t) && !/nemobilat|fara mobila/.test(t),
  };
}

function cost(pret, mpu, s) {
  const d = [];
  let v = pret;
  if (s.tvaPeste) { const t = v * TVA; v += t; d.push(`TVA 21% ${nr(t)} €`); }
  const n = pret * NOTAR; v += n; d.push(`notar ${nr(n)} €`);
  if (!s.fc) { const c = pret * COMISION; v += c; d.push(`comision ${nr(c)} €`); }
  else d.push('comision 0');
  if (s.gri && mpu) { const f = mpu * FINISARE_MP; v += f; d.push(`finisare ~${nr(f)} €`); }
  if (!s.mobilat) { v += MOBILARE; d.push(`mobilă ~${nr(MOBILARE)} €`); }
  return { total: v, detaliu: d.join(' · ') };
}

const html = fs.readFileSync(path.join(R, 'casa-gusterita.html'), 'utf8');
const start = html.indexOf('id="toate-gusterita"');
const capAt = html.indexOf('<thead>', start);
const endAt = html.indexOf('</table>', start);
let tabel = html.slice(capAt, endAt);

let n = 0;
const randNou = tabel.replace(/<tr[^>]*>([\s\S]*?)<\/tr>/g, (intreg, r) => {
  if (/<th>/.test(r)) {
    return intreg.replace('<th>mp utili / teren</th>',
      '<th>mp utili / teren</th><th>Cost până te muți</th>');
  }
  if (/Cost până te muți/.test(r)) return intreg;
  if ((r.match(/class="num"/g) || []).length >= 3) return intreg;
  const url = (r.match(/href="([^"]+)"/) || [])[1];
  const nums = [...r.matchAll(/<td class="num">([^<]+)<\/td>/g)].map(x => x[1]);
  if (!url || nums.length < 2) return intreg;
  const pret = Number(String(nums[0]).replace(/[^\d]/g, ''));
  const mpu = Number((String(nums[1]).match(/^(\d+)/) || [])[1]) || null;
  if (!pret) return intreg;
  const s = stare(url);
  if (s.necunoscut) return intreg;
  const c = cost(pret, mpu, s);
  n++;
  const celula = `<td class="num">${nr(c.total)} €<small>${c.detaliu}</small></td>`;
  // dupa a doua celula "num" (mp utili / teren)
  let i = 0;
  return intreg.replace(/<td class="num">[^<]*<\/td>/g, m => (++i === 2 ? m + celula : m));
});

console.log(`randuri cu cost: ${n}`);
[...randNou.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].slice(1, 5).forEach(m => {
  const nume = (m[1].match(/">([^<]+)<\/a>/) || [])[1];
  const c = [...m[1].matchAll(/<td class="num">([^<]+)/g)].map(x => x[1]);
  console.log(' ', nume, '|', c.join(' | '));
});

if (!SCRIE) { console.log('\n(proba; ruleaza cu --scrie)'); process.exit(0); }
fs.writeFileSync(path.join(R, 'casa-gusterita.html'), html.slice(0, capAt) + randNou + html.slice(endAt));
console.log('scris in casa-gusterita.html');
