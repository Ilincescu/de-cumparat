# de-cumparat: harta repo-ului (pentru Mihai si pentru Claude)

Repo-ul si pagina publicata (https://ilincescu.github.io/de-cumparat/, GitHub Pages din `main`)
tin cautarile si cumparaturile lui Mihai: case si apartamente in Sibiu, masini, biciclete,
excursii si alte lucruri de cumparat. Totul in romana.

## Citeste mai intai

1. **`REGULI.md`**: regulile proiectului, fiecare nascuta dintr-o greseala prinsa de Mihai.
   Contin si criteriile de cautare (sectiunea "Ce cauta Mihai"). Nu le reface din memorie.
2. Acest fisier, pentru unde se afla ce.

## Unde e ce

| Ce | Unde |
|---|---|
| Regulile, criteriile, hotararile lui Mihai cu data | `REGULI.md` |
| Pagina principala, paginile tematice | `index.html`, `casa-tiglari.html`, `berzelor.html`, `top-masini.html`, `weekend-nasi.html`, `primavara-2027.html`, `praga.html`, `black-friday.html`, `comparatie.html`, `istoric.html`, `poze.html` |
| Date publicate pe site | `date.json`, `masini.json`, `azi.json`, `dorinte.json`, `favorite.json`, `biciclete.json`, `arhiva.json`, `istoric-*.json` |
| Scripturi (scanare, publicare, verificare) | `tools/` |
| Instantanee de date brute, cu data in nume | `tools/snapshots/` |
| Ce a respins deja Mihai | `tools/respinse.json` |
| Docs pe subiecte (cumparaturi non-imobiliare etc.) | `docs/` |
| Skill-uri locale | `.claude/skills/` |

## Cum se lucreaza (pe scurt, detaliile sunt in REGULI.md)

- **Dovada inainte de afirmatie.** Pentru case: `node tools/verifica.js <ID>` inainte sa scriu ceva.
- **Update zilnic:** `node tools/update.js` (scaneaza, publica in `date.json`, face commit si push).
- **Livrare:** nimic nu e gata pana nu se vede publicat. Recitesc pagina publicata si arat valoarea noua.
- **Linkuri:** fiecare rand de tabel are linkul direct la anunt/produs, niciodata o pagina de cautare
  sau de categorie. Daca nu am link direct scriu "fara link direct".
- **Raspuns scurt, verdictul primul.**
- **Ce am cautat si nu am gasit scriu "-", nu inventez.**
- OLX da 403 la cereri directe (curl): se citeste cu Playwright.
- Din containerul cloud sunt blocate eMAG (captcha 511 / 410), imobiliare.ro si Kayak (403), iar Facebook cere login. Pentru ele nu inventez date: spun ca sunt blocat si cer rularea de pe laptopul lui Mihai (`tools/update-zilnic.ps1` completeaza ce nu merge din cloud; `node tools/update.js --doar-browser` sare ce a citit deja cloud-ul azi).

## Cum adaug o cercetare noua

1. Documentul ei in `docs/<subiect>.md`: cerinta lui Mihai, data cautarii, criteriile, ce s-a cautat,
   tabelul cu rezultate (cu linkuri directe), ce a ramas pe dinafara si de ce, starea ("nu s-a cumparat nimic").
2. Datele brute in `tools/snapshots/<subiect>-<data>.json`.
3. Daca scriptul se refoloseste, in `tools/<subiect>/` cu un comentariu care spune din ce problema s-a nascut
   (regula "aceeasi secventa a treia oara devine tool").
4. O linie in tabelul "Docs" de mai jos.

## Docs

| Subiect | Fisier | Stare |
|---|---|---|
| Mini PC pentru televizor 4K si server 24/7 (OLX) | `docs/mini-pc-tv-server.md` | cautat 2026-11-22, nimic cumparat |
| Mini PC N150/N100, 16 GB / 512 GB, in stoc pe eMAG | `docs/mini-pc-emag.md` | blocat de captcha din cloud, 0 rezultate; de rulat de pe laptop |
| Mașini: lungimi pe model (criteriul „cam cât un Duster”), cum se ordonează topul de 3, ce am investigat | `docs/masini-modele.md`, datele în `lungimi.js` | făcut 2026-12-11, lungimi neverificate pe paginile sursă |
| Toate anunțurile de case din Gușterița, centralizat (text întreg, caracteristici, poze) | datele: `tools/snapshots/gusterita-anunturi-2026-12-10.json`; de citit: `docs/gusterita-case.md` (local, nu e în git) | strâns 2026-12-10, se reface cu `node tools/gusterita/anunturi.js` |
