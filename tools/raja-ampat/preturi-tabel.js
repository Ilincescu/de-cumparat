// Citeste listele de preturi in PDF aduse de preturi-excursii.js si scoate din
// ele un singur tabel: cine cere cit, pentru ce drum.
//
// S-a nascut pe 27 decembrie 2026. Trei subagenti care citisera pagina au gasit
// vreo saisprezece locuri in care doua sectiuni dau preturi diferite pentru
// aceeasi iesire: Manta Sandy era 76 € intr-un loc si 600.000 de rupii (30 €)
// in altul, Cape Kri era 13, 30, 38 sau 66 € dupa sectiune. Preturile fusesera
// luate cu ochii, din PDF-uri diferite, la momente diferite. De aici regula:
// orice pret de barca de pe pagina trebuie sa se gaseasca in tabelul asta, cu
// pensiunea si data listei linga el.
//
// Ruleaza: node tools/raja-ampat/preturi-tabel.js
// Cere:    pdftotext (vine cu poppler; pe laptopul lui Mihai e in git bash)
// Scrie:   tools/snapshots/raja-ampat-preturi-tabel-<data>.json
//          tools/snapshots/preturi-excursii/txt/<cazare>.txt

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const RAD = path.join(__dirname, '..', '..');
const PDFURI = path.join(RAD, 'tools', 'snapshots', 'preturi-excursii');
const TXT = path.join(PDFURI, 'txt');

// Numele cum apar in PDF-uri, legate de numele pe care le folosim pe pagina.
// Se adauga aici cind apare un nume nou, nu se ghiceste in cod.
const LOCURI = [
  ['Piaynemo', /piaynemo|pianemo|penemo/i],
  ['Melissa\u2019s Garden', /melissa/i],
  ['Telaga Bintang', /telaga|star lagoon/i],
  ['Rufas', /rufas/i],
  ['Keruo', /keruo/i],
  ['Fam Wall', /fam ?wall/i],
  ['Saukabu', /saukabu/i],
  ['Meos Ambower', /meos ?ambower/i],
  ['Manta Sandy', /manta ?sandy/i],
  ['Arborek', /arborek/i],
  ['Sauwandarek', /sauwandarek|sawandarek/i],
  ['Yenbuba', /yenbuba/i],
  ['Cape Kri', /cape ?kri|chicken ?reef/i],
  ['Mioskon', /mioskon|mios ?kon/i],
  ['Friwen', /friwen/i],
  ['Pasir Timbul', /pasir ?timbul|sandbar|sand ?bank/i],
  ['Kabui', /kabui|passage/i],
  ['Sawinggrai', /sawinggrai|bird of paradise|paradise bird/i],
  ['Yenwaupnor', /yenwaupnor/i],
  ['Batu Lima', /batu ?lima/i],
  ['Wayag', /wayag/i],
  ['Misool', /misool/i],
  ['Batanta', /batanta/i],
  ['Waisai', /waisai/i],
  ['Sorong', /sorong/i],
  ['Kri', /\bkri\b/i],
  ['Gam', /\bgam\b/i],
  ['Mansuar', /mansuar/i],
];

function locul(text) {
  for (const [nume, re] of LOCURI) if (re.test(text)) return nume;
  return null;
}

function citeste(pdf) {
  const iesire = path.join(TXT, path.basename(pdf, '.pdf') + '.txt');
  execFileSync('pdftotext', ['-layout', pdf, iesire], { stdio: 'pipe' });
  return fs.readFileSync(iesire, 'utf8');
}

// O lista are de obicei mai multe coloane: barca lunga, barca rapida, uneori
// pretul de om si pretul pe barca. Luam TOATE numerele de pe linie, nu ultimul,
// si le legam de capul de coloana de deasupra. Prima incercare lua ultimul numar
// si a dat preturi mutate cu o coloana la Erens si Yenros, si preturi de om date
// drept preturi de barca la Lumba Lumba. De aici regula: un pret fara numele
// coloanei lui si fara "de om / pe barca" nu e un pret, e o cifra.
const RUPII = /\b(\d{1,3}(?:[.,]\d{3})+)\b/g;
const SUME = /\d{1,3}[.,]\d{3}/;

function randuri(text, cazare) {
  const out = [];
  let fel = '';
  let coloane = [];
  let deOm = false;

  for (const linie of text.split(/\r?\n/)) {
    const l = linie.trim();
    if (!l) continue;

    if (/per person|per pax|\/ ?person|\/ ?pax|each person/i.test(l)) deOm = true;
    if (/shared by passengers|per trip|per boat|per group/i.test(l)) deOm = false;

    // Linie fara sume: poate fi capul de tabel, adica numele coloanelor.
    if (!SUME.test(l)) {
      if (/longboat|long boat|speedboat|speed boat|boat|trip|transfer|tour|pricelist|price list/i.test(l)) {
        const c = l.split(/\s{2,}/).map((x) => x.trim()).filter(Boolean);
        if (c.length > 1) {
          coloane = c.slice(1);
          fel = c[0].slice(0, 70);
        } else {
          fel = l.replace(/\s{2,}/g, ' ').slice(0, 70);
        }
      }
      continue;
    }

    const nr = [...l.matchAll(RUPII)];
    if (!nr.length) continue;
    const eticheta = l.slice(0, nr[0].index).trim();
    if (!eticheta || eticheta.length > 60) continue;

    nr.forEach((m, i) => {
      const idr = Number(m[1].replace(/[.,]/g, ''));
      if (idr < 50000 || idr > 50000000) return;
      const col = coloane[i] || (nr.length > 1 ? 'coloana ' + (i + 1) : null);
      const max = /max\.? ?(\d+)/i.exec(fel + ' ' + (col || '') + ' ' + l);
      out.push({
        cazare,
        fel,
        scrisInPdf: eticheta.replace(/\s{2,}/g, ' '),
        coloana: col,
        linie: l.replace(/\s{2,}/g, "   "),
        loc: locul(eticheta),
        idr,
        deOm,
        maxPasageri: max ? Number(max[1]) : null,
      });
    });
  }
  return out;
}

function dataListei(text) {
  const m = /\b(JANUARY|FEBRUARY|MARCH|APRIL|MAY|JUNE|JULY|AUGUST|SEPTEMBER|OCTOBER|NOVEMBER|DECEMBER)\s+(20\d\d)\b/i.exec(text);
  return m ? m[1].toUpperCase() + ' ' + m[2] : null;
}

function main() {
  if (!fs.existsSync(PDFURI)) {
    console.error('Nu exista ' + PDFURI + '. Ruleaza intii preturi-excursii.js.');
    process.exit(1);
  }
  fs.mkdirSync(TXT, { recursive: true });
  const pdfuri = fs.readdirSync(PDFURI).filter((f) => f.endsWith('.pdf'));
  const liste = [];
  let toate = [];
  for (const f of pdfuri) {
    let text;
    try {
      text = citeste(path.join(PDFURI, f));
    } catch (e) {
      liste.push({ fisier: f, eroare: 'nu s-a putut citi: ' + e.message });
      continue;
    }
    const cazare = path.basename(f, '.pdf').replace(/-\d$/, '').replace(/-/g, ' ');
    const r = randuri(text, cazare);
    liste.push({ fisier: f, cazare, dataListei: dataListei(text), randuri: r.length });
    toate = toate.concat(r.map((x) => ({ ...x, dataListei: dataListei(text) })));
  }

  // Pe locuri, ca sa se vada dintr-o privire cind doua liste nu sint de acord.
  const peLocuri = {};
  for (const r of toate) {
    if (!r.loc) continue;
    (peLocuri[r.loc] = peLocuri[r.loc] || []).push({
      cazare: r.cazare, idr: r.idr, scrisInPdf: r.scrisInPdf, coloana: r.coloana, deOm: r.deOm,
      linie: r.linie, dataListei: r.dataListei, maxPasageri: r.maxPasageri,
    });
  }
  for (const k of Object.keys(peLocuri)) peLocuri[k].sort((a, b) => a.idr - b.idr);

  const azi = new Date().toISOString().slice(0, 10);
  const iesire = path.join(RAD, 'tools', 'snapshots', 'raja-ampat-preturi-tabel-' + azi + '.json');
  fs.writeFileSync(iesire, JSON.stringify({
    data: azi,
    deUnde: 'listele PDF ale pensiunilor, aduse de preturi-excursii.js',
    deStiut: 'preturile sint pe barca intreaga, impartite intre pasageri, nu de om. Max pasageri, unde scrie in lista.',
    liste,
    peLocuri,
    toate,
  }, null, 1));

  console.log('citite ' + pdfuri.length + ' liste, ' + toate.length + ' rinduri de pret');
  console.log('locuri recunoscute: ' + Object.keys(peLocuri).length);
  console.log('scris ' + path.relative(RAD, iesire));
  const fara = toate.filter((r) => !r.loc).length;
  if (fara) console.log(fara + ' rinduri n-au un loc recunoscut (se adauga in LOCURI cind conteaza)');
}

main();
