# Raport 1 dec 2026

**Rulare din cloud** (sarcina programata, fara laptop). Au lipsit **imobiliare.ro** (403 din cloud) si **Facebook Marketplace** (cere login din cloud), adica pasii b), c), e) si f), case si chirii. Verificarea VPN cu ipinfo.io a fost sarita: iesirea e prin Google Cloud.

**Surse citite:** Storia (case, apartamente, chirii), Autovit (plus dorintele), publi24, lajumate/homezz, agentiile, licitatiile si ANAF fara browser; OLX case si OLX chirii cu Playwright (script Node). Linkurile moarte au fost verificate.

**Din browser:**
- OLX case: 73 de anunturi OLX, 71 cu descriere. 16 in oras, 6 trec filtrele, 0 noi.
- OLX chirii: 114 (113 deschise), 80 intrate in chirii-externe.

**Liste:** case 432 -> 437, apartamente 574 -> 575, masini 1.004 -> 1.008, biciclete 25.
- publica.js: 5 anunturi moarte scoase, 129 noi; curata.js a scos apoi 120 (date.json 1.132 -> 1.012).
- Linkuri: date.json 689 vii, 5 moarte, 314 incerte (lasate in lista); masini.json 477 vii, 517 moarte, 14 incerte; biciclete 7 vii, 15 moarte, 3 incerte.
- Surse fara browser: publi24 39 trec filtrele, 1 noua ("Schimb apt 4 cam. la vila insiruita", 208.800 €, schimb, nu vanzare curata); lajumate 27, 0 noi; agentii 10, 1 noua (casa cu 2 camere, central, cu mansarda si terasa, 85.000 €, maac.ro - https://www.maac.ro/casa-vila-2-camere-de-vanzare-central-sibiu-cp3512292/); licitatii si ANAF 0 case.
- Dorinte: Ford SUV verde 22 de anunturi (cel mai ieftin 19.500 €), MG EHS plug-in 15, cel mai ieftin acum **14.980 €** (ieri 16.490 €), aproape de oferta cunoscuta de 14.500 €.

**Storia, 30 nov -> 1 dec:** 27 de anunturi noi, 8 disparute, 9 preturi schimbate (snapshot 1.444 -> 1.464).
- **Revenita:** casa cu 4 camere din Gusterita, 146 mp, teren 326 mp, 199.000 € (IDI2JG). Ieri pagina dadea HTTP 410 (stearsa); azi e din nou activa (modifiedAt 2026-11-30 07:24), cu acelasi pret si aceleasi 9 poze, deci a fost doar retrasa si repusa. A reintrat pe locul 3.
- A revenit si casa cu 2 camere din Gusterita, 50 mp, 139.990 € (IDI2ZO).
- Scaderi la apartamente: trei anunturi pentru acelasi 3 camere de 52 mp de la Promenada, 85.000 -> 80.000 €; 2 camere Tiglari etaj 2, 63.000 -> 60.000 €.

**Respinse azi: 0.**

**Poze din top:** toate cele sase anunturi au fost deja verificate complet (IDI2JG pe 22 nov., restul 22-29 nov.). Am verificat azi in pagina fiecarui anunt (`__NEXT_DATA__`) ca sunt active si ca numarul de poze si pretul nu s-au schimbat: 13, 5, 9, 8, 8, 9 poze; aceleasi preturi.
- casa cu 2 camere din Gusterita, 77 mp, curte 200 mp (dupa agentie), 145.000 € - curte pavata, cladire cu garaj peste curte; de intrebat daca e singur in curte - https://www.storia.ro/ro/oferta/casa-la-pret-de-apartament-in-gusterita-oportunitate-rara-IDFYSP
- casa cu 2 camere din Terezian (zona Marmelada), 90 mp, teren 450 mp, 180.000 € - sobe pe gaz, pivnita - https://www.storia.ro/ro/oferta/cas-2-camere-de-vnzare-sibiu-terezian-90-mp-IDBsmy
- casa cu 4 camere din Gusterita, 146 mp, teren 326 mp, 199.000 € (revenita) - fara igrasie; fara poza cu fatada; curtea din singura poza e pietris - https://www.storia.ro/ro/oferta/cas-4-camere-guteria-sibiu-146-mp-teren-326-mp-IDI2JG
- apartamentul din Tiglari, 30 mp, 49.990 € - chirie estimata 350 €, 19 ani - https://www.storia.ro/ro/oferta/apartament-de-vanzare-cu-2-camere-in-zona-tiglari-sibiu-IDJejJ
- apartamentul din Lazaret, 36 mp, 54.000 € - chirie estimata 340 €, 21,6 ani - https://www.storia.ro/ro/oferta/apartament-2-camere-zona-lazaret-IDBcBD
- apartamentul la etajul 1 al unei case din Centrul Istoric, 49 mp, 72.900 € - chirie estimata 400 €, 22,8 ani - https://www.storia.ro/ro/oferta/apartament-etajul-1-la-casa-cu-2-camere-in-zona-centrala-din-sibiu-IDIZ4M

**Masini, top:** Sandero Stepway 2021, 29.763 km, Bascov, 9.999 €; Sandero Stepway 2020, 79.000 km, Selimbar, 6.690 €; Logan Stepway 2020, 24.240 km, Bucuresti, 8.500 €.

**Ce a picat:**
- `node tools/chirii.js` (chiriile Storia), in update.js: `EROARE: inchiriere status 500` (Storia a raspuns 500 la cautarea de inchirieri; pas optional, update.js a continuat). L-am rulat o data separat dupa update.js: a mers (chirii-2026-12-01.json si chirii-anunturi-2026-12-01.json scrise), apoi am rulat `node tools/azi.js --scrie` ca topul sa foloseasca chiriile de azi. Topul nu s-a schimbat.
- imobiliare.ro si Facebook n-au fost citite si raman in ultima-rulare.json ca lipsa_browser.
