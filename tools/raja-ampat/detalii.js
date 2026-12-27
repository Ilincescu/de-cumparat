// Deschide pagina fiecarei cazari din directorul asociatiei si scoate de acolo
// numarul de pareri SCRISE si data primei si ultimei pareri.
//
// S-a nascut din intrebarea lui Mihai din 27 decembrie 2026: "sunt cam putine
// 8 pareri sa stau 7 nopti .. de ce sunt doar 8 pareri este noua ?". Numarul pe
// care il scrie lista de cazari ("(4.88) 8 ratings") este doar numarul de oameni
// care au dat stele, si stele dau putini. Brar are 8 stele dar 66 de pareri
// scrise, din decembrie 2016 pina in iunie 2026. Kri Guesthouse are 36 de stele
// si 135 de pareri. Clasamentul facut pe numarul de stele punea deci cazarile
// vechi si cunoscute pe locul "cu putine pareri".
//
// Rulare:  node tools/raja-ampat/detalii.js
// Scrie:   adauga pareriScrise, primaParere, ultimaParere in instantaneul zilei

const fs = require('fs');
const path = require('path');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)';
const PARALEL = 6;

async function detalii(url) {
  for (let incercare = 0; incercare < 3; incercare++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!r.ok) {
        await new Promise((x) => setTimeout(x, 800));
        continue;
      }
      const html = await r.text();
      const n = html.match(/Reviews \((\d+)\)/);
      const date = [...html.matchAll(/datetime="(\d{4}-\d{2}-\d{2})/g)].map((m) => m[1]).sort();
      return {
        pareriScrise: n ? Number(n[1]) : 0,
        primaParere: date[0] || null,
        ultimaParere: date[date.length - 1] || null,
      };
    } catch (e) {
      await new Promise((x) => setTimeout(x, 800));
    }
  }
  return null;
}

(async () => {
  const dir = path.join(__dirname, '..', 'snapshots');
  const fisier = fs
    .readdirSync(dir)
    .filter((f) => f.startsWith('raja-ampat-cazari-'))
    .sort()
    .pop();
  const cale = path.join(dir, fisier);
  const date = JSON.parse(fs.readFileSync(cale, 'utf8'));
  const lista = date.cazari;

  let gata = 0;
  let esuate = 0;
  const coada = [...lista];

  async function lucrator() {
    while (coada.length) {
      const c = coada.shift();
      const d = await detalii(c.url);
      if (d) Object.assign(c, d);
      else esuate++;
      gata++;
      if (gata % 10 === 0) process.stdout.write(`${gata}/${lista.length}\n`);
    }
  }

  await Promise.all(Array.from({ length: PARALEL }, lucrator));

  fs.writeFileSync(cale, JSON.stringify(date, null, 1));

  const cuPareri = lista.filter((c) => c.pareriScrise > 0);
  const schimbate = lista.filter((c) => (c.pareriScrise || 0) !== c.pareri).length;
  console.log(`\n${lista.length} cazari, ${esuate} esuate`);
  console.log(`${cuPareri.length} au cel putin o parere scrisa`);
  console.log(`${schimbate} aveau in lista alt numar decit numarul real de pareri`);
  const sortate = [...cuPareri].sort((a, b) => b.pareriScrise - a.pareriScrise).slice(0, 10);
  console.log('\nCele mai multe pareri scrise:');
  for (const c of sortate) {
    console.log(`  ${String(c.pareriScrise).padStart(4)}  (stele: ${c.pareri})  ${c.nume} — ${c.zona} — ${c.primaParere} → ${c.ultimaParere}`);
  }
})();
