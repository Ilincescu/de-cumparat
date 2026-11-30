# Raport 30 nov 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii), Autovit (plus dorintele), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate.

**Din browser:**
- OLX case: 79 de anunturi OLX, 77 cu descriere. 16 in oras, 6 trec filtrele, 0 noi.
- OLX chirii: 114 (113 deschise), 81 intrate in chirii-externe.

**Liste:** case 436 -> 432, apartamente 582 -> 574, masini 1.003 -> 1.004, biciclete 25.
- publica.js: 13 anunturi moarte scoase, 120 noi; curata.js a scos apoi 119 (date.json 1.125 -> 1.006).
- Linkuri: date.json 690 vii, 13 moarte, 315 incerte (lasate in lista); masini.json 476 vii, 514 moarte, 14 incerte; biciclete 7 vii, 15 moarte, 3 incerte.
- Surse fara browser: publi24 38 trec filtrele, lajumate 27, agentii 12, toate 0 noi; licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 23 de anunturi (cel mai ieftin 19.500 €), MG EHS plug-in 21 (cel mai ieftin 16.490 €).

**Storia, 29 -> 30 nov:** 1 anunt nou (nu e casa), 41 disparute, 1 pret schimbat (-1 €). Snapshot 1.484 -> 1.444.
- **Disparuta din top:** casa cu 4 camere din Gusterita, 146 mp, teren 326 mp, 199.000 € (IDI2JG). Pagina Storia raspunde acum HTTP 410 (anunt sters); linkuri.js a scos-o din date.json. Nu stiu daca s-a vandut sau doar a fost retras - de intrebat la MAAC daca mai intereseaza.
- Alte case disparute: casa renovata cu 2 corpuri si hala, 230.000 €; casa cu 2 camere din Gusterita, 50 mp, 139.990 € (IDI2ZO).

**Respinse azi: 0.**

**Poze din top:** toate cele sase anunturi din top au fost deja verificate complet (22-29 nov.). Am verificat in pagina fiecarui anunt (`__NEXT_DATA__`) ca numarul de poze si pretul nu s-au schimbat: 13, 5, 7, 8, 8, 9 poze; aceleasi preturi.
- casa cu 2 camere din Gusterita, 77 mp, curte 200 mp (dupa agentie), 145.000 € - curte pavata, cladire cu garaj peste curte; de intrebat daca e singur in curte. Strada declarata: Ceaikovski P. I. - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, teren 450 mp, 180.000 € - sobe pe gaz, pivnita - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- casa cu 2 camere ultracentral (Centrul Civic), 55 mp, 129.000 € (revenita in locul lui IDI2JG) - doua usi pe fatada dinspre curte, de intrebat - https://www.storia.ro/ro/oferta/cas-cu-curte-n-sibiu-ultracentral-82-mp-IDFPwD
- apartamentul din Tiglari, 30 mp, 49.990 € - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Lazaret, 36 mp, 54.000 € - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
- apartamentul la etajul 1 al unei case din Centrul Istoric, 49 mp, 72.900 € - https://www.storia.ro/ro/oferta/apartament-etajul-1-la-casa-cu-2-camere-in-zona-centrala-din-sibiu-IDIZ4M

**Masini, top:** Sandero Stepway 2020, 79.000 km, Selimbar, 6.690 €; Logan Stepway 2020, 24.240 km, Bucuresti, 8.500 €; Sandero Stepway Extreme 2023, 98.500 km, Pitesti, 9.300 € (nou). VW T-Cross-ul de 7.300 € de ieri nu mai e in top.

**Ce a picat:** nimic; niciun script nu s-a oprit, update.js a urcat singur commit-ul de date. imobiliare.ro si Facebook n-au fost citite si raman in ultima-rulare.json ca lipsa_browser.
