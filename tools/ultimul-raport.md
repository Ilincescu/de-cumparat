# Raport 26 dec 2026

**Rulare completa de pe laptop.** Iesire prin Digi (AS8708). Toate cele 6 fisiere din browser sunt de azi.

**Din browser:**
- imobiliare.ro chirii 2 camere: 609 anunturi (cat scrie in titlu), 21 de pagini, pagina 22 a dat 404. 3 fara pret in euro.
- imobiliare.ro case: toate cele 25 de pagini, 730 de anunturi (cat scrie in titlu), marcat `complet: true`; 276 pana in 250.000 €. Dupa 21 + 25 de pagini au mers 2 deschideri (Turnisor 85.000 €, Piata Cibin 105.000 €), apoi 403.
- OLX case: 15 anunturi OLX, 14 cu descriere; pagina 7 a fost iar pagina 1.
- OLX chirii 2 camere: 71 de anunturi (59 cu mp scris); pagina 17 a fost iar pagina 1.
- Facebook case (cu cont): 46 de anunturi de case din zona, toate cu descriere. Niciuna noua nu trece filtrele.
- Facebook chirii: 105 anunturi de 2 camere din Sibiu, 79 cu descriere. Tab-ul de cautare s-a inchis singur de doua ori; restul de 26 de descrieri n-au mai fost citite.

**Fara browser:** lajumate 0 noi, agentiile 1 noua, licitatii si ANAF 0 case. **publi24 (romimo.ro) a dat iar 403**, a doua zi: casele publi24 din lista au ramas cele de ieri.

**Capcana prinsa: 14 case cu curte comuna intrasera inapoi in lista, una pe locul 1.** Casa din Orasul de Jos, 2 camere, 150.000 € (https://www.imobiliare.ro/oferta/casa-de-vanzare-sibiu-orasul-de-jos-mobilata-2-camere-32895452) a urcat pe primul loc. Pe pagina ei scrie "curte comuna cu inca un proprietar" (citit pe 24 decembrie). Cauza: lista de case scoate zilnic casele cu curte comuna, dar a doua zi ele reveneau de pe cardul imobiliare.ro, care nu spune nimic despre curte. Acum `tools/surse-case.js` citeste ce s-a aflat pe 24 decembrie din pagina fiecarui anunt si nu le mai lasa sa intre. Am scos cele 14 si am refacut topul.

**Liste:** case 369 -> 370, apartamente 491 -> 486, masini 1.589, biciclete 25. Verificarea linkurilor a scos anunturile sterse.

**Top case (acelasi ca ieri):**
1. Gusterita, Celibidache 4 (vizionata pe 9.12), 104 mp utili, 223.300 € - https://www.storia.ro/ro/oferta/cas-de-vnzare-n-guteria-4-camere-curte-grdin-garaj-IDJfcc
2. Gusterita, langa Oltetului, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
3. Gusterita, 95 mp, 165.000 € (imobiliare.ro) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-gusterita-4-camere-275493806 . **Poze NEVAZUTE, a patra zi:** pagina da 403 (si din browser, si direct), pozele nu sunt in `arhiva/poze/`.

**Top apartamente (acelasi ca ieri, pozele vazute in zilele trecute):**
1. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J
2. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
3. Centrul Istoric / Piata Cibin, 40 mp, 76.000 € - https://www.storia.ro/ro/oferta/apartament-in-sibiu-15-min-distanta-de-centru-pivnita-comision-0-IDIeUv

**Top masini (acelasi):** MG HS 2024, 58.000 km, 15.499 € (Satu Mare); Mitsubishi ASX 2023, 26.223 km, 16.251 € (Pitesti); Suzuki S-Cross 2025, 76.724 km, 16.920 € (Brasov).

**Push:** primul push din `update.js` a fost respins, fiindca pe GitHub aparuse intre timp o modificare la pagina excursiei. Am pus commitul de azi peste ea si am urcat.
