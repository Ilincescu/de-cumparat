# Raport 28 dec 2026

**Rulare completa de pe laptop.** Iesire prin Digi (AS8708). Cloud-ul nu rulase azi.

**Din browser:**
- OLX case: 12 anunturi OLX, toate cu descriere; pagina 7 a fost iar pagina 1.
- OLX chirii 2 camere: 69 de anunturi (56 cu mp scris), 1 fara pret; pagina 17 a fost iar pagina 1.
- imobiliare.ro chirii 2 camere: 608 anunturi (cat scrie in titlu), 21 de pagini, pagina 22 a dat 404. 3 fara pret (un loc de parcare si doua fara suma pe card).
- imobiliare.ro case: toate cele 25 de pagini, 727 de anunturi (cat scrie in titlu), marcat `complet: true`; 276 pana in 250.000 €. Dupa 22 + 26 de pagini au mers **26 de deschideri**, apoi 403.
- Facebook case (cu cont): 36 de anunturi de case cu locatia Sibiu, 25 cu descriere. Al doilea lot de descrieri a blocat Playwright 30 de minute, asa ca restul de 11 descrieri n-au fost citite.
- **Facebook chirii (f) si grupul de case (g): necitite azi**, Playwright nu mai raspundea. Raman de reluat (`tools/ultima-rulare.json`).

**Fara browser:** lajumate 0 noi, agentiile 0 noi, licitatii si ANAF 0 case. **publi24 (romimo.ro) a dat iar 403**, a treia rulare la rand. Linkuri: 24 de anunturi de case si apartamente sterse (410), scoase.

**Capcana prinsa: casa de pe Celibidache 4 a iesit iar din top.** Casa insiruita de 225.000 € din ansamblul de 20 de locuinte (137 mp, teren liber 241 mp, la alb), pe care o separasem pe 24 decembrie, a fost republicata azi de alta agentie (https://www.storia.ro/ro/oferta/casa-cu-4-camere-3-bai-teren-de-241-mp-2-locuri-de-parcare-IDJAXF). Gruparea automata a lipit-o de Celibidache 4, iar „nefinisata” a scos toata casa. Am pus anuntul nou la „nu” in `tools/aceeasi-casa.json`. Nici asa nu iesea: anuntul era de doua ori in lista, iar `tools/azi.js` scotea din grup doar o copie. Acum il scoate dupa link. Celibidache 4 e iar pe locul 1.

**Liste:** case 370 -> 369, apartamente 486 -> 483, masini 1.602, biciclete 25.

**Top case (acelasi ca pe 26 dimineata):**
1. Gusterita, Celibidache 4 (vizionata pe 9.12), 104 mp utili, 223.300 € - https://www.storia.ro/ro/oferta/cas-de-vnzare-n-guteria-4-camere-curte-grdin-garaj-IDJfcc
2. Gusterita, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
3. „Est Sibiu”, 132 mp, teren 372 mp, 205.000 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-est-mobilata-5-camere-272475635 . **Poze nevazute:** imobiliare.ro da 403 dupa deschideri, iar pozele nu sunt in `arhiva/poze/`.

Locul 4 e acum casa din Gusterita de 165.000 € (95 mp, teren 503 mp, „deschidere la 2 strazi”, https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-gusterita-4-camere-275493806). Are aceleasi 4 camere, acelasi teren (503 fata de 502 mp) si aceleasi „2 strazi” ca postarea din grupul de Facebook din 26 decembrie: 150.000 €, 112 mp, cu **a doua casa semifinisata in curte**. Mp utili si pretul difera, deci nu e dovedit ca e aceeasi casa. De verificat in poze daca in curte e o a doua casa.

**Top apartamente (acelasi ca ieri, pozele vazute in zilele trecute):**
1. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J
2. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
3. Centrul Istoric / Piata Cibin, 40 mp, 76.000 € - https://www.storia.ro/ro/oferta/apartament-in-sibiu-15-min-distanta-de-centru-pivnita-comision-0-IDIeUv

**Top masini (nou):** VW Tiguan 2021, 33.000 km, 16.000 € (Voluntari) - https://www.autovit.ro/autoturisme/anunt/volkswagen-tiguan-OLX_ID7HReIs.html ; Peugeot 2008 2023, 46.193 km, 16.500 € (Bucuresti, motor PureTech, cu curea in baie de ulei) - https://www.autovit.ro/autoturisme/anunt/peugeot-2008-ver-puretech-130-eat8-active-ID7HReHD.html ; Mazda CX-3 2020, 83.350 km, 13.000 € (Bucuresti) - https://www.autovit.ro/autoturisme/anunt/mazda-cx-3-OLX_ID7HReKD.html
