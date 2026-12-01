// Casa la care se ajunge prin curtea altcuiva, sau prin a carei curte trec altii:
// servitute, drept de trecere, acces comun. Mihai, 2026-09-18 (Turnisor IDHAdu:
// "trebuie sa intri prin alta curte, complicat") si 2026-12-01 ("inca apare in
// top"). Casa a ramas in lista pentru ca regula exista doar in azi.js, doar pe
// cuvantul "servitute" si doar pe topul din azi.json; scan.js, surse-case.js si
// curata.js (care curata date.json, de unde vine pagina) n-o aveau. Un singur
// loc pentru regula, ca la cladire-comuna.js.
//
// Negatia din fata ("fara servituti", "nu are servitute", "liber de servituti")
// nu declanseaza: anunturile de teren o scriu des ca avantaj.
// Pe 2026-12-01 a prins 5 din 1464 de anunturi din snapshot: IDHAdu si IDJhzQ
// (aceeasi casa), IDHlFB, IDIzC5 (Turnisor) si IDGGUk (Centrul Istoric).

const SERVITUTE = /(?<!(?:f[aă]r[aă]|nu\s+(?:are|exist[aă]|prezint[aă]|au)|lips[aă]|liber[aă]?\s+de)[\s\w&;,-]{0,25})(?:servitut|drept(?:ul)?\s+de\s+trecere|trecere\s+prin\s+curtea|acces(?:ul)?\s+(?:se\s+face\s+)?prin\s+(?:curtea|casa)|acces\s+comun)/i;

module.exports = { SERVITUTE };
