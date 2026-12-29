// Ce spun oaspetii anume despre reciful din fata cazarii ("house reef").
//
// S-a nascut pe 27 decembrie 2026, din intrebarea lui Mihai: "ce ma intereseaza
// este sa pot face snorkeling de la mal chiar din cazare mai ales daca stau mai
// multe zile la aceea cazare, deci nu mi-ar placea sa fie banal cum a zis cineva"
// si "mai bine dau un pic in plus la cazare si stiu ca am corali, apa faina".
//
// Pana acum pagina folosea doar semnul "good-house-reef" pus de asociatie, care e
// doar da/nu si vine de la gazda, nu de la oaspeti. Scriptul citeste textele
// oaspetilor de pe pagina fiecarei cazari si scoate frazele care vorbesc chiar
// despre apa si coralii din fata, impartite in laude si plingeri, ca sa se vada
// unde e acord si unde nu.
//
// Ruleaza: node tools/raja-ampat/recif.js
// Scrie:   tools/snapshots/raja-ampat-recif-<data>.json

const fs = require('fs');
const path = require('path');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)';

// Zonele in care planul doarme mai multe nopti. In rest nu conteaza reciful de la mal.
// Batanta si Arborek au intrat pe 27 decembrie 2026, la intrebarea lui Mihai
// "cauta atunci si despre Batanta si Arborek date despre recif si daca e mai
// bine de stat aici decat ce am acum": patru din cele 18 articole au dormit pe
// Batanta si trei pe Arborek, mai multe decit pe Fam sau pe Mansuar, iar
// tabelul lor era gol.
const ZONE_PLAN = /kri|mansuar|gam|fam|friwen|waigeo|batanta|arborek/i;
const PRAG_PARERI = 15;

// Pe ce insula e cazarea, de fapt.
//
// Directorul asociatiei da doua etichete, iar ordinea lor nu e statornica: la
// unele cazari insula e prima ("Gam" / "Eastern Gam"), la altele a doua
// ("North coast" / "Kri"). Luate pe pozitie, sapte cazari de pe Kri si doua de
// pe Mansuar ieseau toate ca "North coast", amestecate la un loc. Asa am ajuns
// sa-i spun lui Mihai pe 29 decembrie 2026 ca Nyandesner e pe Kri, cind ea e pe
// Mansuar; el a prins greseala: "Nyandesner e pe mansuard".
//
// Deci nu se mai ia pe pozitie: dintre etichete se alege cea care numeste chiar
// o insula. Restul ("North coast", "South coast", "West end") sint colturi ale
// ei, bune de scris linga nume, dar nu tin loc de insula.
const INSULE = [
  'Kri', 'Mansuar', 'Gam', 'Arborek', 'Friwen', 'Batanta', 'Waigeo',
  'Pam (Fam) Islands', 'Rufas', 'Piaynemo', 'Birie Island', 'Pulau Merpati',
];
function insulaReala(c) {
  const etichete = [...(c.zone || []), c.insula, c.zona, c.zonaMare].filter(Boolean);
  for (const ins of INSULE) {
    const i = ins.toLowerCase();
    if (etichete.some((e) => String(e).toLowerCase() === i)) return ins;
  }
  // "Eastern Gam", "Southern Gam": numele insulei e inauntru.
  for (const ins of INSULE) {
    const i = ins.toLowerCase();
    if (etichete.some((e) => String(e).toLowerCase().includes(i))) return ins;
  }
  return c.insula || c.zona || c.zonaMare || '';
}

// Cuvinte care arata ca fraza e chiar despre apa din fata cazarii, nu despre
// o iesire cu barca intr-alta parte.
const DESPRE_RECIF =
  // "drop off" singur prindea si "don't rely on drop off" (transferul cu barca),
  // asa ca ceremreciful numit pe fata.
  /house ?reef|home ?reef|reef in front|in front of the (?:homestay|house|bungalow|jetty|guesthouse)|snorkel\w* (?:in front|from the (?:beach|jetty|shore|pier))|off the (?:beach|jetty)|coral garden|reef drop ?off|at (?:the|our) (?:jetty|doorstep|door ?step)|right (?:in front|outside) (?:of )?(?:the|our)/i;

// Fraze de care nu avem nevoie: vorbesc de alte locuri, nu de reciful de acasa.
// Numele de locuri care arata ca fraza e despre o iesire cu barca. Dar un nume
// nu inseamna "altundeva" cind cazarea e chiar acolo: pe o pensiune de pe
// Arborek, "the reef in front of Arborek" e tocmai reciful de acasa. De aceea
// lista se construieste pentru fiecare cazare, fara numele insulei ei.
const LOCURI_ALTUNDEVA = ['cape kri','manta','piaynemo','arborek','melissa','mioskon','sauwandarek','blue magic','sardine'];
const MERSUL_ACOLO = /day trip|boat trip|we went to|took us to/i;
function altundeva(insula) {
  const loc = String(insula || '').toLowerCase();
  const lista = LOCURI_ALTUNDEVA.filter((x) => !loc.includes(x));
  return new RegExp(lista.join('|') + '|' + MERSUL_ACOLO.source, 'i');
}

// Masura stricta de mai sus ("house reef", "in front of the homestay") raspunde
// la "pot sa intru in apa de pe mal?". Dar nu raspunde la "sint coralii buni?":
// pe o insula mica oamenii scriu "the reef around the island", si fraza aceea
// era aruncata. S-a vazut pe 27 decembrie 2026 la Rufas, unde masura stricta
// dadea 5,2 % desi 133 de fraze laudau coralii si numai 3 se plingeau de ei.
// Mihai: "cum adica are 4,4 din 295 de pareri, ca din ceva video am inteles ca
// e fain cu niste corali chiar faini". De aceea numaram si larg, separat.
// Mihai, 27 decembrie 2026: "da, nu trebuie sa fie neaparat in fata cazarii ci
// si din jurul cazarii, sau in apropiere pe jos". Deci masura care conteaza nu e
// cea stricta de mai sus, ci asta: apa in care se intra fara barca - din fata,
// din jurul insulei, sau la citeva minute pe jos. Clasamentul de pe pagina se
// face pe ea. Cea stricta ramine numarata, ca termen de comparatie.
const DESPRE_APA_LARG =
  /house ?reef|home ?reef|reef in front|in front of the (?:homestay|house|bungalow|jetty|guesthouse)|snorkel\w* (?:in front|from the (?:beach|jetty|shore|pier))|off the (?:beach|jetty)|coral garden|reef drop ?off|at (?:the|our) (?:jetty|doorstep|door ?step)|right (?:in front|outside) (?:of )?(?:the|our)|around the (?:island|homestay|bungalow|corner)|a short (?:swim|walk)|(?:\d+|a few|five|ten|fifteen|twenty) minutes?'?s? (?:walk|swim)|(?:walking|swimming) distance|(?:a few )?steps (?:from|away)|just (?:outside|next to)|next to the (?:homestay|bungalow)/i;

const LAUDA =
  /\b(amazing|incredible|stunning|spectacular|fantastic|best|beautiful|pristine|healthy|rich|abundant|colou?rful|paradise|unbelievable|breathtaking|superb|excellent|great|wonderful|perfect|untouched|thriving)\b/i;
const PLINGERE =
  /\b(dead|bleach\w*|broken|damaged|destroyed|rubble|disappoint\w*|average|nothing special|not much|poor|sad|barren|empty|murky|cloudy|plastic|rubbish|trash|erosion|mediocre|underwhelming)\b/i;

function curataHtml(s) {
  return s
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#8217;|&#039;|&rsquo;/g, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#\d+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Textele oaspetilor stau fiecare intr-un <div class="comment-body">, dar acela
// are inauntru alte <div>-uri (titlul parerii si "<nume> says:"), asa ca un
// <\/div> de inchidere cautat lacom opreste la primul si intoarce doar titlul.
// De aceea taiem bucata dintre doua inceputuri de comment-body, nu pina la
// prima inchidere. Titlul parerii il pastram: e scris tot de oaspete si spune
// de multe ori verdictul intreg ("Great house reef", "saddened by pollution").
function pareri(html) {
  // Atentie: "comments-leave-review" apare si INAINTE de lista, asa ca nu e bun
  // ca sfirsit de zona - taia lista la 148 de octeti. Mergem pe tot HTML-ul si
  // taiem intre inceputurile de comment-body; ultima bucata o oprim la subsol.
  const zona = html;
  const taieturi = [...zona.matchAll(/class="comment-body"/g)].map((m) => m.index);
  if (!taieturi.length) return [];
  const texte = [];
  for (let i = 0; i < taieturi.length; i++) {
    let capat = taieturi[i + 1];
    if (capat === undefined) {
      const subsol = zona.indexOf('<footer', taieturi[i]);
      capat = subsol > -1 ? subsol : zona.length;
    }
    const bucata = zona.slice(taieturi[i], capat);
    // Taietura cade in mijlocul atributului, deci bucata incepe cu resturi de
    // marcaj ('class="comment-body">'). Le scoatem, altfel intra in citat.
    const t = curataHtml(bucata.replace(/^[^>]*>/, '')).replace(/\bsays:\s*/i, ' — ');
    if (t.length > 60) texte.push(t);
  }
  return texte;
}

function frazeDespreRecif(texte, insula) {
  const ALTUNDEVA = altundeva(insula);
  const laude = [];
  const plingeri = [];
  let laudeLarg = 0;
  let plingeriLarg = 0;
  for (const t of texte) {
    for (const f of t.split(/(?<=[.!?])\s+/)) {
      if (f.length < 25 || f.length > 320) continue;
      if (DESPRE_APA_LARG.test(f) && !ALTUNDEVA.test(f)) {
        if (PLINGERE.test(f)) plingeriLarg++;
        else if (LAUDA.test(f)) laudeLarg++;
      }
      if (!DESPRE_RECIF.test(f)) continue;
      if (ALTUNDEVA.test(f)) continue;
      const bun = LAUDA.test(f);
      const rau = PLINGERE.test(f);
      // O fraza care spune si bine si rau ("beautiful but bleached") intra la
      // plingeri: rezerva e informatia noua, lauda o avem oricum din nota.
      if (rau) plingeri.push(f.trim());
      else if (bun) laude.push(f.trim());
    }
  }
  return { laude, plingeri, laudeLarg, plingeriLarg };
}

async function ia(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA } });
      if (!r.ok) {
        await new Promise((x) => setTimeout(x, 900));
        continue;
      }
      return await r.text();
    } catch (e) {
      await new Promise((x) => setTimeout(x, 900));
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
  const date = JSON.parse(fs.readFileSync(path.join(dir, fisier), 'utf8'));

  const alese = date.cazari.filter(
    (c) =>
      (ZONE_PLAN.test(c.insula || '') || ZONE_PLAN.test(c.zona || '') || ZONE_PLAN.test(c.zonaMare || '')) &&
      (c.pareriScrise || 0) >= PRAG_PARERI
  );
  console.log(`${alese.length} cazari de citit (zonele planului, cel putin ${PRAG_PARERI} pareri scrise)`);

  const rezultat = [];
  const coada = [...alese];
  let gata = 0;

  async function lucrator() {
    while (coada.length) {
      const c = coada.shift();
      const html = await ia(c.url);
      gata++;
      if (!html) {
        console.log(`  esuat: ${c.nume}`);
        continue;
      }
      const texte = pareri(html);
      const insula = insulaReala(c);
      const { laude, plingeri, laudeLarg, plingeriLarg } = frazeDespreRecif(texte, insula);
      rezultat.push({
        nume: c.nume,
        url: c.url,
        insula,
        coltul: [c.insula, c.zona].find((e) => e && e !== insula) || '',
        pareriScrise: c.pareriScrise,
        euroPeNoapte: c.euroPeNoapte,
        semnAsociatie: (c.dotari || []).includes('good-house-reef'),
        texteCitite: texte.length,
        laude,
        plingeri,
        // Numaratoarea larga: orice fraza despre corali, snorkeling sau laguna,
        // nu doar cele despre apa din fata. Raspunde la "sint coralii buni?".
        laudeLarg,
        plingeriLarg,
        // Parerile intregi, nu doar frazele alese. Asa o sesiune viitoare poate
        // cauta altceva in ele (mincare, baie, curent) fara sa mai deschida
        // site-ul. Mihai, 27 decembrie 2026: "salveaza asta undeva la tine in
        // fisiere sa nu trebuieasca sa tot citeste comentarii de pe site-uri".
        texte,
      });
      if (gata % 10 === 0) console.log(`  ${gata}/${alese.length}`);
    }
  }

  await Promise.all(Array.from({ length: 6 }, lucrator));

  rezultat.sort((a, b) => b.laude.length - a.laude.length);
  const azi = new Date().toISOString().slice(0, 10);
  const cale = path.join(dir, `raja-ampat-recif-${azi}.json`);
  fs.writeFileSync(cale, JSON.stringify({ data: azi, cazari: rezultat }, null, 2));

  console.log(`\nscris ${path.relative(path.join(__dirname, '..', '..'), cale)}\n`);
  for (const r of rezultat) {
    console.log(
      `${String(r.laude.length).padStart(3)} laude  ${String(r.plingeri.length).padStart(2)} plingeri  ` +
        `${String(r.pareriScrise).padStart(4)} pareri  ${r.semnAsociatie ? 'semn' : '    '}  ` +
        `${(r.insula || '').padEnd(10).slice(0, 10)}  ${r.nume}`
    );
  }
})();
