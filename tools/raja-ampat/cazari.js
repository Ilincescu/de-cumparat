// Citeste tot directorul asociatiei PERJAMPAT (stayrajaampat.com) si scoate
// fiecare cazare cu zona, pretul in euro, nota si dotarile ei.
//
// S-a nascut din intrebarea lui Mihai din 26 decembrie 2026: "vreau o pagina
// separata doar pentru ramja ampat un tabel cu toate cazarile grupate pe zona".
// Pina atunci citeam cazarile una cite una, din pagina fiecareia, si asa am
// ajuns sa-i spun ca pe Fam sint 15 pensiuni cind in director sint 155 in toata
// Raja Ampat. Lista intreaga se citeste dintr-o singura trecere peste paginile
// de listare: fiecare card are si zona, si pretul, si nota, si dotarile.
//
// Rulare:  node tools/raja-ampat/cazari.js
// Scrie:   tools/snapshots/raja-ampat-cazari-<data>.json

const fs = require('fs');
const path = require('path');

const BAZA = 'https://www.stayrajaampat.com/accommodation/';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)';

async function pagina(n) {
  const url = n === 1 ? BAZA : `${BAZA}page/${n}/`;
  const r = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!r.ok) return null;
  return r.text();
}

function text(s) {
  return s
    .replace(/<[^>]*>/g, '')
    .replace(/&#8217;|&#039;|&apos;/g, "'")
    .replace(/&#8211;|&ndash;/g, '-')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function carduri(html) {
  const out = [];
  const re = /<article class="single-post-item postcard2 ([^"]*)">([\s\S]*?)<\/article>/g;
  let m;
  while ((m = re.exec(html))) {
    const clase = m[1];
    const corp = m[2];

    const url = (corp.match(/href="(https:\/\/www\.stayrajaampat\.com\/accommodation\/[^"]+)"/) || [])[1] || '';
    const nume = text((corp.match(/<h3><a[^>]*>([\s\S]*?)<\/a><\/h3>/) || [])[1] || '');

    // "(4.58) 12 ratings" sau "(5) 1 rating"
    const nota = corp.match(/<span class="average-rating">\(([\d.]+)\)\s*(\d+)\s*rating/);

    // zonele vin din <a class="term">, de la cea mica la cea mare
    const zone = [...corp.matchAll(/<a href="https:\/\/www\.stayrajaampat\.com\/location\/[^"]*" class="term" title="([^"]*)"/g)]
      .map((x) => x[1]);

    const descriere = text((corp.match(/<p>([\s\S]*?)<\/p>/) || [])[1] || '');

    // preturile stau intr-un atribut data-, in toate monedele
    let eur = null;
    let idr = null;
    const pj = corp.match(/data-ipie-prices="([^"]*)"/);
    if (pj) {
      try {
        const p = JSON.parse(pj[1].replace(/&quot;/g, '"').replace(/\\u20ac/g, '€'));
        eur = p.EUR ? Number(String(p.EUR).replace(/[^\d.]/g, '')) : null;
        idr = p.IDR || null;
      } catch (e) {
        /* pretul lipseste, ramine null */
      }
    }

    const dotari = clase
      .split(/\s+/)
      .filter((c) => c.startsWith('feature-'))
      .map((c) => c.replace(/^feature-/, ''));

    out.push({
      nume,
      url,
      zone,
      zona: zone[zone.length - 1] || '',
      insula: zone[0] || '',
      nota: nota ? Number(nota[1]) : null,
      pareri: nota ? Number(nota[2]) : 0,
      euroPeNoapte: eur,
      rupii: idr,
      descriere,
      dotari,
    });
  }
  return out;
}

(async () => {
  const toate = [];
  const vazute = new Set();
  for (let n = 1; n <= 20; n++) {
    const html = await pagina(n);
    if (!html) break;
    const c = carduri(html);
    if (!c.length) break;
    let noi = 0;
    for (const x of c) {
      if (!x.url || vazute.has(x.url)) continue;
      vazute.add(x.url);
      toate.push(x);
      noi++;
    }
    process.stdout.write(`pagina ${n}: ${c.length} carduri, ${noi} noi (total ${toate.length})\n`);
    if (noi === 0) break;
    await new Promise((r) => setTimeout(r, 400));
  }

  const azi = new Date().toISOString().slice(0, 10);
  const fisier = path.join(__dirname, '..', 'snapshots', `raja-ampat-cazari-${azi}.json`);
  fs.writeFileSync(fisier, JSON.stringify({ citit: azi, sursa: BAZA, numar: toate.length, cazari: toate }, null, 1));
  console.log(`\n${toate.length} cazari scrise in ${fisier}`);

  const peZone = {};
  for (const c of toate) peZone[c.zona] = (peZone[c.zona] || 0) + 1;
  console.log('\nPe zone:');
  for (const [z, n] of Object.entries(peZone).sort((a, b) => b[1] - a[1])) console.log(`  ${n}\t${z}`);
})();
