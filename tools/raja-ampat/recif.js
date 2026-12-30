// Scoate TOATE propozitiile despre reciful din fata pensiunii, pe fiecare pensiune.
//
// Nascuta din 2026-12-30. In aceeasi zi am gresit de doua ori in sens opus:
//   1. Am numarat cuvinte si am dat verdict pe numar. "Dugong Homestay" intra la
//      animale vazute in apa, iar laudele pentru apa limpede de pe o zona intreaga
//      veneau de fapt de la o singura pensiune.
//   2. Am trecut la citit, dar am citit primele cinci propozitii pe care mi le
//      scotea un slice(0,5), am vazut doua proaste si am scris ca reciful e
//      "saracacios". Citite toate 69: paisprezece spuneau ca e bun, opt ca nu e.
//
// De-aia unealta asta NU taie nimic si NU da verdict. Scoate fiecare propozitie,
// grupata pe pensiune, impartita in trei gramezi: despre reciful de acasa, despre
// iesirile cu barca, si despre curent. Verdictul il dau eu dupa ce le citesc pe toate.
//
// Folosire:
//   node tools/raja-ampat/recif.js kri
//   node tools/raja-ampat/recif.js mansuar
//   node tools/raja-ampat/recif.js kri --json fisier.json

const fs = require('fs');
const path = require('path');

// Sub atitea pareri nu se poate clasa nimic, dar nici nu se trece tacut peste.
const PRAG_TINERE = 15;

const CORPUS = 'tools/snapshots/raja-ampat-pareri-toate.json';
const PRETURI = 'tools/snapshots/raja-ampat-recif-2026-12-27.json';

// Insula fiecarei pensiuni, citita din titlul paginii ei de pe site-ul asociatiei
// ("... accommodation on Kri Island"), nu din etichetele snapshotului, care puneau
// Sawedi pe "South coast" si amestecau insulele. Verificat pe 2026-12-30.
// Ransiwor si Blacktip sint pe Pulau Ransiwor, Merpati pe Pulau Merpati - insule
// separate, nu Mansuar. Mambetron si Yenkoranu sint scoase de asociatie
// ("Homestay does not meet standards"), deci nu sint variante.
const INSULE = {
  kri: ['Bin Meos', 'Bongso', 'Brar', 'Byuk Beya', 'Delvin', 'Firdas',
        'Gibran Divers', 'Iko', 'Junior', 'Kri Guesthouse', 'Lukson',
        'Lumba Lumba', 'Mangkur Kodon', 'Moria', 'Turtle', 'Warahnus', 'Yenbuba'],
  mansuar: ['Dorey', 'Erens', 'Imuri', 'Moana', 'Napoleon Sawandarek',
            'Nyanderos', 'Nyandesner', 'Sawedi', 'Tanjung Mansuar'],
};

// Reciful de acasa: unde se intra in apa de pe plaja, fara barca si fara sa platesti.
const ACASA = /(house ?reef|home ?reef|housereef|reef (right )?in front|in front of the (homestay|bungalow|beach|hut)|off the (beach|jetty)|from the (beach|jetty)|right (out )?front|snorkel(ling|ing)? (right )?(in )?front)/i;
// Iesirile: ce se vede cu barca, la ore distanta. Nu se amesteca cu reciful de acasa.
const BARCA = /(trip|tour|excursion|boat ride|took us to|piaynemo|manta (point|ridge|sandy)|melissa|arborek|cape kri|day out)/i;
// Curentul: conteaza fiindca Mihai nu e inotator bun.
const CURENT = /\bcurrent/i;

function propozitii(text) {
  return (text || '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 12 && s.length < 260);
}

function main() {
  const insula = (process.argv[2] || '').toLowerCase();
  if (!INSULE[insula]) {
    console.error('Spune insula: kri sau mansuar.');
    process.exit(1);
  }
  const P = JSON.parse(fs.readFileSync(CORPUS, 'utf8'));
  const lista = Array.isArray(P) ? P : (P.pareri || P.toate || []);
  const pret = {};
  try {
    for (const x of JSON.parse(fs.readFileSync(PRETURI, 'utf8')).cazari) pret[x.nume] = x.euroPeNoapte;
  } catch (e) { /* preturile sint un plus, nu o conditie */ }

  const rezultat = [];
  for (const nume of INSULE[insula]) {
    const pareri = lista.filter(x => (x.cazare || '').toLowerCase().includes(nume.toLowerCase()));
    const cheiePret = Object.keys(pret).find(k => k.toLowerCase().includes(nume.toLowerCase()));
    const acasa = [], barca = [], curent = [];
    for (const p of pareri) {
      for (const s of propozitii(p.text)) {
        // O propozitie despre o iesire nu spune nimic despre reciful de acasa,
        // chiar daca pomeneste "reef". Asta e greseala din 30 decembrie.
        if (CURENT.test(s)) curent.push(s);
        if (ACASA.test(s) && !BARCA.test(s)) acasa.push(s);
        else if (BARCA.test(s)) barca.push(s);
      }
    }
    rezultat.push({
      nume, pareri: pareri.length, euroPeNoapte: pret[cheiePret] || null,
      acasa, barca, curent,
    });
  }

  const iJson = process.argv.indexOf('--json');
  if (iJson > -1 && process.argv[iJson + 1]) {
    fs.writeFileSync(process.argv[iJson + 1], JSON.stringify({ insula, citit: new Date().toISOString().slice(0, 10), cazari: rezultat }, null, 1));
    console.log('scris ' + process.argv[iJson + 1]);
  }

  for (const r of rezultat.sort((a, b) => b.pareri - a.pareri)) {
    console.log('');
    console.log('===== ' + r.nume + ' — ' + r.pareri + ' pareri, ' + (r.euroPeNoapte || '?') + ' EUR/noapte =====');
    console.log('  RECIFUL DE ACASA (' + r.acasa.length + ' propozitii, TOATE mai jos):');
    r.acasa.forEach((s, i) => console.log('   ' + String(i + 1).padStart(2) + '. ' + s));
    if (r.curent.length) {
      console.log('  CURENT (' + r.curent.length + '):');
      r.curent.forEach(s => console.log('    · ' + s));
    }
    console.log('  (iesiri cu barca: ' + r.barca.length + ' propozitii, lasate deoparte - nu spun nimic despre reciful de acasa)');
  }
  // Mihai, 2026-12-30: "poate unele pensiuni sunt mai noi si de asta au pareri mai
  // putine dar poate sunt mai faine". Avea dreptate: lasasem sase complet pe dinafara
  // fiindca n-aveau pareri in corpus, si una dintre ele (Moana) era o varianta buna.
  // Deci numarul mic de pareri nu mai e un motiv de tacere, e un motiv de citit.
  const tinere = rezultat.filter(r => r.pareri < PRAG_TINERE);
  if (tinere.length) {
    console.log('');
    console.log('===== PREA PUTINE PARERI CA SA FIE CLASATE: ' + tinere.map(r => r.nume + ' (' + r.pareri + ')').join(', '));
    console.log('  Putine pareri inseamna de obicei ca pensiunea e noua, nu ca e slaba.');
    console.log('  Pentru fiecare, inainte de orice verdict, citeste:');
    console.log('   1. pagina ei de pe stayrajaampat.com/accommodation/<nume>/ — de cind e pe site');
    console.log('      (prima "parere" e anuntul asociatiei, cu data) si daca are la Features');
    console.log('      eticheta "Good house reef". Eticheta e a asociatiei, deci nu depinde de');
    console.log('      citi oaspeti au scris.');
    console.log('   2. Booking, care are alte pareri decit asociatia: Moria avea acolo 28, nu 10,');
    console.log('      iar Nyanderos 4 desi pe site-ul asociatiei n-avea niciuna.');
    console.log('      ATENTIE: Booking vinde si pensiuni pe care asociatia le-a scos pentru ca');
    console.log('      nu indeplinesc standardele (Mambetron, Yenkoranu). Verifica pe asociatie.');
  }
}

main();
