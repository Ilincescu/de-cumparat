// Casa care e de fapt o parte dintr-o cladire: apartament la casa, etajul sau
// parterul unei vile, jumatate de casa. Mihai, 2026-11-22: "nu vreau ceva care
// sa aiba cladire comuna, la etaj; la pretul asta vreau sa fiu singur in curte".
// Doar la case: la apartamente, "la casa" e un plus.
//
// Un singur loc pentru regula, folosit de scan.js, surse-case.js si azi.js, ca
// la curea-ulei.js. Pe 22 nov a prins 22 din 434 de case din snapshoturi, intre
// ele locurile 2 si 3 din top: IDIp2T ("apartament 2 camere la casa") si IDHs2G
// ("etajul 1 al unei vile, cu intrare separata fata de parter"). "Pasul de la
// apartament la casa" (IDJ16E) e o casa intreaga, de aceea "de la" nu declanseaza.
// "La etaj sunt 2 camere" nu declanseaza: casele cu etaj sunt in regula.
// 2026-12-01: "In curte mai locuieste o familie" (OLX, Gusterita, strada Podului)
// e tot nu-singur-in-curte; intrase al treilea in top dupa ce topul a inceput sa
// citeasca si casele din OLX, Facebook si imobiliare.ro.
// 2026-12-23: "Casa 3 camere de tip Quadruplex" (imobiliare.ro, Arhitectilor,
// 172.000 EUR) urcase pe locul 3: patru locuinte in aceeasi cladire.

const CLADIRE_COMUNA = /(?<!de\s+la\s+)apartament\w*(?:\s+[^\s.,;:!?|]+){0,4}?\s+(?:la|[iî]n|[iî]ntr-o)\s+cas[aăe]|etaj(?:ul)?\s+(?:\d+\s+)?(?:al\s+)?(?:unei|de|din)\s+(?:cas|vil|imobil)|parter(?:ul)?\s+(?:al\s+)?(?:unei|de|din)\s+(?:cas|vil|imobil)|jum[aă]tate\s+(?:de|din)\s+(?:cas|vil|imobil)|parte\s+(?:de|din)\s+(?:cas|vil|imobil)|intrare\s+separat\w*\s+(?:fa[tț][aă]\s+de|de)\s+(?:parter|etaj)|bifamilial|quadruplex|cvadruplex|[iî]n\s+curte\s+(?:mai\s+)?locuie[sș]te|(?:mai\s+)?locuie[sș]te\s+(?:[iî]nc[aă]\s+)?(?:o\s+)?(?:familie|persoan[aă]|chiria[sș])\s+[iî]n\s+curte/i;

module.exports = { CLADIRE_COMUNA };
