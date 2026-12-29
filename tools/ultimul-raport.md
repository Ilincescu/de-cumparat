# Raport 29 dec 2026

**Reluare completa de pe laptop.** Iesire prin Digi (AS8708). Ieri esuasera push-ul si doi pasi din browser (chiriile de pe Facebook si grupul de case); azi au mers toate, `tools/ultima-rulare.json` nu mai are nimic esuat.

**Din browser:**
- OLX case: 12 anunturi OLX, toate cu descriere (ca ieri).
- OLX chirii 2 camere: 67 de anunturi (55 cu mp scris), 1 fara pret; pagina 17 a fost iar pagina 1.
- imobiliare.ro chirii 2 camere: 603 anunturi (cat scrie in titlu), 21 de pagini, pagina 22 a dat 404. 3 fara pret.
- imobiliare.ro case: toate cele 25 de pagini, 726 de anunturi (cat scrie in titlu), marcat `complet: true`; 279 pana in 250.000 €. Dupa 22 + 25 de pagini au mers 2 deschideri, apoi 403.
- Facebook case (cu cont): 32 de anunturi din Sibiu, 21 cu descriere (cele din Talmaciu, Selimbar, Sura Mica, Cristian si alte comune n-au mai fost deschise).
- Facebook chirii: 98 de anunturi de 2 camere din Sibiu, toate 98 cu descriere.
- Grupul de case de pe Facebook: pagina "Listari case Sibiu" plus cautarea pe cele 7 cartiere, 485 de postari diferite, 103 de vanzare sub 250.000 €. Nicio casa noua din oras care sa treaca filtrele.

**Capcana 1: locul 3 era in Daia, nu in Sibiu.** Casa de 205.000 € (https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-est-mobilata-5-camere-272475635) aparea ca "Est Sibiu". Aceeasi casa pe Marketplace (https://www.facebook.com/marketplace/item/1178459897871317/) si in grup (https://www.facebook.com/groups/673147667311690/posts/1800408684585577/): ansamblul Bavaria, "Daia, Sibiu", "la cateva minute de Sibiu, in directia Agnita". Acelasi pret, teren 372 mp, 5 camere. Pusa in `tools/corectii.json` cu zona Daia; `tools/azi.js` citeste acum si zona corectata cand cauta localitati din afara orasului.

**Capcana 2: urmatorul loc 3 era casa din Gusterita pe care ati vazut-o.** Casa de 165.000 € (https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-gusterita-4-camere-275493806): din 1971, teren 503 mp, deschidere la 2 strazi, "in curte mai exista o camera si o debara". E aceeasi proprietate ca IDJguC / IDJgsz, respinsa pe 11 decembrie (doua corpuri). Potrivirea automata n-a prins-o, fiindca aici scrie 95 mp si 165.000 €. Adaugata in `tools/respinse.json`.

**Capcana 3: urmatorul loc 3 avea demisol.** Casa din Tiglari de 179.000 € (https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-tiglari-mobilata-3-camere-275859785) are "29 mp utili la demisol" (bucatarie de vara si pivnita), scris pe site-ul agentiei Azura si pe copiile ei. Copia de pe imobiliare.ro avea semnul de demisol, dar era marcata ca dublura, iar `tools/azi.js` sarea dublurile cu tot cu semn. Acum semnul trece pe anuntul la care trimite dublura.

**Liste:** case 369 -> 389, apartamente 483 -> 487, masini 1.615, biciclete 25.

**Top case:**
1. Gusterita, Celibidache 4 (vizionata pe 9.12), 104 mp utili, 222.900 € - https://www.storia.ro/ro/oferta/cas-de-vnzare-n-guteria-4-camere-curte-grdin-garaj-IDJfcc
2. Gusterita, langa Oltetului, 146 mp, teren 326 mp, 199.000 € - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
3. Lazaret, 80 mp, teren 320 mp, 170.000 € (imobiliare.ro, Virtual Imobiliare) - https://www.imobiliare.ro/oferta/casa-individuala-de-vanzare-sibiu-lazaret-3-camere-275493759 . **Poze nevazute:** imobiliare.ro da 403, iar copia de pe Storia (IDH24t) e stearsa, fara poze arhivate. In Lazaret mai e o casa cu acelasi teren de 320 mp, 110 mp, "duplex, mansarda la rosu, 2 locuinte", la 185.000-188.000 € (de ex. https://www.storia.ro/ro/oferta/casa-4-camere-pivnita-curte-individuala-zona-lazaret-IDFLM6). Daca e aceeasi casa, pica la doua corpuri si nefinisata. Nedovedit: de comparat pozele cand imobiliare.ro raspunde.

**Top apartamente (acelasi ca ieri, pozele vazute in zilele trecute):**
1. Tiglari / Lacul lui Binder, 40 mp, 65.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lacul-lui-binder-IDIp0J
2. Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
3. Centrul Istoric / Piata Cibin, 40 mp, 76.000 € - https://www.storia.ro/ro/oferta/apartament-in-sibiu-15-min-distanta-de-centru-pivnita-comision-0-IDIeUv

**Top masini:** MG HS 2024, 58.000 km, 15.499 € (Satu Mare); Mitsubishi ASX 2023, 26.223 km, 16.251 € (Pitesti); Suzuki S-Cross 2025, 76.724 km, 16.920 € (Brasov).
