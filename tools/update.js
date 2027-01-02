// Un singur "update": cauta, publica in date.json si urca pe site.
//
//   node tools/update.js
//
// Pana acum pasii erau separati si se opreau la jumatate: scanarea scria un
// snapshot, publicarea trebuia ceruta separat, iar commit-ul si push-ul erau
// de mana. De aici venea intrebarea "de ce nu apare pe site" - gasisem
// anuntul, dar nu ajunsese nicaieri.
//
// Pasii, in ordine:
//   1. scan.js storia    - case si apartamente din oras, cu fisa tehnica
//   2. scan.js masini    - Autovit, fara browser
//   3. scan.js linkuri   - marcheaza anunturile sterse de pe site
//   4. publica.js        - scoate mortii, adauga noii in date.json
//   5. azi.js            - ce a aparut de ieri, trei case si trei masini
//   6. git commit + push - publica pe GitHub Pages
//
// Bicicletele raman pe Playwright: OLX da 403 la cereri directe.

const { execFileSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const RADACINA = path.join(__dirname, '..');
const AZI = new Date().toISOString().slice(0, 10);
// Mihai, 2026-11-22: dimineata ruleaza sarcina din cloud, care citeste Storia,
// Autovit, publi24, agentiile, licitatiile si OLX. Din cloud imobiliare.ro da
// 403 si Facebook cere login, asa ca laptopul le completeaza cand e pornit. Cu
// --doar-browser sare ce a citit cloud-ul deja azi si publica ce a adus browserul.
const DOAR_BROWSER = process.argv.includes('--doar-browser');

// Ce n-a mers azi ramane scris in tools/ultima-rulare.json; update-zilnic.ps1
// reia rularea mai tarziu in aceeasi zi pana nu mai lipseste nimic (Mihai,
// 2026-10-27: "sa nu uiti sa mai citesti daca nu ai apucat cand trebuia").
const ESUATE = [];
function ruleaza(comanda, argumente, optional = false) {
  console.log(`\n=== ${comanda} ${argumente.join(' ')} ===`);
  try {
    const iesire = execFileSync(comanda, argumente, { cwd: RADACINA, encoding: 'utf8', stdio: 'pipe' });
    process.stdout.write(iesire);
    // Storia da 403 fara sa iasa cu eroare: scanarea scrie doar ca s-a oprit
    if (/\b403\b/.test(iesire) && /storia/i.test(argumente.join(' '))) ESUATE.push(argumente.join(' ') + ' (403)');
    return iesire;
  } catch (e) {
    process.stdout.write(e.stdout || '');
    process.stderr.write(e.stderr || '');
    ESUATE.push(argumente.join(' '));
    if (!optional) { scrieStare(); throw new Error(`${comanda} ${argumente.join(' ')} a esuat`); }
    console.log('(pas optional, continui)');
    return '';
  }
}

// Sursele din browser (prompt-zilnic.txt a-g) conteaza doar daca fisierul e de azi
const DIN_BROWSER = ['olx-raw.json', 'imobiliare-raw.json', 'facebook-raw.json', 'olx-chirii.json', 'imobiliare-chirii.json', 'facebook-chirii.json',
  // Grupul de case de pe Facebook (pasul g), cerut de Mihai pe 2026-12-26:
  // "salveaza si locul asta de cautat". Cere cont, deci il aduce laptopul.
  'facebook-grup-raw.json',
  // Cursierele de pe OLX (pasul h). OLX raspunde "Houston, avem o problema" la
  // listare pentru orice cerere fara browser, desi paginile de anunt se citesc.
  'biciclete-raw.json'];
function scrieStare() {
  const dir = path.join(RADACINA, 'tools', 'externe');
  const lipsa = DIN_BROWSER.filter(f => {
    const c = path.join(dir, f);
    return !fs.existsSync(c) || fs.statSync(c).mtime.toISOString().slice(0, 10) !== AZI;
  });
  const t = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString();
  fs.writeFileSync(path.join(RADACINA, 'tools', 'ultima-rulare.json'), JSON.stringify({
    data: t.slice(0, 10), ora: t.slice(11, 16), esuate: ESUATE, lipsa_browser: lipsa,
  }, null, 1) + '\n');
  if (ESUATE.length || lipsa.length) console.log(`\nDE RELUAT: ${[...ESUATE, ...lipsa].join(', ')}`);
}

function numara() {
  const d = JSON.parse(fs.readFileSync(path.join(RADACINA, 'date.json'), 'utf8'));
  const m = JSON.parse(fs.readFileSync(path.join(RADACINA, 'masini.json'), 'utf8'));
  const b = JSON.parse(fs.readFileSync(path.join(RADACINA, 'biciclete.json'), 'utf8'));
  return {
    case_: d.anunturi.filter(o => o.k === 'casa').length,
    ap: d.anunturi.filter(o => o.k === 'ap').length,
    masini: m.masini.length,
    biciclete: b.biciclete.length,
  };
}

(async () => {
  const inainte = numara();

  // Fara niciun fisier de browser de azi, --doar-browser n-are ce publica, iar
  // chirii-externe.js ar reface snapshot-ul de chirii fara chiriile OLX aduse de
  // cloud (2026-12-07: Playwright blocat, 69 de chirii OLX scoase din clasament).
  if (DOAR_BROWSER && DIN_BROWSER.every(f => {
    const c = path.join(RADACINA, 'tools', 'externe', f);
    return !fs.existsSync(c) || fs.statSync(c).mtime.toISOString().slice(0, 10) !== AZI;
  })) {
    console.log('--doar-browser: niciun fisier din browser de azi, nu public nimic.');
    scrieStare();
    return;
  }

  if (!DOAR_BROWSER) {
    // Optional: cand Storia da 403 (dupa multe cereri), restul surselor tot se publica.
    ruleaza('node', ['tools/scan.js', 'storia'], true);
    ruleaza('node', ['tools/scan.js', 'masini'], true);
    ruleaza('node', ['tools/masini-avariate.js', '--scrie'], true);
    // Cutia, tipul de hibrid, bateria si autonomia pe electric (doar masinile noi)
    ruleaza('node', ['tools/hibride.js', '--scrie'], true);
    // Masinile din dorinta, peste buget, pentru top-masini.html (Mihai, 2026-11-22)
    ruleaza('node', ['tools/dorinte.js', '--scrie'], true);
    // Case din alte surse: publi24, lajumate/homezz, agentiile si licitatiile, fara
    // browser, plus ce a scos browserul azi din OLX, imobiliare.ro si Facebook in
    // tools/externe/*-raw.json (vezi prompt-zilnic.txt).
    ruleaza('node', ['tools/surse-case.js', 'zilnic', '--scrie'], true);
  }
  const externe = path.join(RADACINA, 'tools', 'externe');
  if (fs.existsSync(externe)) fs.readdirSync(externe)
    .filter(f => f.endsWith('-raw.json') && fs.statSync(path.join(externe, f)).mtime.toISOString().slice(0, 10) === AZI)
    .forEach(f => ruleaza('node', ['tools/surse-case.js', 'fisier', path.join('tools', 'externe', f), '--scrie'], true));
  // Chiriile Storia una cate una: azi.js estimeaza chiria din ele (~12 cereri de cautare)
  if (!DOAR_BROWSER) ruleaza('node', ['tools/chirii.js'], true);
  // Si chiriile de pe Publi24, lajumate, plus OLX/imobiliare/Facebook scoase azi cu browserul
  ruleaza('node', ['tools/chirii-externe.js'], true);
  // Cat de repede dispar chiriile, pe marimi: masura cererii (tools/urmarire-chirii.js)
  ruleaza('node', ['tools/urmarire-chirii.js'], true);
  // Inainte de clasament, nu dupa: altfel ajunge in el un anunt deja sters.
  if (!DOAR_BROWSER) ruleaza('node', ['tools/scan.js', 'linkuri', '--scrie'], true);
  // Bicicletele aveau date din 16 octombrie cand Mihai a intrebat, pe 2 ianuarie,
  // de ce par moarte anunturile: nimic nu le mai cauta, fiindca aici erau doar
  // numarate. Scriptul isi verifica singur anunturile vechi pe paginile lor, deci
  // se cheama in fiecare zi, si cand browserul n-a apucat sa aduca lista noua.
  ruleaza('node', ['tools/biciclete.js', '--scrie'], true);
  ruleaza('node', ['tools/publica.js', '--scrie']);
  ruleaza('node', ['tools/curata.js', '--scrie']);
  ruleaza('node', ['tools/marcheaza-dubluri.js', '--scrie']);
  // Ce stim din acte sau de la agent peste cifrele din anunt (tools/corectii.json), inainte de pretul pe mp
  ruleaza('node', ['tools/aplica-corectii.js', '--scrie']);
  // Cost pe mp utili si pretul fata de piata, pentru cardurile din top (dupa dubluri: nu le numara)
  ruleaza('node', ['tools/piata-case.js', '--scrie'], true);
  ruleaza('node', ['tools/oferte-tari.js', '--scrie']);
  ruleaza('node', ['tools/istoric.js'], true);
  ruleaza('node', ['tools/azi.js', '--scrie'], true);
  // Dupa azi.js: pozele se pastreaza pentru topul de azi (istoric.html)
  ruleaza('node', ['tools/arhiva.js'], true);

  const dupa = numara();
  scrieStare();
  const schimbari = ruleaza('git', ['status', '--porcelain']);
  if (!schimbari.trim()) {
    console.log('\nnimic de publicat, site-ul e deja la zi');
    return;
  }

  // "Update <azi>" e semnul pe care update-zilnic.ps1 il cauta ca sa stie ca
  // rularea completa (din cloud) s-a facut; completarea are alt titlu.
  const mesaj = `${DOAR_BROWSER ? `Completare ${AZI} de pe laptop (imobiliare.ro, Facebook)` : `Update ${AZI}`}: ${dupa.case_} case, ${dupa.ap} apartamente, `
    + `${dupa.masini} masini, ${dupa.biciclete} biciclete\n\n`
    + `Fata de rularea anterioara: case ${inainte.case_} -> ${dupa.case_}, `
    + `apartamente ${inainte.ap} -> ${dupa.ap}.\n\n`
    + 'Co-Authored-By: Claude Opus 5 (1M context) <noreply@anthropic.com>';

  ruleaza('git', ['add', 'date.json', 'masini.json', 'dorinte.json', 'biciclete.json', 'istoric-preturi.json', 'azi.json', 'tools/snapshots', 'tools/cautari.json', 'tools/chirii-urmarite.json', 'tools/storia-build.json', 'arhiva.json', 'arhiva']);
  ruleaza('git', ['commit', '-q', '-m', mesaj]);
  // Credential Manager n-are contul personal si asteapta un login pe care
  // nimeni nu-l vede; push-ul statea pana la timeout. Tokenul il are gh.
  process.env.GIT_TERMINAL_PROMPT = '0';
  process.env.GCM_INTERACTIVE = 'never';
  const gh = ['-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential'];
  // Pe 28 decembrie raportul de pe site a ramas doua zile la cel din 26: scanarea
  // rulase in fiecare zi, dar push-ul era respins fiindca intre timp main primise
  // doua commituri dintr-o alta sesiune, iar aici se impingea direct HEAD:main.
  // Esecul se vedea doar in tools/ultima-rulare.json, la "esuate". Deci aduc intai
  // ce e nou pe main si ma pun peste; daca rebase-ul da conflict, il las asa si
  // spun, nu fortez nimic peste munca altcuiva.
  // ruleaza() intoarce '' si la reusita cu -q, si la esec cand e optional, deci
  // esecul se vede numai dupa ce a crescut ESUATE.
  const inainteDeRebase = ESUATE.length;
  ruleaza('git', [...gh, 'fetch', '-q', 'origin', 'main'], true);
  ruleaza('git', ['rebase', '-q', 'origin/main'], true);
  if (ESUATE.length > inainteDeRebase) {
    ruleaza('git', ['rebase', '--abort'], true);
    console.log('\nNu am putut pune munca de azi peste ce e pe main: fetch sau rebase a esuat.');
    console.log('Commitul e facut local, dar NU e publicat. Rezolva si da push.');
  } else {
    ruleaza('git', [...gh, 'push', '-q', 'origin', 'HEAD:main']);
  }

  console.log('\n=== gata ===');
  console.log(`case ${inainte.case_} -> ${dupa.case_}, apartamente ${inainte.ap} -> ${dupa.ap}, `
    + `masini ${dupa.masini}, biciclete ${dupa.biciclete}`);
  console.log('https://ilincescu.github.io/de-cumparat/');
  console.log('GitHub Pages are nevoie de aproximativ un minut ca sa reconstruiasca pagina.');
})().catch(e => { console.error('\nEROARE:', e.message); process.exit(1); });
