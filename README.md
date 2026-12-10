# de-cumparat

Site: https://ilincescu.github.io/de-cumparat/ (GitHub Pages din `main`).
Lista de cumpărături a lui Mihai și Raluca: ce se caută, ce s-a găsit, ce s-a respins și de ce.
Ghidul pentru Claude: `CLAUDE.md`. Regulile: `REGULI.md`.

## Pagini
| Pagină | Ce e |
|---|---|
| `index.html` | Casă, apartament, mașină, bicicletă (pagina principală) |
| `comparatie.html`, `berzelor.html`, `casa-tiglari.html`, `poze.html` | Case și apartamente analizate |
| `top-masini.html` | Top mașini (`masini.json`, `dorinte.json`) |
| `istoric.html` | Istoric anunțuri (`istoric*.json`) |
| `black-friday.html`, `primavara-2027.html`, `praga.html`, `weekend-nasi.html` | Excursii și cumpărături punctuale |

## Date
`date.json` (anunțurile de pe site), `favorite.json`, `masini.json`, `dorinte.json`, `biciclete.json`,
`azi.json`, `istoric-*.json`, `arhiva/`, `tools/cautari.json` (ce a citit fiecare sursă și când).

## Tools (`tools/`)
- `update.js`: caută, publică în `date.json` și urcă pe site. Rulează zilnic.
- `scan.js`, `publica.js`, `azi.js`: scanare, publicare, raportul zilei.
- `verifica.js <ID>`: poarta de verificare a unei case, înainte de orice afirmație despre ea.
- `stampila.js`: pune ora ultimei actualizări pe o pagină.
- Restul: vezi comentariul de la începutul fiecărui fișier. Spune din ce problemă s-a născut.

## Docs (`docs/`)
- `docs/mini-pc.md`: căutarea de mini PC N150/N100, starea ei și ce a blocat-o.

## De știut
Sesiunile Claude din cloud sunt blocate de eMAG, imobiliare.ro și Kayak. Pentru ele se rulează de pe laptopul lui Mihai.
