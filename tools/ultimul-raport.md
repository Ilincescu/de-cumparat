# Raport 24 dec 2026

**Rulare completa de pe laptop, cu toti pasii din browser.** Iesire prin Digi (AS8708). Toate cele 6 fisiere din browser sunt de azi. Cloud-ul nu rulase azi.

**Din browser:**
- imobiliare.ro chirii 2 camere: 610 anunturi (cat scrie in titlul paginii), 21 de pagini. 2 au pretul in lei (fara pret in euro), iar unul are 88.000 €: e o vanzare pusa la chirii, pretul lui a ramas gol.
- imobiliare.ro case: toate cele 25 de pagini, 729 de anunturi (cat scrie in titlu), marcat `complet: true`; 275 pana in 250.000 €. Dupa 21 + 25 de pagini au mers 2 deschideri (Turnisor 85.000 € si Piata Cluj 99.500 €), apoi 403.
- OLX case: 16 anunturi OLX, toate cu pret si descriere; pagina 7 a fost iar pagina 1.
- OLX chirii 2 camere: 81 de anunturi (68 cu mp scris); pagina 18 a fost iar pagina 1.
- Facebook case (fara cont): 25 de anunturi de case din Sibiu (din 702 carduri, restul din toata tara sau alte obiecte), 19 cu descriere citita azi.
- Facebook chirii: 49 de anunturi de 2 camere din Sibiu (doar prima cautare), 32 cu descriere; dupa 32 click-urile n-au mai deschis anuntul.

**Liste:** case 394, apartamente 497, masini 1.573, biciclete 25.

**Top case (neschimbat fata de ieri):**
1. Gusterita, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
2. Gusterita, 95 mp, teren 503 mp, 165.000 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-gusterita-4-camere-275493806 . **Poze NEVAZUTE, a doua zi:** imobiliare.ro da 403 dupa paginile din lista, iar pozele nu sunt in `arhiva/poze/`.
3. „Est Sibiu”, 132 mp, teren 372 mp, 212.000 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-est-mobilata-5-camere-272475635 . **Poze NEVAZUTE**, din acelasi motiv.

**Top apartamente:**
1. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J (neschimbat)
2. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD (neschimbat)
3. **Nou:** Centrul Istoric (celelalte doua anunturi scriu Piata Cibin), 40 mp, 76.000 € - https://www.storia.ro/ro/oferta/apartament-in-sibiu-15-min-distanta-de-centru-pivnita-comision-0-IDIeUv . Am vazut toate cele 17 poze. Releveul (poza 04) are 39,5 mp: camera 20,6 mp, camera 7,7 mp, hol cu bucatarie 9,1 mp, baie 2,1 mp. Camera mica are fereastra si e folosita ca dormitor (03, 07, 14). Pe peretii ei sunt urme de vopsea sarita si autocolante, nu pete de umezeala. Fara igrasie, fara scara interioara (scara din 12, 16, 17 e a blocului), fara dezumidificator. Centrala pe gaz in camera mare (13). Bloc la bulevard, cu balcon spre strada (09). Mai e listat de alte doua ori la acelasi pret.

**Iesit din top fara respingere:** Tiglari, parter inalt, 37 mp, 50.000 € (IDECHg). E inca pe Storia si in `date.json`; avertismentul lui spune ca fisa tehnica il declara de renovat.

**Top masini:** MG HS 2024, 58.000 km, 15.499 € (Satu Mare); Mitsubishi ASX 2023, 26.223 km, 16.251 € (Pitesti); Suzuki S-Cross 2025, 76.724 km, 16.920 € (Brasov).

**Ce a picat sau a ramas:**
- Prima rulare `update.js`: scanarea Storia a esuat. Am rulat-o separat (1.278 de anunturi) si am reluat lantul.
- Autovit a dat 429 la a doua si a treia rulare. Masinile de azi sunt din prima rulare.
- Push-ul de la a doua rulare a fost respins: intrase pe `main` o pagina despre excursie. Rebase fara conflicte, iar a treia rulare a facut push.
