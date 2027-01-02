// Aduce in biciclete.json ce s-a citit de pe OLX si marcheaza ce a disparut.
//
//   node tools/biciclete.js --scrie
//
// S-a nascut pe 2 ianuarie 2027, cand Mihai a intrebat de ce par moarte
// anunturile de biciclete: erau citite ultima data pe 16 octombrie 2026, adica
// de doua luni si jumatate. update.js citea biciclete.json doar ca sa numere
// randurile; nimic nu le mai cauta. Iar verificarea de linkuri moarte din
// scan.js nu ajuta: OLX raspunde "Houston, avem o problema" la listare, deci
// anunturile ramaneau marcate vii la nesfarsit.
//
// Citirea propriu-zisa ramane in browser (pasul h din prompt-zilnic.txt) si
// lasa tools/externe/biciclete-raw.json; scriptul asta doar il aplica, la fel
// ca surse-case.js pentru case.

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..');
const SCRIE = process.argv.includes('--scrie');
const AZI = new Date().toISOString().slice(0, 10);

const BRUT = path.join(RADACINA, 'tools', 'externe', 'biciclete-raw.json');
const LISTA = path.join(RADACINA, 'biciclete.json');

// Criteriile lui Mihai (prompt-zilnic.txt, sectiunea BICICLETA): cursiera de
// sosea, sub 4.000 RON, cadru 55-58 cm sau L/XL pentru 180-181 cm.
const PLAFON = 4000;
const CADRU_MIN = 55;
const CADRU_MAX = 58;

// Ce merita spus inainte de drum. Fiecare regula s-a nascut dintr-un anunt real.
//
// 2027-01-02, dupa ce Mihai a comparat Focus Culebro din Sibiu cu Pinarello din
// Deva ("cea din Sibiu are roti micute ... vreau asa cu roti mai mari"): roata e
// aceeasi la amandoua, 28 toli. Ce se vede e janta joasa si cadrul clasic cu tub
// orizontal al cursierei vechi. Deci cele vintage primesc avertisment de aspect,
// nu doar de piese.
function avertisment(b) {
  const t = (b.t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  if (/grave|gravel/.test(t)) return 'Titlul zice "grave/gravel" - cere poze, gravel-ul nu intra in criterii';
  if (/vintage|retro|colectie|reynolds|otel|clasic|neo-?retro/.test(t)) return 'Cursiera veche: janta joasa si cadru cu tub orizontal, de aceea rotile par mici in poze. Mihai vrea cadru compact si janta cu profil inalt';
  if (typeof b.cm === 'number' && (b.cm < CADRU_MIN || b.cm > CADRU_MAX)) return `Cadrul de ${b.cm} cm e in afara intervalului 55-58`;
  // 58 e capatul de sus: vanzatorii il dau pentru 1,85-1,93 m, peste cei 180-181
  // ai lui Mihai. Pinarello FP Due scrie exact asta in anunt.
  if (b.cm === CADRU_MAX) return 'Cadrul de 58 cm e capatul de sus - vanzatorii il dau pentru 1,85-1,93 m; de incercat inainte';
  if (b.cm === 'XL' && /\b6[0-9]\b/.test(t)) return 'XL aici inseamna peste 60 cm - prea mare';
  if (b.cm === 'XL') return 'XL poate fi 58-61 cm - cere cifra exacta a cadrului';
  if (b.cm === 'L') return 'L poate fi 54-57 cm - cere cifra exacta a cadrului';
  return null;
}

// "Carbon" in titlu nu inseamna cadru de carbon: Focus Culebro se dadea asa, si
// in descriere scria "Furca din carbon" peste un cadru de aluminiu (2027-01-02).
// De aceea cistiga ce scrie explicit in fisierul brut, citit din descriere.
function material(b) {
  if (b.mat) return b.mat;
  const s = (b.t || '').toLowerCase();
  if (/titan/.test(s)) return 'titan';
  if (/otel|reynolds|cromoly|crmo/i.test(s)) return 'otel';
  if (/cadru carbon|full ?carbon|carbon asimetric|vollcarbon/.test(s)) return 'carbon';
  if (/alu/.test(s)) return 'aluminiu';
  if (/carbon/.test(s)) return null;              // ambiguu: poate fi doar furca
  return null;
}

function grupa(t) {
  const m = (t || '').match(/dura[- ]?ace|ultegra|campagnolo|campagniolo|105\b|tiagra|sora\b|claris|veloce|centaur/i);
  return m ? m[0] : null;
}

function marime(cm) {
  if (typeof cm === 'number') return cm >= 58 ? 'XL' : 'L';
  return cm || null;
}

const brut = JSON.parse(fs.readFileSync(BRUT, 'utf8'));
const lista = JSON.parse(fs.readFileSync(LISTA, 'utf8'));

const deAzi = brut.citit === AZI;
if (!deAzi) console.log(`atentie: ${path.basename(BRUT)} e din ${brut.citit}, nu de azi`);

// Cheia e id-ul de la capatul linkului, nu linkul intreg: OLX rescrie titlul din
// adresa cand vanzatorul il schimba, si acelasi anunt intra de doua ori. Exact asa
// a pais Rauler Thron pe 2027-01-02: ".../cursiera-rauler-thron-dura-ace-56-IDkMupS"
// in octombrie, ".../cursiera-rauler-thron-shimano-dura-ace-56-IDkMupS" acum, doua
// randuri cu 2000 si 2399 lei. E aceeasi regula ca la case (REGULI.md, "Acelasi
// imobil apare la preturi diferite").
const id = u => (String(u).match(/-(ID[A-Za-z0-9]+)\.html/) || [, u])[1];

const vechi = new Map(lista.biciclete.map(b => [id(b.u), b]));
const gasiteAzi = new Set();
let noi = 0, schimbatePret = 0, inviate = 0;

for (const b of brut.anunturi) {
  if (!b.u || typeof b.p !== 'number' || b.p > PLAFON) continue;
  gasiteAzi.add(id(b.u));
  const e = vechi.get(id(b.u));
  if (e) {
    if (e.p !== b.p) { console.log(`  pret: ${e.t} ${e.p} -> ${b.p} lei`); e.p = b.p; schimbatePret++; }
    if (e.mort) { delete e.mort; delete e.mort_din; inviate++; console.log(`  inviat: ${e.t}`); }
    e.u = b.u;                                    // linkul de azi, cu titlul curent
    e.d = brut.citit;
    e.warn = avertisment(b);
    // Ce s-a citit din descriere bate ce era ghicit din titlu: asa s-a indreptat
    // Focus Culebro, trecut drept carbon cind cadrul lui e de aluminiu.
    if (b.mat) e.mat = b.mat;
    if (b.cm != null) { e.cm = typeof b.cm === 'number' ? b.cm : null; e.sz = marime(b.cm); }
  } else {
    vechi.set(id(b.u), {
      t: b.t, p: b.p,
      cm: typeof b.cm === 'number' ? b.cm : null,
      sz: marime(b.cm),
      grp: grupa(b.t), mat: material(b),
      z: b.z, src: brut.sursa, u: b.u,
      warn: avertisment(b), d: brut.citit,
    });
    noi++;
  }
}

// Moartea se dovedeste pe pagina anuntului, nu prin lipsa din cautarea de azi:
// fisierul brut tine doar cursierele cu marimea scrisa in titlu, iar doua dintre
// anunturile vii (Felt F5 si Look carbon) n-o au, deci ar fi fost ingropate de vii.
// OLX da 410 pentru anuntul sters si 200 cu "ad-posted-at" pentru cel activ.
// Listarea e blocata pentru curl, paginile de anunt nu - de aceea merge aici.
const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' };

async function maiTraieste(u) {
  try {
    const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(20000) });
    if (r.status === 410 || r.status === 404) return false;
    if (!r.ok) return null;                       // blocat sau picat: nu hotarasc
    return /data-testid="ad-posted-at"/.test(await r.text());
  } catch { return null; }
}

async function marcheazaMortii() {
  const deVerificat = [...vechi.values()].filter(b => !b.mort && !gasiteAzi.has(id(b.u)) && /olx\.ro/.test(b.u));
  let murite = 0, neclare = 0;
  for (const b of deVerificat) {
    const viu = await maiTraieste(b.u);
    if (viu === false) { b.mort = true; b.mort_din = AZI; murite++; console.log(`  disparut: ${b.t}`); }
    else if (viu === null) { neclare++; console.log(`  neclar, il las viu: ${b.t}`); }
    else b.d = AZI;
    await new Promise(r => setTimeout(r, 300));
  }
  // Facebook Marketplace cere cont, deci de acolo nu se poate afla nimic asa.
  const fb = [...vechi.values()].filter(b => !b.mort && /facebook/.test(b.u)).length;
  if (fb) console.log(`  ${fb} de pe Facebook, neverificate (cer cont)`);
  return { murite, neclare };
}

(async () => {
  const { murite, neclare } = await marcheazaMortii();

  const toate = [...vechi.values()].sort((a, b) => (a.mort ? 1 : 0) - (b.mort ? 1 : 0) || a.p - b.p);
  lista.biciclete = toate;
  lista.actualizat = brut.citit;

  const vii = toate.filter(b => !b.mort);
  console.log(`\n${toate.length} in lista: ${vii.length} vii, ${toate.length - vii.length} disparute`);
  console.log(`azi: ${noi} noi, ${schimbatePret} cu pret schimbat, ${inviate} reaparute, ${murite} disparute${neclare ? `, ${neclare} neclare` : ''}`);
  console.log(`in criterii (cadru ${CADRU_MIN}-${CADRU_MAX} cm, fara avertisment): ${vii.filter(b => !b.warn).length}`);

  if (SCRIE) {
    fs.writeFileSync(LISTA, JSON.stringify(lista, null, 1) + '\n');
    console.log(`scris ${path.basename(LISTA)}`);
  } else {
    console.log('(fara --scrie nu am schimbat nimic)');
  }
})();
