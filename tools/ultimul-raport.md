# Raport 7 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii), Autovit (plus dorintele si hibride.js), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate. `update.js` a mers cap-coada fara erori, inclusiv push-ul.

**Din browser:**
- OLX case: 18 anunturi OLX, toate deschise. 17 in oras, 5 trec filtrele, 0 noi.
- OLX chirii: 105 (104 deschise), 69 intrate in chirii-externe.

**Liste:** case 451 -> 450, apartamente 574 -> 574, masini 1.266 -> 1.274, biciclete 25.
- publica.js: 1 anunt mort scos, 122 noi; curata.js a scos apoi 122 (date.json 1.146 -> 1.024).
- Linkuri: date.json 680 vii, 1 moarta, 344 incerte (lasate in lista); masini.json 645 vii, 613 moarte, 16 incerte.
- Surse fara browser: publi24 38 trec filtrele, lajumate 26, agentii 8, toate 0 noi; licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 23 de anunturi (cel mai ieftin 19.850 €), MG EHS plug-in 23 (cel mai ieftin 14.790 €).
- Oferta rara la masini: Peugeot 2008 1.5 BlueHDI, 10.600 €, 21% sub mediana.

**Storia, 6 -> 7 dec:** 1 anunt nou (apartament cu 2 camere si loc de parcare in Turnisor, 38 mp, 93.000 €), 7 disparute (toate apartamente), 3 preturi schimbate cu cate 100-500 € (apartamente in Broscarie si Hipodrom III), niciunul in top. Snapshot storia-2026-12-07.json cu 1.475 de anunturi.

**Respinse azi: 0.**

**Poze din top:** topul de case si de apartamente e acelasi ca ieri; toate 6 anunturile sunt active, cu acelasi pret si acelasi numar de poze (citit din __NEXT_DATA__), deci nimic nou de verificat.
- casa din Tiglari, Strada Varului, 125.000 €, comision 0, ~63 mp locuibili - 16 poze - https://www.storia.ro/ro/oferta/comision-0-casa-individuala-cu-curte-si-gradina-232-mp-str-varului-IDJpWv
- casa cu 2 camere din Gusterita, 77 mp, 145.000 € - 13 poze - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, 180.000 € - 5 poze - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- apartamentul din Tiglari, 30 mp, 49.990 € - 8 poze - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Terezian, str. Rusciorului, parter, 46 mp, 78.000 € - 7 poze - https://www.storia.ro/ro/oferta/apartament-2-camere-de-vanzare-46-mpu-parter-terezian-sibiu-IDHGRd
- apartamentul din Lazaret, 36 mp, 54.000 € - 8 poze - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD

**Masini, top:** nou pe locul 1: Dacia Sandero Stepway 2023, 19.000 km, Bucuresti, **9.980 €** (anunt preluat de pe OLX in Autovit, de verificat) - https://www.autovit.ro/autoturisme/anunt/dacia-sandero-stepway-OLX_ID7HR9Ae.html; apoi Sandero Stepway ECO-G 100 Extreme+ 2025, 13.000 km, Selimbar, 14.900 €; VW T-Cross 2026, 1 km, Corunca, 16.100 €.

**Ce a picat:**
- Nimic din update.js.
- imobiliare.ro si Facebook n-au fost citite (raman "DE RELUAT" in arhiva.js si lipsa_browser in ultima-rulare.json).

## Completare de pe laptop (reluare, 7 dec, 08:00-09:13)

Iesire prin Digi (Sibiu), fara VPN. Pasii din browser refacuti toti, apoi `node tools/update.js` complet de doua ori.

**Din browser:**
- imobiliare.ro chirii: 637 de carduri din 22 de pagini, 2 fara pret; 593 intrate in chirii-externe (295 cu cartier).
- imobiliare.ro case: 732 de carduri din 25 de pagini, 276 sub 250.000 €; 135 trec filtrele, 0 noi. Dupa 23 + 26 de cereri, deschiderea anunturilor a dat 403 de la prima pereche: 0 descrieri, au ramas textele de pe card.
- OLX case: 18, toate deschise; 17 in oras, 5 trec filtrele, 0 noi.
- OLX chirii: 105 (pagini 1-21), 69 intrate in chirii-externe.
- Facebook case (cu cont): 30 de carduri, 20 cu descriere; 11 in oras, 3 trec filtrele, 0 noi.
- Facebook chirii: sarit - apelul din browser a stat 30 de minute fara raspuns.

**Ce a picat:** prima rulare update.js (09:03) a avut `scan.js storia` esuat; rerulat separat a mers (1.474 de anunturi), apoi update.js complet a doua oara fara erori (09:13). Liste: case 452, apartamente 573, masini 1.276, biciclete 25.

**Top apartamente schimbat:** a intrat apartamentul de 40 mp din 1985, 63.500 € - https://www.storia.ro/ro/oferta/apartament-de-vanzare-IDJqVC ; a iesit cel din Terezian, str. Rusciorului (78.000 €). Am vazut toate cele 9 poze: living si dormitor separate cu usa, bucatarie inchisa, baie renovata, fara pete de umezeala, fara scara interioara sau dezumidificatoare. Curat. Topul de case e neschimbat.
