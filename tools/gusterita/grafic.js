// Graficul "unde stă casa față de piață" de pe casa-gusterita.html.
//
//   node tools/gusterita/grafic.js        proba, scrie doar cifrele
//   node tools/gusterita/grafic.js --scrie   injecteaza SVG-ul in pagina
//
// Mihai, 2026-12-12: "aici la comparatie ar fi bun un grafic pentru casele din
// cartier si casele din sibiu", "grafic cu cele vechi si cu cele noi".
//
// Doua surse, pentru ca anul il am doar la Gusterita:
//   - cele 33 de case din tabelul "Toate casele din Gusterita" al paginii,
//     cu anul luat din snapshot-ul Storia (target.Build_year);
//   - restul caselor din Sibiu, din date.json, unde NU am anul. De aia sunt
//     gri, ca fundal, si scrie asta sub grafic. Nu inventez ani.
//
// Toate punctele folosesc mp utili din anunt, inclusiv casa lui. Altfel as
// compara doua rigle (vezi REGULI.md, "Pret pe metru patrat").

const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..', '..');
const SCRIE = process.argv.includes('--scrie');

const fara = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const nr = n => n.toLocaleString('ro-RO');

// --- datele ---------------------------------------------------------------
const html = fs.readFileSync(path.join(R, 'casa-gusterita.html'), 'utf8');
const start = html.indexOf('id="toate-gusterita"');
const bloc = html.slice(start, html.indexOf('</table>', start));
const snap = JSON.parse(fs.readFileSync(path.join(R, 'tools/snapshots/gusterita-anunturi-2026-12-10.json'), 'utf8')).anunturi;
const anDin = u => {
  const id = (String(u).match(/-(ID[A-Za-z0-9]+)/) || [])[1];
  const x = snap.find(s => s.id === id);
  return x ? Number((x.target && x.target.Build_year) || (x.dinCautare && x.dinCautare.an)) || null : null;
};

const gus = [];
[...bloc.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/g)].slice(1).forEach(m => {
  const r = m[1];
  const url = (r.match(/href="([^"]+)"/) || [])[1];
  const nume = (r.match(/">([^<]+)<\/a>/) || [])[1];
  const nums = [...r.matchAll(/<td class="num">([^<]+)<\/td>/g)].map(x => x[1]);
  if (!url || nums.length < 2) return;
  const pret = Number(String(nums[0]).replace(/[^\d]/g, ''));
  const mpu = Number((String(nums[1]).match(/^(\d+)/) || [])[1]) || null;
  if (pret && mpu) gus.push({ url, nume, pret, mpu, an: anDin(url) });
});

const date = JSON.parse(fs.readFileSync(path.join(R, 'date.json'), 'utf8'));
const sibiu = date.anunturi
  .filter(o => o.k === 'casa' && !o.mort && !o.dup && !o.af && o.p >= 20000 && o.a >= 40 && o.a <= 300 && !/gusterita/.test(fara(o.z)))
  .map(o => ({ url: o.u, nume: (o.z || 'Sibiu').replace(/,\s*Sibiu$/i, ''), pret: o.p, mpu: o.a }));

// Mihai, 2026-12-12: "cele din 1950 e chiar veche, adica ar trebui cele vechi
// din 1990 pana acum si mai vechi de ata". Trei benzi, nu doua. Anii din
// Gusterita cad oricum in trei grupuri, cu goluri intre ele: 1900-1985,
// 2000-2008, 2023-2026. Etichetele spun intervalul real, nu pragul.
const vechi = gus.filter(x => x.an && x.an < 1990);
const mijloc = gus.filter(x => x.an && x.an >= 1990 && x.an < 2020);
const noi = gus.filter(x => x.an && x.an >= 2020);
const anNespus = gus.filter(x => !x.an);
const interval = a => { const v = a.map(x => x.an).sort((p, q) => p - q);
  return v.length ? (v[0] === v[v.length - 1] ? String(v[0]) : v[0] + '–' + v[v.length - 1]) : '–'; };

// --- geometrie ------------------------------------------------------------
const W = 1180, H = 520, L = 64, Rm = 20, T = 26, B = 52;
const X0 = 40, X1 = 300, Y0 = 50000, Y1 = 450000;
const px = mp => L + (mp - X0) / (X1 - X0) * (W - L - Rm);
const py = p => T + (1 - (Math.min(p, Y1) - Y0) / (Y1 - Y0)) * (H - T - B);
const peste = [...gus, ...sibiu].filter(x => x.pret > Y1);

const punct = (x, cls) => {
  const sus = x.pret > Y1;
  return `<circle class="${cls}" cx="${px(Math.min(x.mpu, X1)).toFixed(1)}" cy="${py(x.pret).toFixed(1)}" r="5"`
    + ` data-n="${esc(x.nume)}" data-p="${nr(x.pret)} €" data-m="${x.mpu} mp"${sus ? ' data-sus="1"' : ''}></circle>`;
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

// reperele lui
const CELIBIDACHE = { nume: 'Celibidache 4', pret: 223700, mpu: 117.2 };
const OLTETULUI = { nume: 'Oltețului', pret: 199000, mpu: 146 };

let s = '';
// banda de mp pe care o vrea
s += `<rect class="banda" x="${px(70)}" y="${T}" width="${px(160) - px(70)}" height="${H - T - B}"></rect>`;
// grila + axa Y
for (let p = 100000; p <= Y1; p += 100000) {
  s += `<line class="grid" x1="${L}" y1="${py(p)}" x2="${W - Rm}" y2="${py(p)}"></line>`;
  s += `<text class="ax" x="${L - 10}" y="${py(p) + 4}" text-anchor="end">${p / 1000}k €</text>`;
}
// axa X
for (let m = 50; m <= X1; m += 50) {
  s += `<line class="grid" x1="${px(m)}" y1="${T}" x2="${px(m)}" y2="${H - B}"></line>`;
  s += `<text class="ax" x="${px(m)}" y="${H - B + 18}" text-anchor="middle">${m} mp</text>`;
}
// plafonul lui
s += `<line class="plafon" x1="${L}" y1="${py(230000)}" x2="${W - Rm}" y2="${py(230000)}"></line>`;
s += `<text class="plafon-t" x="${W - Rm - 4}" y="${py(230000) - 7}" text-anchor="end">plafonul tău, 230.000 €</text>`;
s += `<text class="banda-t" x="${(px(70) + px(160)) / 2}" y="${T + 14}" text-anchor="middle">70–160 mp utili, cât cauți</text>`;

s += sibiu.map(x => punct(x, 'd-sibiu')).join('');
s += anNespus.map(x => punct(x, 'd-nespus')).join('');
s += vechi.map(x => punct(x, 'd-veche')).join('');
s += mijloc.map(x => punct(x, 'd-mijloc')).join('');
s += noi.map(x => punct(x, 'd-noua')).join('');

// reperele, cu inel ca sa se vada peste restul
[[CELIBIDACHE, 'd-asta', 10, -14], [OLTETULUI, 'd-alta', 10, 22]].forEach(([c, cls, r, dy]) => {
  s += `<circle class="inel" cx="${px(c.mpu)}" cy="${py(c.pret)}" r="${r + 3}"></circle>`;
  s += `<circle class="${cls}" cx="${px(c.mpu)}" cy="${py(c.pret)}" r="${r}"`
    + ` data-n="${esc(c.nume)}" data-p="${nr(c.pret)} €" data-m="${c.mpu} mp"></circle>`;
  s += `<text class="rep" x="${px(c.mpu)}" y="${py(c.pret) + dy}" text-anchor="middle">${esc(c.nume)}</text>`;
});

const svg = `<svg viewBox="0 0 ${W} ${H}" class="g-piata" role="img" aria-label="Preț cerut față de metri utili, casele din Gușterița și din restul Sibiului">${s}</svg>`;

const legenda = `<div class="g-leg">
  <span><i class="l-veche"></i>Gușterița, vechi: ${interval(vechi)} (${vechi.length})</span>
  <span><i class="l-mijloc"></i>Gușterița, ${interval(mijloc)} (${mijloc.length})</span>
  <span><i class="l-noua"></i>Gușterița, noi: ${interval(noi)} (${noi.length})</span>
  <span><i class="l-nespus"></i>Gușterița, an nespus (${anNespus.length})</span>
  <span><i class="l-sibiu"></i>restul Sibiului, an neștiut (${sibiu.length})</span>
</div>`;

const nota = `<p class="legend">Fiecare punct e o casă: pe orizontală metrii utili, pe verticală prețul cerut. `
  + `Anul îl am doar la Gușterița, din fișele Storia, și se desparte singur în trei: nimic construit între 1986 și 1999, nimic între 2009 și 2022; casele din restul orașului sunt gri pentru că nu-l știu, nu l-am inventat. `
  + `Toate punctele folosesc metrii <b>din anunț</b>, inclusiv casa asta, altfel aș compara cu două rigle — `
  + `Celibidache 4 e pus la 117,2 mp, deși în certificatul energetic are 103,64. `
  + `${peste.length ? `${peste.length} casă peste 450.000 € e desenată pe marginea de sus.` : ''} `
  + `Prețuri cerute, nu de vânzare, citite pe 10 decembrie 2026.</p>`;

const blocNou = `<!-- GRAFIC:START -->
<h3 id="grafic-piata" style="font-size:14px;margin:22px 0 6px">Unde stă casa pe piață: Gușterița și restul Sibiului</h3>
${legenda}
<div class="g-wrap">${svg}<div class="g-tip" hidden></div></div>
${nota}
<!-- GRAFIC:END -->`;

console.log(`Gusterita: ${vechi.length} vechi (${interval(vechi)}), ${mijloc.length} mijloc (${interval(mijloc)}), ${noi.length} noi (${interval(noi)}), ${anNespus.length} fara an`);
console.log(`Restul Sibiului: ${sibiu.length}`);
console.log(`Peste ${nr(Y1)} EUR, desenate pe margine: ${peste.length}`);

if (!SCRIE) { console.log('\n(proba; ruleaza cu --scrie)'); process.exit(0); }

let out = html;
if (/<!-- GRAFIC:START -->[\s\S]*?<!-- GRAFIC:END -->/.test(out)) {
  out = out.replace(/<!-- GRAFIC:START -->[\s\S]*?<!-- GRAFIC:END -->/, blocNou);
} else {
  const ancora = '<h3 id="toate-gusterita"';
  out = out.replace(ancora, blocNou + '\n' + ancora);
}
fs.writeFileSync(path.join(R, 'casa-gusterita.html'), out);
console.log('scris in casa-gusterita.html');
