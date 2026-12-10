# Mini PC Intel N150/N100: căutare pe eMAG

**Stare (2026-12-10): nerezolvată. N-am date, doar blocajul.**

## Cerere
Mini PC-uri cu Intel N150 sau N100, 16 GB RAM, SSD de cel puțin 512 GB, **în stoc acum**, pe eMAG.ro.
Top 8 după preț. Pentru fiecare:
- titlul exact, prețul în lei, vânzătorul (eMAG sau marketplace), nota și numărul de recenzii
- Windows inclus, câte porturi HDMI și ce versiune (4K@60Hz?), fără ventilator, Wi-Fi 6, port Ethernet
- Auto Power On (pornire la revenirea curentului) sau Wake-on-LAN, dacă pagina produsului le pomenește
- linkul **direct** al produsului (REGULI.md, regula 6: nu pagina de căutare)

Pagini de căutare:
- https://www.emag.ro/search/mini+pc+n150
- https://www.emag.ro/search/mini+pc+intel+n100

## Ce s-a încercat (2026-11-22, container cloud)
- curl cu User-Agent de browser: HTTP 511 și pagină „eMAG Captcha” (AWS WAF)
- Playwright, Chromium, ro-RO: HTTP 410, 0 produse
- Captcha-ul nu a fost ocolit și nu s-a inventat nimic.

## Cum se continuă
1. Rulat de pe laptopul lui Mihai (IP de acasă), într-o sesiune Claude Code locală cu Playwright, în acest repo.
2. Sau Mihai lipește linkurile sau textul paginilor de produs, iar Claude face tabelul.
3. Sau se verifică alte magazine (PC Garage, Altex, Amazon.de).

Când există rezultate, se adaugă aici tabelul cu data citirii. Prețurile și stocul se schimbă, deci data e obligatorie.

Vezi si `docs/mini-pc-tv-server.md`: cercetarea pe OLX (2026-11-22), cu alte criterii (TV si server, pana la 1.200 lei).
