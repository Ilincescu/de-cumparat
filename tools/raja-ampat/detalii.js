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
// Tot de aici se ia si pretul barcii de la Waisai pina la cazare, cerut de Mihai
// pe 27 decembrie 2026: "pune pe pagina si pretul barcii de la waisai la fiecare
// pensiune". Pretul nu e in lista de cazari, e numai in blocul "Transport /
// Getting there" de pe pagina fiecareia, si e scris in zeci de feluri ("Waisai
// transfers cost IDR 800,000", "Transport between Waisai and X costs...",
// "Transfers between X and Waisai are by longboat, and cost..."). De aceea se
// pastreaza si textul intreg, nu doar cifra: unde parsarea da gres se vede de ce.
//
// Rulare:  node tools/raja-ampat/detalii.js
// Scrie:   adauga pareriScrise, primaParere, ultimaParere, barcaWaisai in instantaneul zilei

const fs = require('fs');
const path = require('path');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)';
const PARALEL = 6;

// Scoate din pagina blocul "Transport / Getting there" si din el pretul
// transferului de la Waisai. Intoarce { rupii, locuri, text } — rupii lipseste
// cind pagina nu da nicio cifra, si atunci ramine textul, ca sa se vada de ce.
function transport(html) {
  let t = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
  t = t.replace(/<[^>]+>/g, ' ');
  t = t
    .replace(/&#8217;|&#039;|&rsquo;/g, "'")
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ');
  const bloc = t.match(/Transport \/ Getting there(.*?)(?:Activities|Read more about Raja Ampat|Facilities|Book )/i);
  if (!bloc) return null;
  const text = bloc[1].trim().slice(0, 600);
  if (!text) return null;

  // Blocul tine mai multe preturi deodata: de la Waisai, de la Sorong (de citeva
  // ori mai mare — Turtle: Waisai 800.000, Sorong 6.200.000), de la portul din
  // Pam, si taxa pe pasagerul in plus. Se citesc frazele pe rind, tinind minte
  // despre ce plecare vorbesc: o fraza care numeste alt loc muta contextul acolo
  // si il tine pina cind alta fraza spune iar "Waisai", fiindca pretul vine de
  // obicei in propozitia urmatoare, fara sa mai repete numele ("Sorong pickups
  // are available by longboat. Cost is IDR 4,000,000").
  //
  // Se ia PRIMUL pret din contextul Waisai, nu cel mai mic: cel mai mic e de
  // multe ori altceva — taxa pe pasagerul in plus la Tapor Aikos (100.000 linga
  // barca de 1.000.000) sau cursa dintre Pam si cazare la Senja (200.000 linga
  // cei 3.000.000 de la Waisai). Dus-intorsul, cind e scris alaturi, vine tot
  // dupa pretul dus ("IDR 800,000 each way (IDR 1,600,000 for the round trip)").
  const fraze = text.split(/(?<=[.)])\s+/);
  const altLoc = /sorong|kabare|susi air|pam harbour|other destinations|to other|public boat/i;
  let waisai = true;
  let rupii = null;
  const pastrate = [];
  for (const f of fraze) {
    if (/waisai|ferry harbour/i.test(f)) waisai = true;
    else if (altLoc.test(f)) waisai = false;
    if (!waisai) continue;
    pastrate.push(f);
    if (rupii === null) {
      const s = f.match(/IDR\s?([\d,.]+)/i);
      const n = s ? Number(s[1].replace(/[,.]/g, '')) : 0;
      if (n >= 100000) rupii = n;
    }
  }

  const loc = pastrate.join(' ').match(/(?:max(?:imum)?\.?\s*(?:of\s*)?|carry(?:ing)? up to|accommodate|carry)\s*(\d+|two|three|four|five|six|seven|eight)/i);
  const cuvinte = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8 };
  const locuri = loc ? Number(loc[1]) || cuvinte[loc[1].toLowerCase()] || null : null;

  return { rupii, locuri, text };
}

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
        barcaWaisai: transport(html),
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
