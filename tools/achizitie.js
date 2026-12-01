// Cat costa de fapt cumpararea: pret + comision + notar si intabulare.
// Un singur loc, folosit de azi.js (apartamente) si piata-case.js (casele din top).
//
// Mihai, 2026-12-01: casa din Turnisor de 180.000 € scrie "Comisionul tau la
// achizitie este 0%" si asta trebuie sa intre in pret. Regula veche nu prindea
// formularea, pentru ca intre "comision" si "0%" erau alte cuvinte.

// Comision cumparator 2% (agentia), notar si intabulare ~1,6%; vezi azi.js
const ACHIZITIE = { comision: 0.02, notar: 0.016 };

const FARA_COMISION = /(comision(ul)?\s*(pentru\s+cump[aă]r[aă]tor\s+este\s+)?(de\s*)?(0|zero)\s*%?|comision(ul)?\s+(t[aă]u\s+)?(la\s+achizi[tț]ie|cump[aă]r[aă]tor)\s*(este|:)?\s*(0|zero)\s*%|0\s*%\s*comision|f[aă]r[aă]\s+comision|scutit\w*\s+de\s+comision|nu\s+(percepem|se\s+percepe|perceput)\s+comision|nu\s+(pl[aă]tesc|ofer)\s+comision|nu\s+colaborez\s+cu\s+agen)(?![^.]{0,25}v[aâ]nz[aă]tor)/i;

const costTotal = (pret, fara) => Math.round(pret * (1 + ACHIZITIE.notar + (fara ? 0 : ACHIZITIE.comision)));

module.exports = { ACHIZITIE, FARA_COMISION, costTotal };
