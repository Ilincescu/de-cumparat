# Raport 22 dec 2026

**Reluare de pe laptop, cu pasii din browser.** Iesire prin Digi (AS8708, VPN oprit). imobiliare.ro a ramas necitit a treia zi la rand.

**Din browser:**
- OLX case: 16 anunturi OLX (ca ieri), toate cu descriere si parametri.
- OLX chirii 2 camere: 85 de anunturi (68 cu mp scris; ieri 91). Prima incercare s-a oprit la 21: OLX a intors o data pagina 6 fara niciun card, desi pagina 7 avea 39. Refacut cu reincercare; regula e acum in `tools/prompt-zilnic.txt`.
- Facebook case (cu cont): 37 de anunturi cu casa in titlu si cont din Sibiu, toate 37 cu descriere.
- Facebook chirii: 101 anunturi din Sibiu, toate cu descriere.

**Ce a picat:**
- imobiliare.ro: Cloudflare 403 de la prima cerere, la chirii si la case, si din node. Chrome-ul lui Mihai (Playwriter) n-a avut permisiune nici azi. `imobiliare-raw.json` si `imobiliare-chirii.json` raman in `lipsa_browser`.
- Push-ul din `update.js` a fost respins: pe `main` erau deja paginile excursiei de azi. Rebase fara conflicte, apoi push manual.

**Liste:** case 467 -> 470, apartamente 500 -> 504, masini 1.542, biciclete 25.

**Top case (neschimbat fata de ieri):**
1. Gusterita, langa Oltetului, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
2. Lazaret, 80 mp, teren 320 mp, 170.000 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-lazaret-3-camere-275493759. **Pozele tot NU sunt vazute** (a treia zi): imobiliare.ro da 403 in browser si din node, iar in `arhiva/poze/` nu e nimic pentru ea. Se poate vedea doar din Chrome-ul lui Mihai.
3. Turnisor, 240 mp, teren 350 mp, 200.000 € - https://www.storia.ro/ro/oferta/cas-5-camere-de-vnzare-sibiu-turnior-240-mp-IDIcCf (13 poze vazute ieri; pata mica maronie in poza 07, de intrebat la vizionare).

**Top apartamente:**
1. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
2. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J
3. **Nou:** Terezian, 56 mp, 85.000 €, an 1980, caramida, MAAC, pe piata din 10 dec - https://www.storia.ro/ro/oferta/apartament-2-camere-decomandat-de-vnzare-sibiu-terezian-56-mp-IDJure. **5 poze din 5 vazute:** camera de zi cu balcon inchis (01), dormitor separat (02), bucatarie cu geam (03), baie cu cabina de dus (04), hol (05). Doua camere de locuit, fara igrasie, fara scara interioara, fara dezumidificator. Nu are releveu in poze.

Ieri pe locul 2 era Tiglari, etaj 2, 32 mp, 60.000 € (IDJxxt); azi nu mai e in primele trei, desi anuntul e tot in `date.json`. Motivul nu l-am cautat.

**Top masini (neschimbat):** MG ZS 2024, 67.900 km, 12.900 € (Ploiesti); MG HS 2024, 58.000 km, 15.499 € (Satu Mare); Mitsubishi ASX 2023, 26.223 km, 16.251 € (Pitesti).

**Respins azi:** nimic.
