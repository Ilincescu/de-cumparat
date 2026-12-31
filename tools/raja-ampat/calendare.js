// Cite camere libere are fiecare pensiune, noapte cu noapte, din calendarul de pe stayrajaampat.com.
//
// Nascut din 2026-12-31: calendarele fusesera citite de mai multe ori de mina si nesalvate
// (Mihai: "sa salvezi ce cauti acum in calendare ca ai mai facut asta doar"), iar intre
// 29 si 31 decembrie Brar s-a umplut pe noaptea de 8 februarie fara sa se vada nicaieri.
//
// Calendarul de pe site arata gri numai zilele cu 0 camere, si numai pentru tipul de camera
// deschis. Aici se citeste numarul de camere pentru FIECARE tip de camera.
// Cifra de pe 8 februarie este noaptea 8 spre 9. Nu e garantie: dovedeste numai raspunsul gazdei.
//
// Rulare:  node tools/raja-ampat/calendare.js                      pensiunile din plan si rezervele
//          node tools/raja-ampat/calendare.js brar-homestay 8 11   o pensiune, sosire 8, plecare 11
//          node tools/raja-ampat/calendare.js --toate              toate pensiunile din cele patru zone, citite atunci din site
// --toate exista fiindca lista scurta de mai jos a lasat pe dinafara Lukson si Byuk Beya (Mihai, 2026-12-31:
// "sigur ai verificat toate pensiunile din aceste zone acum ca zici ca ai omis"). Nu scrie peste citirea listei scurte.
// Fara argumente scrie tools/snapshots/raja-ampat-calendare-<azi>.json si spune ce s-a schimbat
// fata de citirea dinainte.
const fs = require('fs');
const AN = 2027, LUNA = 2;
const LISTA = [
  ['gam', 4, 8, 'yenanas-paradise-homestay tapor-aikos-homestay yenbainus-homestay efenli-arnes-homestay'],
  ['kri', 8, 11, 'brar-homestay lumba-lumba-guesthouse warahnus-dive-homestay delvin-homestay turtle-homestay kri-guesthouse bin-meos-homestay junior-homestay lukson-homestay byuk-beya-homestay moria-homestay'],
  ['fam', 11, 14, 'gloria-dive-homestay saubaryam-homestay mares-homestay raja-ampat-sunrise-homestay tanjung-mefiyai-homestay rosye-homestay aibaf-pam-dive-homestay fam-wall-homestay naviza-homestay wesano-homestay'],
  ['mansuar', 14, 16, 'sawedi-homestay'],
].flatMap(([insula, sosire, plecare, s]) => s.split(' ').map(slug => ({ insula, sosire, plecare, slug })));
const curat = t => t.replace(/<[^>]+>/g, ' ').replace(/&euro;|&#8364;/g, '€').replace(/&#?\w+;/g, ' ').replace(/\s+/g, ' ').trim();

async function citeste(c) {
  const url = 'https://www.stayrajaampat.com/accommodation/' + c.slug + '/';
  const r = await fetch(url);
  if (!r.ok) throw new Error(c.slug + ': pagina raspunde ' + r.status);
  const h = await r.text();
  const cfg = (h.match(/ipieBooking\s*=\s*(\{[\s\S]*?\});/) || [])[1];
  if (!cfg) throw new Error(c.slug + ': nu gasesc datele de rezervare in pagina');
  const b = JSON.parse(cfg);
  const n = new Set((h.match(/name="room_quantity\[\d+\]"/g) || [])).size;
  if (!n) throw new Error(c.slug + ': nicio camera de rezervat');
  const text = curat(h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ''));
  const tipuri = [...text.matchAll(/(\d+) x ([A-Z][\w -]{3,45}?) € ?([\d.]+) \/ night/g)];
  const camere = [];
  for (let i = 0; i < n; i++) {
    const f = new FormData();
    Object.entries({ action: 'ipie_check_availability', nonce: b.nonce, accommodation_id: b.accommodation_id, year: AN, month: LUNA, room_index: i }).forEach(([k, v]) => f.append(k, v));
    const j = await (await fetch(b.ajaxurl, { method: 'POST', body: f })).json();
    if (!j.success) throw new Error(c.slug + ': calendarul nu raspunde');
    const zile = {}; for (const [k, v] of Object.entries(j.data.days)) zile[+k.slice(-2)] = v;
    let libere = Infinity; for (let z = c.sosire; z < c.plecare; z++) libere = Math.min(libere, zile[z]);
    camere.push({ tip: tipuri[i] ? tipuri[i][2].trim() : '-', euroPeNoapte: tipuri[i] ? +tipuri[i][3] : null, total: j.data.total_quantity, libereToatePerioada: libere, zile });
  }
  return { ...c, url, camere };
}

// Lista intreaga: paginile de zona de pe site, plus ce era in directorul citit pe 26 decembrie.
async function listaIntreaga() {
  const dir = JSON.parse(fs.readFileSync('tools/snapshots/raja-ampat-cazari-2026-12-26.json', 'utf8'));
  const vechi = Array.isArray(dir) ? dir : dir.cazari || Object.values(dir).find(Array.isArray);
  const zone = [['gam', 4, 8, /gam/i], ['kri', 8, 11, /^kri/i], ['fam', 11, 14, /fam|pam/i], ['mansuar', 14, 16, /mansuar/i]];
  const tot = new Map();
  for (const [insula, sosire, plecare, re] of zone) {
    const pune = (slug, sursa) => { if (!tot.has(slug)) tot.set(slug, { insula, sosire, plecare, slug, sursa }); };
    for (let p = 1; p < 10; p++) {
      const r = await fetch('https://www.stayrajaampat.com/location/' + insula + '/' + (p > 1 ? 'page/' + p + '/' : ''));
      if (!r.ok) break;
      const s = new Set([...(await r.text()).matchAll(/stayrajaampat\.com\/accommodation\/([a-z0-9-]+)\//g)].map(m => m[1]));
      s.forEach(x => pune(x, 'site'));
    }
    vechi.filter(x => (x.zone || []).concat(x.zona, x.insula).some(z => re.test(z || ''))).forEach(x => pune(x.url.split('/').filter(Boolean).pop(), 'director'));
  }
  return [...tot.values()];
}

(async () => {
  const toate = process.argv.includes('--toate');
  const [slug, s, p] = toate ? [] : process.argv.slice(2);
  const q = slug ? [{ insula: '-', slug, sosire: +s, plecare: +p }] : toate ? await listaIntreaga() : [...LISTA];
  if (slug && !(+s < +p)) throw new Error('spune sosirea si plecarea, de exemplu: brar-homestay 8 11');
  const ordine = q.map(x => x.slug), out = [], erori = [];
  await Promise.all([...Array(5)].map(async () => { while (q.length) { const c = q.shift(); try { out.push(await citeste(c)); } catch (e) { erori.push(e.message); } } }));
  out.sort((a, b) => ordine.indexOf(a.slug) - ordine.indexOf(b.slug));
  for (const x of out) console.log(`${x.insula.padEnd(8)}${x.slug.padEnd(30)}${x.sosire}-${x.plecare} feb  ` + x.camere.map(k => `${k.tip} ${k.euroPeNoapte}€: ${k.libereToatePerioada} din ${k.total}`).join(' | '));
  erori.forEach(e => console.log('NECITIT ' + e));
  if (slug) return;
  if (toate) {
    const f = 'tools/snapshots/raja-ampat-toate-calendarele-' + new Date().toLocaleDateString('sv') + '.json';
    fs.writeFileSync(f, JSON.stringify({ citit: new Date().toISOString(), luna: `${AN}-0${LUNA}`, necitite: erori, cazari: out }, null, 1));
    console.log('scris ' + f);
    return;
  }
  const dir = 'tools/snapshots/', azi = new Date().toLocaleDateString('sv');
  const vechi = fs.readdirSync(dir).filter(f => /^raja-ampat-calendare-/.test(f)).sort().pop();
  const inainte = vechi ? JSON.parse(fs.readFileSync(dir + vechi, 'utf8')).cazari : [];
  if (Array.isArray(inainte)) for (const v of inainte) {
    const x = out.find(z => z.slug === v.slug); if (!x) continue;
    v.camere.forEach((k, i) => { const acum = x.camere[i] && x.camere[i].libereToatePerioada; if (acum !== k.libereToatePerioada) console.log(`SCHIMBAT ${v.slug}, ${k.tip}: ${k.libereToatePerioada} -> ${acum}`); });
  } else for (const [nume, v] of Object.entries(inainte)) {
    // Fisierul din 29 decembrie, facut de mina: numai zilele pline, pe numele pensiunii.
    const x = out.find(z => z.slug === nume.toLowerCase().replace(/ /g, '-')); if (!x || !Array.isArray(v.ocupate)) continue;
    const pline = []; for (let z = x.sosire; z < x.plecare; z++) if (!v.ocupate.includes(z) && x.camere.every(k => k.zile[z] === 0)) pline.push(z);
    if (pline.length) console.log(`SCHIMBAT ${x.slug}: plina acum in noaptea ${pline.join(', ')}, libera in ${vechi}`);
  }
  fs.writeFileSync(`${dir}raja-ampat-calendare-${azi}.json`, JSON.stringify({ citit: new Date().toISOString(), luna: `${AN}-0${LUNA}`, nota: 'zile[8] = camere libere in noaptea 8 spre 9', necitite: erori, cazari: out }, null, 1));
  console.log('scris ' + dir + 'raja-ampat-calendare-' + azi + '.json');
})().catch(e => { console.error(e.message); process.exit(1); });
