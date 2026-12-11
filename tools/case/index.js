// Reface docs/case/index.md: toate casele cercetate, intr-un singur loc.
//
//   node tools/case/index.js
//
// De ce exista. Ce aflam despre o casa era imprastiat: in textul paginilor, in
// favorite.json, in tools/respinse.json si in memorii pe care unele sesiuni nu
// le vad. Mihai (2026-12-11): "sa salvezi standardizat informatiile despre case
// ... sa fie ca un istoric despre toate informatiile ce ai investigat".
// Fisele sunt in docs/case/ (formatul in README.md). Indexul le adauga si casele
// respinse sau cu note care n-au inca fisa, ca nimic cercetat sa nu lipseasca.

const fs = require('fs');
const path = require('path');

const RADACINA = path.join(__dirname, '..', '..');
const DOSAR = path.join(RADACINA, 'docs', 'case');
const citeste = f => JSON.parse(fs.readFileSync(path.join(RADACINA, f), 'utf8'));
const idDin = u => ((String(u).match(/-(ID[A-Za-z0-9]+)(?:\.html)?(?:[?#].*)?$/) || [])[1]) || null;

// Linkul direct dupa ID, din tot ce am salvat vreodata.
const linkuri = new Map();
const adauga = u => { const id = idDin(u); if (id && !linkuri.has(id)) linkuri.set(id, u); };
Object.values(citeste('arhiva.json').anunturi).forEach(a => adauga(a.u));
citeste('date.json').anunturi.forEach(o => adauga(o.u));
fs.readdirSync(path.join(RADACINA, 'tools', 'snapshots')).filter(f => /^storia-\d{4}/.test(f)).sort().reverse()
  .forEach(f => citeste(path.join('tools', 'snapshots', f)).forEach(x => adauga(x.url)));

const fise = fs.readdirSync(DOSAR).filter(f => f.endsWith('.md') && f !== 'README.md' && f !== 'index.md').map(f => {
  const t = fs.readFileSync(path.join(DOSAR, f), 'utf8');
  const camp = n => ((t.match(new RegExp('\\*\\*' + n + ':\\*\\*\\s*(.+)')) || [])[1] || '-').trim();
  return {
    f, text: t,
    titlu: ((t.match(/^# (.+)$/m) || [])[1] || f).trim(),
    stare: camp('Stare'),
    actualizat: camp('Actualizat'),
  };
}).sort((a, b) => b.actualizat.localeCompare(a.actualizat) || a.titlu.localeCompare(b.titlu));
const inFise = id => fise.some(x => x.text.includes(id));

const celula = s => String(s || '-').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
const r = [];
r.push('# Casele cercetate', '');
r.push(`Refăcut cu \`node tools/case/index.js\` pe ${new Date().toISOString().slice(0, 10)}. Formatul fișelor: [README.md](README.md).`, '');

r.push('## Fișe', '', '| Casa | Stare | Actualizat |', '|---|---|---|');
fise.forEach(x => r.push(`| [${celula(x.titlu)}](${x.f}) | ${celula(x.stare)} | ${x.actualizat} |`));

const respinse = citeste('tools/respinse.json').case.filter(c => !inFise(c.id));
r.push('', '## Respinse, fără fișă încă', '', 'Din `tools/respinse.json`. Când una revine în discuție, primește fișă.', '',
  '| Casa | Preț | De ce |', '|---|---|---|');
respinse.forEach(c => {
  const u = linkuri.get(c.id);
  r.push(`| ${u ? `[${celula(c.ce)}](${u})` : celula(c.ce) + ' (fără link direct)'} | ${c.pret ? c.pret.toLocaleString('ro-RO') + ' €' : '-'} | ${celula(c.motiv)} |`);
});

const note = Object.entries(citeste('favorite.json').anunturi || {})
  .filter(([u, v]) => (v.note || []).length && !inFise(idDin(u) || u));
r.push('', '## Cu note în favorite.json, fără fișă încă', '', '| Anunț | Ultima notă |', '|---|---|');
note.forEach(([u, v]) => {
  const ultima = v.note.map(n => n.d).sort().pop();
  r.push(`| ${u} | ${ultima || '-'} |`);
});

fs.writeFileSync(path.join(DOSAR, 'index.md'), r.join('\n') + '\n');

// Cifrele aflate din acte sau de la agent trebuie sa ajunga si in top. Casa de
// 77 mp a stat pe locul 1 cu cifrele din anunt, desi fisa ei le corectase (2026-12-11).
const corectii = new Map(citeste('tools/corectii.json').case.map(c => [c.id, c]));
let lipsa = 0;
fise.forEach(x => {
  const camp = (x.text.match(/\*\*Corecții pentru top:\*\*\s*(.+)/) || [])[1] || '-';
  for (const m of camp.matchAll(/(ID[A-Za-z0-9]+):\s*([^;]+)/g)) {
    const c = corectii.get(m[1]);
    for (const [, k, v] of m[2].matchAll(/(mpu|teren|curte)\s+(\d+)/g)) {
      if (!c || Number(c[k]) !== Number(v)) {
        lipsa++;
        console.log(`!!! ${x.f}: ${m[1]} ${k} ${v} lipseste din tools/corectii.json (acolo: ${c ? c[k] : 'nimic'}). Adaug-o si ruleaza node tools/azi.js --scrie`);
      }
    }
  }
});
if (lipsa) process.exitCode = 1;
console.log(`docs/case/index.md: ${fise.length} fișe, ${respinse.length} respinse fără fișă, ${note.length} cu note fără fișă`);
