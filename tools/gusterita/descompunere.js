// Descompunerea pretului cerut in Gusterita: cat din pret e pe varsta casei,
// cat pe metrul util, cat pe curte, cat pe stare.
//
//   node tools/gusterita/descompunere.js          arata cifrele
//   node tools/gusterita/descompunere.js --scrie  injecteaza sectiunea in pagina
//
// Mihai, 2026-12-12: "vreau sa calculezi pentru celelalte case, cat au mansarda,
// utili adevari, curte, sa stiu cat este pretul pentru curte, pentru metri utili,
// pentru o casa cat de cat renovata, si noua ca si structura".
//
// Ce a iesit, si de ce arata asa:
//   - Mediana pe grupe de varsta e solida: 4 case din 2000-2019 cer intre 1.325
//     si 1.520 €/mp, un manunchi stramt. Asta se publica.
//   - O regresie peste 26 de case da o abatere medie de ~34.000 €, adica mai mare
//     decat diferenta pe care o negociem. Coeficientii pe metru si pe curte NU se
//     publica drept pret: ar fi cifre inventate cu aparenta de precizie. Singurul
//     care supravietuieste e saltul pentru casa noua, si se scrie cu eroarea lui.
//   - Pretul curtii nu se poate izola: nu am niciun anunt de teren in Gusterita in
//     date.json (0 terenuri), iar imprastierea intre case il acopera. Se spune asta.
//
// Rigla (REGULI.md): toate €/mp de mai jos sunt pe metrii din anunturi, pentru
// toate casele la fel, casa lui inclusa. Corectiile din corectii.json (metri de
// act) se folosesc doar unde scrie explicit, ca sa nu compar doua rigle.

const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..', '..');
const SCRIE = process.argv.includes('--scrie');

const nr = n => (n == null ? '-' : Math.round(n).toLocaleString('ro-RO'));
const fara = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const med = a => {
  if (!a.length) return null;
  const s = [...a].sort((x, y) => x - y), h = s.length >> 1;
  return s.length % 2 ? s[h] : (s[h - 1] + s[h]) / 2;
};

// --- datele ---------------------------------------------------------------
const html = fs.readFileSync(path.join(R, 'casa-gusterita.html'), 'utf8');
const start = html.indexOf('id="toate-gusterita"');
const bloc = html.slice(start, html.indexOf('</table>', start));
const snap = JSON.parse(fs.readFileSync(path.join(R, 'tools/snapshots/gusterita-anunturi-2026-12-10.json'), 'utf8')).anunturi;
const COR = new Map(JSON.parse(fs.readFileSync(path.join(R, 'tools/corectii.json'), 'utf8')).case.map(c => [c.id, c]));

const carac = (x, k) => {
  const f = (x.characteristics || []).find(y => y.key === k);
  return f ? f.value : null;
};
const idDin = u => (String(u).match(/-(ID[A-Za-z0-9]+)/) || [])[1];

const case_ = [];
[...bloc.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].slice(1).forEach(m => {
  const r = m[1];
  const url = (r.match(/href="([^"]+)"/) || [])[1];
  const nume = (r.match(/">([^<]+)<\/a>/) || [])[1];
  const nums = [...r.matchAll(/<td class="num">([^<]+)<\/td>/g)].map(x => x[1]);
  if (!url || nums.length < 2) return;
  const pret = Number(String(nums[0]).replace(/[^\d]/g, ''));
  const mpu = Number((String(nums[1]).match(/^(\d+)/) || [])[1]) || null;
  if (!pret || !mpu) return;

  const id = idDin(url);
  const s = snap.find(x => x.id === id) || null;
  const t = s ? fara((s.description || '') + ' ' + (s.title || '')) : '';
  const cor = COR.get(id) || null;
  // Terenul din anunt e gresit la mai multe case: apare egal cu suprafata utila
  // (79/79, 240/240, 122/122 mp), ceea ce nu are sens la o casa individuala.
  const terenAnunt = s ? Number(carac(s, 'terrain_area')) || null : null;
  const teren = (cor && cor.teren) || (terenAnunt && terenAnunt > mpu * 1.1 ? terenAnunt : null);
  const an = s ? Number(carac(s, 'build_year')) || null : null;
  const stare = s ? carac(s, 'construction_status') : null;

  case_.push({
    url, nume, pret, mpu, teren, an, id,
    curte: cor ? cor.curte || null : null,
    // Mansarda nu vine din floors_num (e gol la 66 din 77 anunturi), ci din text.
    mansarda: /mansard|p\s*\+\s*m\b|pod mansardat/.test(t),
    // 'market: primary' e gresit la agentii (case din 1960 marcate primara),
    // deci varsta vine doar din anul constructiei.
    nou: !!(an && an >= 2020),
    gri: stare === 'to_completion' || /la gri|la rosu|semifinisat/.test(t),
    derenovat: stare === 'to_renovation' || /de renovat|necesita renovare/.test(t),
  });
});

const MEA = 'IDJpRA';                 // Celibidache 4, anuntul din tabelul paginii
const mea = case_.find(c => c.id === MEA);
const MEA_MPU = 117.2;                // tabelul agentului, cifra lor cea mai mare
const MEA_CERT = 103.64;              // certificatul energetic

// Fara casa lui si fara extremele care nu sunt acelasi produs.
const set = case_.filter(c => c.id !== MEA && c.pret < 500000);

// --- grupe de varsta ------------------------------------------------------
const BENZI = [
  ['Case noi, din 2020 incoace', c => c.an >= 2020],
  ['Din 2000-2019, ca a lui', c => c.an >= 2000 && c.an < 2020],
  ['Mai vechi de 2000', c => c.an && c.an < 2000],
  ['An nespus in anunt', c => !c.an],
];
const benzi = BENZI.map(([nume, f]) => {
  const g = set.filter(f);
  return {
    nume, n: g.length, g,
    pret: med(g.map(c => c.pret)),
    mp: med(g.map(c => c.pret / c.mpu)),
    mpu: med(g.map(c => c.mpu)),
    teren: med(g.filter(c => c.teren).map(c => c.teren)),
  };
});
const banda = benzi[1];               // 2000-2019

// --- stare ----------------------------------------------------------------
const gata = set.filter(c => !c.gri && !c.derenovat);
const deFacut = set.filter(c => c.gri || c.derenovat);

// --- raport ---------------------------------------------------------------
console.log('Case in tabel:', case_.length, '| folosite la comparatii:', set.length, '(fara casa lui, fara cele peste 500.000 €)');
console.log('Cu mansarda in text:', case_.filter(c => c.mansarda).length, '| cu teren credibil:', set.filter(c => c.teren).length);
console.log('');
console.log('PE GRUPE DE VARSTA (metri din anunt peste tot, ca sa se compare corect)');
benzi.forEach(b => console.log('  ' + b.nume.padEnd(28), String(b.n).padStart(2) + ' case |',
  'pret median ' + nr(b.pret).padStart(8) + ' € |', '€/mp ' + nr(b.mp).padStart(6), '| mp median ' + nr(b.mpu)));
console.log('');
console.log('CASELE DIN GRUPA LUI, una cate una:');
banda.g.sort((a, b) => a.pret - b.pret).forEach(c => console.log('  ', c.an, nr(c.pret).padStart(8) + ' €',
  String(c.mpu).padStart(3) + ' mp', String(c.teren || '-').padStart(4) + ' mp teren =',
  nr(c.pret / c.mpu) + ' €/mp |', c.nume.slice(0, 40)));
console.log('');
console.log('CASA LUI:', nr(mea.pret), '€ pe', MEA_MPU, 'mp (tabelul agentului) =', nr(mea.pret / MEA_MPU), '€/mp');
console.log('          ', 'pe', MEA_CERT, 'mp (certificat) =', nr(mea.pret / MEA_CERT), '€/mp');
console.log('  fata de mediana grupei ei (' + nr(banda.mp) + ' €/mp):',
  '+' + (100 * (mea.pret / MEA_MPU / banda.mp - 1)).toFixed(0) + '%');
console.log('  pretul la mediana grupei:', nr(banda.mp * MEA_MPU), '€');
console.log('');
console.log('STARE');
console.log('  gata de locuit     ', String(gata.length).padStart(2) + ' case | median', nr(med(gata.map(c => c.pret))), '€ |', nr(med(gata.map(c => c.pret / c.mpu))), '€/mp');
console.log('  la gri / de renovat', String(deFacut.length).padStart(2) + ' case | median', nr(med(deFacut.map(c => c.pret))), '€ |', nr(med(deFacut.map(c => c.pret / c.mpu))), '€/mp');
console.log('');
console.log('CURTEA: case cu 100-150 mp utili, ordonate dupa teren');
set.filter(c => c.teren && c.mpu >= 100 && c.mpu <= 150).sort((a, b) => a.teren - b.teren)
  .forEach(c => console.log('  ', String(c.teren).padStart(4) + ' mp teren |', nr(c.pret).padStart(8) + ' € |',
    String(c.mpu).padStart(3) + ' mp util |', String(c.an || '?').padStart(5), '|', c.nume.slice(0, 36)));
console.log('  -> nu se poate scoate un pret pe metrul de curte: imprastierea pe varsta e mai mare');
console.log('     decat efectul terenului, si nu am niciun anunt de teren in Gusterita (0 in date.json).');

module.exports = { case_, set, benzi, banda, mea, MEA_MPU, MEA_CERT, gata, deFacut, med, nr };
