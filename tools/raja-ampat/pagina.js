// Construieste pagina raja-ampat-cazari.html din cele doua instantanee:
// directorul asociatiei (155 de cazari) si Booking (60, cu preturile pe
// 11-14 februarie 2027).
//
// S-a nascut pe 26 decembrie 2026, cind Mihai a cerut "o pagina separata doar
// pentru ramja ampat un tabel cu toate cazarile grupate pe zona" si, imediat
// dupa, "comparatii intre pensiuni, booking si resort si care e cea mai buna
// alegere pret calitate". Tabelul are peste 200 de rinduri, deci se scrie din
// date, nu de mina: altfel o cifra schimbata intr-un loc ramine veche in altul.
//
// Rulare:  node tools/raja-ampat/pagina.js
// Scrie:   raja-ampat-cazari.html  (sectiunile de date; textul scris de mina
//          sta in tools/raja-ampat/text.html si e lipit la locul lui)

const fs = require('fs');
const path = require('path');

const RAD = path.join(__dirname, '..', '..');
const dir = JSON.parse(fs.readFileSync(path.join(RAD, 'tools/snapshots/raja-ampat-cazari-2026-12-26.json'), 'utf8'));
const bkg = JSON.parse(fs.readFileSync(path.join(RAD, 'tools/snapshots/raja-ampat-booking-2026-12-26.json'), 'utf8'));

// --- zonele, in ordinea in care conteaza pentru planul lui Mihai ---------
const ZONE = [
  ['Kri', ['Kri'], 'Inima strâmtorii Dampier. De aici se ajunge cu barca la Cape Kri, Mioskon, Yenbuba și Friwen fără să plătești mult, fiindcă gazdele cumpără motorină ieftină din Waisai.'],
  ['Mansuar', ['Mansuar'], 'Insula vecină cu Kri, mai liniștită. Sauwandarek și Yenbuba sunt la ea.'],
  ['Arborek', ['Arborek'], 'Satul cu pontonul din poze. Mic, locuit, cu Manta Sandy aproape.'],
  ['Gam', ['Gam', 'Eastern Gam', 'Southern Gam', 'Western Gam'], 'Insula mare de la nord de Kri. Mangrove, lilieci-vulpe, golfuri. Mai ieftină și mai puțin umblată.'],
  ['Friwen', ['Friwen'], 'Insuliță cu un perete de corali chiar lângă mal — Friwen Wall.'],
  ['Pam (Fam)', ['Pam (Fam) Islands'], 'Arhipelagul din vest, cu Piaynemo și Melissa\u2019s Garden. Departe de Waisai, deci transferul costă mult, dar e singura zonă din plan unde dormi lângă locurile din poze.'],
  ['Batanta', ['Batanta'], 'Insula mare din sud-vest. Cascade, păsări, recifuri bune, aproape nimeni.'],
  ['Waigeo și Waisai', ['Waigeo', 'North Waigeo', 'West Waigeo/Manyaifun', 'Near Waisai', 'Kabui Bay', 'Mayalibit Bay/East'], 'Insula principală și portul. Ultima noapte se face aici, ca să nu prinzi feribotul în dimineața zborului.'],
  ['Manyaifun și vestul', ['Manyaifun', 'West end', 'Boni'], 'Departe, spre nord-vest. De aici se pleacă spre Wayag — care e închis.'],
  ['Insulițe răzlețe', ['Yef Kabu', 'Yefnabi Kecil', 'Pulau Merpati', 'South coast'], 'Câte una-două cazări pe insuliță, foarte izolate.'],
];

const RON_ZONA = {};
for (const [nume, chei] of ZONE) for (const c of chei) RON_ZONA[c] = nume;

// --- dotarile care conteaza pentru snorkeling si confort ----------------
const DOTARI = {
  'good-house-reef': 'recif bun la cazare',
  coral: 'corali',
  'reef-dropoff': 'perete de recif',
  'sandy-beach': 'plajă de nisip',
  'calm-beach-best-for-children': 'apă calmă',
  'has-ensuite-bathroomtoilet': 'baie proprie',
  'western-style-toilet': 'toaletă cu vas',
  'has-raised-beds': 'paturi înălțate',
  'electricity-all-night': 'curent toată noaptea',
  'good-4g-signal': 'semnal 4G bun',
  'free-wifi': 'internet gratuit',
  'has-dive-center': 'centru de scufundări',
  'snorkelling-gear-for-hire': 'echipament de închiriat',
  mangroves: 'mangrove',
  'quiet-hideaway': 'loc liniștit',
  'remoteisolated': 'izolat',
  'women-led': 'ținut de femei',
  hiking: 'de umblat pe jos',
  'hiking-available': 'de umblat pe jos',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function dotariScurt(d) {
  const v = d.map((x) => DOTARI[x]).filter(Boolean);
  return v.length ? v.join(', ') : '—';
}

// --- potrivirea intre director si Booking -------------------------------
const curata = (s) =>
  s
    .toLowerCase()
    .replace(/raja ampat|homestay|home stay|guest house|guesthouse|bungalow[s]?|dive|resort|&|"/g, ' ')
    .replace(/[^a-z0-9]+/g, '')
    .trim();

const bkgIndex = new Map();
for (const b of bkg.cazari) {
  const k = curata(b.nume);
  if (k.length >= 4 && !bkgIndex.has(k)) bkgIndex.set(k, b);
}

for (const c of dir.cazari) {
  const k = curata(c.nume);
  c.booking = k.length >= 4 ? bkgIndex.get(k) || null : null;
  c.zonaMare = RON_ZONA[c.zona] || 'Insulițe răzlețe';
}

// --- tabelul pe zone ----------------------------------------------------
function tabelZona(nume, lamurire) {
  const lista = dir.cazari
    .filter((c) => c.zonaMare === nume)
    .sort((a, b) => {
      const na = a.pareri >= 3 ? a.nota : -1;
      const nb = b.pareri >= 3 ? b.nota : -1;
      return nb - na || (a.euroPeNoapte || 999) - (b.euroPeNoapte || 999);
    });
  if (!lista.length) return '';

  const cuPret = lista.filter((c) => c.euroPeNoapte);
  const min = Math.min(...cuPret.map((c) => c.euroPeNoapte));
  const max = Math.max(...cuPret.map((c) => c.euroPeNoapte));

  let h = `<h3 id="zona-${curata(nume) || 'x'}">${esc(nume)} — ${lista.length} cazări</h3>\n`;
  h += `<p>${lamurire} Prețurile merg de la <b>${min} €</b> la <b>${max} € pe noapte</b>, pentru doi, cu trei mese pe zi.</p>\n`;
  h += '<table class="t3tab">\n<tr><th>Cazarea</th><th>Nota</th><th>Pe noapte</th><th>Pe Booking</th><th>Ce are</th></tr>\n';
  for (const c of lista) {
    const nota = c.pareri
      ? `<b>${c.nota}</b>/5<br><span class="muted">${c.pareri} ${c.pareri === 1 ? 'părere' : 'păreri'}</span>`
      : '<span class="muted">nicio părere</span>';
    const pret = c.euroPeNoapte ? `${c.euroPeNoapte} €` : '—';
    const b = c.booking
      ? `<b>${b_pret(c.booking)}</b><br><span class="muted">${c.booking.nota ? c.booking.nota + '/10' : 'fără notă'}${
          c.booking.pareri ? ', ' + c.booking.pareri + ' păreri' : ''
        }</span>`
      : '<span class="muted">nu e</span>';
    h += `<tr><td data-l="Cazarea"><a href="${c.url}">${esc(c.nume)}</a><br><span class="muted">${esc(c.insula)}</span></td>`;
    h += `<td class="n" data-l="Nota">${nota}</td>`;
    h += `<td class="n" data-l="Pe noapte">${pret}</td>`;
    h += `<td class="n" data-l="Pe Booking">${b}</td>`;
    h += `<td data-l="Ce are">${esc(dotariScurt(c.dotari))}</td></tr>\n`;
  }
  h += '</table>\n';
  return h;
}

function b_pret(b) {
  return b.euroTreiNopti ? `${Math.round(b.euroTreiNopti / 3)} €` : '—';
}

// --- comparatia de pret pe acelasi loc ----------------------------------
function tabelComparatie() {
  const amandoua = dir.cazari
    .filter((c) => c.booking && c.euroPeNoapte && c.booking.euroTreiNopti)
    .map((c) => {
      const asoc = c.euroPeNoapte * 3;
      const asocCuComision = Math.round(asoc * 1.15);
      return { c, asoc, asocCuComision, bk: c.booking.euroTreiNopti, dif: c.booking.euroTreiNopti - asocCuComision };
    })
    .sort((a, b) => a.dif - b.dif);

  let h = '<table class="t3tab">\n<tr><th>Cazarea</th><th>Zona</th><th>Prin asociație</th><th>Pe Booking</th><th>Diferența</th></tr>\n';
  for (const x of amandoua) {
    const semn = x.dif === 0 ? 'la fel' : x.dif < 0 ? `<b>Booking cu ${-x.dif} € mai ieftin</b>` : `<b>asociația cu ${x.dif} € mai ieftină</b>`;
    h += `<tr><td data-l="Cazarea"><a href="${x.c.url}">${esc(x.c.nume)}</a></td>`;
    h += `<td data-l="Zona">${esc(x.c.zonaMare)}</td>`;
    h += `<td class="n" data-l="Prin asociație">${x.asocCuComision} €<br><span class="muted">${x.asoc} € + comision</span></td>`;
    h += `<td class="n" data-l="Pe Booking">${x.bk} €<br><span class="muted">${x.c.booking.nota ? x.c.booking.nota + '/10, ' + x.c.booking.pareri + ' păreri' : 'fără notă'}</span></td>`;
    h += `<td data-l="Diferența">${semn}</td></tr>\n`;
  }
  h += '</table>\n';
  return { html: h, n: amandoua.length, maiIeftinBooking: amandoua.filter((x) => x.dif < 0).length };
}

// --- cele de pe Booking care nu sint in director -------------------------
function tabelDoarBooking() {
  const numeDir = new Set(dir.cazari.map((c) => curata(c.nume)));
  const doar = bkg.cazari
    .filter((b) => !numeDir.has(curata(b.nume)) && b.euroTreiNopti && b.euroTreiNopti > 20)
    .sort((a, b) => (b.pareri || 0) - (a.pareri || 0));
  let h = '<table class="t3tab">\n<tr><th>Cazarea</th><th>Nota</th><th>3 nopți</th><th>Pe noapte</th></tr>\n';
  for (const b of doar) {
    h += `<tr><td data-l="Cazarea">${esc(b.nume)}</td>`;
    h += `<td class="n" data-l="Nota">${b.nota ? '<b>' + b.nota + '</b>/10<br><span class="muted">' + b.pareri + ' păreri</span>' : '<span class="muted">fără păreri</span>'}</td>`;
    h += `<td class="n" data-l="3 nopți"><b>${b.euroTreiNopti} €</b></td>`;
    h += `<td class="n" data-l="Pe noapte">${Math.round(b.euroTreiNopti / 3)} €</td></tr>\n`;
  }
  h += '</table>\n';
  return { html: h, n: doar.length };
}

module.exports = { dir, bkg, ZONE, tabelZona, tabelComparatie, tabelDoarBooking, esc, curata };

if (require.main === module) {
  const comp = tabelComparatie();
  const doar = tabelDoarBooking();
  console.log('cazari in director:', dir.cazari.length);
  console.log('cazari pe Booking:', bkg.cazari.length);
  console.log('in amindoua, cu pret:', comp.n, '| mai ieftine pe Booking:', comp.maiIeftinBooking);
  console.log('doar pe Booking:', doar.n);
  const peZone = {};
  for (const c of dir.cazari) peZone[c.zonaMare] = (peZone[c.zonaMare] || 0) + 1;
  console.log(peZone);
}
