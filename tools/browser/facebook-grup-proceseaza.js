// Pasul g): din postarile brute ale grupului (fb-grup-brut.json) scoate facebook-grup-raw.json pentru surse-case.js.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'externe');
const brut = JSON.parse(fs.readFileSync(path.join(dir, 'fb-grup-brut.json'), 'utf8'));
const curat = txt => txt.split('\n').map(s => s.trim()).filter(s => s.length > 2 || /^\d+$/.test(s));
const map = new Map();
for (const { txt, l } of Object.values(brut.posts)) {
  let lines = curat(txt);
  // antetul: autor, "a postat in", grup, "13h...", data; corpul incepe dupa data sau dupa "·"
  const iData = lines.findIndex(s => /\b20\d\d\b.*\bla\s+\d{1,2}:\d{2}|^·$/.test(s));
  const corp = (iData >= 0 ? lines.slice(iData + 1) : lines).filter(s => s !== '·');
  const data = iData >= 0 ? lines[iData] : '';
  const body = corp.join('\n').replace(/…\s*Vezi mai mult/g, '').trim();
  if (body.length < 40) continue;
  const key = body.slice(0, 120).toLowerCase().replace(/\W+/g, '');
  const prev = map.get(key);
  if (!prev || body.length > prev.desc.length) map.set(key, { u: l || (prev && prev.u) || null, data, desc: body });
}
// Aceeasi postare, citita scurt in lista si intreaga in cautare, are doua texte: raman cu cel
// lung. Triplexul din Selimbar a intrat de doua ori si copia fara text a ajuns pe locul 3 (2026-12-30).
const dupaLink = new Map();
for (const [k, x] of map) {
  if (!x.u) continue;
  const p = dupaLink.get(x.u);
  if (!p) { dupaLink.set(x.u, k); continue; }
  if (map.get(p).desc.length >= x.desc.length) map.delete(k); else { map.delete(p); dupaLink.set(x.u, k); }
}
const nr = s => +s.replace(/[^\d]/g, '');
const out = [];
for (const x of map.values()) {
  if (!/v[aâ]nz|v[aâ]nd/i.test(x.desc) || /[iî]nchiri/i.test(x.desc.slice(0, 200))) continue;
  const m = x.desc.match(/Pre[tț][^:\d]*:?\s*([\d.,\s]{4,})\s*(€|eur)/i) || x.desc.match(/([\d]{2,3}[.,\s]\d{3})\s*(€|eur)/i);
  const p = m ? nr(m[1]) : null;
  if (!p || p > 250000 || p < 20000) continue;
  // primul rand e des pretul, "+11" (numarul de poze) sau numele consultantului: titlul e primul rand care numeste imobilul
  const ls = x.desc.split('\n');
  const t = (ls.find(s => /cas[aăe]\b|vil[aă]|duplex|apartament|teren|v[aâ]nd|v[aâ]nzare/i.test(s) && s.length > 15) || ls.find(s => s.length > 20) || ls[0]).slice(0, 160);
  out.push({ u: x.u || 'https://www.facebook.com/groups/673147667311690/', t, p: p + ' €', loc: 'Sibiu', data: x.data, desc: x.desc });
}
fs.writeFileSync(path.join(dir, 'facebook-grup-raw.json'), JSON.stringify({ n: out.length, citit: new Date().toISOString().slice(0, 10), postari: map.size, out }));
console.log('postari unice', map.size, 'de vanzare sub 250.000 €', out.length, 'cu link', out.filter(x => !x.u.endsWith('690/')).length);
