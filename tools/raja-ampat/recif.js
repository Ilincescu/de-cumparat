// Scoate TOATE propozitiile despre reciful din fata pensiunii, pe fiecare pensiune.
//
// Nascuta din 2026-12-30. In aceeasi zi am gresit de doua ori in sens opus:
//   1. Am numarat cuvinte si am dat verdict pe numar. "Dugong Homestay" intra la
//      animale vazute in apa, iar laudele pentru apa limpede de pe o zona intreaga
//      veneau de fapt de la o singura pensiune.
//   2. Am trecut la citit, dar am citit primele cinci propozitii pe care mi le
//      scotea un slice(0,5), am vazut doua proaste si am scris ca reciful e
//      "saracacios", fara sa le fi citit pe celelalte.
//   3. Pagina aceea amesteca parerile a doua pensiuni. Acum citesc doar datele
//      facute de pareri-curate.js, care se ruleaza inainte.
// Numarul de propozitii gasite NU inseamna propozitii bune: prinde si hamacul de pe plaja.
//
// De-aia unealta asta NU taie nimic si NU da verdict. Scoate fiecare propozitie,
// grupata pe pensiune, impartita in trei gramezi: despre reciful de acasa, despre
// iesirile cu barca, si despre curent. Verdictul il dau eu dupa ce le citesc pe toate.
//
// Folosire:
//   node tools/raja-ampat/recif.js kri
//   node tools/raja-ampat/recif.js mansuar
//   node tools/raja-ampat/recif.js gam
//   node tools/raja-ampat/recif.js kri --json fisier.json

const fs = require('fs');

// Sub atitea pareri nu se poate clasa nimic, dar nici nu se trece tacut peste.
const PRAG_TINERE = 15;

// Facut de pareri-curate.js: fara copiile altei pensiuni si fara raspunsurile asociatiei.
const CORPUS = 'tools/snapshots/raja-ampat-pareri-curate-2026-12-30.json';

// Cite pensiuni are fiecare insula, citit pe 2026-12-30 din harta site-ului
// (accommodation-sitemap.xml, 159 de pagini) si insula fiecareia din pagina ei.
const PE_INSULA = {
  Gam: 30, Batanta: 19, Kri: 17, Pam: 13, Waigeo: 11, Arborek: 11, Fam: 10,
  Mansuar: 9, 'Yef Kabu': 9, Manyaifun: 5, Friwen: 4, Birie: 3,
  Ransiwor: 2, Piaynemo: 2, Pambemuk: 2, Kabui: 2, Yanggelo: 2,
  Ayau: 1, Boni: 1, Waisai: 1, 'Yefnabi Mkun': 1, Mutus: 1, Meos: 1, Dayan: 1, Merpati: 1,
};

// Reciful de acasa: unde se intra in apa de pe plaja, fara barca si fara sa platesti.
const ACASA = /(house ?reef|home ?reef|housereef|reef (right )?in front|in front of the (homestay|bungalow|beach|hut)|off the (beach|jetty)|from the (beach|jetty)|right (out )?front|snorkel(ling|ing)? (right )?(in )?front)/i;
// Iesirile: ce se vede cu barca, la ore distanta. Nu se amesteca cu reciful de acasa.
const BARCA = /(trip|tour|excursion|boat ride|took us to|piaynemo|manta (point|ridge|sandy)|melissa|arborek|cape kri|day out)/i;
// Curentul: conteaza fiindca Mihai nu e inotator bun.
const CURENT = /\bcurrents?\b(?! (water|prices?|electricity))/i;

function propozitii(text) {
  return (text || '').split(/(?<=[.!?])\s+/).map(s => s.trim()).filter(s => s.length > 12);
}

function main() {
  const insula = (process.argv[2] || '').toLowerCase();
  if (insula === 'insule') {
    for (const [i, n] of Object.entries(PE_INSULA)) console.log(String(n).padStart(3) + '  ' + i);
    console.log('---  ' + Object.values(PE_INSULA).reduce((a, b) => a + b, 0) + ' in total');
    return;
  }
  const cazari = JSON.parse(fs.readFileSync(CORPUS, 'utf8')).cazari.filter(c => c.insula === insula);
  if (!cazari.length) {
    console.error('Spune insula: kri, mansuar sau gam (sau "insule" pentru cite are fiecare).');
    process.exit(1);
  }
  const rezultat = cazari.map(c => {
    const acasa = [], barca = [], curent = [];
    for (const p of c.pareri) for (const s of propozitii(p.text)) {
      if (CURENT.test(s)) curent.push(s);
      if (ACASA.test(s) && !BARCA.test(s)) acasa.push(s);
      else if (BARCA.test(s)) barca.push(s);
    }
    const stele = c.pareri.map(p => p.stele).filter(Boolean);
    return { nume: c.nume, slug: c.slug, pareri: c.pareri.length, stele: stele.length ? +(stele.reduce((x, y) => x + y, 0) / stele.length).toFixed(1) : null,
      cuStele: stele.length, etichetaRecif: c.etichetaRecif, inchisa: c.inchisa, euroPeNoapte: c.euroPeNoapte, acasa, barca, curent };
  });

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
    console.log('   2. Booking, care are alte pareri decit asociatia: Moria avea acolo 28,');
    console.log('      iar Nyanderos 4 desi pe site-ul asociatiei n-avea niciuna.');
    console.log('      ATENTIE: Booking vinde si pensiuni pe care asociatia le-a scos pentru ca');
    console.log('      nu indeplinesc standardele (Mambetron). Verifica pe asociatie.');
  }
}

main();
