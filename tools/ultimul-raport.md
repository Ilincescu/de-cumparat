# Raport 21 dec 2026

**Reluare completa de pe laptop, cu pasii din browser.** Iesire prin Digi (AS8708, VPN oprit). Rularea de ieri n-a citit imobiliare.ro; azi nici.

**Surse citite:** Storia (1.263 de anunturi, 226 potrivite), Autovit (2.607, 401 potrivite), lajumate/homezz, agentiile, licitatiile si ANAF. Din browser:
- OLX case: 16 anunturi OLX, toate cu descriere si parametri.
- OLX chirii 2 camere: 91 de anunturi (73 cu mp scris).
- Facebook case (cu cont): 1.081 de carduri; dupa ce s-a terminat Sibiul, lista a trecut la toata tara. Pastrate 64 de anunturi din Sibiu si comunele din jur, toate 64 cu descriere.
- Facebook chirii: 9 anunturi din Sibiu, toate cu descriere.

**Ce a picat:**
- imobiliare.ro: Cloudflare 403 de la prima cerere, la chirii si pe pagina principala (a doua zi la rand). Incercarea prin Chrome-ul lui Mihai (Playwriter) n-a avut permisiune in sesiunea asta. `imobiliare-raw.json` si `imobiliare-chirii.json` raman in `lipsa_browser`.
- publi24: romimo.ro da tot 403. Ultima citire reusita ramane 10 dec.

**Liste:** case 467, apartamente 500 (ieri 506), masini 1.528, biciclete 25.

**Top case:**
1. Gusterita, langa Oltetului, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG (are fisa in docs/case).
2. Lazaret, 80 mp, teren 320 mp, 170.000 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-lazaret-3-camere-275493759. **Pozele NU sunt vazute:** imobiliare.ro da 403 si in browser si din node, iar in `arhiva/poze/` nu e nimic pentru ea. Pe Storia nu am gasit acelasi anunt (singura casa din Lazaret cu teren 320 mp de acolo are 110 mp si 185.000 €, IDFLM6). Era in top si ieri, tot neverificata.
3. Turnisor, 240 mp, teren 350 mp, 200.000 € - https://www.storia.ro/ro/oferta/cas-5-camere-de-vnzare-sibiu-turnior-240-mp-IDIcCf (noua in top; agentia MAAC, pe piata din 13 aug, modificata pe 17 dec). **13 poze vazute:** fara igrasie vizibila, fara subsol in poze. Fisa scrie "de renovat" si anul 2010. Casa e mare (240 mp, mult peste banda de 70-100 mp), cu o aripa lipita, o singura usa de intrare (pozele 01-02). Calorifere in pozele 07, 11-13. Curte betonata in fata, iarba si pomi in spate (pozele 03-04, 06). In poza 07 (camera de la etaj) e o pata mica maronie jos, langa podea, pe peretele din stanga: de intrebat la vizionare.

Ieri pe locul 2 era casa din Gusterita de 222.900 € (IDJkQo, aceeasi cu Celibidache 4); azi nu mai e in primele trei, desi anuntul e tot in `date.json`.

**Top apartamente (neschimbat, toate trei vazute in poze pe 18 dec):**
1. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
2. Tiglari, etaj 2, 32 mp, 60.000 €, comision 0 - https://www.storia.ro/ro/oferta/apartament-2-camere-de-vanzare-etaj-2-tiglari-sibiu-comision-0-IDJxxt
3. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J

**Top masini:** MG ZS 2024, 67.900 km, 12.900 € (Ploiesti); MG HS 2024, 58.000 km, 15.499 € (Satu Mare); Mitsubishi ASX 2023, 26.223 km, 16.251 € (Pitesti).

**Respins azi:** nimic.
