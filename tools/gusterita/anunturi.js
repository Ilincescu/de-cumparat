// Citeste de pe Storia toate anunturile de case din Gusterita (ids din ultimul tools/snapshots/gusterita-case-*.json, plus sluguri date ca argumente)
// si le scrie intr-un snapshot si intr-un index citibil. Exista pentru ca pe 10.12.2026 aceleasi anunturi au fost aduse de mana de multe ori.
//
//   node tools/gusterita/anunturi.js                 # ids din ultimul snapshot + anunturile casei de la Celibidache 4
//   node tools/gusterita/anunturi.js <slug-sau-url>  # in plus, anunturile date
//
// Scrie: tools/snapshots/gusterita-anunturi-<data>.json si docs/gusterita-case.md
// Gruparea pe case vine din tabelul #toate-gusterita din casa-gusterita.html (cum le-a grupat Mihai); maparea rand -> anunturi e in CASE mai jos.

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..', '..');
const SNAP_DIR = path.join(RADACINA, 'tools', 'snapshots');
const BUILD_FILE = path.join(RADACINA, 'tools', 'storia-build.json');
const PAGINA = path.join(RADACINA, 'casa-gusterita.html');
const UA = { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' };
const PAUZA_MS = 300;

// Anunturile casei de la Sergiu Celibidache 4 care nu apar in cautarea Storia "Gusterita" (unele sunt sterse).
const EXTRA_CELIBIDACHE = [
  'casa-de-vanzare-in-sibiu-proprietar-IDJcXI',
  'casa-individuala-cu-4-camere-si-teren-300-mp-gusterita-sibiu-IDJibH',
  'cas-individual-recent-renovat-guteria-4-camereteren-300-mp-IDJkQo',
  'vand-casa-individuala-in-sibiu-gusterita-4-cam-garaj-IDJ16E',
  'casa-individuala-4-camere-garaj-si-teren-325-mp-gusterita-sibiu-IDIUn0',
];

// Randul din tabelul paginii (dupa id-ul din linkul lui) -> toate anunturile aceleiasi case.
const CASE = {
  IDJqN2: ['IDJqN2', 'IDJmF8'],
  IDJgsz: ['IDJgsz'],
  IDI2ZO: ['IDI2ZO'],
  IDFYSP: ['IDFYSP'],
  IDIUei: ['IDIUei', 'IDJgGU'],
  IDJpF3: ['IDJpF3', 'IDCh5U'],
  IDJgD4: ['IDJgD4'],
  IDJiCe: ['IDJiCe'],
  IDI2JG: ['IDI2JG'],
  IDGgfJ: ['IDGgfJ', 'IDGgpc'],
  IDJpRA: ['IDJpRA', 'IDIVSB', 'IDJdeG', 'IDJk3x', 'IDJht8', 'IDJfcc', 'IDIrXe', 'IDJhHW', 'IDJ2iU', 'IDIRWD', 'IDIRWm',
    'IDJcXI', 'IDJibH', 'IDJkQo', 'IDJ16E', 'IDIUn0'],
  IDIZ2R: ['IDIZ2R', 'IDGgr8', 'IDGfGB'],
  IDJa3G: ['IDJa3G'],
  IDJ5eI: ['IDJ5eI'],
  IDGFC3: ['IDGFC3'],
  IDJuHO: ['IDJuHO', 'IDIXOt'],
  IDIt2I: ['IDIt2I'],
  IDGJ2H: ['IDGJ2H'],
  IDJibY: ['IDJibY'],
  IDEY4g: ['IDEY4g'],
  IDGI4N: ['IDGI4N'],
  IDHvNG: ['IDHvNG', 'IDDmUu'],
  IDEOtH: ['IDEOtH', 'IDFseK', 'IDHrCb', 'IDFsjq', 'IDFvso', 'IDEZ5B', 'IDJto5'],
  IDJlry: ['IDJlry', 'IDF8TG'],
  IDH3pA: ['IDH3pA'],
  IDJpU7: ['IDJpU7'],
  IDHE8R: ['IDHE8R', 'IDF93y', 'IDG4Lx'],
  IDI8f4: ['IDI8f4', 'IDIcUe', 'IDIL3F', 'IDIOBf', 'IDIPLU', 'IDIufo', 'IDIEew', 'IDIP16', 'IDJaEM', 'IDIFAP'],
  IDIOYq: ['IDIOYq', 'IDIk2G', 'IDIwDb'],
  IDHiTW: ['IDHiTW'],
  IDGNne: ['IDGNne'],
  IDAihu: ['IDAihu'],
  IDBV6I: ['IDBV6I'],
  IDJhEB: ['IDJhEB'],
};
const SEF_CELIBIDACHE = 'IDJpRA';

// Faptele care nu sunt in niciun anunt.
const FAPTE_CELIBIDACHE = [
  'Garajul e folosibil, dar nu e în cartea funciară (de la vizionarea din 9.12.2026).',
  'Pârâul de lângă e foarte mic (de la vizionarea din 9.12.2026).',
  'Autostrada nu se aude din casă (de la vizionarea din 9.12.2026).',
  'Vânzătorul urmează să răspundă despre hidroizolație, despre facturile la gaz de anul trecut și dacă e din 2009 (de la vizionarea din 9.12.2026).',
  'Planul primit de Mihai: 116,2 mp utili. Parter 57,7 mp: living 38,7, bucătărie 9,2, hol 4,5, WC 3,9, scara 1,4, plus un spațiu de ~1 mp. Mansardă 58,5 mp: dormitoare 17,4 / 13,6 / 9,2, hol 8,9, baie 5,5, scara 3,9. Balcon 1,6 mp.',
  'Orientare (de la vizionarea din 9.12.2026 / planul primit de Mihai): strada la est-sud-est, grădina la vest-nord-vest, garajul la sud.',
  'Harta oficială de inundații a Apelor Române, citită la pinul casei: casa e în zona „o dată la 100 de ani”, nu în zona „o dată la 10 ani”.',
  'Pozele anunțurilor: poza 12 de la Azura Estate (gazon perfect) are eticheta „Poză editată cu AI”; poza 7 de la MAAC Imobiliare e aceeași fotografie needitată.',
];

const pauza = ms => new Promise(r => setTimeout(r, ms));
const azi = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const idDin = s => ((String(s).match(/(ID[A-Za-z0-9]+)(?:\.html)?(?:[?#].*)?$/) || [])[1]) || null;
const slugDin = s => { const m = String(s).match(/\/oferta\/([^/?#]+)/); return m ? m[1] : String(s).replace(/\.html$/, ''); };

// ---------- Storia ----------
let buildId = JSON.parse(fs.readFileSync(BUILD_FILE, 'utf8')).buildId;
let ultimaReinnoire = 0;

async function reinnoiesteBuild() {
  const html = await (await fetch('https://www.storia.ro/ro/rezultate/vanzare/apartament/sibiu/sibiu', { headers: UA })).text();
  const nou = (html.match(/"buildId":"([^"]+)"/) || [])[1];
  ultimaReinnoire = Date.now();
  if (nou && nou !== buildId) {
    buildId = nou;
    fs.writeFileSync(BUILD_FILE, JSON.stringify({ buildId, actualizat: azi() }) + '\n');
    return true;
  }
  return false;
}

async function cere(slug) {
  return fetch(`https://www.storia.ro/_next/data/${buildId}/ro/oferta/${slug}.json?id=${slug}`, { headers: UA });
}

// intoarce { status, slug, slugNou, ad }
async function aduAnunt(slugInitial) {
  let slug = slugInitial;
  let slugNou = null;
  for (let pas = 0; pas < 4; pas++) {
    let r = await cere(slug);
    await pauza(PAUZA_MS);
    if (r.status === 404 && Date.now() - ultimaReinnoire > 30000) {
      if (await reinnoiesteBuild()) { r = await cere(slug); await pauza(PAUZA_MS); }
    }
    if (r.status === 410) return { status: '410', slug, slugNou };
    if (r.status === 404) return { status: '404', slug, slugNou };
    if (!r.ok) return { status: 'eroare ' + r.status, slug, slugNou };
    const pp = (await r.json()).pageProps || {};
    if (pp.__N_REDIRECT) {
      const nou = slugDin(pp.__N_REDIRECT);
      if (nou && nou !== slug) { slug = nou; slugNou = nou; continue; }
    }
    if (!pp.ad) return { status: 'fara fisa', slug, slugNou };
    const st = String(pp.ad.status || '').toLowerCase();
    return { status: st === 'active' ? 'active' : (st || 'necunoscut'), slug, slugNou, ad: pp.ad };
  }
  return { status: 'redirect in bucla', slug, slugNou };
}

// ---------- text ----------
const ENT = { nbsp: ' ', bull: '•', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", icirc: 'î', acirc: 'â', abreve: 'ă', scedil: 'ș', tcedil: 'ț', euro: '€', ndash: '-', mdash: '-', hellip: '...', laquo: '"', raquo: '"', bdquo: '"', ldquo: '"', rdquo: '"', rsquo: "'", lsquo: "'", deg: '°', sup2: '²' };
function decodeaza(t) {
  return t.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&([a-z0-9]+);/gi, (m, n) => (ENT[n] !== undefined ? ENT[n] : (ENT[n.toLowerCase()] !== undefined ? ENT[n.toLowerCase()] : m)));
}
function textCurat(html) {
  let t = String(html || '')
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/\s*(p|div|li|ul|ol|h\d)\s*>/gi, '\n')
    .replace(/<\s*li[^>]*>/gi, '- ')
    .replace(/<[^>]+>/g, '');
  t = decodeaza(t).replace(/ /g, ' ');
  t = t.replace(/(?:\+?40[\s.\-]?|\b0)7\d{2}[\s.\-]?\d{3}[\s.\-]?\d{3}\b/g, '[telefon scos]')
    .replace(/\b0[23]\d{2}[\s.\-]?\d{3}[\s.\-]?\d{3}\b/g, '[telefon scos]')
    .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, '[email scos]');
  return t.split('\n').map(l => l.replace(/[ \t]+/g, ' ').trim()).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
const fara = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[șş]/gi, 's').replace(/[țţ]/gi, 't').toLowerCase();

// ---------- extragere din fisa ----------
const TARGET_UTIL = ['Area', 'Terrain_area', 'Build_year', 'Floors_num', 'Building_type', 'Extras_types', 'Price', 'Price_per_m', 'Rooms_num', 'Heating', 'Construction_status', 'Building_material', 'Windows_type', 'Market', 'MarketType', 'ProperType', 'OfferType', 'user_type'];

function fisaCurata(id, url, r, dinLista) {
  const o = { id, url, status: r.status };
  if (r.slugNou) o.slugNou = r.slugNou;
  if (dinLista) o.dinCautare = { titlu: dinLista.titlu, pret: dinLista.pret, mpu: dinLista.mpu, teren: dinLista.teren, an: dinLista.an, strada: dinLista.strada, agentie: dinLista.agentie, creat: dinLista.creat };
  const ad = r.ad;
  if (!ad) return o;
  const t = ad.target || {};
  const ch = (ad.characteristics || []).map(c => ({ key: c.key, value: c.value, localizat: c.localizedValue || null }));
  const chm = {}; ch.forEach(c => { chm[c.key] = c.localizat || c.value; });
  o.title = ad.title ? decodeaza(ad.title) : null;
  o.price = t.Price != null ? t.Price : (ch.find(c => c.key === 'price') || {}).value || null;
  o.agency = (ad.agency || {}).name || null;
  o.createdAt = ad.createdAt || null;
  o.modifiedAt = ad.modifiedAt || null;
  const loc = ad.location || {};
  o.street = (((loc.address || {}).street) || {}).name || null;
  o.coordinates = loc.coordinates ? { latitude: loc.coordinates.latitude, longitude: loc.coordinates.longitude } : null;
  o.characteristics = ch;
  o.target = {}; TARGET_UTIL.forEach(k => { if (t[k] !== undefined && t[k] !== null) o.target[k] = t[k]; });
  if (Array.isArray(ad.features) && ad.features.every(f => typeof f === 'string')) o.features = ad.features;
  o.description = textCurat(ad.description);
  o.images = (ad.images || []).map(i => ({ url: i.url || i.medium || i.large || null, roomType: i.roomType || null, isExterior: !!i.isExterior, isFloorPlan: !!i.isFloorPlan }));
  return o;
}

// ---------- fapte din text ----------
// fiecare subiect: [nume, regex tare, regex slab (folosit doar daca nu exista potrivire tare)]
const SUBIECTE = [
  ['Demisol / subsol / D+P+M', /demisol|subsol|\bD\s*\+\s*P|\bS\s*\+\s*P/i],
  ['Regim de înălțime', /regim de [iî]n[aă]l[tț]ime|\bP\s*\+\s*(?:M|1|2|E)\b|parter(?: [sș]i| \+) (?:etaj|mansard)|dispus[aă] pe (?:\w+ ){0,3}nivel|pe dou[aă] niveluri|pe un singur nivel|\bP\s*\+\s*M/i],
  ['Curte', /\bcurt(?:e|ea|ii)\b/i],
  ['Grădină / gazon', /gr[aă]din(?!i[tț])|gazon|iarb[aă]|spa[tț]i[iu] verde|zon[aă] verde/i],
  ['Garaj / parcare', /garaj|parcare/i],
  ['Duplex / cuplată / înșiruită', /duplex|cuplat|[iî]n[sș]iruit|singur [iî]n curte|nu este (?:cuplat|duplex)/i, /\b(?:cas[aă]|vil[aă]|locuin[tț][aă]|proprietate(?:a)?) individual[aă]/i],
  ['Stare', /la alb|la gri|la cheie|la ro[sș]u|de renovat|renovat|nefinisat|construc[tț]ie nou[aă]|nou construit|nou[aă]\b/i, /mobilat|utilat|locuibil|gata de/i],
  ['Centrală / încălzire', /central[aă]|[iî]nc[aă]lz|calorifer|\bsob[aă]\b|pompa de c[aă]ldur/i],
  ['Hidroizolație / igrasie / umezeală', /hidroizol|igrasi|umezeal|mucegai|infiltra/i],
  ['Izolație', /(?<!hidro)izola[tț]i|izolat[aă] termic|termoizol|polistiren|vat[aă] (?:bazaltic|minerala)|termosistem/i],
  ['TVA', /\bTVA\b/i],
  ['An', /constru(?:it|ita|it[aă]|c[tț]ie|ire)[^.]{0,40}\b(?:19|20)\d{2}\b|\ban(?:ul)? (?:de )?(?:constru|edific|[iî]ntabul)[^.]{0,30}\b(?:19|20)\d{2}\b|edificat[aă]?[^.]{0,30}\b(?:19|20)\d{2}\b|\bdin (?:anul )?(?:19|20)\d{2}\b/i],
];

function propozitii(text) {
  return text.split(/\n+/).flatMap(l => l.split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚ0-9-])/)).map(s => s.trim()).filter(s => s.length > 3);
}
function citat(prop, re) {
  const m = prop.match(re);
  let s = prop;
  if (s.length > 150) {
    const i = m ? m.index : 0;
    const start = Math.max(0, i - 60);
    s = (start > 0 ? '...' : '') + s.slice(start, start + 150).trim() + '...';
  }
  return s.replace(/^- /, '');
}
function faptePeSubiecte(desc) {
  const props = propozitii(desc || '');
  const out = {};
  SUBIECTE.forEach(([nume, tare, slab]) => {
    let re = tare;
    let g = props.find(p => tare.test(fara(p)) || tare.test(p));
    if (!g && slab) { re = slab; g = props.find(p => slab.test(p)); }
    out[nume] = g ? citat(g, re) : null;
  });
  return out;
}

// ---------- pagina ----------
function randuriPagina() {
  if (!fs.existsSync(PAGINA)) return [];
  const html = fs.readFileSync(PAGINA, 'utf8');
  const i = html.indexOf('id="toate-gusterita"');
  if (i < 0) return [];
  const sfarsit = html.indexOf('</table>', i);
  const tabel = html.slice(i, sfarsit);
  const strip = s => decodeaza(s.replace(/<small>.*?<\/small>/g, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
  const randuri = [];
  for (const m of tabel.matchAll(/<tr[^>]*>(.*?)<\/tr>/gs)) {
    const celule = [...m[1].matchAll(/<td[^>]*>(.*?)<\/td>/gs)].map(x => x[1]);
    if (celule.length < 4) continue;
    const a = celule[0].match(/<a href="([^"]+)">(.*?)<\/a>/s);
    if (!a) continue;
    const mica = (celule[0].match(/<small>(.*?)<\/small>/s) || [])[1] || '';
    randuri.push({ link: a[1], sef: idDin(a[1]), eticheta: strip(a[2]), anunturiPagina: decodeaza(mica.replace(/<[^>]+>/g, '')).trim(), pretPagina: strip(celule[1]), mpTerenPagina: strip(celule[2]), motiv: strip(celule[3]) });
  }
  return randuri;
}

// ce cuvinte din "de ce nu e alternativa" pot fi verificate in textul anunturilor
const MOTIVE_VERIFICABILE = [
  [/duplex|cuplat|[iî]n[sș]iruit/i, /duplex|cuplat|insiruit|garsonier|corp(uri)? (?:separat|alipit)|alipit/],
  [/curte comun/i, /comun/],
  [/demisol|D\+P\+M/i, /demisol|subsol|D\s*\+\s*P\s*\+\s*M|\bD\s*\+\s*P/i],
  [/nefinisat/i, /la gri|la alb|la rosu|nefinisat|finisaje|de finisat/],
  [/de renovat/i, /de renovat|necesita renovare|renovare|de modernizat/],
  [/curte betonat|pavat/i, /beton|pavat|pavaj|dale/],
];
function verificaMotivul(motiv, texte) {
  const rez = [];
  MOTIVE_VERIFICABILE.forEach(([cand, cauta]) => {
    if (!cand.test(motiv)) return;
    const gasit = texte.some(t => cauta.test(fara(t)) || cauta.test(t));
    rez.push(`${motiv.match(cand)[0]}: ${gasit ? 'confirmat în text' : 'NECONFIRMAT în textele anunțurilor'}`);
  });
  return rez;
}

// ---------- scriere md ----------
const fmtPret = p => (p == null || p === '' ? '-' : Number(p).toLocaleString('de-DE') + ' €');
const esc = s => String(s == null ? '-' : s).replace(/\|/g, '/').replace(/\n+/g, ' ').trim() || '-';
const dataRO = d => { const [a, l, z] = d.split('-'); return `${z}.${l}.${a}`; };
const zi = s => (s ? String(s).slice(0, 10) : '-');
const num = v => { if (v == null) return null; const n = String(v).replace(/[^\d.,]/g, '').replace(',', '.'); return n === '' ? null : Number(n); };

function valori(anunt) {
  const chm = {}; (anunt.characteristics || []).forEach(c => { chm[c.key] = c.localizat || c.value; });
  const t = anunt.target || {};
  const c = anunt.dinCautare || {};
  const mp = num(chm.m) ?? num(t.Area) ?? num(c.mpu);
  const teren = num(chm.terrain_area) ?? num(t.Terrain_area) ?? num(c.teren);
  const an = num(chm.build_year) ?? num(t.Build_year) ?? num(c.an);
  return { mp, teren, an, dinFisa: anunt.status === 'active' };
}

function sectiuneCasa(titlu, anunturi, rand, extra) {
  const L = [];
  const active = anunturi.filter(a => a.status === 'active').sort((a, b) => Number(a.price) - Number(b.price) || String(a.createdAt).localeCompare(String(b.createdAt)));
  const gone = anunturi.filter(a => a.status !== 'active');
  const toate = [...active, ...gone];
  L.push(`## ${titlu}`, '');
  if (rand) {
    L.push(`Rândul din pagină: [${rand.eticheta}](${rand.link}) (${rand.anunturiPagina || '1 anunt'}), ${rand.pretPagina}, ${rand.mpTerenPagina}.`);
    if (!extra) {
      L.push(`De ce nu e alternativă, după pagină: ${rand.motiv}.`);
      const texte = active.map(a => (a.title || '') + ' ' + (a.description || ''));
      const ver = verificaMotivul(rand.motiv, texte);
      L.push(`Verificat în textele anunțurilor: ${ver.length ? ver.join('; ') : '- (motivul nu se verifică în text, de ex. un prag de mp sau de preț)'}.`);
    }
    L.push('');
  }
  if (extra) { L.push(...extra, ''); }
  L.push('| Anunț | Preț | mp utili / teren / an | Ce spune anunțul |', '|---|---|---|---|');
  toate.forEach(a => {
    const v = valori(a);
    const c = a.dinCautare || {};
    const agent = a.agency || c.agentie || (a.status === 'active' ? '-' : 'Anunț');
    const eticheta = a.status === 'active' ? agent : `${agent} (${a.status === '410' ? 'șters, 410' : a.status === '404' ? 'dispărut, 404' : a.status})`;
    const pret = a.status === 'active' ? fmtPret(a.price) : (c.pret ? fmtPret(c.pret) + ' (din căutarea din 10.12)' : '-');
    const triplet = [v.mp ?? '-', v.teren ?? '-', v.an ?? '-'].join(' / ');
    let ce;
    if (a.status === 'active') ce = `${a.title || '-'}. Pus ${zi(a.createdAt)}, modificat ${zi(a.modifiedAt)}.`;
    else ce = c.titlu ? `${c.titlu}. Anunțul nu mai răspunde (${a.status}), datele sunt din căutarea din 10.12.` : `Anunțul nu mai răspunde (${a.status}) și nu era în căutarea din 10.12, deci nu am date.`;
    L.push(`| [${esc(eticheta)}](${a.url}) | ${pret} | ${esc(triplet)} | ${esc(ce)} |`);
  });
  L.push('');

  // fapte pe subiecte, grupate pe acelasi citat
  if (active.length) {
    L.push('Fapte din textul anunțurilor (citat scurt, cu agenția care îl scrie):', '');
    SUBIECTE.forEach(([nume]) => {
      const grup = new Map();
      active.forEach(a => {
        const q = (a._fapte || {})[nume];
        if (!q) return;
        const k = fara(q).replace(/[^a-z0-9]+/g, ' ').trim();
        if (!grup.has(k)) grup.set(k, { q, agenti: [] });
        grup.get(k).agenti.push(a.agency || '-');
      });
      if (!grup.size) { L.push(`- ${nume}: -`); return; }
      const parti = [...grup.values()].map(g => `${[...new Set(g.agenti)].join(', ')}: „${g.q.replace(/\s+/g, ' ')}”`);
      L.push(`- ${nume}: ${parti.join(' | ')}`);
    });
    L.push('');
  }
  const sterse = gone.filter(a => a.description == null);
  if (gone.length) L.push(`Anunțuri care nu mai răspund: ${gone.length}. Pentru ele nu am text, doar ce a scris căutarea din 10.12.`, '');

  // dezacorduri
  const dez = [];
  const comp = (nume, f, unit) => {
    const g = new Map();
    active.forEach(a => { const x = f(valori(a)); if (x != null) { if (!g.has(x)) g.set(x, []); g.get(x).push(a.agency || '-'); } });
    if (g.size > 1) dez.push(`- ${nume}: ${[...g.entries()].map(([x, ag]) => `${x}${unit} (${[...new Set(ag)].join(', ')})`).join('; ')}`);
  };
  comp('mp utili', v => v.mp, ' mp');
  comp('teren', v => v.teren, ' mp');
  comp('an', v => v.an, '');
  if (active.length > 1) {
    L.push('Unde anunțurile aceleiași case nu se potrivesc:', '');
    L.push(...(dez.length ? dez : ['- nicăieri: mp, teren și an sunt la fel în toate anunțurile active']), '');
  }
  return L;
}

// ---------- principal ----------
(async () => {
  const snaps = fs.readdirSync(SNAP_DIR).filter(f => /^gusterita-case-\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
  if (!snaps.length) { console.error('Nu gasesc tools/snapshots/gusterita-case-*.json'); process.exit(1); }
  const fisierLista = snaps[snaps.length - 1];
  const sursa = JSON.parse(fs.readFileSync(path.join(SNAP_DIR, fisierLista), 'utf8'));

  const tinte = new Map(); // id -> { id, slug, lista }
  sursa.lista.forEach(x => { if (!tinte.has(x.id)) tinte.set(x.id, { id: x.id, slug: slugDin(x.url), lista: x }); });
  const nrDinLista = tinte.size;
  [...EXTRA_CELIBIDACHE, ...process.argv.slice(2)].forEach(a => {
    const slug = slugDin(a); const id = idDin(slug);
    if (id && !tinte.has(id)) tinte.set(id, { id, slug, lista: null });
  });
  console.log(`Sursa: ${fisierLista}. Din lista: ${nrDinLista} ids unice (${sursa.lista.length} randuri). Plus extra/argumente: ${tinte.size - nrDinLista}. Total de adus: ${tinte.size}.`);

  const rezultate = [];
  let k = 0;
  for (const t of tinte.values()) {
    k++;
    const r = await aduAnunt(t.slug);
    const url = `https://www.storia.ro/ro/oferta/${r.slugNou || t.slug}`;
    const fisa = fisaCurata(t.id, url, r, t.lista);
    fisa._fapte = fisa.description ? faptePeSubiecte((fisa.title || '') + '\n' + fisa.description) : null;
    rezultate.push(fisa);
    process.stdout.write(`\r${k}/${tinte.size} ${t.id} ${r.status}      `);
  }
  console.log('');

  const dataFisier = azi();
  // snapshot (fara campul intern _fapte)
  const snapOut = {
    generat: new Date().toISOString(),
    sursa: `Storia, fisele JSON /_next/data; ids din ${fisierLista}`,
    nrAnunturi: rezultate.length,
    anunturi: rezultate.map(({ _fapte, ...rest }) => rest),
  };
  const snapPath = path.join(SNAP_DIR, `gusterita-anunturi-${dataFisier}.json`);
  fs.writeFileSync(snapPath, JSON.stringify(snapOut, null, 1) + '\n');

  // md
  const pe = new Map(rezultate.map(a => [a.id, a]));
  const randuri = randuriPagina();
  const folosite = new Set();
  const L = [];
  const cate = s => rezultate.filter(a => a.status === s).length;
  L.push('# Toate anunțurile de case din Gușterița, centralizat', '');
  L.push(`- Data: ${dataRO(dataFisier)}.`);
  L.push(`- Sursa: fișele JSON ale anunțurilor de pe Storia (lista de ids din \`${fisierLista}\`, grupată pe case ca în tabelul „Toate casele din Gușterița” din \`casa-gusterita.html\`).`);
  L.push('- Regenerat cu: `node tools/gusterita/anunturi.js` (scrie și `tools/snapshots/gusterita-anunturi-<data>.json`, cu descrierile întregi și pozele).');
  L.push(`- Anunțuri citite: ${rezultate.length}, din care active ${cate('active')}, șterse (410) ${cate('410')}, dispărute (404) ${cate('404')}, altele ${rezultate.length - cate('active') - cate('410') - cate('404')}.`);
  L.push('- Prețurile sunt prețuri cerute. Faptele de sub tabele sunt ce scrie fiecare anunț, nu ce am verificat noi. „-” = subiectul nu e pomenit.', '');

  const casaSeCelibidache = randuri.find(r => r.sef === SEF_CELIBIDACHE);
  const construieste = rand => (CASE[rand.sef] || (sursa.grupuri.find(g => g.anunturi.includes(rand.sef)) || {}).anunturi || [rand.sef]);
  const anunturiCasei = rand => construieste(rand).map(id => { folosite.add(id); return pe.get(id); }).filter(Boolean);

  const strada = (anunturi, rand) => {
    const c = new Map();
    anunturi.forEach(a => { const s = a.street || (a.dinCautare || {}).strada; if (s) c.set(s, (c.get(s) || 0) + 1); });
    if (c.size) return [...c.entries()].sort((a, b) => b[1] - a[1])[0][0];
    const m = rand && rand.eticheta.match(/^([^,]+),/);
    return m && !/nespus/i.test(m[1]) ? 'Strada ' + m[1] : 'stradă nespusă';
  };
  const cel = anunturi => { const a = anunturi.filter(x => x.status === 'active').map(x => Number(x.price)).filter(Boolean); return a.length ? Math.min(...a) : null; };

  const sectiuni = [];
  if (casaSeCelibidache) {
    const an = anunturiCasei(casaSeCelibidache);
    sectiuni.push(sectiuneCasa(`Strada Sergiu Celibidache 4, ${fmtPret(cel(an))} (casa de la vizionarea din 9.12.2026)`, an, casaSeCelibidache,
      ['Fapte care nu sunt în niciun anunț (de la vizionarea din 9.12.2026 / planul primit de Mihai):', '', ...FAPTE_CELIBIDACHE.map(f => `- ${f}`)]));
  } else console.warn('ATENTIE: nu gasesc randul Celibidache 4 in pagina.');

  randuri.filter(r => r.sef !== SEF_CELIBIDACHE).forEach(r => {
    const an = anunturiCasei(r);
    if (!an.length) { console.warn('ATENTIE: niciun anunt pentru randul', r.sef); return; }
    sectiuni.push(sectiuneCasa(`${strada(an, r)}, ${fmtPret(cel(an))}`, an, r, null));
  });
  sectiuni.forEach(s => L.push(...s));

  const nefolosite = rezultate.filter(a => !folosite.has(a.id));
  if (nefolosite.length) {
    L.push('## Anunțuri care nu aparțin niciunei case din tabelul paginii', '', '| Anunț | Preț | mp utili / teren / an | Ce spune anunțul |', '|---|---|---|---|');
    nefolosite.forEach(a => { const v = valori(a); L.push(`| [${esc(a.agency || a.id)}](${a.url}) | ${a.status === 'active' ? fmtPret(a.price) : '-'} | ${v.mp ?? '-'} / ${v.teren ?? '-'} / ${v.an ?? '-'} | ${esc(a.title || a.status)} |`); });
    L.push('');
  }

  // sursele (cerinta REGULI: nu afirm fara dovada)
  L.push('## Surse', '', '| Afirmație | Sursa |', '|---|---|');
  L.push(`| Prețul, suprafața, terenul, anul, agenția, datele, descrierile și pozele fiecărui anunț | \`tools/snapshots/gusterita-anunturi-${dataFisier}.json\`, citit din fișele JSON Storia pe ${dataRO(dataFisier)} |`);
  L.push('| Gruparea anunțurilor pe case | tabelul „Toate casele din Gușterița” din `casa-gusterita.html` |');
  L.push('| Faptele din secțiunea de la Celibidache 4 care nu sunt în anunțuri | vizionarea din 9.12.2026, planul primit de Mihai, harta oficială de inundații a Apelor Române, pozele anunțurilor, cum le-a dat Mihai |');
  L.push('');

  const mdPath = path.join(RADACINA, 'docs', 'gusterita-case.md');
  fs.mkdirSync(path.dirname(mdPath), { recursive: true });
  fs.writeFileSync(mdPath, L.join('\n'));

  console.log(`Gata. Adus: ${rezultate.length} | active ${cate('active')} | 410 ${cate('410')} | 404 ${cate('404')} | altele ${rezultate.length - cate('active') - cate('410') - cate('404')}`);
  console.log(`Case in md: ${sectiuni.length} (pagina are ${randuri.length} randuri). Fara casa: ${nefolosite.length}.`);
  console.log(snapPath);
  console.log(mdPath);
})().catch(e => { console.error('EROARE:', e); process.exit(1); });
