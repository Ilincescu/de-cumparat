# Raport 23 dec 2026

**Reluare de pe laptop, cu toti pasii din browser.** Iesire prin Digi (AS8708). Toate cele 6 fisiere din browser sunt de azi; imobiliare.ro a mers din nou, dupa trei zile blocat.

**Din browser:**
- imobiliare.ro chirii 2 camere: 610 anunturi (cat scrie in titlul paginii), 3 fara pret, 1 fara mp. Un anunt are pretul 88.000 €: e o vanzare pusa la chirii.
- imobiliare.ro case: toate cele 25 de pagini, 728 de anunturi (cat scrie in titlu), 274 pana in 250.000 €. Deschiderile anunturilor au dat 403 de la prima cerere (dupa 21 + 25 de pagini), deci au ramas doar cardurile.
- OLX case: 15 anunturi OLX, toate cu descriere si parametri.
- OLX chirii 2 camere: 86 de anunturi (71 cu mp scris); pagina 19 a fost iar pagina 1.
- Facebook case (cu cont): 54 de anunturi din Sibiu, toate cu descriere. Derularea aducea si anunturi din toata tara (727 de carduri), pastrate doar cele din Sibiu.
- Facebook chirii: 96 de anunturi din Sibiu, toate cu descriere (91 luate de ieri, 5 noi citite azi).

**Liste:** case 470 -> 474 dupa scanare, apoi 383 active dupa curatenie; apartamente 504 -> 505; masini 1.559; biciclete 25.

**Curatenie (anunturi moarte pe care verificarea nu le prindea):**
- imobiliare.ro: 73 de case din `date.json` lipseau din lista completa de azi. Multe erau aceeasi casa republicata cu link nou. Scoase. De acum `surse-case.js` le scoate singur cand fisierul din browser e marcat `complet: true` si are `toate` (lista tuturor linkurilor).
- MAAC: pagina unui anunt vandut raspunde 200 si scrie doar „Această proprietate nu mai este activă”. Erau 5 din 29. `scan.js linkuri` citeste acum textul la MAAC.
- lajumate: un anunt dezactivat trimite la `/anunt-dezactivat/` (307). `scan.js linkuri` il trateaza acum ca sters.
- imobiliare.ro: suprafata utila intrata pe vremuri din titlu (curtea sau terenul) se ia acum din cardul zilei.
- `cladire-comuna.js` prinde acum si „quadruplex”.

**Respinse azi (in `tools/respinse.json`):**
- Piata Cluj, 112 mp, teren 480 mp, 207.000 € (lajumate) - https://lajumate.ro/ad/casa-individuala-si-curte-de-480-mp-zona-piata-cluj-16888998 . Mucegai negru pe perete si tavan in baie (poza 07); doua camere folosite ca birou (02, 03); rampa spre un nivel sub casa (08, 10). 11 poze din 11 vazute.
- Arhitectilor, 82 mp, 172.000 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-de-vanzare-sibiu-arhitectilor-calea-cisnadiei-3-camere-271267604 . Cardul scrie „Casa 3 camere de tip Quadruplex”: patru locuinte in aceeasi cladire.
- Piata Cluj - Kogalniceanu, 79 mp, 129.900 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-piata-cluj-2-camere-275994813 . E aceeasi casa ca IDGPlk, respinsa pe 11 noiembrie pentru igrasie; aici zona e scrisa altfel si n-a fost recunoscuta.

**Iesite din top fara respingere:**
- Lazaret, „450 mp”, 195.000 € (imobiliare.ro, 276165171): nu mai e pe site, iar 450 era terenul.
- Gusterita, 205.000 € (MAAC, cp3241110): MAAC o arata ca inactiva, iar tipul casei e „Duplex”.
- Veterani, 175.000 € (lajumate, 16608999): anunt dezactivat.
- Terezian, 219.000 € (doua anunturi imobiliare.ro): aceeasi casa ca in `docs/case/terezian-219k.md`, scoasa din top pentru demisol. Celor doua anunturi imobiliare.ro le lipsea semnul de demisol; l-am pus.
- Lazaret, 80 mp, 170.000 € (imobiliare.ro): e acum pe locul 4, cu 62 de puncte.

**Top case:**
1. Gusterita, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG (neschimbat).
2. **Nou:** Gusterita, 95 mp, teren 503 mp, 165.000 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-gusterita-4-camere-275493806 . **Poze NEVAZUTE:** imobiliare.ro da 403 si din browser, si din node. Playwriter n-are permisiune, iar anuntul nu exista pe alt site. Cardul scrie „Zona industriala Gusterita in imediata apropiere”.
3. **Nou:** „Est Sibiu”, 132 mp, teren 372 mp (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-est-mobilata-5-camere-272475635 . **Poze NEVAZUTE**, din acelasi motiv. Cardul de azi are pretul 205.000 €, iar `date.json` are inca 212.000 €. Textul spune „la doar cateva minute de oras”: poate fi in afara orasului.

**Top apartamente:**
1. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J
2. **Nou:** Tiglari, parter inalt, 37 mp, 50.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-tiglari-parter-inalt-IDECHg . Am vazut toate cele 7 poze (03 si 04 sunt identice). Are doua camere de locuit separate: dormitor (01, 02) si camera de zi (07). Bucataria are gaz (03), iar baia e mica si veche (05, 06). Fara igrasie, fara scara interioara, fara dezumidificator. Nu are releveu. **E acelasi apartament ca IDEAhs (51.000 €, 37 mp) si IDJejJ (TABOO, 30 mp, nu mai e listat):** pozele cu camera de zi si cu dulapul sunt identice. Legat in `date.json`, acesta ramane in top fiindca e cel mai ieftin. Suprafata reala, 30 sau 37 mp, se vede din cartea funciara.
3. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD (neschimbat).

**Top masini (neschimbat):** MG ZS 2024, 67.900 km, 12.900 € (Ploiesti); MG HS 2024, 58.000 km, 15.499 € (Satu Mare); Mitsubishi ASX 2023, 26.223 km, 16.251 € (Pitesti).

**Ce a picat sau a ramas:**
- Push-ul din `update.js` a fost respins: pe `main` intrase intre timp o pagina despre excursie. Rebase fara conflicte, apoi push manual.
- publi24 (prin romimo.ro) a dat 403 la citirea de proba de dupa `update.js`. Daca a mers in `update.js` nu am verificat.
- A doua verificare de linkuri: Autovit a limitat cererile, 1.531 de masini au ramas cu raspuns neclar. Nu s-a sters nicio masina.
