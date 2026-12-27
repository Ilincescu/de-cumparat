// Trece pagina Raja Ampat prin verificarile pe care le faceam de mina dupa
// fiecare schimbare, si pe care le uitam exact cind conta.
//
// S-a nascut pe 27 decembrie 2026, dupa ce trei subagenti au citit pagina si au
// gasit lucruri pe care niciun om nu le mai vede la a cincea recitire: Sauwandarek
// scris "de pe Mansuar, marti 9" desi pe Mansuar se ajunge abia pe 14, un al
// doilea rind "Insula Gam" cu datele insulei Mansuar, taxa parcului ramasa la
// cifra veche, "1 pareri". Verificarile de mai jos sint exact alea, facute de
// script, ca sa nu mai depinda de cine citeste.
//
// Ruleaza: node tools/raja-ampat/verifica-pagina.js
// Iese cu 1 daca gaseste ceva, ca sa poata opri un script care publica.

const fs = require('fs');
const path = require('path');

const RAD = path.join(__dirname, '..', '..');
const PAGINA = path.join(RAD, 'raja-ampat.html');
const VECINA = path.join(RAD, 'raja-ampat-bali-2027.html');

const gasite = [];
function spune(ce, unde, amanunt) {
  gasite.push({ ce, unde, amanunt });
}

const R = fs.readFileSync(PAGINA, 'utf8');
const V = fs.existsSync(VECINA) ? fs.readFileSync(VECINA, 'utf8') : '';

// 1. Etichetele se inchid toate.
for (const e of ['tr', 'td', 'th', 'a', 'table', 'p', 'h2', 'h3', 'h4', 'details', 'summary']) {
  const d = (R.match(new RegExp('<' + e + '[ >]', 'g')) || []).length;
  const i = (R.match(new RegExp('</' + e + '>', 'g')) || []).length;
  if (d !== i) spune('eticheta neinchisa', '<' + e + '>', d + ' deschise, ' + i + ' inchise');
}

// 2. Niciun id de doua ori: ancorele ar duce in locul gresit.
const iduri = [...R.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]);
for (const id of [...new Set(iduri)]) {
  const n = iduri.filter((x) => x === id).length;
  if (n > 1) spune('id folosit de mai multe ori', '#' + id, n + ' locuri');
}

// 3. Nicio ancora rupta, nici in pagina, nici dinspre pagina calatoriei.
for (const a of [...new Set([...R.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]))]) {
  if (!iduri.includes(a)) spune('ancora rupta', '#' + a, 'in pagina');
}
for (const a of [...new Set([...V.matchAll(/href="raja-ampat\.html#([^"]+)"/g)].map((m) => m[1]))]) {
  if (!iduri.includes(a)) spune('ancora rupta', '#' + a, 'din pagina calatoriei');
}

// 4. Zilele din restul paginii se potrivesc cu planul pe zile.
// Planul e singura sursa: il citim din tabelul #ore-raja, nu il scriem aici.
const ZILE = {};
{
  const a = R.indexOf('id="ore-raja"');
  const t = R.slice(R.indexOf('<table', a), R.indexOf('</table>', a));
  for (const m of t.matchAll(/<tr>[\s\S]*?<\/tr>/g)) {
    const c = [...m[0].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map((x) => x[1].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim());
    if (c.length < 2) continue;
    const zi = (c[0].match(/(luni|mar[țt]i|miercuri|joi|vineri|s[âa]mb[ăa]t[ăa]|duminic[ăa])\s*(\d+)/i) || [])[0];
    const insula = /Gam/.test(c[1]) ? 'Gam' : /Fam/.test(c[1]) ? 'Fam' : /Mansuar/.test(c[1]) ? 'Mansuar' : null;
    if (zi) ZILE[zi.toLowerCase().replace(/\s+/g, ' ')] = insula;
  }
  // Zilele fara insula scrisa o mostenesc pe a zilei dinainte.
  let ultima = null;
  for (const k of Object.keys(ZILE)) {
    if (ZILE[k]) ultima = ZILE[k];
    else ZILE[k] = ultima;
  }
}
if (Object.keys(ZILE).length < 10) {
  spune('planul pe zile nu s-a putut citi', '#ore-raja', Object.keys(ZILE).length + ' zile gasite');
} else {
  // "de pe <insula>, <zi>" trebuie sa cada pe o zi in care chiar dormi acolo.
  for (const m of R.matchAll(/de pe (Gam|Fam|Mansuar|Kri)\s*,\s*((?:luni|mar[țt]i|miercuri|joi|vineri|s[âa]mb[ăa]t[ăa]|duminic[ăa])\s*\d+)/gi)) {
    const insula = m[1], zi = m[2].toLowerCase().replace(/\s+/g, ' ');
    if (insula === 'Kri') { spune('se pleaca de pe Kri', zi, 'in planul de acum nu se doarme pe Kri'); continue; }
    if (!(zi in ZILE)) { spune('zi care nu e in plan', zi, 'scrisa "de pe ' + insula + '"'); continue; }
    if (ZILE[zi] && ZILE[zi] !== insula) spune('ziua nu se potriveste cu insula', zi, 'pagina zice "de pe ' + insula + '", planul zice ' + ZILE[zi]);
  }
}

// 5. Acordul la singular, cind numarul vine dintr-un calcul.
for (const m of R.matchAll(/\b1 (păreri|stele|cazări|articole|filme|liste|rânduri|nopți)\b/g)) {
  spune('acord gresit', m[0], 'numarul e 1');
}

// 6. Orarele se iau numai din surse din 2025 sau 2026 (regula lui Mihai, 27 decembrie 2026).
{
  const a = R.indexOf('id="misool-orare"');
  if (a > 0) {
    const s = R.slice(a, R.indexOf('<h3', a + 10));
    for (const m of s.matchAll(/\b(19\d\d|20[0-2][0-4])\b/g)) {
      // Un an pomenit ca sa se spuna ca a fost scos nu e o sursa folosita.
      if (/am scos|mai vechi|nu mai|scoase/i.test(s.slice(Math.max(0, m.index - 260), m.index))) continue;
      spune('sursa prea veche pentru un orar', m[1], 'in #misool-orare; regula cere 2025 sau 2026');
    }
  }
}

// 7. Orice suma in rupii are euro linga ea (regula lui Mihai).
// "Linga ea" inseamna in aceeasi casuta de tabel, acelasi paragraf sau aceeasi
// linie de lista: o fereastra de atitea litere taia euro cind fraza era lunga.
for (const m of R.matchAll(/(\d{1,3}(?:\.\d{3}){1,3}) (?:de )?rupii/g)) {
  const inceput = Math.max(R.lastIndexOf("<td", m.index), R.lastIndexOf("<p", m.index), R.lastIndexOf("<li", m.index));
  const sfirsit = Math.min(...["</td>", "</p>", "</li>"].map(function (e) { var i = R.indexOf(e, m.index); return i < 0 ? R.length : i; }));
  if (!/€/.test(R.slice(inceput, sfirsit))) spune("suma in rupii fara euro", m[1] + " rupii", R.slice(inceput, sfirsit).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").slice(0, 90));
}

// 8. Fiecare tabel lung e pliat, ca sa nu fie scroll fara capat.
{
  const sectiuni = R.split(/(?=<h2[ >])/);
  for (const s of sectiuni) {
    const id = (s.match(/^<h2[^>]* id="([^"]+)"/) || [])[1];
    if (!id || id === 'doua-planuri') continue;
    for (const t of s.matchAll(/<table[^>]*>[\s\S]*?<\/table>/g)) {
      const n = (t[0].match(/<tr/g) || []).length - 1;
      const inainte = s.slice(Math.max(0, t.index - 240), t.index);
      if (n >= 12 && !inainte.includes('<details')) spune('tabel lung nepliat', '#' + id, n + ' randuri');
    }
  }
}

// 9. Nicio urma de inlocuire stricata: acelasi cuvint de doua ori la rind.
// Numele duble sint ale locurilor (Lumba Lumba, Rawe Rawe), nu greseli.
{
  const NUME = /^(lumba|rawe|yen|wai|mios|fam|gam|kri)$/i;
  const SCURTE = /^(de|la|si|ca|mai|nu|o|a|e|in|pe|cu|un|ce|se|i|ar|sa|al|un)$/i;
  const text = R.replace(/<[^>]*>/g, " ");
  for (const m of text.matchAll(/\b([a-zăâîșț]{3,}) \1\b/gi)) {
    if (NUME.test(m[1]) || SCURTE.test(m[1])) continue;
    spune("cuvint dublat", m[0], text.slice(Math.max(0, m.index - 50), m.index + 50).replace(/\s+/g, " ").trim());
  }
}

if (!gasite.length) {
  console.log('Pagina e in regula: etichete inchise, ancore intregi, zilele se potrivesc cu planul.');
  process.exit(0);
}
console.log(gasite.length + ' de verificat:\n');
for (const g of gasite) console.log('  ' + g.ce.padEnd(34) + g.unde.padEnd(26) + g.amanunt);
process.exit(1);
