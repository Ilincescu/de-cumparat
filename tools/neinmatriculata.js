// Masina adusa din strainatate si inca neinmatriculata in Romania: pretul din anunt
// nu include RAR (identificare + omologare), certificatul, placutele, inspectia
// tehnica si traducerea actelor. Un Dacia Sandero Stepway din 2020 aparea cu 29%
// sub piata, iar in descriere scria "Adusa azi numere Valabile" (Mihai, 2026-12-01).
//
// Un singur loc pentru regula, folosit de masini-avariate.js (pe descrierea
// anuntului). Costul in euro e in calitate.js (COST_INM), ca pagina sa-l adune la pret.
//
// Autovit nu are un camp pentru asta ("Data primei inmatriculari" vine criptata in
// pagina), deci singura sursa e textul vanzatorului.

const NEINMATRICULATA = [
  /\bne\s?inmatricul/,
  /\bnu\s+(e|este|a\s+fost)\s+inmatricul/,
  // "numere provizorii" singure nu conteaza: dealerii le scriu ca serviciu la cerere,
  // si la unele (Dacia Dokker ID7HR25b) RAR si CIV sunt deja in pret.
  /\bnumere\s+(de\s+)?(germania|germane|german|valabile|export|olanda|belgia|franta|italia|elvetia|suedia|danemarca|austria)/,
  /\bplac(a|ute|i)\s+(de\s+)?(germania|germane)/,
  /\bnu\s+s-?au\s+scos\s+numere/,
  /\bradiat[aă]\s+din\s+\w+\s+pentru\s+romania/,
  /\b(recent|proaspat|abia|tocmai|de\s+curand)\s+adus[aă]\b/,
  /\badus[aă]\s+(azi|recent|proaspat|de\s+curand|in\s+tara)\b/,
];
// Daca vanzatorul spune ca e deja pe numere romanesti, nu e cazul.
// "Costuri extra (doar in cazul masinilor neinmatriculate)" e textul dealerului pentru alte masini.
const CAZ_GENERAL = /\bin\s+cazul\s+(masinilor|autovehiculelor|autoturismelor|vehiculelor)\s+ne\s?inmatricul\w*/g;
const DEJA_IN_RO = /\binmatricul\w*\s+(in\s+|la\s+|pe\s+)?(ro\b|romania)|\bnumere\s+(de\s+)?(ro\b|romania|romanesti)|\btaxe\s+(platite|achitate)|\binmatricul\w*\s+(inclus|gratuit|pe\s+noi|cu\s+noi)/;

function normalizeaza(t) {
  return t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

// Intoarce fraza care a declansat regula, sau false.
function neinmatriculata(descriere) {
  const t = normalizeaza(descriere || '').replace(CAZ_GENERAL, ' ');
  if (DEJA_IN_RO.test(t)) return false;
  for (const re of NEINMATRICULATA) {
    const m = t.match(re);
    if (m) return m[0].trim();
  }
  return false;
}

module.exports = { neinmatriculata };
